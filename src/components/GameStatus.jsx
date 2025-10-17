import { Trophy, XCircle } from "lucide-react";

const GameStatus = ({ gameStatus }) => {
  if (gameStatus === "won")
    return (
      <div className="bg-green-100 border-2 border-green-500 rounded-lg p-4 mb-4 flex items-center gap-3">
        <Trophy className="text-green-600" size={32} />
        <div>
          <h3 className="font-bold text-green-800 text-lg">You Won!</h3>
          <p className="text-green-700 text-sm">
            You reached 2048! Keep playing or start a new game.
          </p>
        </div>
      </div>
    );

  if (gameStatus === "lost")
    return (
      <div className="bg-red-100 border-2 border-red-500 rounded-lg p-4 mb-4 flex items-center gap-3">
        <XCircle className="text-red-600" size={32} />
        <div>
          <h3 className="font-bold text-red-800 text-lg">Game Over!</h3>
          <p className="text-red-700 text-sm">No more moves possible. Try again!</p>
        </div>
      </div>
    );

  return null;
};

export default GameStatus;
