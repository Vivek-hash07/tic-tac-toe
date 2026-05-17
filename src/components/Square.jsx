export default function Square({ value, onClick, disabled, isWinning, playerClass }) {
  return (
    <button
      type="button"
      className={`square ${playerClass ?? ''} ${isWinning ? 'square--win' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={value ? `Cell: ${value}` : 'Empty cell'}
    >
      <span className="square__mark">{value}</span>
    </button>
  );
}
