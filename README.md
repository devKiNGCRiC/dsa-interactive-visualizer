# 🚀 AlgoVisualizer Pro

An interactive web app for learning sorting algorithms by watching them run. Every comparison and swap is animated, counted and scored, so you can see *why* one algorithm beats another, not just read that it does.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)
[![CI](https://github.com/devKiNGCRiC/dsa-interactive-visualizer/actions/workflows/ci.yml/badge.svg)](https://github.com/devKiNGCRiC/dsa-interactive-visualizer/actions/workflows/ci.yml)

**🌐 Live demo: [algovisualizer-pro.vercel.app](https://algovisualizer-pro.vercel.app)**

![AlgoVisualizer Pro home](screenshots/01-home.png)

---

## 📸 Screenshots

### Sorting in progress
Quick Sort mid-run: compared bars turn yellow, and a live status line explains the current step ("Comparing 61 with pivot 32").

![Sorting in progress](screenshots/02-sorting-in-progress.png)

### Interactive Learning Mode
A plain-language explanation, step-by-step breakdown and learning tips for the selected algorithm.

![Learning mode](screenshots/03-learning-mode.png)

### Side-by-side comparison
Pick any two algorithms to compare complexity, stability, advantages, drawbacks and best use cases.

![Side-by-side comparison](screenshots/04-side-by-side.png)

### Algorithm comparison & scoring
Algorithms are ranked by time, space, stability and implementation scores, with an auto-generated insight panel.

![Algorithm comparison](screenshots/05-algorithm-comparison.png)

### Performance analytics
Charts built from your own runs: average operations per algorithm, performance trends and usage.

![Performance graphs](screenshots/06-performance-graphs.png)

### Algorithm information cards
Expandable cards with the definition, complexity analysis, pros and cons, and code examples in several languages.

![Algorithm information](screenshots/07-algorithm-info.png)

<table>
  <tr>
    <td width="70%"><b>🌙 Dark mode</b><br/><img src="screenshots/08-dark-mode.png" alt="Dark mode"/></td>
    <td width="30%"><b>📱 Mobile</b><br/><img src="screenshots/09-mobile.png" alt="Mobile view"/></td>
  </tr>
</table>

---

## ✨ Features

### 🔄 Sorting visualizer
- **5 algorithms:** Bubble, Selection, Insertion, Merge and Quick Sort
- **Step-by-step animation** with color-coded states: 🔵 normal · 🟡 comparing · 🔴 swapping · 🟢 sorted
- **Live statistics:** comparisons and swaps update as the algorithm runs
- **Live step explanation** describing what the algorithm is doing right now
- **Controls:** speed (1–500%), array size (5–100), shuffle, reset and custom array input

### 📚 Learning tools
- **Interactive Learning Mode:** how it works, numbered steps and tips
- **Algorithm information cards:** definition, best/average/worst complexity, space complexity, advantages, disadvantages and use cases
- **Code examples** in TypeScript, JavaScript, Python and Java, with one-click copy
- **Side-by-side comparison** of any two algorithms

### 📊 Comparison & analytics
- **Two comparison modes:**
  - *Theoretical:* scores from complexity, stability and implementation simplicity
  - *Actual results:* scores from the comparisons and swaps your runs really made
- **Sort the ranking** by overall, time or space score
- **Performance charts** (Recharts): average operations per algorithm, trends across runs, algorithm usage

### 💾 Export & share
- Export session results as **TXT** (readable report), **JSON** or **CSV** (opens in Excel or Google Sheets)
- Copy the report to the clipboard, or use the native share sheet on supported devices
- Share buttons for X (Twitter), LinkedIn and Facebook

### 🎨 Experience
- **Light/dark theme**, remembered between visits
- **Responsive** layout from phones to wide desktops
- Smooth transitions with Framer Motion
- Extra pages: About, Contact, Resources, Support, Privacy and Terms

---

## 🎯 How scoring works

In **Actual Results** mode, scores (0–10) come from your real runs, averaged per algorithm and normalised by `n²` (array size squared), the cost of the slowest sorts:

| Score | Formula | Meaning |
|---|---|---|
| ⏱️ Time | `10 − (avg_comparisons / n²) × 20` | Fewer comparisons → higher score |
| 💾 Space | `10 − (avg_swaps / n²) × 20` | Fewer swaps/writes → higher score |
| ⭐ Overall | `0.7 × Time + 0.3 × Space` | Comparisons matter most |

In **Theoretical** mode the overall score (0–100) is a weighted mix: time complexity 60%, space complexity 20%, stability 10% and implementation simplicity 10%. O(n log n) sorts always rank above O(n²) sorts.

The formulas live in [`src/utils/scoring.ts`](src/utils/scoring.ts) and are covered by unit tests.

---

## 🛠️ Tech stack

| Area | Tools |
|---|---|
| Framework | React 19 + TypeScript 5.8 |
| Build | Vite 7 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| State | Zustand (with `persist` for theme) |
| Charts | Recharts |
| Routing | React Router 7 |
| Icons | Lucide React |
| Contact form | EmailJS |
| Hosting | Vercel |

---

## 🚀 Getting started

**Prerequisites:** Node.js 22.12+ (or 24+) and npm.

```bash
# 1. Clone
git clone https://github.com/devKiNGCRiC/dsa-interactive-visualizer.git
cd dsa-interactive-visualizer

# 2. Install
npm install

# 3. (Optional) environment variables for analytics and the contact form
cp .env.example .env.local   # then fill in your own keys

# 4. Run
npm run dev                  # http://localhost:5173
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm test` | Run the test suite (Vitest) |
| `npm run lint` | Run ESLint |

---

## 📖 How to use

1. **Pick an algorithm** at the top of the visualizer.
2. **Set up the array:** drag the size slider, hit **Shuffle**, or enter your own with **Custom Array**.
3. **Press Start Sort** and adjust the speed slider while it runs.
4. **Turn on Learning Mode** to follow along step by step.
5. **Run several algorithms**, then scroll down to compare their scores and charts.
6. **Export** your results as TXT, JSON or CSV.

---

## 🏗️ Project structure

```
src/
├── algorithms/          # Sorting (and upcoming pathfinding) implementations + tests
├── components/
│   ├── Common/          # Comparison, charts, learning mode, export, theme toggle, share…
│   ├── Layout/          # Header, Footer
│   ├── Pages/           # About, Contact, Resources, Support, Privacy, Terms
│   ├── Sorting/         # Visualizer, controls, playback
│   ├── Pathfinding/     # Coming soon
│   └── DataStructures/  # Coming soon
├── data/                # Algorithm metadata, explanations, code examples
├── stores/              # Zustand stores (algorithm state, theme)
├── types/
└── utils/               # Pure helpers (scoring) with tests
screenshots/             # Images used in this README
docs/                    # Project report and technical docs
```

---

## 📋 Roadmap

- [x] Sorting visualizer with 5 algorithms
- [x] Live metrics, learning mode and code examples
- [x] Theoretical and actual-results comparison with scoring
- [x] Performance charts and result export
- [x] Dark mode and mobile layout
- [ ] **Pathfinding:** Dijkstra, A*, BFS, DFS on an interactive grid
- [ ] **Data structures:** stack, queue, binary tree, hash table, graph
- [ ] **More sorts:** Heap, Radix and Counting Sort

See [ROADMAP.md](ROADMAP.md) for more detail.

---

## 🤝 Contributing

Contributions are welcome, from fixing a typo to adding a new algorithm. Read **[CONTRIBUTING.md](CONTRIBUTING.md)** for setup, how the visualizer works, a step-by-step guide to adding an algorithm, and the PR checklist.

Found a bug or have an idea? [Open an issue](https://github.com/devKiNGCRiC/dsa-interactive-visualizer/issues). To report a security problem privately, use [Report a vulnerability](https://github.com/devKiNGCRiC/dsa-interactive-visualizer/security/advisories/new) (see [SECURITY.md](SECURITY.md)).

---

## 📄 License

Released under the [MIT License](LICENSE).

## 👨‍💻 Author

**Raj Roy (devKiNGCRiC)**

[![GitHub](https://img.shields.io/badge/GitHub-devKiNGCRiC-181717?logo=github)](https://github.com/devKiNGCRiC)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-raj--roy-0A66C2?logo=linkedin)](https://www.linkedin.com/in/raj-roy-kc2806/)
[![X](https://img.shields.io/badge/X-@KiNGCRiC28-000000?logo=x)](https://x.com/KiNGCRiC28)
[![Portfolio](https://img.shields.io/badge/Portfolio-rajroy.pages.dev-FF7139)](https://rajroy.pages.dev)

---

⭐ **If this helped you understand algorithms, consider starring the repo!**
