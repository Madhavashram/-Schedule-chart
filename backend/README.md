# PureTone AI Backend

FastAPI backend for AI-powered audio separation using Demucs.

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Install FFmpeg (required for audio processing):
- macOS: `brew install ffmpeg`
- Ubuntu: `sudo apt install ffmpeg`
- Windows: Download from ffmpeg.org

4. Run the server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

## API Endpoints

- `POST /api/separate` - Upload and separate audio
- `GET /api/download/{session_id}/{stem_name}` - Download stem
- `GET /api/formats` - Get supported formats
- `GET /health` - Health check

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
HOST=0.0.0.0
PORT=8000
DEMUCS_MODEL=htdemucs
DEMUCS_DEVICE=cpu  # or 'cuda' for GPU
```

## GPU Acceleration

For faster processing, use GPU:

1. Install CUDA toolkit
2. Install PyTorch with CUDA:
```bash
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118
```
3. Set `DEMUCS_DEVICE=cuda` in `.env`

## Testing

```bash
# Test health endpoint
curl http://localhost:8000/health

# Test separation (replace with your audio file)
curl -X POST -F "file=@test.mp3" http://localhost:8000/api/separate
```
