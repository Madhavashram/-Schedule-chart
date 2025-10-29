# 🎵 PureTone AI - Instrument Isolation App

<div align="center">

![PureTone AI](https://img.shields.io/badge/PureTone-AI-6366f1?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?style=for-the-badge&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.9+-3776ab?style=for-the-badge&logo=python)

**AI-Powered Instrument Isolation for Music Producers**

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [API](#-api-documentation)

</div>

---

## 🎯 Overview

**PureTone AI** is a next-generation audio separation application that uses advanced AI models to isolate instruments from any audio track. Built for music producers, sound engineers, and remix artists, it removes vocals, ambient sounds, and unwanted noise while preserving pristine instrumental quality.

### ✨ Key Features

- 🎚️ **AI Instrument Isolation** - Remove vocals and isolate instruments with studio-quality precision
- 🎵 **Multi-Stem Extraction** - Separate tracks into vocals, drums, bass, and other instruments
- 🧠 **Smart Noise Filter** - Automatically detect and cancel background noise
- 📈 **Real-Time Preview** - Compare original vs. isolated tracks with waveform visualization
- 💾 **Multiple Export Formats** - Export stems in WAV, MP3, or FLAC
- 🎨 **Beautiful UI** - Dark studio theme with smooth animations
- ⚡ **Fast Processing** - Optimized AI inference for quick results

---

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **WaveSurfer.js** - Audio waveform visualization
- **Framer Motion** - Smooth animations

### Backend
- **FastAPI** - High-performance Python web framework
- **Demucs v4** - State-of-the-art audio separation AI
- **PyTorch** - Deep learning framework
- **Librosa** - Audio analysis library
- **FFmpeg** - Audio processing

---

## 📦 Installation

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- **FFmpeg** (for audio processing)

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/puretone-ai.git
cd puretone-ai
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

### 3. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Install FFmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ffmpeg
```

**Windows:**
Download from [ffmpeg.org](https://ffmpeg.org/download.html)

---

## 🎮 Usage

### Start the Backend Server

```bash
cd backend
python main.py
```

The API will be available at `http://localhost:8000`

### Start the Frontend

```bash
cd frontend
npm run dev
```

The app will open at `http://localhost:5173`

### Using the Application

1. **Upload Audio** - Drag and drop or click to upload your audio file (MP3, WAV, FLAC, OGG, M4A)
2. **AI Processing** - Watch as the AI separates your track into individual stems
3. **Preview** - Listen to the isolated instruments with the built-in player
4. **Download** - Export individual stems or download all at once

---

## 🔧 Configuration

### Backend Configuration

Create a `.env` file in the `backend` directory:

```env
HOST=0.0.0.0
PORT=8000
CORS_ORIGINS=http://localhost:5173
MAX_FILE_SIZE_MB=100
DEMUCS_MODEL=htdemucs
DEMUCS_DEVICE=cpu  # Use 'cuda' for GPU acceleration
LOG_LEVEL=INFO
```

### Frontend Configuration

Update API endpoint in `frontend/src/App.jsx` if needed:

```javascript
const API_URL = 'http://localhost:8000'
```

---

## 📡 API Documentation

### Endpoints

#### `POST /api/separate`
Upload and separate audio file into stems

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (audio file)

**Response:**
```json
{
  "session_id": "uuid",
  "status": "success",
  "stems": {
    "vocals": "/path/to/vocals.wav",
    "drums": "/path/to/drums.wav",
    "bass": "/path/to/bass.wav",
    "other": "/path/to/other.wav"
  }
}
```

#### `GET /api/download/{session_id}/{stem_name}`
Download a specific stem

**Parameters:**
- `session_id`: Session identifier
- `stem_name`: Stem name (vocals, drums, bass, other)

**Response:** Audio file (WAV format)

#### `GET /api/formats`
Get supported audio formats

**Response:**
```json
{
  "formats": [".mp3", ".wav", ".flac", ".ogg", ".m4a"],
  "max_file_size_mb": 100
}
```

#### `GET /health`
Health check endpoint

**Response:**
```json
{
  "status": "healthy",
  "demucs_available": true
}
```

---

## 🎨 Features in Detail

### AI-Powered Separation

PureTone AI uses **Demucs v4**, a state-of-the-art deep learning model developed by Facebook Research. It provides:

- **4-Stem Separation**: Vocals, Drums, Bass, Other
- **High Quality**: 44.1kHz, 24-bit output
- **Fast Processing**: Optimized for CPU and GPU
- **Accurate Isolation**: Minimal artifacts and bleeding

### Waveform Visualization

Real-time audio waveform display with:
- Interactive playback controls
- Time markers and duration display
- Volume control
- Before/After comparison toggle

### Export Options

- **Format**: WAV (24-bit), MP3, FLAC
- **Sample Rate**: 44.1kHz, 48kHz
- **Bit Depth**: 16-bit, 24-bit
- **Batch Export**: Download all stems at once

---

## 🛠️ Development

### Project Structure

```
puretone-ai/
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── App.jsx       # Main app component
│   │   └── index.css     # Global styles
│   ├── package.json
│   └── vite.config.js
├── backend/              # FastAPI backend
│   ├── main.py          # API server
│   ├── requirements.txt # Python dependencies
│   └── .env.example     # Environment variables
└── README.md
```

### Build for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

---

## 🚀 Deployment

### Docker Deployment

```dockerfile
# Coming soon
```

### Cloud Deployment

- **Frontend**: Deploy to Vercel, Netlify, or AWS S3
- **Backend**: Deploy to AWS EC2, Google Cloud Run, or Heroku
- **GPU Acceleration**: Use AWS EC2 with GPU instances for faster processing

---

## 💰 Business Model

### Free Plan
- 30-second previews
- 2 free songs per month
- Standard quality (16-bit)

### Pro Plan ($4.99/month)
- Unlimited isolations
- Cloud rendering
- High quality (24-bit)
- Priority processing

### Studio Plan ($14.99/month)
- Everything in Pro
- Batch processing
- DAW plugin access
- Professional mastering tools
- API access

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Demucs** - Facebook Research for the amazing audio separation model
- **WaveSurfer.js** - For audio visualization
- **Tailwind CSS** - For the beautiful UI framework
- **FastAPI** - For the high-performance backend framework

---

## 📞 Support

- **Email**: support@puretone.ai
- **Discord**: [Join our community](https://discord.gg/puretone)
- **Twitter**: [@PureToneAI](https://twitter.com/puretoneai)

---

<div align="center">

**Made with ❤️ by the PureTone AI Team**

[Website](https://puretone.ai) • [Documentation](https://docs.puretone.ai) • [Blog](https://blog.puretone.ai)

</div>
