const Header = () => {
  return (
    <header className="bg-studio-dark border-b border-gray-800 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-studio-accent to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🎵</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-studio-accent to-purple-500 bg-clip-text text-transparent">
                PureTone AI
              </h1>
              <p className="text-xs text-gray-500">Professional Audio Separation</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#features" className="text-gray-400 hover:text-gray-100 transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-gray-400 hover:text-gray-100 transition-colors">
              Pricing
            </a>
            <button className="btn-primary py-2 px-4 text-sm">
              Get Pro
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
