import React, { useEffect, useState, useCallback, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useAlgorithmStore } from '../../stores/algorithmStore'
import ArrayVisualizer from './ArrayVisualizer'
import SortingControls from './SortingControls'
import PlaybackControls from './PlaybackControls'
import AlgorithmInfoCard from '../Common/AlgorithmInfoCard'
import AlgorithmComparison from '../Common/AlgorithmComparison'
import StepExplanation from '../Common/StepExplanation'
import ExplanationMode from '../Common/ExplanationMode'
import SideBySideComparison from '../Common/SideBySideComparison'
import ExportResults from '../Common/ExportResults'
import { algorithmData } from '../../data/algorithmData'

// Recharts is heavy, so the charts load in their own chunk
const ComplexityGraphs = lazy(() => import('../Common/ComplexityGraphs'))
import { GitCompare } from 'lucide-react'
import {
  bubbleSort,
  quickSort,
  mergeSort,
  insertionSort,
  selectionSort,
  type SortingStep,
} from '../../algorithms/sortingAlgorithms'

const SortingSection: React.FC = () => {
  const { 
    array, 
    generateRandomArray, 
    algorithm,
    isPlaying,
    speed,
    currentStep,
    totalSteps,
    setIsPlaying,
    setIsPaused,
    setShouldStop,
    updateElements,
    updateElementValue,
    swapElements,
    incrementComparisons,
    incrementSwaps,
    resetStats,
    addPerformanceData,
    setCurrentStep
  } = useAlgorithmStore()
  const [openCards, setOpenCards] = useState<{ [key: string]: boolean }>({})
  const [currentMessage, setCurrentMessage] = useState('')
  const [showExplanationMode, setShowExplanationMode] = useState(false)
  const [showSideBySide, setShowSideBySide] = useState(false)

  useEffect(() => {
    // Initialize with a random array if empty
    if (array.length === 0) {
      generateRandomArray(30, 5, 100)
    }
  }, [array.length, generateRandomArray])

  const toggleCard = (algorithmKey: string) => {
    setOpenCards(prev => ({
      ...prev,
      [algorithmKey]: !prev[algorithmKey]
    }))
  }

  const handleSortingStep = useCallback((step: SortingStep) => {
    switch (step.type) {
      case 'compare':
        updateElements(
          step.indices.map(index => ({ index, state: 'comparing' }))
        )
        incrementComparisons()
        break
      case 'swap':
        updateElements(
          step.indices.map(index => ({ index, state: 'swapping' }))
        )
        if (step.indices.length === 2) {
          swapElements(step.indices[0], step.indices[1])
        }
        incrementSwaps()
        break
      case 'set_value':
        updateElements(
          step.indices.map(index => ({ index, state: 'swapping' }))
        )
        if (step.value !== undefined && step.indices.length === 1) {
          updateElementValue(step.indices[0], step.value)
        }
        incrementSwaps()
        break
      case 'set_sorted':
        updateElements(
          step.indices.map(index => ({ index, state: 'sorted' }))
        )
        break
      case 'complete': {
        updateElements(
          array.map((_, index) => ({ index, state: 'sorted' }))
        )
        setIsPlaying(false)
        
        // Increment algorithm run count for donation reminder
        const currentRunCount = parseInt(localStorage.getItem('algorithmRunCount') || '0')
        localStorage.setItem('algorithmRunCount', (currentRunCount + 1).toString())
        
        // Save performance data for comparison
        const currentState = useAlgorithmStore.getState()
        const timeComplexityMap: { [key: string]: string } = {
          'bubble': 'O(n²)',
          'selection': 'O(n²)', 
          'insertion': 'O(n²)',
          'merge': 'O(n log n)',
          'quick': 'O(n log n)'
        }
        
        const performanceData = {
          algorithm,
          arraySize: array.length,
          comparisons: currentState.comparisons,
          swaps: currentState.swaps,
          timeComplexity: timeComplexityMap[algorithm] || 'O(n²)',
          timestamp: Date.now()
        }
        
        addPerformanceData(performanceData)
        
        // Track algorithm completion in Google Analytics
        if (typeof window.trackAlgorithmUsage === 'function') {
          window.trackAlgorithmUsage(algorithm, array.length)
        }
        if (typeof window.trackPerformance === 'function') {
          window.trackPerformance(
            algorithm, 
            currentState.comparisons, 
            currentState.swaps, 
            Date.now() - performanceData.timestamp
          )
        }
        
        break
      }
    }
    
    if (step.message) {
      setCurrentMessage(step.message)
    }
    
    // Update step counter
    if (step.stepNumber !== undefined) {
      setCurrentStep(step.stepNumber)
    }
  }, [updateElements, updateElementValue, incrementComparisons, incrementSwaps, swapElements, array, setIsPlaying, addPerformanceData, algorithm, setCurrentStep])

  const resetArray = () => {
    if (isPlaying) return
    updateElements(array.map((_, index) => ({ index, state: 'normal' })))
    resetStats()
    setCurrentMessage('')
  }

  const shuffleArray = () => {
    if (isPlaying) return
    generateRandomArray(array.length, 5, 100)
    resetStats()
    setCurrentMessage('')
  }

  const startSorting = async () => {
    if (array.length === 0) {
      shuffleArray()
      return
    }

    setIsPlaying(true)
    setIsPaused(false)
    setShouldStop(false)
    resetArray()

    try {
      const sortingSpeed = 501 - speed
      const sortingContext = {
        shouldStop: () => useAlgorithmStore.getState().shouldStop
      }

      switch (algorithm) {
        case 'bubble':
          await bubbleSort(array, handleSortingStep, sortingSpeed, sortingContext)
          break
        case 'selection':
          await selectionSort(array, handleSortingStep, sortingSpeed, sortingContext)
          break
        case 'insertion':
          await insertionSort(array, handleSortingStep, sortingSpeed, sortingContext)
          break
        case 'merge':
          await mergeSort(array, handleSortingStep, sortingSpeed, sortingContext)
          break
        case 'quick':
          await quickSort(array, handleSortingStep, sortingSpeed, sortingContext)
          break
        default:
          await bubbleSort(array, handleSortingStep, sortingSpeed, sortingContext)
      }
    } catch (error) {
      console.error('Sorting error:', error)
    } finally {
      setIsPlaying(false)
      setIsPaused(false)
      setShouldStop(false)
    }
  }

  const stopSorting = () => {
    setShouldStop(true)
    setIsPlaying(false)
    setIsPaused(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 w-full max-w-full overflow-hidden"
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-slate-900 dark:text-white"
        >
          Sorting Algorithm Visualizer
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          Watch different sorting algorithms in action. Compare their performance, 
          understand their behavior, and learn how they work step by step.
        </motion.p>
      </div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <SortingControls />
      </motion.div>

      {/* Explanation Mode Toggle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="flex justify-center gap-3"
      >
        <motion.button
          onClick={() => setShowExplanationMode(!showExplanationMode)}
          className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2 ${
            showExplanationMode
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-sm">
            {showExplanationMode ? '✓ Learning Mode Active' : 'Enable Learning Mode'}
          </span>
        </motion.button>
        
        <motion.button
          onClick={() => setShowSideBySide(true)}
          className="px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <GitCompare className="h-4 w-4" />
          <span className="text-sm">Compare Side-by-Side</span>
        </motion.button>
      </motion.div>

      {/* Explanation Mode */}
      <ExplanationMode algorithm={algorithm} isActive={showExplanationMode} />

      {/* Side-by-Side Comparison Modal */}
      <SideBySideComparison isOpen={showSideBySide} onClose={() => setShowSideBySide(false)} />

      {/* Visualizer - THE MAIN SORTING VISUALIZATION */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <ArrayVisualizer array={array} />
      </motion.div>

      {/* Mobile-Optimized Playback Controls - Below visualization */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="block lg:hidden"
      >
        <PlaybackControls
          onStartSort={startSorting}
          onStopSort={stopSorting}
          onShuffle={shuffleArray}
          onReset={resetArray}
        />
      </motion.div>

      {/* Current Message with Step Tracking */}
      {currentMessage && (
        <StepExplanation 
          message={currentMessage} 
          stepNumber={currentStep} 
          totalSteps={totalSteps} 
        />
      )}

      {/* Algorithm Information Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-6"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Algorithm Information
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Click on any algorithm to learn more about its implementation, complexity, and use cases
          </p>
        </div>
        
        <div className="grid gap-6">
          {Object.entries(algorithmData).map(([key, algorithm]) => (
            <AlgorithmInfoCard
              key={key}
              algorithm={algorithm}
              isOpen={openCards[key] || false}
              onToggle={() => toggleCard(key)}
            />
          ))}
        </div>
      </motion.div>

      {/* Algorithm Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <AlgorithmComparison />
      </motion.div>

      {/* Performance Graphs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Suspense fallback={null}>
          <ComplexityGraphs />
        </Suspense>
      </motion.div>

      {/* Export Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <ExportResults />
      </motion.div>
    </motion.div>
  )
}

export default SortingSection