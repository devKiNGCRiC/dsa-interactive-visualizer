import React from 'react'
import { motion } from 'framer-motion'
import { Coffee, Heart } from 'lucide-react'

interface BuyMeCoffeeButtonProps {
  variant?: 'default' | 'compact' | 'banner'
  className?: string
}

const BuyMeCoffeeButton: React.FC<BuyMeCoffeeButtonProps> = ({ 
  variant = 'default',
  className = ''
}) => {
  const buyMeCoffeeUrl = 'https://www.buymeacoffee.com/yourhandle' // Replace with your actual Buy Me a Coffee URL
  
  if (variant === 'compact') {
    return (
      <motion.a
        href={buyMeCoffeeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center space-x-2 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 rounded-lg font-medium transition-colors ${className}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Coffee className="h-4 w-4" />
        <span className="text-sm">Buy Me a Coffee</span>
      </motion.a>
    )
  }

  if (variant === 'banner') {
    return (
      <motion.a
        href={buyMeCoffeeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-slate-900 rounded-xl font-semibold transition-all shadow-lg ${className}`}
        whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
        whileTap={{ scale: 0.98 }}
      >
        <Coffee className="h-6 w-6" />
        <span>Support AlgoVisualizer with a Coffee ☕</span>
        <Heart className="h-5 w-5 text-red-600" />
      </motion.a>
    )
  }

  return (
    <motion.a
      href={buyMeCoffeeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 rounded-lg font-semibold transition-all shadow-md ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Coffee className="h-5 w-5" />
      <span>Buy Me a Coffee</span>
    </motion.a>
  )
}

export default BuyMeCoffeeButton
