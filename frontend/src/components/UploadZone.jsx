import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

const UploadZone = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileSelect = (e) => {
    const files = e.target.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = (file) => {
    const validTypes = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/mp3', 'audio/ogg']
    const validExtensions = ['.mp3', '.wav', '.flac', '.ogg', '.m4a']
    
    const isValidType = validTypes.includes(file.type) || 
                       validExtensions.some(ext => file.name.toLowerCase().endsWith(ext))
    
    if (isValidType) {
      onFileUpload(file)
    } else {
      alert('Please upload a valid audio file (MP3, WAV, FLAC, OGG, M4A)')
    }
  }

  return (
    <div className="max-w-4xl mx-auto mt-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-white mb-4">
          Isolate Instruments with AI
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Upload your audio track and let our advanced AI separate vocals, drums, bass, and other instruments with studio-quality precision.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300
          ${isDragging 
            ? 'border-studio-accent bg-studio-accent/10 scale-105' 
            : 'border-studio-light bg-studio-dark hover:border-studio-accent/50 hover:bg-studio-medium'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*,.mp3,.wav,.flac,.ogg,.m4a"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="text-center">
          <motion.div
            animate={{ 
              scale: isDragging ? 1.1 : 1,
              rotate: isDragging ? 5 : 0
            }}
            className="inline-block mb-6"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-studio-accent to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
          </motion.div>

          <h3 className="text-2xl font-semibold text-white mb-3">
            {isDragging ? 'Drop your audio file here' : 'Upload Audio File'}
          </h3>
          
          <p className="text-gray-400 mb-6">
            Drag and drop your file or click to browse
          </p>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-8 py-3 bg-studio-accent hover:bg-studio-accentHover text-white font-medium rounded-lg transition-colors inline-flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
            <span>Choose File</span>
          </button>

          <p className="text-sm text-gray-500 mt-6">
            Supported formats: MP3, WAV, FLAC, OGG, M4A • Max size: 100MB
          </p>
        </div>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
      >
        {[
          {
            icon: (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            ),
            title: 'AI-Powered Separation',
            description: 'State-of-the-art deep learning models for pristine audio isolation'
          },
          {
            icon: (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            ),
            title: 'Lightning Fast',
            description: 'Process your tracks in seconds with optimized AI inference'
          },
          {
            icon: (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            ),
            title: 'Studio Quality',
            description: 'Professional-grade output suitable for production use'
          }
        ].map((feature, index) => (
          <div
            key={index}
            className="bg-studio-dark border border-studio-light rounded-xl p-6 hover:border-studio-accent/50 transition-colors"
          >
            <div className="w-12 h-12 bg-studio-accent/20 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-studio-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {feature.icon}
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default UploadZone
