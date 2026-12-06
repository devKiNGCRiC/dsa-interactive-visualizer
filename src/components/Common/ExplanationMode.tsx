import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, ChevronDown, Lightbulb, Info, ChevronRight } from 'lucide-react'

interface ExplanationModeProps {
  algorithm: string
  isActive: boolean
}

const algorithmExplanations: { [key: string]: { 
  overview: string
  steps: string[]
  tips: string[]
} } = {
  bubble: {
    overview: "Bubble Sort works by repeatedly comparing adjacent elements and swapping them if they're in the wrong order. The algorithm gets its name because smaller elements 'bubble' to the top of the list.",
    steps: [
      "Start at the beginning of the array",
      "Compare each pair of adjacent elements",
      "If they're in the wrong order, swap them",
      "Continue until you reach the end of the array",
      "Repeat the process for the remaining unsorted elements",
      "The largest element 'bubbles up' to its correct position after each pass",
      "Continue until no more swaps are needed"
    ],
    tips: [
      "Watch how the largest element moves to the end in each pass",
      "Notice that with each pass, one more element is sorted",
      "The algorithm can be optimized by stopping if no swaps occur in a pass"
    ]
  },
  selection: {
    overview: "Selection Sort divides the array into sorted and unsorted parts. It repeatedly selects the minimum element from the unsorted part and moves it to the sorted part.",
    steps: [
      "Start with the entire array as unsorted",
      "Find the minimum element in the unsorted portion",
      "Swap it with the first unsorted element",
      "Move the boundary between sorted and unsorted one position right",
      "Repeat until the entire array is sorted"
    ],
    tips: [
      "Watch how the sorted portion grows from left to right",
      "Notice that selection sort makes fewer swaps than bubble sort",
      "The algorithm always makes the same number of comparisons regardless of initial order"
    ]
  },
  insertion: {
    overview: "Insertion Sort builds the sorted array one element at a time by repeatedly taking the next element and inserting it into its correct position in the sorted portion.",
    steps: [
      "Start with the first element as the sorted portion",
      "Take the next element from the unsorted portion",
      "Compare it with elements in the sorted portion (from right to left)",
      "Shift larger elements one position to the right",
      "Insert the element at its correct position",
      "Repeat until all elements are sorted"
    ],
    tips: [
      "Similar to how you might sort playing cards in your hand",
      "Efficient for small datasets or nearly sorted data",
      "Watch how each new element finds its place in the sorted portion"
    ]
  },
  merge: {
    overview: "Merge Sort is a divide-and-conquer algorithm that divides the array into halves, recursively sorts them, and then merges the sorted halves back together.",
    steps: [
      "Divide the array into two halves",
      "Recursively sort each half",
      "Continue dividing until you have single-element arrays",
      "Merge the sorted halves back together",
      "Compare elements from each half and place them in order",
      "Continue merging until the entire array is sorted"
    ],
    tips: [
      "Notice the divide-and-conquer strategy in action",
      "Watch how sorted subarrays are merged efficiently",
      "Merge sort guarantees O(n log n) performance in all cases",
      "Requires additional space for merging"
    ]
  },
  quick: {
    overview: "Quick Sort uses a pivot element to partition the array. Elements smaller than the pivot go to the left, larger elements go to the right, then the process repeats recursively.",
    steps: [
      "Choose a pivot element (often the last element)",
      "Partition the array around the pivot",
      "Move smaller elements to the left of the pivot",
      "Move larger elements to the right of the pivot",
      "Place the pivot in its final sorted position",
      "Recursively apply the same process to the left and right subarrays",
      "Continue until all subarrays are sorted"
    ],
    tips: [
      "Watch how the pivot element ends up in its final position after each partition",
      "Notice how the algorithm works in-place without extra space",
      "Quick sort is typically faster than other O(n log n) algorithms in practice",
      "Pivot selection strategy can affect performance"
    ]
  }
}

const ExplanationMode: React.FC<ExplanationModeProps> = ({ algorithm, isActive }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  
  if (!isActive) return null

  const explanation = algorithmExplanations[algorithm]
  if (!explanation) return null

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shadow-lg"
    >
      {/* Header */}
      <div 
        className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-3 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-white" />
            <h3 className="text-white font-semibold">Interactive Learning Mode</h3>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="h-5 w-5 text-white" />
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 space-y-4"
          >
            {/* Overview */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 dark:text-blue-200 mb-2 flex items-center">
                <Info className="h-4 w-4 mr-2" />
                How it Works
              </h4>
              <p className="text-blue-800 dark:text-blue-300 text-sm leading-relaxed">
                {explanation.overview}
              </p>
            </div>

            {/* Steps */}
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center">
                <ChevronRight className="h-4 w-4 mr-2 text-green-500" />
                Algorithm Steps
              </h4>
              <ol className="space-y-2">
                {explanation.steps.map((step, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                    <span className="text-sm text-slate-700 dark:text-slate-300 pt-0.5">
                      {step}
                    </span>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Tips */}
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
              <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-3 flex items-center">
                <Lightbulb className="h-4 w-4 mr-2" />
                Learning Tips
              </h4>
              <ul className="space-y-2">
                {explanation.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-amber-500 mt-1">💡</span>
                    <span className="text-sm text-amber-800 dark:text-amber-300">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default ExplanationMode
