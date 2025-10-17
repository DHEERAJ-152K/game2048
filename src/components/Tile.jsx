import { getTileColor } from "../utils/tileUtils";

const Tile = ({ value, sizeClass }) => (
  <div
    className={`${sizeClass} ${getTileColor(value)} rounded-lg flex items-center justify-center font-bold shadow-md transition-all duration-150 ${
      value === 0 ? "" : "transform-gpu"
    }`}>
    {value !== 0 && value}
  </div>
);

export default Tile;
