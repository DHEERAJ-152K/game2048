const BoardSizeSelector = ({ boardSize, changeBoardSize }) => (
  <div className="mb-6 flex items-center gap-3">
    <span className="text-sm font-semibold text-gray-700">Board Size:</span>
    {[3, 4, 5].map((size) => (
      <button
        key={size}
        onClick={() => changeBoardSize(size)}
        className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
          boardSize === size
            ? "bg-purple-600 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}>
        {size}x{size}
      </button>
    ))}
  </div>
);

export default BoardSizeSelector;
