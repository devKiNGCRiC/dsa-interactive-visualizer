import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Share2, Copy, Check, FileText } from 'lucide-react'
import { useAlgorithmStore } from '../../stores/algorithmStore'

const ExportResults: React.FC = () => {
  const { performanceHistory, comparisons, swaps, algorithm, array } = useAlgorithmStore()
  const [copied, setCopied] = useState(false)

  const generateReport = () => {
    const report = `
AlgoVisualizer Pro - Performance Report
========================================

Current Algorithm: ${algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Sort
Array Size: ${array.length}
Comparisons: ${comparisons}
Swaps: ${swaps}

Performance History (Last 10 Runs):
${performanceHistory.slice(-10).map((run, index) => `
${index + 1}. ${run.algorithm.charAt(0).toUpperCase() + run.algorithm.slice(1)} Sort
   - Array Size: ${run.arraySize}
   - Comparisons: ${run.comparisons}
   - Swaps: ${run.swaps}
   - Complexity: ${run.timeComplexity}
   - Date: ${new Date(run.timestamp).toLocaleString()}
`).join('\n')}

Total Tests Run: ${performanceHistory.length}
Generated on: ${new Date().toLocaleString()}
`
    return report
  }

  const generateJSON = () => {
    return JSON.stringify({
      currentRun: {
        algorithm,
        arraySize: array.length,
        comparisons,
        swaps
      },
      performanceHistory: performanceHistory.slice(-10),
      summary: {
        totalRuns: performanceHistory.length,
        generatedAt: new Date().toISOString()
      }
    }, null, 2)
  }

  const generateCSV = () => {
    const headers = 'Algorithm,Array Size,Comparisons,Swaps,Time Complexity,Timestamp\n'
    const rows = performanceHistory.map(run => 
      `${run.algorithm},${run.arraySize},${run.comparisons},${run.swaps},${run.timeComplexity},${new Date(run.timestamp).toISOString()}`
    ).join('\n')
    return headers + rows
  }

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleExportText = () => {
    const report = generateReport()
    downloadFile(report, `algovisualizer-report-${Date.now()}.txt`, 'text/plain')
  }

  const handleExportJSON = () => {
    const json = generateJSON()
    downloadFile(json, `algovisualizer-data-${Date.now()}.json`, 'application/json')
  }

  const handleExportCSV = () => {
    const csv = generateCSV()
    downloadFile(csv, `algovisualizer-history-${Date.now()}.csv`, 'text/csv')
  }

  const handleCopyToClipboard = async () => {
    const report = generateReport()
    try {
      await navigator.clipboard.writeText(report)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleShare = async () => {
    const report = generateReport()
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AlgoVisualizer Pro Results',
          text: report
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      handleCopyToClipboard()
    }
  }

  if (performanceHistory.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-8 text-center">
        <Download className="h-12 w-12 text-slate-400 mx-auto mb-3" />
        <p className="text-slate-600 dark:text-slate-400">
          Run some algorithms to export and share your results
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-center">
          <Download className="h-6 w-6 mr-2 text-green-500" />
          Export & Share Results
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Download your performance data or share your results
        </p>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Text Report */}
        <motion.button
          onClick={handleExportText}
          className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-500 dark:hover:border-blue-500 transition-all text-left"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FileText className="h-8 w-8 text-blue-500 mb-3" />
          <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Text Report</h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Download formatted text report
          </p>
        </motion.button>

        {/* JSON Export */}
        <motion.button
          onClick={handleExportJSON}
          className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 hover:border-purple-500 dark:hover:border-purple-500 transition-all text-left"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FileText className="h-8 w-8 text-purple-500 mb-3" />
          <h4 className="font-semibold text-slate-900 dark:text-white mb-1">JSON Data</h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Export as JSON for analysis
          </p>
        </motion.button>

        {/* CSV Export */}
        <motion.button
          onClick={handleExportCSV}
          className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 hover:border-green-500 dark:hover:border-green-500 transition-all text-left"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FileText className="h-8 w-8 text-green-500 mb-3" />
          <h4 className="font-semibold text-slate-900 dark:text-white mb-1">CSV Export</h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Open in Excel or Google Sheets
          </p>
        </motion.button>

        {/* Copy to Clipboard */}
        <motion.button
          onClick={handleCopyToClipboard}
          className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 hover:border-orange-500 dark:hover:border-orange-500 transition-all text-left"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {copied ? (
            <Check className="h-8 w-8 text-green-500 mb-3" />
          ) : (
            <Copy className="h-8 w-8 text-orange-500 mb-3" />
          )}
          <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {copied ? 'Report copied successfully' : 'Quick copy results'}
          </p>
        </motion.button>
      </div>

      {/* Share Button */}
      <motion.button
        onClick={handleShare}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-4 font-semibold flex items-center justify-center space-x-2 hover:from-blue-600 hover:to-purple-700 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Share2 className="h-5 w-5" />
        <span>Share Results</span>
      </motion.button>

      {/* Quick Stats Preview */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-lg p-6 border border-slate-200 dark:border-slate-600">
        <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
          Current Session Summary
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {performanceHistory.length}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Total Runs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {new Set(performanceHistory.map(r => r.algorithm)).size}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Algorithms Used</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {comparisons}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Last Comparisons</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {swaps}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Last Swaps</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExportResults
