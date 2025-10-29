import { motion } from 'framer-motion'

export default function StemControls({ stems }) {
  const handleDownload = (stemKey) => {
    const stem = stems[stemKey]
    const link = document.createElement('a')
    link.href = stem.url
    link.download = `puretone_${stemKey}.wav`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDownloadAll = () => {
    Object.keys(stems).forEach((key) => {
      if (key !== 'original') {
        setTimeout(() => handleDownload(key), 100)
      }
    })
  }

  const stemCards = [
    { 
      key: 'vocals', 
      label: 'Vocals', 
      icon: '🎤',
      color: 'from-blue-600 to-blue-800',
      description: 'Isolated vocal track'
    },
    { 
      key: 'drums', 
      label: 'Drums', 
      icon: '🥁',
      color: 'from-red-600 to-red-800',
      description: 'Percussion and drums'
    },
    { 
      key: 'bass', 
      label: 'Bass', 
      icon: '🎸',
      color: 'from-green-600 to-green-800',
      description: 'Bass frequencies'
    },
    { 
      key: 'other', 
      label: 'Instruments', 
      icon: '🎹',
      color: 'from-purple-600 to-purple-800',
      description: 'Other instruments'
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-effect rounded-2xl p-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Extracted Stems</h3>
        <button
          onClick={handleDownloadAll}
          className="px-6 py-3 bg-gradient-to-r from-studio-accent to-purple-600 hover:from-studio-accentHover hover:to-purple-700 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Download All Stems
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stemCards.map((stem, index) => (
          <motion.div
            key={stem.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-studio-dark rounded-xl p-6 border border-studio-light hover:border-studio-accent/50 transition-all"
          >
            <div className={`w-16 h-16 bg-gradient-to-br ${stem.color} rounded-xl flex items-center justify-center text-3xl mb-4 shadow-lg`}>
              {stem.icon}
            </div>
            
            <h4 className="text-lg font-semibold mb-1">{stem.label}</h4>
            <p className="text-sm text-gray-400 mb-4">{stem.description}</p>
            
            <div className="space-y-2">
              <button
                onClick={() => handleDownload(stem.key)}
                className="w-full px-4 py-2 bg-studio-light hover:bg-studio-medium rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download</span>
              </button>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>WAV • 44.1kHz</span>
                <span>~12 MB</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-studio-darker rounded-xl border border-studio-light">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-studio-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-studio-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Pro Tip</h4>
            <p className="text-sm text-gray-400">
              For best results, use high-quality source files (WAV or FLAC). 
              The AI model works best with studio recordings and may have reduced accuracy with live recordings or low-quality MP3s.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
