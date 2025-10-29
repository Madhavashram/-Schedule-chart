from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import os
import shutil
import tempfile
from pathlib import Path
import logging
from typing import Dict
import subprocess

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="PureTone AI API",
    description="AI-powered instrument isolation and audio separation",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create directories for temporary files
UPLOAD_DIR = Path(tempfile.gettempdir()) / "puretone_uploads"
OUTPUT_DIR = Path(tempfile.gettempdir()) / "puretone_outputs"
UPLOAD_DIR.mkdir(exist_ok=True)
OUTPUT_DIR.mkdir(exist_ok=True)

# Supported audio formats
SUPPORTED_FORMATS = {'.mp3', '.wav', '.flac', '.ogg', '.m4a', '.aac'}


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "online",
        "service": "PureTone AI",
        "version": "1.0.0",
        "message": "AI-powered instrument isolation API"
    }


@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "demucs_available": check_demucs_available(),
        "upload_dir": str(UPLOAD_DIR),
        "output_dir": str(OUTPUT_DIR)
    }


def check_demucs_available() -> bool:
    """Check if Demucs is available"""
    try:
        result = subprocess.run(
            ["python", "-c", "import demucs"],
            capture_output=True,
            timeout=5
        )
        return result.returncode == 0
    except Exception:
        return False


@app.post("/api/separate")
async def separate_audio(file: UploadFile = File(...)):
    """
    Separate audio into stems using Demucs AI model
    
    Returns:
        Dict with paths to separated stems (vocals, drums, bass, other)
    """
    # Validate file format
    file_ext = Path(file.filename).suffix.lower()
    if file_ext not in SUPPORTED_FORMATS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format. Supported: {', '.join(SUPPORTED_FORMATS)}"
        )
    
    # Create unique session ID
    import uuid
    session_id = str(uuid.uuid4())
    session_dir = OUTPUT_DIR / session_id
    session_dir.mkdir(exist_ok=True)
    
    # Save uploaded file
    input_path = UPLOAD_DIR / f"{session_id}{file_ext}"
    try:
        with open(input_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        logger.info(f"Processing file: {file.filename} (Session: {session_id})")
        
        # Run Demucs separation
        stems = await run_demucs_separation(input_path, session_dir)
        
        return {
            "session_id": session_id,
            "status": "success",
            "stems": stems,
            "message": "Audio separation completed successfully"
        }
        
    except Exception as e:
        logger.error(f"Error processing audio: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")
    
    finally:
        # Clean up uploaded file
        if input_path.exists():
            input_path.unlink()


async def run_demucs_separation(input_path: Path, output_dir: Path) -> Dict[str, str]:
    """
    Run Demucs model for audio separation
    
    Args:
        input_path: Path to input audio file
        output_dir: Directory to save output stems
    
    Returns:
        Dictionary with stem names and file paths
    """
    try:
        # Run Demucs command
        # Using htdemucs model (high-quality, 4-stem separation)
        cmd = [
            "python", "-m", "demucs",
            "--two-stems=vocals",  # Separate vocals first
            "-o", str(output_dir),
            str(input_path)
        ]
        
        logger.info(f"Running Demucs: {' '.join(cmd)}")
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=300  # 5 minute timeout
        )
        
        if result.returncode != 0:
            logger.error(f"Demucs error: {result.stderr}")
            raise Exception(f"Demucs processing failed: {result.stderr}")
        
        # Find output files
        # Demucs creates: htdemucs/[filename]/vocals.wav, no_vocals.wav
        model_dir = output_dir / "htdemucs" / input_path.stem
        
        stems = {}
        if model_dir.exists():
            for stem_file in model_dir.glob("*.wav"):
                stem_name = stem_file.stem
                stems[stem_name] = str(stem_file)
        
        # Run full 4-stem separation
        cmd_full = [
            "python", "-m", "demucs",
            "-o", str(output_dir),
            str(input_path)
        ]
        
        result_full = subprocess.run(
            cmd_full,
            capture_output=True,
            text=True,
            timeout=300
        )
        
        if result_full.returncode == 0:
            model_dir_full = output_dir / "htdemucs" / input_path.stem
            if model_dir_full.exists():
                for stem_file in model_dir_full.glob("*.wav"):
                    stem_name = stem_file.stem
                    stems[stem_name] = str(stem_file)
        
        logger.info(f"Separation complete. Stems: {list(stems.keys())}")
        return stems
        
    except subprocess.TimeoutExpired:
        raise Exception("Processing timeout - file may be too large")
    except Exception as e:
        logger.error(f"Separation error: {str(e)}")
        raise


@app.get("/api/download/{session_id}/{stem_name}")
async def download_stem(session_id: str, stem_name: str):
    """
    Download a specific stem file
    
    Args:
        session_id: Unique session identifier
        stem_name: Name of the stem (vocals, drums, bass, other)
    """
    session_dir = OUTPUT_DIR / session_id / "htdemucs"
    
    # Find the stem file
    stem_files = list(session_dir.glob(f"**/{stem_name}.wav"))
    
    if not stem_files:
        raise HTTPException(status_code=404, detail="Stem file not found")
    
    stem_path = stem_files[0]
    
    return FileResponse(
        path=stem_path,
        media_type="audio/wav",
        filename=f"{stem_name}.wav"
    )


@app.delete("/api/cleanup/{session_id}")
async def cleanup_session(session_id: str):
    """
    Clean up session files
    
    Args:
        session_id: Unique session identifier
    """
    session_dir = OUTPUT_DIR / session_id
    
    if session_dir.exists():
        shutil.rmtree(session_dir)
        return {"status": "success", "message": "Session cleaned up"}
    
    raise HTTPException(status_code=404, detail="Session not found")


@app.get("/api/formats")
async def get_supported_formats():
    """Get list of supported audio formats"""
    return {
        "formats": list(SUPPORTED_FORMATS),
        "max_file_size_mb": 100
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
