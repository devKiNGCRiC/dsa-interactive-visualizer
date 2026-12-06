import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2, Twitter, Linkedin, Facebook, Link2, Check } from 'lucide-react'

interface ShareButtonProps {
  variant?: 'default' | 'compact'
}

const ShareButton: React.FC<ShareButtonProps> = ({ variant = 'default' }) => {
  const [showDropdown, setShowDropdown] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareUrl = 'https://algovisualizer-pro.vercel.app'
  const shareTitle = 'Check out AlgoVisualizer Pro - Interactive Algorithm Visualizations!'

  const socialShares = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`,
      color: 'hover:bg-sky-500'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      color: 'hover:bg-blue-600'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: 'hover:bg-blue-700'
    },
  ]

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy link:', err)
    }
  }

  const handleSocialShare = (url: string) => {
    window.open(url, '_blank', 'width=600,height=400')
    setShowDropdown(false)
  }

  if (variant === 'compact') {
    return (
      <div className="relative">
        <motion.button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Share2 className="h-4 w-4" />
          <span className="text-sm font-medium">Share</span>
        </motion.button>

        <AnimatePresence>
          {showDropdown && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowDropdown(false)}
              />
              
              {/* Dropdown */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-20 overflow-hidden"
              >
                <div className="p-2 space-y-1">
                  {socialShares.map((social) => {
                    const Icon = social.icon
                    return (
                      <button
                        key={social.name}
                        onClick={() => handleSocialShare(social.url)}
                        className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:text-white transition-all ${social.color}`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">Share on {social.name}</span>
                      </button>
                    )
                  })}
                  
                  <button
                    onClick={handleCopyLink}
                    className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
                  >
                    {copied ? (
                      <>
                        <Check className="h-5 w-5 text-green-500" />
                        <span className="font-medium text-green-500">Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-5 w-5" />
                        <span className="font-medium">Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // Default variant
  return (
    <div className="relative">
      <motion.button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Share2 className="h-5 w-5" />
        <span>Share AlgoVisualizer Pro</span>
      </motion.button>

      <AnimatePresence>
        {showDropdown && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowDropdown(false)}
            />
            
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-20 overflow-hidden"
            >
              <div className="p-3 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Share on Social Media</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Help us reach more learners!</p>
              </div>
              
              <div className="p-2 space-y-1">
                {socialShares.map((social) => {
                  const Icon = social.icon
                  return (
                    <button
                      key={social.name}
                      onClick={() => handleSocialShare(social.url)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:text-white transition-all ${social.color}`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">Share on {social.name}</span>
                    </button>
                  )
                })}
                
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="h-5 w-5 text-green-500" />
                      <span className="font-medium text-green-500">Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-5 w-5" />
                      <span className="font-medium">Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ShareButton
