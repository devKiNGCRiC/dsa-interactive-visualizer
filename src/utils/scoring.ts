/**
 * ALGORITHM SCORING
 * =================
 *
 * Pure functions that turn algorithm properties (theoretical mode) or
 * recorded runs (actual results mode) into comparable scores.
 * Kept free of React so they can be unit tested.
 */

import type { AlgorithmInfo } from '../data/algorithmData'

export interface TheoreticalMetrics {
  algorithm: string
  timeComplexityScore: number
  spaceComplexityScore: number
  stabilityScore: number
  implementationScore: number
  overallScore: number
  recommendation: string
}

export interface ActualScores {
  timeScore: number
  spaceScore: number
  overallScore: number
}

/**
 * Big O notation → score out of 100 (higher is better).
 * The gap between O(n log n) and O(n²) is deliberately large: on real inputs
 * that difference dominates everything else.
 */
const COMPLEXITY_SCORES: Record<string, number> = {
  'O(1)': 100,
  'O(log n)': 95,
  'O(n)': 85,
  'O(n log n)': 75,
  'O(n²)': 30,
  'O(n³)': 15,
  'O(2^n)': 5,
}

export const getComplexityScore = (complexity: string): number =>
  COMPLEXITY_SCORES[complexity] ?? 50

/** Weights for the theoretical overall score. Time matters most. */
export const THEORETICAL_WEIGHTS = {
  time: 0.6,
  space: 0.2,
  stability: 0.1,
  implementation: 0.1,
} as const

/** Weights for the actual-results overall score (comparisons vs swaps). */
export const ACTUAL_WEIGHTS = {
  time: 0.7,
  space: 0.3,
} as const

export const getRecommendation = (overallScore: number): string => {
  if (overallScore >= 80) return 'Excellent choice for most use cases'
  if (overallScore >= 70) return 'Good general-purpose algorithm'
  if (overallScore >= 60) return 'Suitable for specific scenarios'
  return 'Best for educational purposes'
}

/** Scores an algorithm from its documented properties. */
export const calculateTheoreticalMetrics = (
  algorithmKey: string,
  algorithm: AlgorithmInfo
): TheoreticalMetrics => {
  // Average case weighted higher than best/worst
  const timeScore =
    getComplexityScore(algorithm.timeComplexity.best) * 0.2 +
    getComplexityScore(algorithm.timeComplexity.average) * 0.6 +
    getComplexityScore(algorithm.timeComplexity.worst) * 0.2

  const spaceScore = getComplexityScore(algorithm.spaceComplexity)
  const stabilityScore = algorithm.stable ? 100 : 50

  const isSimple = algorithm.advantages.some(adv => {
    const text = adv.toLowerCase()
    return text.includes('simple') || text.includes('easy')
  })
  const implementationScore = isSimple ? 90 : 70

  const overallScore =
    timeScore * THEORETICAL_WEIGHTS.time +
    spaceScore * THEORETICAL_WEIGHTS.space +
    stabilityScore * THEORETICAL_WEIGHTS.stability +
    implementationScore * THEORETICAL_WEIGHTS.implementation

  return {
    algorithm: algorithmKey,
    timeComplexityScore: Math.round(timeScore),
    spaceComplexityScore: Math.round(spaceScore),
    stabilityScore,
    implementationScore,
    overallScore: Math.round(overallScore),
    recommendation: getRecommendation(overallScore),
  }
}

const average = (values: number[]): number =>
  values.length === 0 ? 0 : values.reduce((sum, v) => sum + v, 0) / values.length

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))

const round1 = (value: number) => Math.round(value * 10) / 10

/**
 * Scores an algorithm (0–10) from recorded runs.
 * Comparisons and swaps are normalised by n², the cost of the slowest
 * algorithms here, so O(n²) sorts land near the bottom of the scale.
 * Returns null when there are no runs to score.
 */
export const calculateActualScores = (runs: {
  comparisons: number[]
  swaps: number[]
  arraySizes: number[]
}): ActualScores | null => {
  if (runs.comparisons.length === 0) return null

  const n = average(runs.arraySizes)
  if (n <= 0) return null

  const comparisonRatio = average(runs.comparisons) / (n * n)
  const swapRatio = average(runs.swaps) / (n * n)

  const timeScore = clamp(10 - comparisonRatio * 20, 0, 10)
  const spaceScore = clamp(10 - swapRatio * 20, 0, 10)
  const overallScore = timeScore * ACTUAL_WEIGHTS.time + spaceScore * ACTUAL_WEIGHTS.space

  return {
    timeScore: round1(timeScore),
    spaceScore: round1(spaceScore),
    overallScore: round1(overallScore),
  }
}
