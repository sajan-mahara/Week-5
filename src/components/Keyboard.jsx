// Define the three rows of the virtual keyboard.
const KEY_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"]
];

// Find the current evaluation status of a particular letter.
function statusForKey(letter, pastGuesses, evaluations) {

  let bestStatus = "";

  pastGuesses.forEach((guess, rowIndex) => {

    guess.split("").forEach((character, columnIndex) => {

      if (character !== letter) return;

      const currentStatus = evaluations[rowIndex]?.[columnIndex];

      // Correct status has the highest priority.
      if (currentStatus === "correct") {
        bestStatus = "correct";
      }

      // Present status is used if the letter is not correct.
      else if (
        currentStatus === "present" &&
        bestStatus !== "correct"
      ) {
        bestStatus = "present";
      }

      // Absent is the lowest priority.
      else if (
        currentStatus === "absent" &&
        bestStatus === ""
      ) {
        bestStatus = "absent";
      }

    });
  });

  return bestStatus;
}

// Render the virtual keyboard and handle button clicks.
export default function Keyboard({
  onKeyPress,
  pastGuesses,
  evaluations
}) {

  return (
    <div className="keyboard" aria-label="On-screen keyboard">

      {KEY_ROWS.map((row, rowIndex) => (

        <div className="keyboard-row" key={rowIndex}>

          {row.map((keyName) => {

            const keyStatus = keyName.length === 1
              ? statusForKey(
                  keyName,
                  pastGuesses,
                  evaluations
                )
              : "";

            return (
              <button
                type="button"
                key={keyName}
                className={`key ${keyStatus} ${
                  keyName.length > 1 ? "wide-key" : ""
                }`}
                onClick={() => onKeyPress(keyName)}
                aria-label={
                  keyName === "BACKSPACE"
                    ? "Backspace"
                    : keyName
                }
              >
                {keyName === "BACKSPACE"
                  ? "⌫"
                  : keyName}
              </button>
            );

          })}

        </div>
      ))}

    </div>
  );
}
