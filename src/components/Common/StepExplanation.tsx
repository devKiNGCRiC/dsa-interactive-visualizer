import React from 'react'
import { motion } from 'framer-motion'
import { Info } from 'lucide-react'

interface StepExplanationProps {
  message: string
  stepNumber: number
  totalSteps: number
}

const StepExplanation: React.FC<StepExplanationProps> = ({ 
  message, 
  stepNumber, 
  totalSteps 
}) => {
  if (!message) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-l-4 border-blue-500 dark:border-blue-400 rounded-lg p-4"
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              Step {stepNumber} of {totalSteps}
            </h4>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {totalSteps > 0 ? Math.round((stepNumber / totalSteps) * 100) : 0}% Complete
            </span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {message}
          </p>
          <div className="mt-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
            <motion.div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-1.5 rounded-full"
              initial={{ width: 0 }}
              animate={{ 
                width: totalSteps > 0 ? `${(stepNumber / totalSteps) * 100}%` : '0%' 
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default StepExplanation
