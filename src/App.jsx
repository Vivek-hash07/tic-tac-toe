import { useState } from 'react';
import Board from './components/Board';
import Status from './components/Status';
import { calculateWinner, isDraw } from './utils/gameLogic';
import './App.css';

const EMPTY_BOARD = Array(9).fill(null);

export default function App() {
  const [squares, setSquares] = useState(EMPTY_BOARD);
  const [xIsNext, setXIsNext] = useState(true);

  const result = calculateWinner(squares);
  const winner = result?.winner ?? null;
  const winningLine = result?.line ?? null;
  const draw = isDraw(squares);
  const gameOver = Boolean(winner || draw);
  const currentPlayer = xIsNext ? 'X' : 'O';

  function handlePlay(index) {
    if (squares[index] || gameOver) return;

    const next = squares.slice();
    next[index] = currentPlayer;
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function handleReset() {
    setSquares(EMPTY_BOARD);
    setXIsNext(true);
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1>Tic Tac Toe</h1>
        <p className="app__subtitle">Two players · X goes first</p>
      </header>

      <Status winner={winner} isDraw={draw} currentPlayer={currentPlayer} />

      <div className="scoreboard">
        <div
          className={`score-card score-card--x ${!xIsNext && !gameOver ? 'score-card--active' : ''}`}
        >
          <span className="score-card__label">Player X</span>
          <span className="score-card__mark">X</span>
        </div>
        <div
          className={`score-card score-card--o ${xIsNext && !gameOver ? 'score-card--active' : ''}`}
        >
          <span className="score-card__label">Player O</span>
          <span className="score-card__mark">O</span>
        </div>
      </div>

      <Board
        squares={squares}
        onPlay={handlePlay}
        winningLine={winningLine}
        gameOver={gameOver}
      />

      <button type="button" className="reset-btn" onClick={handleReset}>
        New Game
      </button>
    </main>
  );
}
