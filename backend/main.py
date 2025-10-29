from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import os
import shutil
import tempfile
from pathlib import Path
import logging
from typing import Dict
import subprocess
import json

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="PureTone AI API",
    description="AI-powered audio stem separation API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path("uploads")
OUTPUT_DIR = Path("outputs")
UPLOAD_DIR.mkdir(exist_ok=True)
OUTPUT_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {".mp3", ".wav", ".flac", ".m4a", ".ogg"}
MAX_FILE_SIZE = 100 * 1024 * 1024  # 100MB


@app.get("/")
async def root():
    return {
        "message": "PureTone AI API",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.post("/api/separate")
async def separate_audio(file: UploadFile = File(...)):
    """
    Separate audio file into stems using Demucs AI model
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    
    file_ext = Path(file.filename).suffix.lower()
    if file_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"File type {file_ext} not supported. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"
        )
    
    temp_input = None
    temp_output_dir = None
    
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=file_ext) as temp_input:
            shutil.copyfileobj(file.file, temp_input)
            temp_input_path = temp_input.name
        
        temp_output_dir = tempfile.mkdtemp()
        
        logger.info(f"Processing file: {file.filename}")
        logger.info(f"Input path: {temp_input_path}")
        logger.info(f"Output dir: {temp_output_dir}")
        
        cmd = [
            "python", "-m", "demucs",
            "--two-stems=vocals",
            "-o", temp_output_dir,
            temp_input_path
        ]
        
        logger.info(f"Running command: {' '.join(cmd)}")
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=300
        )
        
        if result.returncode != 0:
            logger.error(f"Demucs error: {result.stderr}")
            raise HTTPException(
                status_code=500,
                detail=f"Audio separation failed: {result.stderr}"
            )
        
        output_files = list(Path(temp_output_dir).rglob("*.wav"))
        
        if not output_files:
            raise HTTPException(
                status_code=500,
                detail="No output files generated"
            )
        
        stems = {}
        for output_file in output_files:
            stem_name = output_file.stem
            if "vocals" in stem_name.lower():
                stems["vocals"] = str(output_file)
            elif "no_vocals" in stem_name.lower() or "instrumental" in stem_name.lower():
                stems["instrumental"] = str(output_file)
        
        return {
            "status": "success",
            "message": "Audio separated successfully",
            "stems": stems,
            "original_filename": file.filename
        }
    
    except subprocess.TimeoutExpired:
        raise HTTPException(
            status_code=408,
            detail="Processing timeout. File may be too large."
        )
    except Exception as e:
        logger.error(f"Error processing audio: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )
    finally:
        if temp_input_path and os.path.exists(temp_input_path):
            os.unlink(temp_input_path)


@app.post("/api/separate-full")
async def separate_audio_full(file: UploadFile = File(...)):
    """
    Separate audio file into 4 stems: vocals, drums, bass, other
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    
    file_ext = Path(file.filename).suffix.lower()
    if file_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"File type {file_ext} not supported"
        )
    
    temp_input_path = None
    temp_output_dir = None
    
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=file_ext) as temp_input:
            shutil.copyfileobj(file.file, temp_input)
            temp_input_path = temp_input.name
        
        temp_output_dir = tempfile.mkdtemp()
        
        logger.info(f"Processing file for full separation: {file.filename}")
        
        cmd = [
            "python", "-m", "demucs",
            "-o", temp_output_dir,
            temp_input_path
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=600
        )
        
        if result.returncode != 0:
            logger.error(f"Demucs error: {result.stderr}")
            raise HTTPException(
                status_code=500,
                detail=f"Audio separation failed: {result.stderr}"
            )
        
        output_files = list(Path(temp_output_dir).rglob("*.wav"))
        
        stems = {}
        for output_file in output_files:
            stem_name = output_file.stem.lower()
            if "vocals" in stem_name:
                stems["vocals"] = str(output_file)
            elif "drums" in stem_name:
                stems["drums"] = str(output_file)
            elif "bass" in stem_name:
                stems["bass"] = str(output_file)
            elif "other" in stem_name:
                stems["other"] = str(output_file)
        
        return {
            "status": "success",
            "message": "Audio separated into 4 stems successfully",
            "stems": stems,
            "original_filename": file.filename
        }
    
    except subprocess.TimeoutExpired:
        raise HTTPException(
            status_code=408,
            detail="Processing timeout. File may be too large."
        )
    except Exception as e:
        logger.error(f"Error processing audio: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )
    finally:
        if temp_input_path and os.path.exists(temp_input_path):
            os.unlink(temp_input_path)


@app.get("/api/download/{stem_type}/{filename}")
async def download_stem(stem_type: str, filename: str):
    """
    Download a specific stem file
    """
    file_path = OUTPUT_DIR / stem_type / filename
    
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="File not found")
    
    return FileResponse(
        path=file_path,
        media_type="audio/wav",
        filename=f"puretone_{stem_type}_{filename}"
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
