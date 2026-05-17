# Tic Tac Toe

A two-player Tic Tac Toe game built with React and Vite. Play on a 3×3 board with turn tracking, winner and draw detection, and a reset option.

## Features

- **3×3 game board** — click any empty cell to place your mark
- **Two-player turns** — X goes first, then players alternate
- **Winner detection** — highlights the winning line when a player wins
- **Draw detection** — detects when the board is full with no winner
- **New Game** — resets the board and starts a fresh match
- **Visual feedback** — active player indicator, status messages, and animated marks

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## How to play

1. Player **X** moves first.
2. Click an empty square to place your mark.
3. Players alternate until someone wins or the board is full (draw).
4. Click **New Game** to play again.

## Project structure

```
src/
├── App.jsx              # Game state and main layout
├── App.css              # Game styling
├── components/
│   ├── Board.jsx        # 3×3 grid
│   ├── Square.jsx       # Single cell
│   └── Status.jsx       # Turn / winner / draw message
└── utils/
    └── gameLogic.js     # Winner and draw logic
```

## Tech stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

Here is the deployed link - "https://tic-tac-toe-ten-khaki-56.vercel.app/"
