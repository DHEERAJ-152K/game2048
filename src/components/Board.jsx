import Tile from "./Tile";

const Board = ({ gameStatus, board, boardSize, getTileSize }) => {
  
  console.log(gameStatus);
  
  return (
    <div className={`bg-gray-300 rounded-2xl p-4 mb-6 inline-block w-full`}>
      <div
        className={`${gameStatus === "lost" ? "opacity-35" : "opacity-100"} grid gap-3 mx-auto`}
        style={{
          gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
          maxWidth: "fit-content",
        }}>
        {board.map((row, i) =>
          row.map((cell, j) => <Tile key={`${i}-${j}`} value={cell} sizeClass={getTileSize()} />)
        )}
      </div>
    </div>
  );
};

export default Board;
