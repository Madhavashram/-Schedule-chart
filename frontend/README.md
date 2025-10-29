# PureTone AI Frontend

React frontend for the PureTone AI instrument isolation app.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:8000)

## Technologies

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **WaveSurfer.js** - Audio visualization
- **Framer Motion** - Animations
- **Axios** - HTTP client

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx
│   ├── UploadZone.jsx
│   ├── WaveformPlayer.jsx
│   ├── StemControls.jsx
│   └── ProcessingModal.jsx
├── utils/              # Utility functions
│   └── api.js         # API client
├── App.jsx            # Main app component
├── index.css          # Global styles
└── main.jsx           # Entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
