import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import UploadZone from './components/UploadZone'
import WaveformPlayer from './components/WaveformPlayer'
import StemControls from './components/StemControls'
import ProcessingModal from './components/ProcessingModal'

function App() {
  const [audioFile, setAudioFile] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [stems, setStems] = useState(null)
  const [processingProgress, setProcessingProgress] = useState(0)

  const handleFileUpload = async (file) => {
    setAudioFile(file)
    setIsProcessing(true)
    setProcessingProgress(0)

    // Simulate AI processing with progress
    const progressInterval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval)
          return 95
        }
        return prev + 5
      })
    }, 300)

    // Simulate API call to backend
    setTimeout(() => {
      clearInterval(progressInterval)
      setProcessingProgress(100)
      
      // Mock stems data
      setStems({
        vocals: { url: URL.createObjectURL(file), name: 'Vocals' },
        drums: { url: URL.createObjectURL(file), name: 'Drums' },
        bass: { url: URL.createObjectURL(file), name: 'Bass' },
        other: { url: URL.createObjectURL(file), name: 'Other Instruments' },
        original: { url: URL.createObjectURL(file), name: 'Original' }
      })
      
      setTimeout(() => {
        setIsProcessing(false)
      }, 500)
    }, 3000)
  }

  const handleReset = () => {
    setAudioFile(null)
    setStems(null)
    setProcessingProgress(0)
  }

  return (
    <div className="min-h-screen bg-studio-darker">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <AnimatePresence mode="wait">
          {!audioFile ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-12">
                <h1 className="text-5xl font-bold mb-4 gradient-text">
                  PureTone AI
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Advanced AI-powered instrument isolation for music producers.
                  Upload your track and let our AI separate vocals, drums, bass, and instruments.
                </p>
              </div>
              
              <UploadZone onFileUpload={handleFileUpload} />
              
              <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <FeatureCard
                  title="AI Separation"
                  description="State-of-the-art deep learning models for pristine audio isolation"
                />
                <FeatureCard
                  title="Multi-Stem Export"
                  description="Extract vocals, drums, bass, and instruments as separate files"
                />
                <FeatureCard
                  title="Studio Quality"
                  description="Professional-grade output for remixing and production"
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="player"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6 flex justify-between items-center">
                <h2 className="text-3xl font-bold gradient-text">
                  Audio Workspace
                </h2>
                <button
                  onClick={handleReset}
                  className="px-6 py-2 bg-studio-light hover:bg-studio-medium rounded-lg transition-colors"
                >
                  Upload New Track
                </button>
              </div>
              
              {stems && <WaveformPlayer stems={stems} />}
              {stems && <StemControls stems={stems} />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <ProcessingModal 
        isOpen={isProcessing} 
        progress={processingProgress}
      />
    </div>
  )
}

function FeatureCard({ title, description }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-effect rounded-xl p-6 text-center"
    >
      <h3 className="text-xl font-semibold mb-2 text-studio-accent">
        {title}
      </h3>
      <p className="text-gray-400 text-sm">
        {description}
      </p>
    </motion.div>
  )
}

export default App
