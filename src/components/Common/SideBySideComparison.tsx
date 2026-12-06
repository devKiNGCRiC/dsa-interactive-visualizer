import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GitCompare, X } from 'lucide-react'
import { algorithmData } from '../../data/algorithmData'

interface SideBySideComparisonProps {
  isOpen: boolean
  onClose: () => void
}

const SideBySideComparison: React.FC<SideBySideComparisonProps> = ({ isOpen, onClose }) => {
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<string[]>(['bubble', 'quick'])
  const availableAlgorithms = Object.keys(algorithmData)

  const handleAlgorithmSelect = (algorithm: string, position: number) => {
    const newSelection = [...selectedAlgorithms]
    newSelection[position] = algorithm
    setSelectedAlgorithms(newSelection)
  }

  const getComplexityColor = (complexity: string) => {
    if (complexity.includes('log n')) return 'text-green-600 dark:text-green-400'
    if (complexity === 'O(n)') return 'text-blue-600 dark:text-blue-400'
    if (complexity.includes('n²')) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <GitCompare className="h-6 w-6 text-white" />
            <h2 className="text-xl font-bold text-white">Side-by-Side Algorithm Comparison</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close comparison"
            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Algorithm Selectors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {[0, 1].map((position) => (
              <div key={position} className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Algorithm {position + 1}
                </label>
                <select
                  value={selectedAlgorithms[position]}
                  onChange={(e) => handleAlgorithmSelect(e.target.value, position)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {availableAlgorithms.map((algo) => (
                    <option key={algo} value={algo}>
                      {algorithmData[algo].name}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedAlgorithms.map((algoKey, index) => {
              const algo = algorithmData[algoKey]
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 p-6 space-y-4"
                >
                  {/* Name */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      {algo.name}
                    </h3>
                    <div className="flex items-center justify-center space-x-2">
                      {algo.stable && (
                        <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs rounded-full">
                          Stable
                        </span>
                      )}
                      {algo.inPlace && (
                        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs rounded-full">
                          In-Place
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Complexity */}
                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Time Complexity
                      </h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Best:</span>
                          <code className={`font-mono font-bold ${getComplexityColor(algo.timeComplexity.best)}`}>
                            {algo.timeComplexity.best}
                          </code>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Average:</span>
                          <code className={`font-mono font-bold ${getComplexityColor(algo.timeComplexity.average)}`}>
                            {algo.timeComplexity.average}
                          </code>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Worst:</span>
                          <code className={`font-mono font-bold ${getComplexityColor(algo.timeComplexity.worst)}`}>
                            {algo.timeComplexity.worst}
                          </code>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Space Complexity
                      </h4>
                      <code className={`font-mono font-bold text-sm ${getComplexityColor(algo.spaceComplexity)}`}>
                        {algo.spaceComplexity}
                      </code>
                    </div>
                  </div>

                  {/* Advantages */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      Advantages
                    </h4>
                    <ul className="space-y-1">
                      {algo.advantages.slice(0, 3).map((adv, i) => (
                        <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start">
                          <span className="text-green-500 mr-1">✓</span>
                          <span className="flex-1">{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Disadvantages */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                      Disadvantages
                    </h4>
                    <ul className="space-y-1">
                      {algo.disadvantages.slice(0, 3).map((dis, i) => (
                        <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start">
                          <span className="text-red-500 mr-1">✗</span>
                          <span className="flex-1">{dis}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Use Case */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                    <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
                      Best Use Case
                    </h4>
                    <p className="text-xs text-blue-800 dark:text-blue-200">
                      {algo.useCase}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Quick Comparison Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border border-purple-200 dark:border-purple-800 p-6"
          >
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
              Quick Comparison Summary
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <p className="text-slate-600 dark:text-slate-400 mb-1">Faster Average Case</p>
                <p className="font-bold text-slate-900 dark:text-white">
                  {algorithmData[selectedAlgorithms[0]].timeComplexity.average === 
                   algorithmData[selectedAlgorithms[1]].timeComplexity.average
                    ? 'Tie'
                    : algorithmData[selectedAlgorithms[0]].timeComplexity.average.length < 
                      algorithmData[selectedAlgorithms[1]].timeComplexity.average.length
                    ? algorithmData[selectedAlgorithms[0]].name
                    : algorithmData[selectedAlgorithms[1]].name}
                </p>
              </div>
              <div className="text-center">
                <p className="text-slate-600 dark:text-slate-400 mb-1">Better Space Efficiency</p>
                <p className="font-bold text-slate-900 dark:text-white">
                  {algorithmData[selectedAlgorithms[0]].spaceComplexity === 
                   algorithmData[selectedAlgorithms[1]].spaceComplexity
                    ? 'Tie'
                    : algorithmData[selectedAlgorithms[0]].spaceComplexity.length < 
                      algorithmData[selectedAlgorithms[1]].spaceComplexity.length
                    ? algorithmData[selectedAlgorithms[0]].name
                    : algorithmData[selectedAlgorithms[1]].name}
                </p>
              </div>
              <div className="text-center">
                <p className="text-slate-600 dark:text-slate-400 mb-1">Stable Algorithm</p>
                <p className="font-bold text-slate-900 dark:text-white">
                  {algorithmData[selectedAlgorithms[0]].stable && algorithmData[selectedAlgorithms[1]].stable
                    ? 'Both'
                    : algorithmData[selectedAlgorithms[0]].stable
                    ? algorithmData[selectedAlgorithms[0]].name
                    : algorithmData[selectedAlgorithms[1]].stable
                    ? algorithmData[selectedAlgorithms[1]].name
                    : 'Neither'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SideBySideComparison
