
import Row from "./Row.jsx";

// Display all six available guessing attempts.
export default function GameBoard({
  pastGuesses,
  currentGuess,
  evaluations
}) {

  const rows = [];

  // Generate six rows for the game board.
  for (let index = 0; index < 6; index += 1) {

    const submittedWord = pastGuesses[index];

    // Only the next available row displays the current input.
    const isActiveRow =
      index === pastGuesses.length && !submittedWord;

    const wordForRow =
      submittedWord || (isActiveRow ? currentGuess : "");

    rows.push(
      <Row
        key={index}
        word={wordForRow}
        result={
          submittedWord ? evaluations[index] : []
        }
      />
    );
  }

  return (
    <section
      className="game-board"
      aria-label="Six row word game board"
    >
      {rows}
    </section>
  );
}
