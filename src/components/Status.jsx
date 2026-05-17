export default function Status({ winner, isDraw, currentPlayer }) {
  let message;
  let statusClass = 'status';

  if (winner) {
    message = (
      <>
        <span className={`player-badge player-badge--${winner.toLowerCase()}`}>
          {winner}
        </span>{' '}
        wins!
      </>
    );
    statusClass += ' status--winner';
  } else if (isDraw) {
    message = "It's a draw!";
    statusClass += ' status--draw';
  } else {
    message = (
      <>
        <span className={`player-badge player-badge--${currentPlayer.toLowerCase()}`}>
          {currentPlayer}
        </span>
        's turn
      </>
    );
    statusClass += ` status--turn status--${currentPlayer.toLowerCase()}`;
  }

  return (
    <p className={statusClass} role="status" aria-live="polite">
      {message}
    </p>
  );
}
