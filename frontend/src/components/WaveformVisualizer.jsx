import { useEffect, useRef, useState } from 'react'
import WaveSurfer from 'wavesurfer.js'

const WaveformVisualizer = ({ audioUrl, isOriginal }) => {
  const waveformRef = useRef(null)
  const wavesurferRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    if (!waveformRef.current || !audioUrl) return

    // Initialize WaveSurfer
    wavesurferRef.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: isOriginal ? '#4a5568' : '#6366f1',
      progressColor: isOriginal ? '#718096' : '#4f46e5',
      cursorColor: '#a855f7',
      barWidth: 2,
      barRadius: 3,
      cursorWidth: 2,
      height: 120,
      barGap: 2,
      responsive: true,
      normalize: true,
    })

    wavesurferRef.current.load(audioUrl)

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
  }, [audioUrl, isOriginal])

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
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={togglePlayPause}
            className="w-12 h-12 bg-studio-accent hover:bg-studio-accentHover rounded-full flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-xl"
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
          
          <div>
            <p className="text-sm font-semibold text-gray-100">
              {isOriginal ? 'Original Audio' : 'Processed Audio'}
            </p>
            <p className="text-xs text-gray-500">
              {formatTime(currentTime)} / {formatTime(duration)}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {!isOriginal && (
            <span className="px-3 py-1 bg-green-500 bg-opacity-20 text-green-400 text-xs font-semibold rounded-full">
              Processed
            </span>
          )}
        </div>
      </div>
      
      <div ref={waveformRef} className="waveform-container" />
      
      <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
        <span>Waveform Visualization</span>
        <span>Drag to seek</span>
      </div>
    </div>
  )
}

export default WaveformVisualizer
