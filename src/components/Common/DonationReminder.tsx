import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Coffee, X, Heart, Star } from 'lucide-react'

const DonationReminder: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [hasBeenShown, setHasBeenShown] = useState(false)

  useEffect(() => {
    // Check if user has already seen the reminder in this session
    const reminderShown = sessionStorage.getItem('donationReminderShown')
    const dismissedPermanently = localStorage.getItem('donationReminderDismissed')
    
    if (reminderShown || dismissedPermanently) {
      return
    }

    // Get algorithm run count from localStorage
    const runCount = parseInt(localStorage.getItem('algorithmRunCount') || '0')
    
    // Show reminder after 5 successful algorithm runs
    if (runCount >= 5 && !hasBeenShown) {
      const timer = setTimeout(() => {
        setIsVisible(true)
        setHasBeenShown(true)
        sessionStorage.setItem('donationReminderShown', 'true')
      }, 2000) // Show 2 seconds after the condition is met

      return () => clearTimeout(timer)
    }
  }, [hasBeenShown])

  const handleClose = (permanent: boolean = false) => {
    setIsVisible(false)
    if (permanent) {
      localStorage.setItem('donationReminderDismissed', 'true')
    }
  }

  const handleSupport = () => {
    setIsVisible(false)
    // Open Buy Me a Coffee or navigate to support page
    window.open('https://www.buymeacoffee.com/yourhandle', '_blank')
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={() => handleClose(false)}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4"
          >
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
              {/* Header */}
              <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 p-6 text-center relative">
                <button
                  onClick={() => handleClose(false)}
                  aria-label="Close"
                  className="absolute top-4 right-4 text-slate-900 hover:bg-white/20 rounded-full p-1 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Coffee className="h-16 w-16 text-slate-900 mx-auto mb-3" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Enjoying AlgoVisualizer? ☕
                </h2>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <Heart className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      We've noticed you've used AlgoVisualizer <strong>5+ times</strong>! 
                      We're glad it's helping you learn algorithms.
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <p className="text-sm text-blue-900 dark:text-blue-200">
                    <strong>Did you know?</strong> This project is built and maintained by a solo developer 
                    who is passionate about making algorithm education accessible to everyone, globally.
                  </p>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Your support helps keep this tool free and ad-light for students worldwide. 
                  Even a small coffee goes a long way! ☕
                </p>

                {/* Action Buttons */}
                <div className="space-y-3 pt-2">
                  <motion.button
                    onClick={handleSupport}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-slate-900 font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Coffee className="h-5 w-5" />
                    <span>Buy Me a Coffee ($3-5)</span>
                  </motion.button>

                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      onClick={() => window.open('https://github.com/devKiNGCRiC/dsa-interactive-visualizer', '_blank')}
                      className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Star className="h-4 w-4" />
                      <span className="text-sm">Star on GitHub</span>
                    </motion.button>

                    <motion.button
                      onClick={() => handleClose(false)}
                      className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Maybe Later
                    </motion.button>
                  </div>

                  <button
                    onClick={() => handleClose(true)}
                    className="w-full text-slate-500 dark:text-slate-400 text-xs hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                  >
                    Don't show this again
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default DonationReminder
