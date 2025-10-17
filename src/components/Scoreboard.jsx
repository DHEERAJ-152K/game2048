import { RotateCcw } from "lucide-react";

const Scoreboard = ({ score, bestScore, resetGame }) => (
  <div className=" flex justify-between items-center mb-6 gap-4">
    <div className="flex gap-4">
      <div className="bg-orange-400 text-white rounded-lg px-6 py-3 shadow-md">
        <div className="text-xs font-semibold opacity-90">SCORE</div>
        <div className="text-2xl font-bold">{score}</div>
      </div>
      <div className="bg-orange-500 text-white rounded-lg px-6 py-3 shadow-md">
        <div className="text-xs font-semibold opacity-90">BEST</div>
        <div className="text-2xl font-bold">{bestScore}</div>
      </div>
    </div>
    <button
      onClick={resetGame}
      className=" transform translate-y-2.5 bg-gray-700 hover:bg-gray-800 text-white rounded-lg px-6 py-3 shadow-md transition-colors flex items-center gap-2 font-semibold">
      <RotateCcw size={20} />
      New Game
    </button>
  </div>
);

export default Scoreboard;
