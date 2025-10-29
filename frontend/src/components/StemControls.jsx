import { useState } from 'react'

const StemControls = ({ onProcess, processedStems, selectedStem, onStemSelect, originalAudioUrl }) => {
  const [separationType, setSeparationType] = useState('4stems')

  const stems = [
    { id: 'instruments', name: 'Instruments Only', icon: '🎸', color: 'from-blue-500 to-cyan-500' },
    { id: 'drums', name: 'Drums', icon: '🥁', color: 'from-red-500 to-orange-500' },
    { id: 'bass', name: 'Bass', icon: '🎸', color: 'from-purple-500 to-pink-500' },
    { id: 'vocals', name: 'Vocals', icon: '🎤', color: 'from-green-500 to-emerald-500' },
    { id: 'other', name: 'Other', icon: '🎹', color: 'from-yellow-500 to-amber-500' },
  ]

  const handleDownload = (stemId) => {
    if (!processedStems || !processedStems[stemId]) return
    
    const link = document.createElement('a')
    link.href = processedStems[stemId]
    link.download = `puretone_${stemId}.wav`
    link.click()
  }

  const handleDownloadAll = () => {
    if (!processedStems) return
    
    Object.keys(processedStems).forEach(stemId => {
      setTimeout(() => handleDownload(stemId), 100)
    })
  }

  return (
    <div className="space-y-6">
      {/* Processing Controls */}
      {!processedStems && (
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Separation Settings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Separation Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSeparationType('2stems')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    separationType === '2stems'
                      ? 'border-studio-accent bg-studio-accent bg-opacity-10'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="font-semibold mb-1">2 Stems</div>
                  <div className="text-xs text-gray-400">Vocals + Instruments</div>
                </button>
                
                <button
                  onClick={() => setSeparationType('4stems')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    separationType === '4stems'
                      ? 'border-studio-accent bg-studio-accent bg-opacity-10'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="font-semibold mb-1">4 Stems</div>
                  <div className="text-xs text-gray-400">Vocals, Drums, Bass, Other</div>
                </button>
              </div>
            </div>
            
            <button
              onClick={() => onProcess(separationType)}
              className="btn-primary w-full text-lg"
            >
              <span className="flex items-center justify-center space-x-2">
                <span>🎵</span>
                <span>Start AI Separation</span>
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Stem Selection and Export */}
      {processedStems && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Isolated Stems</h3>
            <button
              onClick={handleDownloadAll}
              className="btn-primary"
            >
              Download All Stems
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {stems.map((stem) => (
              <div key={stem.id} className="space-y-2">
                <button
                  onClick={() => onStemSelect(stem.id)}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    selectedStem === stem.id
                      ? 'border-studio-accent bg-studio-accent bg-opacity-10'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="text-3xl mb-2">{stem.icon}</div>
                  <div className="text-sm font-semibold">{stem.name}</div>
                </button>
                
                <button
                  onClick={() => handleDownload(stem.id)}
                  className="w-full py-2 px-3 bg-studio-light hover:bg-studio-medium rounded-lg text-xs font-semibold transition-all"
                >
                  Download
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-studio-medium rounded-lg">
            <div className="flex items-center space-x-2 text-sm">
              <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-300">
                Audio separation complete! Select a stem above to preview or download individual tracks.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Info Panel */}
      <div className="card bg-gradient-to-br from-studio-accent to-purple-600 bg-opacity-10 border-studio-accent">
        <div className="flex items-start space-x-3">
          <div className="text-2xl">💡</div>
          <div>
            <h4 className="font-semibold mb-1">Pro Tip</h4>
            <p className="text-sm text-gray-300">
              For best results, use high-quality audio files (WAV or FLAC). The AI model works best with clear, well-mixed tracks.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StemControls
