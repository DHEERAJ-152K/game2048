export const getTileColor = (value) => {
  const colors = {
    0: "bg-gray-200",
    2: "bg-amber-100 text-gray-800",
    4: "bg-amber-200 text-gray-800",
    8: "bg-orange-300 text-white",
    16: "bg-orange-400 text-white",
    32: "bg-orange-500 text-white",
    64: "bg-red-400 text-white",
    128: "bg-indigo-400 text-white",
    256: "bg-indigo-600 text-white",
    512: "bg-purple-600 text-white",
    1024: "bg-rose-600 text-white",
    2048: "bg-emerald-500 text-white",
  };
  return colors[value] || "bg-black text-white";
};
