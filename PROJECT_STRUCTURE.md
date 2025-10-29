# 📁 PureTone AI - Project Structure

Complete overview of the project architecture and file organization.

```
puretone-ai/
│
├── frontend/                          # React Frontend Application
│   ├── public/                        # Static assets
│   ├── src/
│   │   ├── components/                # React components
│   │   │   ├── Header.jsx            # Navigation header
│   │   │   ├── UploadZone.jsx        # File upload interface
│   │   │   ├── WaveformPlayer.jsx    # Audio player with waveform
│   │   │   ├── StemControls.jsx      # Stem download controls
│   │   │   └── ProcessingModal.jsx   # AI processing modal
│   │   ├── App.jsx                   # Main application component
│   │   ├── main.jsx                  # Application entry point
│   │   └── index.css                 # Global styles with Tailwind
│   ├── index.html                    # HTML template
│   ├── package.json                  # Frontend dependencies
│   ├── vite.config.js                # Vite configuration
│   ├── tailwind.config.js            # Tailwind CSS configuration
│   └── postcss.config.js             # PostCSS configuration
│
├── backend/                           # Python FastAPI Backend
│   ├── main.py                       # FastAPI application
│   ├── requirements.txt              # Python dependencies
│   ├── .env.example                  # Environment variables template
│   ├── README.md                     # Backend documentation
│   ├── uploads/                      # Temporary upload directory
│   └── outputs/                      # Processed audio output
│
├── README.md                          # Main project documentation
├── QUICKSTART.md                      # Quick start guide
├── PROJECT_STRUCTURE.md               # This file
├── LICENSE                            # MIT License
└── .gitignore                         # Git ignore rules

```

---

## 📦 Component Breakdown

### Frontend Components

#### `App.jsx`
**Purpose:** Main application orchestrator  
**Responsibilities:**
- State management for audio files and stems
- File upload handling
- Processing simulation
- Component routing

**Key State:**
```javascript
- audioFile: Uploaded audio file
- isProcessing: Processing status
- stems: Separated audio stems
- processingProgress: Progress percentage
```

#### `Header.jsx`
**Purpose:** Application navigation and branding  
**Features:**
- Logo and branding
- Navigation links
- Sign in / Get Pro buttons
- Sticky header with glass effect

#### `UploadZone.jsx`
**Purpose:** File upload interface  
**Features:**
- Drag and drop support
- File type validation
- Visual feedback on drag
- Supported format indicators
- File size validation

**Accepted Formats:**
- MP3, WAV, FLAC, M4A, OGG
- Maximum size: 100MB

#### `WaveformPlayer.jsx`
**Purpose:** Audio playback and visualization  
**Features:**
- WaveSurfer.js integration
- Real-time waveform rendering
- Play/pause controls
- Stem selection (Original, Vocals, Drums, Bass, Other)
- Before/after comparison view
- Time display and progress

**Dependencies:**
- `wavesurfer.js`: Waveform rendering
- `framer-motion`: Animations

#### `StemControls.jsx`
**Purpose:** Stem management and download  
**Features:**
- Individual stem cards
- Download buttons for each stem
- Batch download all stems
- File format and size info
- Pro tips section

**Stem Types:**
- 🎤 Vocals
- 🥁 Drums
- 🎸 Bass
- 🎹 Other Instruments

#### `ProcessingModal.jsx`
**Purpose:** AI processing feedback  
**Features:**
- Animated progress indicator
- Processing stages visualization
- Real-time progress updates
- Backdrop blur overlay

**Processing Stages:**
1. Analyzing audio file
2. Separating vocals
3. Extracting instruments
4. Finalizing stems

---

## 🔧 Backend Architecture

### `main.py`
**Purpose:** FastAPI application server  

**Endpoints:**

#### `GET /`
Root endpoint with API info

#### `GET /health`
Health check endpoint

#### `POST /api/separate`
Separate audio into 2 stems (vocals + instrumental)

**Request:**
```
Content-Type: multipart/form-data
Body: file (audio file)
```

**Response:**
```json
{
  "status": "success",
  "stems": {
    "vocals": "path/to/vocals.wav",
    "instrumental": "path/to/instrumental.wav"
  }
}
```

#### `POST /api/separate-full`
Separate audio into 4 stems (vocals, drums, bass, other)

**Request:**
```
Content-Type: multipart/form-data
Body: file (audio file)
```

