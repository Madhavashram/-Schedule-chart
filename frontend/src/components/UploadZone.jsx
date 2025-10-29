import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

export default function UploadZone({ onFileUpload }) {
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

  const handleFileInput = (e) => {
    const files = e.target.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = (file) => {
    const validTypes = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/mp3', 'audio/x-wav']
    const validExtensions = ['.mp3', '.wav', '.flac']
    
    const isValidType = validTypes.includes(file.type) || 
                       validExtensions.some(ext => file.name.toLowerCase().endsWith(ext))
    
    if (isValidType) {
      onFileUpload(file)
    } else {
      alert('Please upload a valid audio file (MP3, WAV, or FLAC)')
    }
  }

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="max-w-3xl mx-auto"
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
          transition-all duration-300 ease-in-out
          ${isDragging 
            ? 'border-studio-accent bg-studio-accent/10 scale-105' 
            : 'border-studio-light hover:border-studio-accent/50 bg-studio-dark'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*,.mp3,.wav,.flac"
          onChange={handleFileInput}
          className="hidden"
        />
        
        <motion.div
          animate={{ y: isDragging ? -10 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-studio-accent to-purple-600 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-semibold mb-2">
            {isDragging ? 'Drop your audio file here' : 'Upload Audio File'}
          </h3>
          
          <p className="text-gray-400 mb-6">
            Drag and drop or click to browse
          </p>
          
          <div className="flex justify-center space-x-4 text-sm text-gray-500">
            <span className="px-3 py-1 bg-studio-medium rounded-full">MP3</span>
            <span className="px-3 py-1 bg-studio-medium rounded-full">WAV</span>
            <span className="px-3 py-1 bg-studio-medium rounded-full">FLAC</span>
          </div>
          
          <p className="text-xs text-gray-600 mt-6">
            Maximum file size: 100MB
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
