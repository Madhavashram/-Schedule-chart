import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import WaveSurfer from 'wavesurfer.js'

export default function WaveformPlayer({ stems }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [selectedStem, setSelectedStem] = useState('original')
  const [showComparison, setShowComparison] = useState(false)
  
  const waveformRef = useRef(null)
  const wavesurferRef = useRef(null)

  useEffect(() => {
    if (waveformRef.current && stems) {
      wavesurferRef.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: '#4a5568',
        progressColor: '#6366f1',
        cursorColor: '#a855f7',
        barWidth: 2,
        barRadius: 3,
        cursorWidth: 2,
        height: 120,
        barGap: 2,
        responsive: true,
        normalize: true,
      })

      wavesurferRef.current.load(stems[selectedStem].url)

      wavesurferRef.current.on('ready', () => {
        setDuration(wavesurferRef.current.getDuration())
      })

      wavesurferRef.current.on('audioprocess', () => {
        setCurrentTime(wavesurferRef.current.getCurrentTime())
      })

      wavesurferRef.current.on('finish', () => {
        setIsPlaying(false)
      })

      return () => {
        if (wavesurferRef.current) {
          wavesurferRef.current.destroy()
        }
      }
    }
  }, [stems, selectedStem])

  const togglePlayPause = () => {
    if (wavesurferRef.current) {
      wavesurferRef.current.playPause()
      setIsPlaying(!isPlaying)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const stemOptions = [
    { key: 'original', label: 'Original', color: 'bg-gray-600' },
    { key: 'vocals', label: 'Vocals Only', color: 'bg-blue-600' },
    { key: 'drums', label: 'Drums Only', color: 'bg-red-600' },
    { key: 'bass', label: 'Bass Only', color: 'bg-green-600' },
    { key: 'other', label: 'Instruments', color: 'bg-purple-600' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-effect rounded-2xl p-8 mb-6"
    >
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Waveform Player</h3>
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="px-4 py-2 bg-studio-light hover:bg-studio-medium rounded-lg text-sm transition-colors"
          >
            {showComparison ? 'Hide' : 'Show'} Comparison
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {stemOptions.map((option) => (
            <button
              key={option.key}
              onClick={() => setSelectedStem(option.key)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${selectedStem === option.key
                  ? `${option.color} text-white shadow-lg scale-105`
                  : 'bg-studio-light text-gray-300 hover:bg-studio-medium'
                }
              `}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-studio-darker rounded-xl p-6 mb-4">
        <div ref={waveformRef} className="mb-4" />
        
        <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="flex items-center justify-center space-x-4">
          <button className="p-3 bg-studio-light hover:bg-studio-medium rounded-full transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
            </svg>
          </button>
          
          <button
            onClick={togglePlayPause}
            className="p-5 bg-gradient-to-br from-studio-accent to-purple-600 hover:from-studio-accentHover hover:to-purple-700 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {isPlaying ? (
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
          
          <button className="p-3 bg-studio-light hover:bg-studio-medium rounded-full transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 18h2V6h-2zm-3.5-6L4 6v12z"/>
            </svg>
          </button>
        </div>
      </div>

      {showComparison && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="grid grid-cols-2 gap-4 pt-4 border-t border-studio-light"
        >
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-2">Original Mix</p>
            <div className="h-16 bg-studio-darker rounded-lg flex items-center justify-center">
              <div className="flex space-x-1">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-gray-600 rounded-full"
                    style={{ height: `${Math.random() * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-2">Isolated Track</p>
            <div className="h-16 bg-studio-darker rounded-lg flex items-center justify-center">
              <div className="flex space-x-1">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-studio-accent rounded-full"
                    style={{ height: `${Math.random() * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
