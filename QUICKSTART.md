# 🚀 Quick Start Guide - PureTone AI

Get PureTone AI up and running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:

- ✅ **Node.js 18+** - Check with `node --version`
- ✅ **Python 3.9+** - Check with `python --version` or `python3 --version`
- ✅ **FFmpeg** - Check with `ffmpeg -version`

### Install Missing Prerequisites

**FFmpeg (Required for audio processing):**

```bash
# Ubuntu/Debian
sudo apt update && sudo apt install ffmpeg

# macOS
brew install ffmpeg

# Windows
# Download from https://ffmpeg.org/download.html
```

---

## Step 1: Install Dependencies

### Frontend
```bash
cd frontend
npm install
```

### Backend
```bash
cd backend
pip install -r requirements.txt
```

**Note:** Backend installation may take 5-10 minutes as it downloads PyTorch and Demucs models.

---

## Step 2: Start the Application

You'll need **two terminal windows**.

### Terminal 1 - Start Backend API

```bash
cd backend
python main.py
```

You should see:
```
INFO:     Started server process
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Terminal 2 - Start Frontend

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

---

## Step 3: Open the App

Open your browser and navigate to:
```
http://localhost:5173
```

---

## Step 4: Test the App

1. **Upload an audio file**
   - Drag and drop or click to browse
   - Supported: MP3, WAV, FLAC (max 100MB)

2. **Wait for AI processing**
   - Progress bar will show separation status
   - Takes ~30-60 seconds for a 3-minute song

3. **Preview and download**
   - Use the waveform player to preview stems
   - Download individual stems or all at once

---

## 🎯 Quick Test with Sample Audio

Don't have an audio file? Use these free resources:

- [Free Music Archive](https://freemusicarchive.org/)
- [YouTube Audio Library](https://www.youtube.com/audiolibrary)
- [Bensound](https://www.bensound.com/)

---

## 🐛 Troubleshooting

### Backend won't start

**Error: "FFmpeg not found"**
```bash
# Install FFmpeg (see Prerequisites section)
```

**Error: "No module named 'demucs'"**
```bash
cd backend
pip install -r requirements.txt
```

### Frontend won't start

**Error: "Cannot find module"**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Processing fails

**Error: "Processing timeout"**
- File may be too large (max 100MB)
- Try a shorter audio file first

**Error: "Out of memory"**
- Close other applications
- Try a shorter audio file
- Consider using a machine with more RAM

---

## 🎨 What You Should See

### Home Screen
- Dark studio-themed interface
- Large upload zone with drag-and-drop
- Feature cards showing capabilities

### Processing Screen
- Animated progress modal
- Real-time status updates
- Processing stages visualization

### Results Screen
- Interactive waveform player
- Stem selection buttons (Original, Vocals, Drums, Bass, Instruments)
- Download controls for each stem
- Before/after comparison view

---

## 🚀 Next Steps

1. **Explore the API**
   - Visit `http://localhost:8000/docs` for interactive API documentation

2. **Customize the UI**
   - Edit `frontend/src/components/` to modify the interface
   - Adjust colors in `frontend/tailwind.config.js`

3. **Configure the Backend**
   - Copy `backend/.env.example` to `backend/.env`
   - Adjust settings like model type, device (CPU/GPU), etc.

4. **Deploy to Production**
   - See [README.md](README.md#-deployment) for deployment instructions

---

## 📚 Additional Resources

- [Full Documentation](README.md)
- [API Reference](README.md#-api-documentation)
- [Backend README](backend/README.md)
- [Tech Stack Details](README.md#-tech-stack)

---

## 💬 Need Help?

If you encounter any issues:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the terminal output for error messages
3. Ensure all prerequisites are installed correctly
4. Try with a different audio file

---

## ✅ Success Checklist

- [ ] FFmpeg installed and working
- [ ] Backend running on port 8000
- [ ] Frontend running on port 5173
- [ ] Can access the app in browser
- [ ] Successfully uploaded and processed a test file
- [ ] Can preview and download stems

---

**Congratulations! 🎉 You're now ready to use PureTone AI!**

Happy music production! 🎵
