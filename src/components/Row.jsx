
import Tile from "./Tile.jsx";

// Create one row containing exactly five letter tiles.
export default function Row({ word = "", result = [] }) {

  // Prepare five positions, including empty positions.
  const cells = Array.from({ length: 5 }, (_, index) => ({
    letter: word[index] || "",
    status: result[index] || ""
  }));

  return (
    <div className="board-row">

      {cells.map((cell, index) => (
        <Tile
          key={index}
          letter={cell.letter}
          status={cell.status}
        />
      ))}

    </div>
  );
}
