import { describe, it, expect } from 'vitest'
import { algorithmData } from '../data/algorithmData'
import {
  calculateTheoreticalMetrics,
  calculateActualScores,
  getComplexityScore,
  getRecommendation,
} from './scoring'

const theoretical = (key: string) => calculateTheoreticalMetrics(key, algorithmData[key])

describe('getComplexityScore', () => {
  it('ranks faster complexities higher', () => {
    const order = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)', 'O(2^n)']
    const scores = order.map(getComplexityScore)
    for (let i = 1; i < scores.length; i++) {
      expect(scores[i]).toBeLessThan(scores[i - 1])
    }
  })

  it('falls back to a middle score for unknown notation', () => {
    expect(getComplexityScore('O(mystery)')).toBe(50)
  })
})

describe('calculateTheoreticalMetrics', () => {
  it('ranks O(n log n) sorts above O(n²) sorts', () => {
    const fast = ['merge', 'quick'].map(k => theoretical(k).overallScore)
    const slow = ['bubble', 'insertion', 'selection'].map(k => theoretical(k).overallScore)
    expect(Math.min(...fast)).toBeGreaterThan(Math.max(...slow))
  })

  it('uses the stable flag from the algorithm data', () => {
    expect(theoretical('merge').stabilityScore).toBe(100)
    expect(theoretical('quick').stabilityScore).toBe(50)
  })

  it('keeps every score within 0–100', () => {
    for (const key of Object.keys(algorithmData)) {
      const m = theoretical(key)
      for (const value of [m.timeComplexityScore, m.spaceComplexityScore, m.overallScore]) {
        expect(value).toBeGreaterThanOrEqual(0)
        expect(value).toBeLessThanOrEqual(100)
      }
    }
  })
})

describe('calculateActualScores', () => {
  it('returns null when there are no runs', () => {
    expect(calculateActualScores({ comparisons: [], swaps: [], arraySizes: [] })).toBeNull()
  })

  it('scores n log n behaviour above n² behaviour', () => {
    const n = 30
    // Typical counts for n = 30
    const quick = calculateActualScores({ comparisons: [113], swaps: [51], arraySizes: [n] })!
    const bubble = calculateActualScores({ comparisons: [435], swaps: [220], arraySizes: [n] })!
    expect(quick.overallScore).toBeGreaterThan(bubble.overallScore)
    expect(quick.timeScore).toBeGreaterThan(bubble.timeScore)
  })

  it('averages multiple runs', () => {
    const single = calculateActualScores({ comparisons: [200], swaps: [100], arraySizes: [30] })
    const averaged = calculateActualScores({
      comparisons: [100, 300],
      swaps: [50, 150],
      arraySizes: [30, 30],
    })
    expect(averaged).toEqual(single)
  })

  it('clamps scores to 0–10', () => {
    const worst = calculateActualScores({ comparisons: [10_000], swaps: [10_000], arraySizes: [10] })!
    expect(worst.timeScore).toBe(0)
    expect(worst.spaceScore).toBe(0)
    const best = calculateActualScores({ comparisons: [0], swaps: [0], arraySizes: [10] })!
    expect(best.overallScore).toBe(10)
  })
})

describe('getRecommendation', () => {
  it('maps score bands to recommendations', () => {
    expect(getRecommendation(85)).toMatch(/Excellent/)
    expect(getRecommendation(75)).toMatch(/general-purpose/)
    expect(getRecommendation(65)).toMatch(/specific/)
    expect(getRecommendation(40)).toMatch(/educational/)
  })
})
