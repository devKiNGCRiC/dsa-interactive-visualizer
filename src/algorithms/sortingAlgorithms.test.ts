import { describe, it, expect } from 'vitest'
import {
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort,
  type SortingStep,
  type SortingContext,
} from './sortingAlgorithms'
import type { ArrayElement } from '../stores/algorithmStore'

type SortFn = (
  array: ArrayElement[],
  updateCallback: (step: SortingStep) => void,
  speed: number,
  context: SortingContext
) => Promise<void>

const algorithms: [string, SortFn][] = [
  ['bubbleSort', bubbleSort],
  ['selectionSort', selectionSort],
  ['insertionSort', insertionSort],
  ['mergeSort', mergeSort],
  ['quickSort', quickSort],
]

const toElements = (values: number[]): ArrayElement[] =>
  values.map((value, index) => ({ value, index, state: 'normal' }))

/**
 * Runs a sort and replays its steps on a separate copy, exactly as the UI
 * does (swap → swap two values, set_value → overwrite one value).
 * The replayed array is what the user sees, so that is what must end sorted.
 */
async function runAndReplay(sort: SortFn, values: number[]) {
  const displayed = [...values]
  const steps: SortingStep[] = []

  await sort(toElements(values), step => {
    steps.push(step)
    if (step.type === 'swap' && step.indices.length === 2) {
      const [i, j] = step.indices
      ;[displayed[i], displayed[j]] = [displayed[j], displayed[i]]
    }
    if (step.type === 'set_value' && step.value !== undefined && step.indices.length === 1) {
      displayed[step.indices[0]] = step.value
    }
  }, 0, { shouldStop: () => false })

  return { displayed, steps }
}

const ascending = (values: number[]) => [...values].sort((a, b) => a - b)

const cases: Record<string, number[]> = {
  'empty array': [],
  'single element': [42],
  'already sorted': [1, 2, 3, 4, 5, 6],
  'reverse sorted': [9, 8, 7, 6, 5, 4, 3, 2, 1],
  'duplicates': [5, 3, 5, 1, 3, 3, 9, 1],
  'all equal': [7, 7, 7, 7],
  'random': [38, 27, 43, 3, 9, 82, 10, 64, 15, 51, 2, 77],
}

describe.each(algorithms)('%s', (_name, sort) => {
  it.each(Object.entries(cases))('sorts the displayed array: %s', async (_label, values) => {
    const { displayed } = await runAndReplay(sort, values)
    expect(displayed).toEqual(ascending(values))
  })

  it('emits a complete step at the end', async () => {
    const { steps } = await runAndReplay(sort, [4, 1, 3, 2])
    expect(steps.at(-1)?.type).toBe('complete')
  })

  it('only references valid indices', async () => {
    const values = [6, 2, 9, 1, 5, 3]
    const { steps } = await runAndReplay(sort, values)
    for (const step of steps) {
      for (const index of step.indices) {
        expect(index).toBeGreaterThanOrEqual(0)
        expect(index).toBeLessThan(values.length)
      }
    }
  })

  it('stops early when asked to', async () => {
    const steps: SortingStep[] = []
    let calls = 0
    await sort(toElements([5, 4, 3, 2, 1]), step => steps.push(step), 0, {
      shouldStop: () => ++calls > 3,
    })
    expect(steps.some(s => s.type === 'complete')).toBe(false)
  })
})
