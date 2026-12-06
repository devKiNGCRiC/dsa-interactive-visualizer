# Contributing to AlgoVisualizer Pro

Thanks for wanting to help! Whether it's a typo fix, a new algorithm or a bug report, every contribution is welcome. This guide explains how to get set up and what we look for in a pull request.

## Ways to contribute

- **Report a bug:** [open an issue](https://github.com/devKiNGCRiC/dsa-interactive-visualizer/issues/new/choose) and pick **Bug report**. The form asks for steps to reproduce, what you expected, and your browser/device. A screenshot helps a lot.
- **Suggest a feature:** open an issue describing the idea and who it helps. For anything big, please discuss it in an issue *before* writing code, so your work doesn't clash with something already planned.
- **Improve explanations:** algorithm text, learning tips and code examples live in [`src/data/algorithmData.ts`](src/data/algorithmData.ts) and [`src/components/Common/ExplanationMode.tsx`](src/components/Common/ExplanationMode.tsx). Clearer wording is a great first contribution.
- **Write code:** pick an issue or something from the [roadmap](#good-places-to-start).

## Getting set up

You need **Node.js 22.12+ or 24+** and npm.

```bash
# 1. Fork the repo on GitHub, then clone your fork
git clone https://github.com/<your-username>/dsa-interactive-visualizer.git
cd dsa-interactive-visualizer

# 2. Install dependencies
npm install

# 3. Start the dev server (http://localhost:5173)
npm run dev
```

Environment variables are only needed for analytics and the contact form. The visualizer works without them. If you need them, copy `.env.example` to `.env.local` and use your own keys. **Never commit `.env.local`.**

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Re-run tests as you edit |
| `npm run lint` | Lint with ESLint |
| `npm run build` | Type-check and build for production |

## Project layout

```
src/
├── algorithms/      # Sorting algorithms (pure async functions) + tests
├── components/
│   ├── Common/      # Shared UI: comparison, charts, learning mode, export…
│   ├── Layout/      # Header, Footer
│   ├── Pages/       # About, Contact, Resources, Support, Privacy, Terms
│   └── Sorting/     # Visualizer, controls, playback
├── data/            # Algorithm metadata, explanations and code examples
├── stores/          # Zustand state (array, stats, theme)
└── utils/           # Pure helpers such as scoring, with tests
```

## How the visualizer works

Each sorting algorithm is an `async` function that **does not touch the UI directly**. Instead it reports what it is doing through a callback, one *step* at a time:

```ts
updateCallback({ type: 'compare', indices: [i, j], message: `Comparing ${a} and ${b}` })
await new Promise(resolve => setTimeout(resolve, speed))
```

| Step type | Meaning | What the UI does |
|---|---|---|
| `compare` | Two elements are being compared | Highlights them yellow, counts a comparison |
| `swap` | Two elements swap places | Swaps the values, highlights red, counts a swap |
| `set_value` | One position gets a new value (e.g. merge) | Writes the value, counts a swap |
| `set_sorted` | Elements are in their final position | Turns them green |
| `complete` | Sorting finished | Marks everything sorted, saves stats |

Two rules every algorithm must follow:

1. **The steps alone must sort the array.** The UI replays `swap` and `set_value` steps on its own copy, so if a step is missing or wrong, the bars end up unsorted even if your internal array is fine. The tests check exactly this.
2. **Check `context.shouldStop()`** inside loops and after each `await`, and return early when it's true, so the Stop button works.

## Adding a new sorting algorithm

Using Heap Sort as an example:

1. **Implement it** in [`src/algorithms/sortingAlgorithms.ts`](src/algorithms/sortingAlgorithms.ts) as `export async function heapSort(array, updateCallback, speed, context)`, emitting steps as described above and ending with a `complete` step.
2. **Add its data** to [`src/data/algorithmData.ts`](src/data/algorithmData.ts) under a key like `heap`: name, definition, complexities, `stable`, `inPlace`, advantages, disadvantages, use case and code examples.
3. **Register it** where the sorts are started and listed:
   - the `algorithms` list and the `switch` in [`SortingControls.tsx`](src/components/Sorting/SortingControls.tsx)
   - the `switch` in [`SortingSection.tsx`](src/components/Sorting/SortingSection.tsx)
   - the complexity maps in both files
4. **Add learning content** in [`ExplanationMode.tsx`](src/components/Common/ExplanationMode.tsx) and a chart color in [`ComplexityGraphs.tsx`](src/components/Common/ComplexityGraphs.tsx).
5. **Add it to the tests:** append `['heapSort', heapSort]` to the `algorithms` list in [`sortingAlgorithms.test.ts`](src/algorithms/sortingAlgorithms.test.ts). It then runs through every existing test case automatically.

## Code style

- **TypeScript everywhere.** Avoid `any`; add types for new data shapes.
- **Function components and hooks.** Shared state goes in a Zustand store in `src/stores/`.
- **Tailwind for styling.** Every new UI element needs `dark:` variants so it works in dark mode.
- **Keep logic out of components.** Calculations go in `src/utils/` or `src/algorithms/` as pure functions, so they can be tested.
- **Accessibility:** icon-only buttons need an `aria-label`, form inputs need a `<label>`, and don't rely on color alone to convey meaning.
- **Match the surrounding code.** Readable names beat clever one-liners. Comment the *why*, not the *what*.

## Tests

Tests use [Vitest](https://vitest.dev) and sit next to the code they test (`*.test.ts`).

- New algorithms must be added to the algorithm test list (see above).
- New logic in `src/utils/` or `src/algorithms/` needs tests.
- Bug fixes should include a test that fails without the fix, where practical.

## Submitting a pull request

1. **Create a branch** from `main`:
   ```bash
   git checkout -b feature/heap-sort     # or fix/stop-button-merge-sort
   ```
2. **Make your change** and keep it focused. One feature or fix per PR is much easier to review.
3. **Check it locally.** All three must pass:
   ```bash
   npm run lint
   npm test
   npm run build
   ```
4. **Try it in the browser:** light and dark mode, plus a narrow (mobile) window if you touched the UI.
5. **Commit** with a clear message in the imperative mood:
   ```
   Add Heap Sort visualization
   Fix Stop button not halting Merge Sort
   ```
6. **Push and open a PR** against `main`. In the description, say:
   - what changed and why
   - how you tested it
   - screenshots or a short GIF for any visual change
   - the issue it closes, if any (`Closes #12`)

   The PR description is pre-filled with a template and checklist to help.

7. **Wait for CI.** GitHub Actions runs lint, tests and the build on every pull request. If a check fails, click **Details** to see why, push a fix to the same branch, and it runs again.

A maintainer will review it. Don't worry if changes are requested; that's a normal part of the process.

## Good places to start

From the [roadmap](ROADMAP.md):

- **More sorts:** Heap Sort, Radix Sort, Counting Sort
- **Pathfinding:** grid visualizer with BFS, DFS, Dijkstra and A*. Groundwork exists in [`src/algorithms/pathfindingAlgorithms.ts`](src/algorithms/pathfindingAlgorithms.ts).
- **Data structures:** stack, queue, binary tree and hash table visualizations
- **Tests:** component tests for the controls and the comparison table
- **Accessibility:** keyboard shortcuts for play, stop and shuffle

## Security

Please **don't** report security problems in public issues. Use [**Report a vulnerability**](https://github.com/devKiNGCRiC/dsa-interactive-visualizer/security/advisories/new) instead, so only the maintainer sees it. See [SECURITY.md](SECURITY.md) for details.

## License

By contributing, you agree that your contributions are licensed under the project's [MIT License](README.md#-license).
