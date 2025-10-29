# 🎵 PureTone AI - Instrument Isolation App

**AI-Powered Audio Separation for Music Producers**

PureTone AI is a next-generation application that uses advanced AI models to isolate instruments from audio tracks, removing vocals, noise, and unwanted sounds. Perfect for music producers, sound engineers, and remix artists.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 🌟 Features

### Core Capabilities
- 🎚️ **AI Instrument Isolation** - Remove vocals and keep only instrumental elements
- 🎵 **Multi-Stem Extraction** - Separate tracks into drums, bass, vocals, and other instruments
- 🧠 **Smart Noise Filter** - Detect and cancel background sounds
- 📈 **Real-Time Preview** - Compare original vs. isolated tracks with waveform visualization
- 💾 **Multiple Export Formats** - Download stems in WAV, MP3, or FLAC
- 🎨 **Beautiful UI** - Dark studio theme with smooth animations

### Technical Features
- State-of-the-art Demucs v4 AI model
- GPU acceleration support (CUDA)
- Batch processing capabilities
- RESTful API for integration
- Responsive design (mobile & desktop)

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ (for frontend)
- **Python** 3.9+ (for backend)
- **FFmpeg** (for audio processing)

### Installation

#### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

#### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8000`

---

## 📁 Project Structure

```
puretone-ai/
├── frontend/                 # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/      # UI components
│   │   │   ├── Header.jsx
│   │   │   ├── AudioUploader.jsx
│   │   │   ├── WaveformVisualizer.jsx
│   │   │   ├── StemControls.jsx
│   │   │   └── ProcessingStatus.jsx
│   │   ├── App.jsx          # Main application
│   │   └── index.css        # Tailwind styles
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # Python + FastAPI
│   ├── main.py              # API server
│   ├── services/
│   │   └── audio_separator.py  # Demucs integration
│   ├── requirements.txt
│   └── .env.example
│
└── README.md
```

---

## 🎯 Usage

### Web Interface

1. **Upload Audio File**
   - Drag and drop or click to browse
   - Supported formats: MP3, WAV, FLAC, M4A, OGG
   - Maximum file size: 100MB

2. **Choose Separation Type**
   - **2 Stems**: Vocals + Instruments
   - **4 Stems**: Vocals, Drums, Bass, Other

3. **Process Audio**
   - Click "Start AI Separation"
   - Wait for processing (typically 30-60 seconds)

4. **Preview & Download**
   - Listen to individual stems
   - Compare with original audio
   - Download stems individually or all at once

### API Usage

#### Separate Audio
```bash
curl -X POST "http://localhost:8000/api/separate" \
  -F "file=@song.mp3" \
  -F "separation_type=4stems"
```

#### Download Stem
```bash
curl -X GET "http://localhost:8000/api/download/{job_id}/drums" \
  --output drums.wav
```

#### List Available Models
```bash
curl -X GET "http://localhost:8000/api/models"
```

---

## 🛠️ Technology Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS | Styling |
| WaveSurfer.js | Waveform visualization |
| Axios | HTTP client |

### Backend
| Technology | Purpose |
|------------|---------|
| FastAPI | Web framework |
| Demucs v4 | AI separation model |
| PyTorch | Deep learning |
| Librosa | Audio analysis |
| FFmpeg | Audio processing |

---

## 🧠 AI Models

PureTone AI uses **Demucs v4** (Hybrid Transformer Demucs), a state-of-the-art source separation model:

- **htdemucs**: High-quality 4-stem separation
- **htdemucs_ft**: Fine-tuned version with improved quality
- **htdemucs_6s**: 6-stem separation (includes piano & guitar)

### Model Performance
- **Quality**: Professional-grade separation
- **Speed**: ~30-60 seconds per 3-minute song (CPU)
- **GPU Acceleration**: 5-10x faster with CUDA

---

## 📊 API Endpoints

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information |
| GET | `/health` | Health check |
| POST | `/api/separate` | Separate audio into stems |
| GET | `/api/download/{job_id}/{stem}` | Download specific stem |
| DELETE | `/api/cleanup/{job_id}` | Clean up job files |
| GET | `/api/models` | List available models |

---

## 🎨 UI Components

### AudioUploader
- Drag-and-drop file upload
- File type validation
- Visual feedback

### WaveformVisualizer
- Real-time waveform display
- Playback controls
- Progress tracking

### StemControls
- Separation settings
- Stem selection
- Download options

### ProcessingStatus
- Progress bar
- Stage indicators
- Processing animation

---

## 🔧 Configuration

### Backend Configuration (.env)
```env
HOST=0.0.0.0
PORT=8000
DEFAULT_MODEL=htdemucs
DEVICE=cpu  # or cuda
MAX_UPLOAD_SIZE=104857600
```

### Frontend Configuration
Edit `frontend/src/App.jsx` to change API endpoint:
```javascript
const API_URL = 'http://localhost:8000'
```

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Docker)
```dockerfile
FROM python:3.9
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## 💰 Business Model

### Free Plan
- 30-second previews
- 2 free songs per month
- Standard quality

### Pro Plan ($4.99/month)
- Unlimited isolations
- Cloud rendering
- High quality
- Priority processing

### Studio Plan ($14.99/month)
- Everything in Pro
- Batch processing
- DAW plugin access
- Professional mastering tools

---

## 🔮 Future Enhancements

- [ ] Real-time microphone isolation
- [ ] AI EQ assistant
- [ ] Collaboration tools
- [ ] VST/AU plugin
- [ ] Mobile apps (iOS/Android)
- [ ] 6-stem separation (piano, guitar)
- [ ] Custom model training
- [ ] Batch processing UI

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **Demucs** - Facebook Research for the amazing AI model
- **WaveSurfer.js** - For audio visualization
- **FastAPI** - For the excellent web framework
- **Tailwind CSS** - For beautiful styling

---

## 📧 Contact

For questions, feedback, or support:
- Email: support@puretone.ai
- Website: https://puretone.ai
- Twitter: @PureToneAI

---

## ⚠️ Important Notes

### System Requirements
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: 2GB for models + space for audio files
- **CPU**: Multi-core processor recommended
- **GPU**: Optional but highly recommended for faster processing

### Audio Quality Tips
- Use high-quality source files (WAV or FLAC preferred)
- Avoid heavily compressed MP3s
- Best results with well-mixed tracks
- Minimum recommended bitrate: 192kbps

### Performance Optimization
- Enable GPU acceleration for 5-10x speed improvement
- Use smaller models for faster processing
- Process files in batches during off-peak hours
- Clean up old jobs regularly to save storage

---

**Built with ❤️ for music producers worldwide**

🎵 **PureTone AI** - Separate. Create. Inspire.
