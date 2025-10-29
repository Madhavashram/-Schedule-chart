import { motion, AnimatePresence } from 'framer-motion'

export default function ProcessingModal({ isOpen, progress }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-effect rounded-2xl p-8 max-w-md w-full"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-studio-accent to-purple-600 rounded-full flex items-center justify-center"
              >
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </motion.div>
              
              <h3 className="text-2xl font-bold mb-2">Processing Audio</h3>
              <p className="text-gray-400 mb-6">
                Our AI is separating your track into individual stems...
              </p>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Progress</span>
                  <span className="font-semibold text-studio-accent">{progress}%</span>
                </div>
                <div className="h-2 bg-studio-darker rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                    className="h-full bg-gradient-to-r from-studio-accent to-purple-600"
                  />
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-400">
                <motion.div
                  animate={{ opacity: progress > 0 ? 1 : 0.3 }}
                  className="flex items-center space-x-2"
                >
                  <div className={`w-2 h-2 rounded-full ${progress > 0 ? 'bg-green-500' : 'bg-gray-600'}`} />
                  <span>Analyzing audio file</span>
                </motion.div>
                <motion.div
                  animate={{ opacity: progress > 30 ? 1 : 0.3 }}
                  className="flex items-center space-x-2"
                >
                  <div className={`w-2 h-2 rounded-full ${progress > 30 ? 'bg-green-500' : 'bg-gray-600'}`} />
                  <span>Separating vocals</span>
                </motion.div>
                <motion.div
                  animate={{ opacity: progress > 60 ? 1 : 0.3 }}
                  className="flex items-center space-x-2"
                >
                  <div className={`w-2 h-2 rounded-full ${progress > 60 ? 'bg-green-500' : 'bg-gray-600'}`} />
                  <span>Extracting instruments</span>
                </motion.div>
                <motion.div
                  animate={{ opacity: progress > 90 ? 1 : 0.3 }}
                  className="flex items-center space-x-2"
                >
                  <div className={`w-2 h-2 rounded-full ${progress > 90 ? 'bg-green-500' : 'bg-gray-600'}`} />
                  <span>Finalizing stems</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
