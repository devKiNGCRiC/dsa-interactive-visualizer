import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react'
import { type AlgorithmInfo } from '../../data/algorithmData'

interface CodeSnippetsViewerProps {
  algorithm: AlgorithmInfo
}

const CodeSnippetsViewer: React.FC<CodeSnippetsViewerProps> = ({ algorithm }) => {
  const [activeLanguage, setActiveLanguage] = useState<string>('typescript')
  const [copiedLanguage, setCopiedLanguage] = useState<string | null>(null)
  const [isExpanded, setIsExpanded] = useState(false)

  const languages = Object.keys(algorithm.codeExamples)

  const handleCopy = async (language: string) => {
    try {
      await navigator.clipboard.writeText(algorithm.codeExamples[language])
      setCopiedLanguage(language)
      setTimeout(() => setCopiedLanguage(null), 2000)
    } catch (err) {
      console.error('Failed to copy code:', err)
    }
  }

  const languageColors: { [key: string]: string } = {
    typescript: 'bg-blue-500',
    javascript: 'bg-yellow-500',
    python: 'bg-green-500',
    java: 'bg-red-500',
    cpp: 'bg-purple-500',
    csharp: 'bg-indigo-500'
  }

  const languageLabels: { [key: string]: string } = {
    typescript: 'TypeScript',
    javascript: 'JavaScript',
    python: 'Python',
    java: 'Java',
    cpp: 'C++',
    csharp: 'C#'
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code className="h-5 w-5 text-white" />
            <h3 className="text-white font-semibold">Implementation</h3>
          </div>
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-white hover:bg-white/20 rounded-lg px-3 py-1 transition-colors flex items-center space-x-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-sm">{isExpanded ? 'Collapse' : 'Expand'}</span>
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Language Tabs */}
            <div className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-4 py-2">
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <motion.button
                    key={lang}
                    onClick={() => setActiveLanguage(lang)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 ${
                      activeLanguage === lang
                        ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className={`w-2 h-2 rounded-full ${languageColors[lang] || 'bg-gray-500'}`} />
                    <span>{languageLabels[lang] || lang}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Code Display */}
            <div className="relative">
              <motion.button
                onClick={() => handleCopy(activeLanguage)}
                className="absolute top-3 right-3 z-10 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {copiedLanguage === activeLanguage ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy</span>
                  </>
                )}
              </motion.button>

              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeLanguage}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="bg-slate-900 dark:bg-slate-950 p-4 pt-16 overflow-x-auto"
                >
                  <code className="text-sm text-slate-100 font-mono">
                    {algorithm.codeExamples[activeLanguage]}
                  </code>
                </motion.pre>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default CodeSnippetsViewer
