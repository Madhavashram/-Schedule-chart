import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import WaveSurfer from 'wavesurfer.js'

const WaveformPlayer = ({ audioFile, stems, onReset }) => {
  const waveformRef = useRef(null)
  const wavesurferRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [showOriginal, setShowOriginal] = useState(true)

  useEffect(() => {
    if (waveformRef.current && audioFile) {
      wavesurferRef.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: '#4a5568',
        progressColor: '#6366f1',
        cursorColor: '#a5b4fc',
        barWidth: 2,
        barRadius: 3,
        cursorWidth: 2,
        height: 120,
        barGap: 2,
        responsive: true,
        normalize: true,
      })

      const url = URL.createObjectURL(audioFile)
      wavesurferRef.current.load(url)

      wavesurferRef.current.on('ready', () => {
        setDuration(wavesurferRef.current.getDuration())
        wavesurferRef.current.setVolume(volume)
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
  }, [audioFile])

  useEffect(() => {
    if (wavesurferRef.current) {
      wavesurferRef.current.setVolume(volume)
    }
  }, [volume])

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-studio-dark border border-studio-light rounded-2xl p-6"
    >
      {/* File Info */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-studio-accent to-purple-600 rounded-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{audioFile.name}</h3>
            <p className="text-sm text-gray-400">
              {(audioFile.size / 1024 / 1024).toFixed(2)} MB • {formatTime(duration)}
            </p>
          </div>
        </div>

        <button
          onClick={onReset}
          className="px-4 py-2 bg-studio-medium hover:bg-studio-light text-white rounded-lg transition-colors flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>New Track</span>
        </button>
      </div>

      {/* Toggle Original/Instrumental */}
      {stems && (
        <div className="flex items-center justify-center mb-4">
          <div className="bg-studio-medium rounded-lg p-1 flex items-center space-x-2">
            <button
              onClick={() => setShowOriginal(true)}
              className={`px-4 py-2 rounded-md transition-colors ${
                showOriginal 
                  ? 'bg-studio-accent text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Original
            </button>
            <button
              onClick={() => setShowOriginal(false)}
              className={`px-4 py-2 rounded-md transition-colors ${
                !showOriginal 
                  ? 'bg-studio-accent text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Instrumental Only
            </button>
          </div>
        </div>
      )}

      {/* Waveform */}
      <div className="bg-studio-darker rounded-xl p-4 mb-6">
        <div ref={waveformRef} className="w-full" />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlayPause}
            className="w-14 h-14 bg-studio-accent hover:bg-studio-accentHover rounded-full flex items-center justify-center transition-colors"
          >
            {isPlaying ? (
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Time Display */}
          <div className="text-sm text-gray-400 font-mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center space-x-3">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 h-2 bg-studio-medium rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${volume * 100}%, #2a2a2a ${volume * 100}%, #2a2a2a 100%)`
            }}
          />
          <span className="text-sm text-gray-400 w-10">{Math.round(volume * 100)}%</span>
        </div>
      </div>
    </motion.div>
  )
}

export default WaveformPlayer
