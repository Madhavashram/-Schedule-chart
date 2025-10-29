# PureTone AI Backend

FastAPI-based backend for AI-powered audio separation using Demucs.

## Setup

### Prerequisites
- Python 3.9+
- FFmpeg
- (Optional) CUDA-capable GPU for faster processing

### Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your settings
```

3. Run the server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Endpoints

### POST /api/separate
Separate audio into stems

**Request:**
- `file`: Audio file (multipart/form-data)
- `separation_type`: "2stems" or "4stems"

**Response:**
```json
{
  "job_id": "uuid",
  "status": "completed",
  "stems": {
    "vocals": "path/to/vocals.wav",
    "drums": "path/to/drums.wav",
    "bass": "path/to/bass.wav",
    "other": "path/to/other.wav"
  }
}
```

### GET /api/download/{job_id}/{stem_name}
Download a specific stem

### DELETE /api/cleanup/{job_id}
Clean up job files

### GET /api/models
List available AI models

## Models

- **htdemucs**: High-quality 4-stem separation
- **htdemucs_ft**: Fine-tuned version
- **htdemucs_6s**: 6-stem separation

## Performance

### CPU Processing
- 3-minute song: ~30-60 seconds
- RAM usage: ~2-4GB

### GPU Processing (CUDA)
- 3-minute song: ~5-10 seconds
- VRAM usage: ~2-4GB

## Troubleshooting

### FFmpeg not found
```bash
# Ubuntu/Debian
sudo apt-get install ffmpeg

# macOS
brew install ffmpeg

# Windows
# Download from https://ffmpeg.org/download.html
```

### CUDA not available
Set `DEVICE=cpu` in `.env` file

### Out of memory
- Reduce batch size
- Use smaller model
- Process shorter audio files
