import Square from './Square';

export default function Board({ squares, onPlay, winningLine, gameOver }) {
  return (
    <div className="board" role="grid" aria-label="Tic tac toe board">
      {squares.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onPlay(index)}
          disabled={Boolean(value) || gameOver}
          isWinning={winningLine?.includes(index)}
          playerClass={value === 'X' ? 'square--x' : value === 'O' ? 'square--o' : ''}
        />
      ))}
    </div>
  );
}
