// Compare the submitted guess with the hidden answer.
export function evaluateGuess(guess, answer) {

  // Initially, every letter is considered absent.
  const result = Array(guess.length).fill("absent");

  // Keep track of answer letters that have not been matched.
  const remainingLetters = answer.split("");

  // First pass: identify letters in their exact positions.
  for (let index = 0; index < guess.length; index += 1) {

    if (guess[index] === answer[index]) {
      result[index] = "correct";

      // Remove the matched letter to avoid counting it twice.
      remainingLetters[index] = null;
    }
  }

  // Second pass: check letters in incorrect positions.
  for (let index = 0; index < guess.length; index += 1) {

    if (result[index] === "correct") continue;

    const matchingPosition = remainingLetters.indexOf(
      guess[index]
    );

    if (matchingPosition !== -1) {
      result[index] = "present";

      // Mark this occurrence as already used.
      remainingLetters[matchingPosition] = null;
    }
  }

  return result;
}
