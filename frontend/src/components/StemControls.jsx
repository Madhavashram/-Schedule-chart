import { useState } from 'react'
import { motion } from 'framer-motion'

const StemControls = ({ stems, originalFile }) => {
  const [activeStem, setActiveStem] = useState(null)

  const stemData = [
    {
      id: 'vocals',
      name: 'Vocals',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      ),
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-500/20',
      borderColor: 'border-pink-500/50',
    },
    {
      id: 'drums',
      name: 'Drums',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      ),
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-500/20',
      borderColor: 'border-orange-500/50',
    },
    {
      id: 'bass',
      name: 'Bass',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      ),
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/50',
    },
    {
      id: 'other',
      name: 'Other Instruments',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      ),
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-500/50',
    },
    {
      id: 'instrumental',
      name: 'Full Instrumental',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      ),
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/50',
    },
  ]

  const handleDownload = (stemId, stemName) => {
    const link = document.createElement('a')
    link.href = stems[stemId]
    link.download = `${originalFile.name.split('.')[0]}_${stemName.toLowerCase().replace(' ', '_')}.wav`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDownloadAll = () => {
    stemData.forEach((stem) => {
      setTimeout(() => {
        handleDownload(stem.id, stem.name)
      }, 100)
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-studio-dark border border-studio-light rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1">Isolated Stems</h3>
          <p className="text-gray-400">Download individual tracks or all at once</p>
        </div>
        <button
          onClick={handleDownloadAll}
          className="px-6 py-3 bg-studio-accent hover:bg-studio-accentHover text-white font-medium rounded-lg transition-colors flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Download All</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stemData.map((stem, index) => (
          <motion.div
            key={stem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            onMouseEnter={() => setActiveStem(stem.id)}
            onMouseLeave={() => setActiveStem(null)}
            className={`
              relative bg-studio-medium border rounded-xl p-5 transition-all duration-300
              ${activeStem === stem.id ? `${stem.borderColor} shadow-lg scale-105` : 'border-studio-light'}
            `}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${stem.color} rounded-lg flex items-center justify-center`}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {stem.icon}
                </svg>
              </div>
              {activeStem === stem.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex space-x-2"
                >
                  <button
                    onClick={() => handleDownload(stem.id, stem.name)}
                    className="p-2 bg-studio-accent hover:bg-studio-accentHover rounded-lg transition-colors"
                    title="Download"
                  >
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </motion.div>
              )}
            </div>

            <h4 className="text-lg font-semibold text-white mb-1">{stem.name}</h4>
            <p className="text-sm text-gray-400 mb-4">Isolated track ready</p>

            {/* Waveform Visualization Placeholder */}
            <div className="flex items-end space-x-1 h-12">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ 
                    height: `${Math.random() * 100}%`,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.05 * i,
                    repeat: Infinity,
                    repeatType: "reverse",
                    repeatDelay: 1
                  }}
                  className={`flex-1 bg-gradient-to-t ${stem.color} rounded-sm opacity-50`}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Export Options */}
      <div className="mt-6 p-4 bg-studio-medium rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <p className="text-sm font-medium text-white">Export Format</p>
              <p className="text-xs text-gray-400">High-quality WAV (24-bit, 44.1kHz)</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-studio-light hover:bg-studio-accent/20 text-gray-300 hover:text-white rounded-lg transition-colors text-sm">
            Change Format
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default StemControls
