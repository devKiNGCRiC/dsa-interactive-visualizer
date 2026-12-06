import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'
import { TrendingUp, BarChart3 } from 'lucide-react'
import { useAlgorithmStore } from '../../stores/algorithmStore'

const ComplexityGraphs: React.FC = () => {
  const { performanceHistory } = useAlgorithmStore()

  // Calculate average performance metrics per algorithm
  const performanceData = useMemo(() => {
    const algorithmStats: { [key: string]: { totalComparisons: number, totalSwaps: number, runs: number } } = {}

    performanceHistory.forEach(run => {
      if (!algorithmStats[run.algorithm]) {
        algorithmStats[run.algorithm] = { totalComparisons: 0, totalSwaps: 0, runs: 0 }
      }
      algorithmStats[run.algorithm].totalComparisons += run.comparisons
      algorithmStats[run.algorithm].totalSwaps += run.swaps
      algorithmStats[run.algorithm].runs += 1
    })

    return Object.entries(algorithmStats).map(([algorithm, stats]) => ({
      name: algorithm.charAt(0).toUpperCase() + algorithm.slice(1),
      avgComparisons: Math.round(stats.totalComparisons / stats.runs),
      avgSwaps: Math.round(stats.totalSwaps / stats.runs),
      totalRuns: stats.runs
    }))
  }, [performanceHistory])

  // Get recent performance trends (last 10 runs per algorithm)
  const trendsData = useMemo(() => {
    const recentRuns = performanceHistory.slice(-50) // Get last 50 runs
    return recentRuns.map((run, index) => ({
      run: index + 1,
      algorithm: run.algorithm.charAt(0).toUpperCase() + run.algorithm.slice(1),
      comparisons: run.comparisons,
      swaps: run.swaps
    }))
  }, [performanceHistory])

  const colors = {
    bubble: '#3b82f6',
    selection: '#8b5cf6',
    insertion: '#ec4899',
    merge: '#10b981',
    quick: '#f59e0b'
  }

  if (performanceHistory.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-8 text-center">
        <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-3" />
        <p className="text-slate-600 dark:text-slate-400">
          Run some algorithms to see performance graphs and trends
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-center">
          <TrendingUp className="h-6 w-6 mr-2 text-blue-500" />
          Performance Analytics
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Visual analysis of algorithm performance based on your test runs
        </p>
      </div>

      {/* Average Performance Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6"
      >
        <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Average Operations Per Algorithm
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
            <XAxis 
              dataKey="name" 
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Bar dataKey="avgComparisons" fill="#3b82f6" name="Avg Comparisons" radius={[8, 8, 0, 0]} />
            <Bar dataKey="avgSwaps" fill="#8b5cf6" name="Avg Swaps" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Performance Trends */}
      {trendsData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6"
        >
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Performance Trends (Recent Runs)
          </h4>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="run" 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                label={{ value: 'Run Number', position: 'insideBottom', offset: -5, fill: '#6b7280' }}
              />
              <YAxis 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                label={{ value: 'Operations', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="comparisons" 
                stroke="#3b82f6" 
                name="Comparisons"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="swaps" 
                stroke="#8b5cf6" 
                name="Swaps"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Algorithm Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6"
      >
        <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Algorithm Usage
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
            <XAxis 
              type="number"
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              type="category"
              dataKey="name" 
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Bar dataKey="totalRuns" name="Total Runs" radius={[0, 8, 8, 0]}>
              {performanceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[entry.name.toLowerCase() as keyof typeof colors] || '#6b7280'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-90 mb-1">Total Tests Run</p>
          <p className="text-3xl font-bold">{performanceHistory.length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-90 mb-1">Algorithms Tested</p>
          <p className="text-3xl font-bold">{performanceData.length}</p>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-90 mb-1">Avg Operations</p>
          <p className="text-3xl font-bold">
            {Math.round(
              performanceHistory.reduce((sum, run) => sum + run.comparisons + run.swaps, 0) / 
              performanceHistory.length
            )}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default ComplexityGraphs
