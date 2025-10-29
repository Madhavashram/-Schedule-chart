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

    // Simulate API call to backend
    setTimeout(() => {
      clearInterval(progressInterval)
      setProcessingProgress(100)
      
      // Mock stems data
      setStems({
        vocals: URL.createObjectURL(file),
        drums: URL.createObjectURL(file),
        bass: URL.createObjectURL(file),
        other: URL.createObjectURL(file),
        instrumental: URL.createObjectURL(file)
      })
      
      setTimeout(() => {
        setIsProcessing(false)
      }, 500)
    }, 5000)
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
              <UploadZone onFileUpload={handleFileUpload} />
            </motion.div>
          ) : (
            <motion.div
              key="player"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <WaveformPlayer 
                audioFile={audioFile} 
                stems={stems}
                onReset={handleReset}
              />
              
              {stems && (
                <StemControls stems={stems} originalFile={audioFile} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <ProcessingModal 
        isOpen={isProcessing} 
        progress={processingProgress}
      />

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-studio-dark/80 backdrop-blur-sm border-t border-studio-light py-4">
        <div className="container mx-auto px-4 text-center text-sm text-gray-400">
          <p>PureTone AI • Powered by Advanced AI Audio Separation</p>
        </div>
      </footer>
    </div>
  )
}

export default App
