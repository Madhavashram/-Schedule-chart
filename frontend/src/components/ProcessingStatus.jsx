const ProcessingStatus = ({ progress }) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="card text-center">
        <div className="mb-6">
          <div className="inline-block w-20 h-20 bg-gradient-to-br from-studio-accent to-purple-500 rounded-full flex items-center justify-center processing-animation">
            <span className="text-4xl">🎵</span>
          </div>
        </div>
        
        <h3 className="text-2xl font-bold mb-2">Processing Your Audio</h3>
        <p className="text-gray-400 mb-6">
          Our AI is separating the stems. This may take a few moments...
        </p>
        
        <div className="space-y-3">
          <div className="w-full bg-studio-medium rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-studio-accent to-purple-500 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="flex justify-between text-sm text-gray-500">
            <span>Progress</span>
            <span className="font-semibold text-studio-accent">{progress}%</span>
          </div>
        </div>
        
        <div className="mt-8 grid grid-cols-4 gap-4 text-xs">
          <div className={`p-3 rounded-lg ${progress >= 25 ? 'bg-green-500 bg-opacity-20 text-green-400' : 'bg-studio-medium text-gray-500'}`}>
            <div className="font-semibold mb-1">Loading</div>
            <div>✓</div>
          </div>
          <div className={`p-3 rounded-lg ${progress >= 50 ? 'bg-green-500 bg-opacity-20 text-green-400' : 'bg-studio-medium text-gray-500'}`}>
            <div className="font-semibold mb-1">Analyzing</div>
            <div>{progress >= 50 ? '✓' : '...'}</div>
          </div>
          <div className={`p-3 rounded-lg ${progress >= 75 ? 'bg-green-500 bg-opacity-20 text-green-400' : 'bg-studio-medium text-gray-500'}`}>
            <div className="font-semibold mb-1">Separating</div>
            <div>{progress >= 75 ? '✓' : '...'}</div>
          </div>
          <div className={`p-3 rounded-lg ${progress >= 100 ? 'bg-green-500 bg-opacity-20 text-green-400' : 'bg-studio-medium text-gray-500'}`}>
            <div className="font-semibold mb-1">Finalizing</div>
            <div>{progress >= 100 ? '✓' : '...'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProcessingStatus
