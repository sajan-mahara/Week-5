
import { useCallback, useEffect, useState } from "react";

import GameBoard from "./components/GameBoard.jsx";
import Keyboard from "./components/Keyboard.jsx";
import GameModal from "./components/GameModal.jsx";

import { evaluateGuess } from "./utils/evaluateGuess.js";
import "./App.css";
// Available five-letter words for the game.
const WORD_BANK = [
  "REACT", "PLANT", "BRICK", "CLOUD", "SMILE",
  "GRAPE", "MOUSE", "LIGHT", "TRAIN", "CHAIR",
  "STONE", "WATER", "BREAD", "HEART", "FLAME"
];

const MAX_ATTEMPTS = 6;
const WORD_SIZE = 5;

// Select a random answer whenever a new game starts.
function chooseAnswer() {
  return WORD_BANK[
    Math.floor(Math.random() * WORD_BANK.length)
  ];
}

export default function App() {

  // Main states used to control the game.
  const [solutionWord, setSolutionWord] = useState(chooseAnswer);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

  // Store the color evaluation of every submitted guess.
  const [evaluations, setEvaluations] = useState([]);

  // Handle input from both physical and virtual keyboards.
  const handleKeyPress = useCallback((pressedKey) => {

    // Stop accepting input after the game has ended.
    if (gameStatus !== "IN_PROGRESS") return;

    const key = pressedKey.toUpperCase();

    // Remove the last letter when Backspace is pressed.
    if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      return;
    }

    // Submit the current word when Enter is pressed.
    if (key === "ENTER") {

      // A complete five-letter word is required.
      if (currentGuess.length !== WORD_SIZE) return;

      const checkedLetters = evaluateGuess(
        currentGuess,
        solutionWord
      );

      const updatedGuesses = [
        ...pastGuesses,
        currentGuess
      ];

      const updatedEvaluations = [
        ...evaluations,
        checkedLetters
      ];

      setPastGuesses(updatedGuesses);
      setEvaluations(updatedEvaluations);
      setCurrentGuess("");

      // Check whether the submitted word is correct.
      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      }

      // End the game after the sixth unsuccessful attempt.
      else if (updatedGuesses.length === MAX_ATTEMPTS) {
        setGameStatus("LOST");
      }

      return;
    }

    // Accept only alphabetical characters from A to Z.
    if (
      /^[A-Z]$/.test(key) &&
      currentGuess.length < WORD_SIZE
    ) {
      setCurrentGuess((previous) => previous + key);
    }

  }, [
    gameStatus,
    currentGuess,
    solutionWord,
    pastGuesses,
    evaluations
  ]);

  // Listen for physical keyboard input.
  useEffect(() => {

    function handlePhysicalKey(event) {

      const key = event.key.toUpperCase();

      if (
        key === "ENTER" ||
        key === "BACKSPACE" ||
        /^[A-Z]$/.test(key)
      ) {

        // Prevent Backspace from navigating away from the page.
        event.preventDefault();

        handleKeyPress(key);
      }
    }

    window.addEventListener(
      "keydown",
      handlePhysicalKey
    );

    // Remove the event listener when the effect is cleaned up.
    return () => {
      window.removeEventListener(
        "keydown",
        handlePhysicalKey
      );
    };

  }, [handleKeyPress]);

  // Reset all game information and begin a new round.
  function restartGame() {

    setSolutionWord(chooseAnswer());
    setCurrentGuess("");
    setPastGuesses([]);
    setEvaluations([]);
    setGameStatus("IN_PROGRESS");
  }

  return (
    <main className="app-shell">

      <header className="top-bar">

        <div className="brand-mark">W</div>

        <div>
          <p className="eyebrow">
            DAILY WORD CHALLENGE
          </p>

          <h1>Wordle</h1>
        </div>

      </header>

      <section className="intro-copy">
        <p>Find the hidden five-letter word.</p>

        <span>
          You have six attempts. Green means correct,
          yellow means misplaced.
        </span>
      </section>

      {/* Display the six-row guessing board. */}
      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        evaluations={evaluations}
      />

      <div className="attempt-counter">
        Attempt {Math.min(
          pastGuesses.length + 1,
          MAX_ATTEMPTS
        )} of {MAX_ATTEMPTS}
      </div>

      {/* Display the interactive virtual keyboard. */}
      <Keyboard
        onKeyPress={handleKeyPress}
        pastGuesses={pastGuesses}
        evaluations={evaluations}
      />

      <footer className="page-footer">
        <span>Built with React</span>
        <span>Think carefully · Have fun</span>
      </footer>

      {/* Display the win or loss message when appropriate. */}
      <GameModal
        status={gameStatus}
        answer={solutionWord}
        onRestart={restartGame}
      />

    </main>
  );
}
