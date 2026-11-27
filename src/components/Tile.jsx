
// Display one letter inside an individual game tile.
export default function Tile({ letter = "", status = "" }) {

  return (
    <div
      className={`tile ${status} ${letter ? "filled" : ""}`}
      aria-label={
        letter ? `Letter ${letter}` : "Empty tile"
      }
    >
      {letter}
    </div>
  );
}
