import { useRef, useState } from 'react'

const AudioUploader = ({ onFileUpload }) => {
  const fileInputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file && isValidAudioFile(file)) {
      onFileUpload(file)
    } else {
      alert('Please upload a valid audio file (MP3, WAV, FLAC, M4A, OGG)')
    }
  }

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
    
    const file = e.dataTransfer.files[0]
    if (file && isValidAudioFile(file)) {
      onFileUpload(file)
    } else {
      alert('Please upload a valid audio file (MP3, WAV, FLAC, M4A, OGG)')
    }
  }

  const isValidAudioFile = (file) => {
    const validTypes = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/x-m4a', 'audio/ogg']
    const validExtensions = ['.mp3', '.wav', '.flac', '.m4a', '.ogg']
    
    return validTypes.includes(file.type) || 
           validExtensions.some(ext => file.name.toLowerCase().endsWith(ext))
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div
        className={`upload-zone ${isDragging ? 'border-studio-accent bg-studio-light' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*,.mp3,.wav,.flac,.m4a,.ogg"
          onChange={handleFileChange}
          className="input-file"
        />
        
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-studio-accent bg-opacity-20 rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-studio-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
          </div>
          
          <div>
            <p className="text-xl font-semibold text-gray-100 mb-2">
              Drop your audio file here
            </p>
            <p className="text-gray-400">
              or click to browse
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-500">
            <span className="px-3 py-1 bg-studio-dark rounded-full">MP3</span>
            <span className="px-3 py-1 bg-studio-dark rounded-full">WAV</span>
            <span className="px-3 py-1 bg-studio-dark rounded-full">FLAC</span>
            <span className="px-3 py-1 bg-studio-dark rounded-full">M4A</span>
            <span className="px-3 py-1 bg-studio-dark rounded-full">OGG</span>
          </div>
          
          <p className="text-xs text-gray-600">
            Maximum file size: 100MB
          </p>
        </div>
      </div>
    </div>
  )
}

export default AudioUploader
