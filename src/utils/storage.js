const STORAGE_KEY_BEST = "2048_best_score_v1";

export const getBestScore = () => {
  const val = parseInt(localStorage.getItem(STORAGE_KEY_BEST) || "0", 10);
  return isNaN(val) ? 0 : val;
};

export const setBestScore = (score) => {
  localStorage.setItem(STORAGE_KEY_BEST, String(score));
};
