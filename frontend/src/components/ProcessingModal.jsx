import { motion, AnimatePresence } from 'framer-motion'

const ProcessingModal = ({ isOpen, progress }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-studio-dark border border-studio-light rounded-2xl p-8 max-w-md w-full mx-4"
          >
            {/* AI Animation */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="w-24 h-24 border-4 border-studio-accent/30 border-t-studio-accent rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <svg className="w-10 h-10 text-studio-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-white text-center mb-2">
              AI Processing Audio
            </h3>
            <p className="text-gray-400 text-center mb-6">
              Separating instruments with advanced neural networks...
            </p>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-3 bg-studio-medium rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full bg-gradient-to-r from-studio-accent to-purple-600 rounded-full"
                />
              </div>
            </div>

            {/* Processing Steps */}
            <div className="space-y-3">
              {[
                { label: 'Analyzing audio frequencies', threshold: 0 },
                { label: 'Isolating vocal patterns', threshold: 25 },
                { label: 'Extracting drum tracks', threshold: 50 },
                { label: 'Separating bass lines', threshold: 75 },
                { label: 'Finalizing stems', threshold: 90 },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: progress >= step.threshold ? 1 : 0.3,
                    x: 0 
                  }}
                  className="flex items-center space-x-3"
                >
                  {progress >= step.threshold ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 bg-studio-accent rounded-full flex items-center justify-center"
                    >
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  ) : (
                    <div className="w-5 h-5 border-2 border-studio-light rounded-full" />
                  )}
                  <span className={`text-sm ${progress >= step.threshold ? 'text-white' : 'text-gray-500'}`}>
                    {step.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Info */}
            <div className="mt-6 p-3 bg-studio-accent/10 border border-studio-accent/30 rounded-lg">
              <p className="text-xs text-gray-300 text-center">
                This may take a few moments depending on the file size
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProcessingModal
