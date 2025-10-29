import { useState } from 'react'
import AudioUploader from './components/AudioUploader'
import WaveformVisualizer from './components/WaveformVisualizer'
import StemControls from './components/StemControls'
import ProcessingStatus from './components/ProcessingStatus'
import Header from './components/Header'
import './index.css'

function App() {
  const [audioFile, setAudioFile] = useState(null)
  const [originalAudioUrl, setOriginalAudioUrl] = useState(null)
  const [processedStems, setProcessedStems] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [selectedStem, setSelectedStem] = useState('instruments')

  const handleFileUpload = (file) => {
    setAudioFile(file)
    setOriginalAudioUrl(URL.createObjectURL(file))
    setProcessedStems(null)
    setSelectedStem('instruments')
  }

  const handleProcessAudio = async (separationType) => {
    if (!audioFile) return

    setIsProcessing(true)
    setProcessingProgress(0)

    // Simulate processing progress
    const progressInterval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + 10
      })
    }, 500)

    try {
      const formData = new FormData()
      formData.append('file', audioFile)
      formData.append('separation_type', separationType)

      // In production, this would call the FastAPI backend
      // const response = await axios.post('http://localhost:8000/api/separate', formData)
      
      // For demo purposes, simulate processing
      await new Promise(resolve => setTimeout(resolve, 5000))
      
      clearInterval(progressInterval)
      setProcessingProgress(100)

      // Simulate processed stems (in production, these would come from the backend)
      const mockStems = {
        instruments: originalAudioUrl,
        drums: originalAudioUrl,
        bass: originalAudioUrl,
        vocals: originalAudioUrl,
        other: originalAudioUrl
      }
      
      setProcessedStems(mockStems)
      setIsProcessing(false)
      
    } catch (error) {
      console.error('Processing error:', error)
      clearInterval(progressInterval)
      setIsProcessing(false)
      alert('Error processing audio. Please try again.')
    }
  }

  const handleReset = () => {
    setAudioFile(null)
    setOriginalAudioUrl(null)
    setProcessedStems(null)
    setIsProcessing(false)
    setProcessingProgress(0)
    setSelectedStem('instruments')
  }

  return (
    <div className="min-h-screen bg-studio-darker">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Hero Section */}
        {!audioFile && !isProcessing && (
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-studio-accent to-purple-500 bg-clip-text text-transparent">
              AI-Powered Instrument Isolation
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Separate vocals, drums, bass, and other instruments from any audio track using advanced AI technology
            </p>
          </div>
        )}

        {/* Upload Section */}
        {!audioFile && !isProcessing && (
          <AudioUploader onFileUpload={handleFileUpload} />
        )}

        {/* Processing Status */}
        {isProcessing && (
          <ProcessingStatus progress={processingProgress} />
        )}

        {/* Waveform and Controls */}
        {audioFile && !isProcessing && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-100">
                {audioFile.name}
              </h3>
              <button
                onClick={handleReset}
                className="btn-secondary"
              >
                Upload New File
              </button>
            </div>

            <WaveformVisualizer
              audioUrl={processedStems ? processedStems[selectedStem] : originalAudioUrl}
              isOriginal={!processedStems}
            />

            <StemControls
              onProcess={handleProcessAudio}
              processedStems={processedStems}
              selectedStem={selectedStem}
              onStemSelect={setSelectedStem}
              originalAudioUrl={originalAudioUrl}
            />
          </div>
        )}

        {/* Features Section */}
        {!audioFile && !isProcessing && (
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl mb-4">🎚️</div>
              <h3 className="text-xl font-bold mb-2">AI Separation</h3>
              <p className="text-gray-400">
                Advanced deep learning models isolate instruments with precision
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="text-xl font-bold mb-2">Multi-Stem Export</h3>
              <p className="text-gray-400">
                Extract drums, bass, vocals, and other instruments separately
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Real-Time Preview</h3>
              <p className="text-gray-400">
                Listen and compare original vs isolated tracks instantly
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-800 text-center text-gray-500">
        <p>PureTone AI © 2025 - Professional Audio Separation for Music Producers</p>
      </footer>
    </div>
  )
}

export default App
