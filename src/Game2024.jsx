import { useState, useEffect, useCallback } from "react";
import Board from "./components/Board";
import Controls from "./components/Controls";
import Scoreboard from "./components/Scoreboard";
import GameStatus from "./components/GameStatus";
import BoardSizeSelector from "./components/BoardSizeSelector";
import {
  createEmptyBoard,
  addRandomTile,
  moveBoard,
  canMove,
  hasWon,
} from "./utils/boardUtils";
import { getBestScore, setBestScore } from "./utils/storage";

const Game2048 = () => {
  const [boardSize, setBoardSize] = useState(4);
  const [board, setBoard] = useState(() => addRandomTile(addRandomTile(createEmptyBoard(4))));
  const [score, setScore] = useState(0);
  const [bestScore, setBest] = useState(getBestScore());
  const [gameStatus, setGameStatus] = useState("playing");

  const initBoard = useCallback((size) => {
    const b = addRandomTile(addRandomTile(createEmptyBoard(size)));
    setBoard(b);
    setScore(0);
    setGameStatus("playing");
  }, []);

  const changeBoardSize = (size) => {
    setBoardSize(size);
    initBoard(size);
  };

  const handleMove = useCallback(
    (direction) => {
      setBoard((prevBoard) => {
        if (gameStatus !== "playing") return prevBoard;
        const { board: movedBoard, moved, gained } = moveBoard(prevBoard, direction);
        if (!moved) return prevBoard;

        const withTile = addRandomTile(movedBoard);

        setScore((prev) => {
          const updated = prev + gained;
          if (updated > bestScore) {
            setBest(updated);
            setBestScore(updated);
          }
          return updated;
        });

        if (hasWon(withTile)) setGameStatus("won");
        else if (!canMove(withTile)) setGameStatus("lost");
        else setGameStatus("playing");

        return withTile;
      });
    },
    [gameStatus, bestScore]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat) return;
      if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      handleMove(e.key.replace("Arrow", "").toLowerCase());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleMove]);

  const resetGame = useCallback(() => initBoard(boardSize), [boardSize, initBoard]);

  const getTileSize = () => {
    const sizes = { 3: "w-24 h-24 text-3xl", 4: "w-20 h-20 text-2xl", 5: "w-16 h-16 text-xl", 6: "w-14 h-14 text-lg" };
    return sizes[boardSize] || "w-12 h-12 text-base";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
        <div className="text-center mb-6">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">2048</h1>
          <p className="text-gray-600">Join tiles to reach 2048!</p>
        </div>

        <Scoreboard score={score} bestScore={bestScore} resetGame={resetGame} />
        <BoardSizeSelector boardSize={boardSize} changeBoardSize={changeBoardSize} />
        <Board gameStatus={gameStatus} board={board} boardSize={boardSize} getTileSize={getTileSize} />
        <GameStatus gameStatus={gameStatus} />
        <Controls gameStatus={gameStatus} handleMove={handleMove} />
        

        <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-700">
          <h4 className="font-bold mb-2">How to Play:</h4>
          <ul className="space-y-1 list-disc list-inside">
            <li>Use arrow keys or buttons to move tiles</li>
            <li>Tiles with the same number merge when they touch</li>
            <li>Create a tile with 2048 to win!</li>
            <li>Change board size for different difficulty levels</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Game2048;
