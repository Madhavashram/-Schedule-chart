from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import os
import shutil
from pathlib import Path
import uuid
from typing import Optional
import logging

from services.audio_separator import AudioSeparator

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="PureTone AI API",
    description="AI-Powered Instrument Isolation API",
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

# Initialize directories
UPLOAD_DIR = Path("uploads")
OUTPUT_DIR = Path("outputs")
UPLOAD_DIR.mkdir(exist_ok=True)
OUTPUT_DIR.mkdir(exist_ok=True)

# Initialize audio separator
audio_separator = AudioSeparator()

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to PureTone AI API",
        "version": "1.0.0",
        "status": "active"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

@app.post("/api/separate")
async def separate_audio(
    file: UploadFile = File(...),
    separation_type: str = Form("4stems")
):
    """
    Separate audio into stems using AI
    
    Parameters:
    - file: Audio file (MP3, WAV, FLAC, etc.)
    - separation_type: "2stems" (vocals/instruments) or "4stems" (vocals/drums/bass/other)
    
    Returns:
    - job_id: Unique identifier for the separation job
    """
    try:
        # Validate file type
        if not file.content_type.startswith('audio/'):
            raise HTTPException(status_code=400, detail="File must be an audio file")
        
        # Generate unique job ID
        job_id = str(uuid.uuid4())
        
        # Save uploaded file
        upload_path = UPLOAD_DIR / f"{job_id}_{file.filename}"
        with open(upload_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        logger.info(f"File uploaded: {upload_path}")
        
        # Create output directory for this job
        job_output_dir = OUTPUT_DIR / job_id
        job_output_dir.mkdir(exist_ok=True)
        
        # Perform separation
        logger.info(f"Starting separation for job {job_id}")
        result = await audio_separator.separate(
            str(upload_path),
            str(job_output_dir),
            separation_type
        )
        
        logger.info(f"Separation complete for job {job_id}")
        
        return {
            "job_id": job_id,
            "status": "completed",
            "stems": result
        }
        
    except Exception as e:
        logger.error(f"Error processing audio: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing audio: {str(e)}")
    finally:
        # Clean up uploaded file
        if upload_path.exists():
            upload_path.unlink()

@app.get("/api/download/{job_id}/{stem_name}")
async def download_stem(job_id: str, stem_name: str):
    """
    Download a specific stem from a completed job
    
    Parameters:
    - job_id: Job identifier
    - stem_name: Name of the stem (vocals, drums, bass, other, instruments)
    """
    try:
        stem_path = OUTPUT_DIR / job_id / f"{stem_name}.wav"
        
        if not stem_path.exists():
            raise HTTPException(status_code=404, detail="Stem not found")
        
        return FileResponse(
            path=stem_path,
            media_type="audio/wav",
            filename=f"puretone_{stem_name}.wav"
        )
        
    except Exception as e:
        logger.error(f"Error downloading stem: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error downloading stem: {str(e)}")

@app.delete("/api/cleanup/{job_id}")
async def cleanup_job(job_id: str):
    """
    Clean up files for a specific job
    
    Parameters:
    - job_id: Job identifier
    """
    try:
        job_output_dir = OUTPUT_DIR / job_id
        
        if job_output_dir.exists():
            shutil.rmtree(job_output_dir)
            logger.info(f"Cleaned up job {job_id}")
            return {"status": "success", "message": "Job files cleaned up"}
        else:
            raise HTTPException(status_code=404, detail="Job not found")
            
    except Exception as e:
        logger.error(f"Error cleaning up job: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error cleaning up: {str(e)}")

@app.get("/api/models")
async def list_models():
    """List available AI models"""
    return {
        "models": [
            {
                "name": "htdemucs",
                "description": "High-quality 4-stem separation (vocals, drums, bass, other)",
                "stems": 4,
                "quality": "high"
            },
            {
                "name": "htdemucs_ft",
                "description": "Fine-tuned version with improved quality",
                "stems": 4,
                "quality": "very_high"
            },
            {
                "name": "htdemucs_6s",
                "description": "6-stem separation including piano and guitar",
                "stems": 6,
                "quality": "high"
            }
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
