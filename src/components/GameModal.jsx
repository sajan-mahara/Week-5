
// Display the final result when the game is completed.
export default function GameModal({
  status,
  answer,
  onRestart
}) {

  // Do not display the modal while the game is active.
  if (status === "IN_PROGRESS") {
    return null;
  }

  const hasWon = status === "WON";

  return (
    <div className="modal-backdrop" role="presentation">

      <section
        className="result-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="result-title"
      >

        <div className={`result-mark ${
          hasWon ? "success" : "failure"
        }`}>
          {hasWon ? "✓" : "!"}
        </div>

        <h2 id="result-title">
          {hasWon ? "Excellent work!" : "Game over"}
        </h2>

        <p>
          {hasWon
            ? "You discovered the hidden word."
            : "You have used all six attempts."}
        </p>

        <p className="answer-line">
          The answer was <strong>{answer}</strong>.
        </p>

        {/* Start another round using the restart callback. */}
        <button
          className="restart-button"
          onClick={onRestart}
        >
          Play again
        </button>

      </section>
    </div>
  );
}