**Response:**
```json
{
  "status": "success",
  "stems": {
    "vocals": "path/to/vocals.wav",
    "drums": "path/to/drums.wav",
    "bass": "path/to/bass.wav",
    "other": "path/to/other.wav"
  }
}
```

#### `GET /api/download/{stem_type}/{filename}`
Download a specific stem file

---

## 🎨 Styling System

### Tailwind Configuration

**Custom Colors:**
```javascript
studio: {
  darker: '#0a0a0a',   // Background
  dark: '#121212',     // Cards
  medium: '#1a1a1a',   // Hover states
  light: '#2a2a2a',    // Borders
  accent: '#6366f1',   // Primary accent (Indigo)
  accentHover: '#4f46e5'
}
```

**Custom Utilities:**
- `.glass-effect`: Glass-morphism with backdrop blur
- `.gradient-text`: Gradient text effect (Indigo to Purple)

### Typography
- **Font Family:** Inter (Google Fonts)
- **Weights:** 300, 400, 500, 600, 700

---

## 🔄 Data Flow

### Upload Flow
```
User selects file
    ↓
UploadZone validates file
    ↓
App.jsx receives file
    ↓
Shows ProcessingModal
    ↓
Simulates API call to backend
    ↓
Backend processes with Demucs
    ↓
Returns stem URLs
    ↓
Updates stems state
    ↓
Shows WaveformPlayer & StemControls
```

### Processing Flow
```
Backend receives audio file
    ↓
Saves to temporary location
    ↓
Runs Demucs AI model
    ↓
Generates separated stems
    ↓
Saves stems to output directory
    ↓
Returns file paths
    ↓
Frontend downloads stems
```

---

## 🛠️ Technology Stack

### Frontend Dependencies

**Core:**
- `react`: ^18.2.0
- `react-dom`: ^18.2.0
- `vite`: ^7.1.12

**UI & Styling:**
- `tailwindcss`: ^4.0.0
- `@tailwindcss/postcss`: ^4.0.0
- `autoprefixer`: ^10.4.16
- `framer-motion`: ^11.0.0

**Audio:**
- `wavesurfer.js`: ^7.7.0

### Backend Dependencies

**Core:**
- `fastapi`: 0.104.1
- `uvicorn[standard]`: 0.24.0
- `python-multipart`: 0.0.6

**AI & Audio:**
- `demucs`: 4.0.1
- `torch`: 2.1.0
- `torchaudio`: 2.1.0
- `librosa`: 0.10.1
- `soundfile`: 0.12.1
- `pydub`: 0.25.1

**Utilities:**
- `numpy`: 1.24.3
- `python-dotenv`: 1.0.0

---

## 🔐 Security Considerations

### File Upload Security
- File type validation (whitelist)
- File size limits (100MB)
- Temporary file handling
- Automatic cleanup

### API Security
- CORS configuration
- Request validation
- Error handling
- Timeout limits

---

## 📊 Performance Optimization

### Frontend
- Code splitting with Vite
- Lazy loading components
- Optimized animations
- Efficient state management

### Backend
- Async/await for I/O operations
- Temporary file cleanup
- Stream processing for large files
- Model caching

---

## 🧪 Testing Strategy

### Frontend Testing
- Component rendering
- File upload validation
- Audio playback
- Responsive design
- Browser compatibility

### Backend Testing
- API endpoint functionality
- File processing
- Error handling
- Performance benchmarks

---

## 🚀 Build & Deployment

### Frontend Build
```bash
cd frontend
npm run build
# Output: dist/ directory
```

### Backend Deployment
```bash
cd backend
pip install -r requirements.txt
python main.py
# Or with Docker
docker build -t puretone-backend .
docker run -p 8000:8000 puretone-backend
```

---

## 📈 Future Architecture Considerations

### Scalability
- Microservices architecture
- Queue system for processing (Celery/RabbitMQ)
- CDN for static assets
- Database for user data (PostgreSQL)
- Redis for caching

### Features
- WebSocket for real-time progress
- S3 for file storage
- Authentication service (Auth0/Firebase)
- Payment integration (Stripe)
- Analytics (Google Analytics/Mixpanel)

---

## 📝 Development Guidelines

### Code Style
- ESLint for JavaScript
- Black for Python
- Prettier for formatting
- Conventional commits

### Git Workflow
- Feature branches
- Pull request reviews
- Semantic versioning
- Automated testing

---

This structure provides a solid foundation for a production-ready AI audio separation application! 🎵
