# PureTone AI Backend

FastAPI backend for AI-powered audio stem separation using Demucs.

## Features

- 🎵 Audio stem separation (vocals, drums, bass, instruments)
- 🤖 Powered by Demucs v4 AI model
- 🚀 Fast API with async support
- 📦 Support for multiple audio formats (MP3, WAV, FLAC, M4A, OGG)
- 🔒 File size validation and security
- 📊 Real-time processing status

## Installation

### Prerequisites

- Python 3.9 or higher
- FFmpeg (required by Demucs)

### Install FFmpeg

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ffmpeg
```

**macOS:**
```bash
brew install ffmpeg
```

**Windows:**
Download from [ffmpeg.org](https://ffmpeg.org/download.html)

### Install Python Dependencies

```bash
pip install -r requirements.txt
```

## Usage

### Start the Server

```bash
python main.py
```

Or with uvicorn directly:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### API Documentation

Interactive API docs available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Health Check
```
GET /health
```

### Separate Audio (2 stems: vocals + instrumental)
```
POST /api/separate
Content-Type: multipart/form-data

Body:
- file: audio file (MP3, WAV, FLAC, M4A, OGG)
```

### Separate Audio (4 stems: vocals, drums, bass, other)
```
POST /api/separate-full
Content-Type: multipart/form-data

Body:
- file: audio file
```

### Download Stem
```
GET /api/download/{stem_type}/{filename}
```

## Configuration

Copy `.env.example` to `.env` and adjust settings:

```bash
cp .env.example .env
```

## Models

The backend uses Demucs v4 models:

- **htdemucs**: Default model, good balance of quality and speed
- **htdemucs_ft**: Fine-tuned version, higher quality
- **mdx_extra**: Extra quality model (slower)

## Performance

- CPU processing: ~30-60 seconds for a 3-minute song
- GPU processing: ~5-15 seconds for a 3-minute song

To use GPU, ensure PyTorch with CUDA support is installed:
```bash
pip install torch torchaudio --index-url https://download.pytorch.org/whl/cu118
```

## Troubleshooting

### "FFmpeg not found"
Install FFmpeg using the instructions above.

### "Out of memory"
Reduce the max file size or use a machine with more RAM. Demucs requires ~2GB RAM for processing.

### Slow processing
Consider using GPU acceleration or a faster Demucs model.

## License

MIT License
