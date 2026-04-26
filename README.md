# Algorythm — DSA Algorithm Visualization Platform

A full-stack, production-grade web application for interactive, animated algorithm visualization. Built with React + Vite, Tailwind CSS, Framer Motion, D3.js, Monaco Editor, and Express.js.

## 🚀 Features

- **12+ Algorithms** across 5 categories
- **Step-by-step animated visualizations** with highlighted active elements
- **Step explanation panel** — plain English description of each step
- **Active code line highlighting** synchronized to animation
- **Monaco Editor** — full IDE experience for custom code
- **Sandboxed JS execution** — run your code safely
- **8 LeetCode-style problems** with visualizable solutions
- **Glassmorphism theme** with responsive design
- **Framer Motion animations** throughout
- **Daily Inspiration** — built-in "Quote of the Day" system
- **AI Integration (AlgoKun)** — an AI assistant for logic breakdowns

## ⚙️ Our Workflow

1. **Choose an Algorithm**: Select from our categorized dashboard.
2. **Configure Input State**: The platform prepares the required data structure.
3. **Step-by-Step UI Execution**: Watch the UI map exactly to the tracking code.
4. **AI Assistance (AlgoKun)**: Get plain English explanations for any step.

## 🔮 Future Aspects

- **Expanded Algorithm Library** (Network Flow, String Matching).
- **Multi-Language Support** (Python, Java, C++).
- **User Accounts & Cloud Saves**.
- **Collaborative Rooms** for real-time multiplayer learning.

## 📁 Project Structure

```text
algorythm/
├── frontend/          # React + Vite app (port 5173)
│   └── src/
│       ├── algorithms/  # Pure JS step generators
│       ├── components/  # UI components
│       ├── pages/       # 5 pages
│       ├── store/       # Zustand state
│       └── data/        # Algorithm + problems data
└── backend/           # Express API (port 4000)
    └── src/
        └── routes/    # algorithms, problems, execute
```

## ⚡ Quick Start

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🎯 Algorithms Included

| Category | Algorithm | Complexity |
|---|---|---|
| Sorting | Bubble Sort | O(n²) |
| Sorting | Merge Sort | O(n log n) |
| Sorting | Quick Sort | O(n log n) avg |
| Searching | Linear Search | O(n) |
| Searching | Binary Search | O(log n) |
| Graphs | BFS | O(V+E) |
| Graphs | DFS | O(V+E) |
| Graphs | Dijkstra | O((V+E) log V) |
| Trees | BST Insertion | O(h) |
| Trees | Inorder Traversal | O(n) |
| DP | Fibonacci | O(n) |
| DP | 0/1 Knapsack | O(n×W) |

## 🎨 Tech Stack

**Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, D3.js, Monaco Editor, Zustand, React Router, Lucide React.
**Backend**: Express.js, helmet, cors, express-rate-limit, Sandboxed code execution.

## 📄 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/algorithms` | List all algorithms |
| GET | `/api/problems` | List all problems |
| POST | `/api/execute` | Execute JS code (sandboxed) |

## 🚀 Deployment

**Frontend (Vercel)**: `npm run build` and deploy `dist/`
**Backend (Render)**: Set build command to `npm install` and start command to `npm start`
