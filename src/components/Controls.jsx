
const Controls = ({gameStatus, handleMove }) => (
  <div className="mb-6">
    <p className="text-center text-sm text-gray-600 mb-3">
      Use arrow keys or buttons to play
    </p>
    <div className=" grid grid-cols-3 gap-2 max-w-xs mx-auto">
      <div></div>
      <button
        onClick={(e) => {
          e.preventDefault();
          handleMove("up");
        }}
        className={` ${gameStatus!=="playing"?"cursor-not-allowed bg-gray-400 ":"bg-gray-950  hover:bg-gray-700"} text-white rounded-lg py-3 px-6 font-bold shadow-md transition-colors`}>
        ↑
      </button>
      <div></div>
      <button
        onClick={(e) => {
          e.preventDefault();
          handleMove("left");
        }}
        className={` ${gameStatus!=="playing"?"cursor-not-allowed bg-gray-400 ":"bg-gray-950  hover:bg-gray-700"} text-white rounded-lg py-3 px-6 font-bold shadow-md transition-colors`}>
        ←
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          handleMove("down");
        }}
        className={` ${gameStatus!=="playing"?"cursor-not-allowed bg-gray-400 ":"bg-gray-950  hover:bg-gray-700"} text-white rounded-lg py-3 px-6 font-bold shadow-md transition-colors`}>
        ↓
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          handleMove("right");
        }}
        className={` ${gameStatus!=="playing"?"cursor-not-allowed bg-gray-400 ":"bg-gray-950  hover:bg-gray-700"} text-white rounded-lg py-3 px-6 font-bold shadow-md transition-colors`}>
        →
      </button>
    </div>
  </div>
);

export default Controls;
