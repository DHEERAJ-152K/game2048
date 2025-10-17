// create empty board
export const createEmptyBoard = (size) => Array.from({ length: size }, () => Array(size).fill(0));

// deep clone
export const cloneBoard = (board) => board.map((row) => row.slice());

// transpose
export const transpose = (board) => board[0].map((_, c) => board.map((row) => row[c]));

// reverse rows
export const reverseRows = (board) => board.map((row) => row.slice().reverse());

// check equality
export const boardsEqual = (a, b) => {
  if (a.length !== b.length) return false;
  return a.every((row, r) => row.every((cell, c) => cell === b[r][c]));
};

// find random empty cell
export const getRandomEmptyCell = (board) => {
  const empties = [];
  board.forEach((row, r) => row.forEach((val, c) => val === 0 && empties.push([r, c])));
  if (!empties.length) return null;
  return empties[Math.floor(Math.random() * empties.length)];
};

// add random tile
export const addRandomTile = (board) => {
  const b = cloneBoard(board);
  const pos = getRandomEmptyCell(b);
  if (!pos) return b;
  const [r, c] = pos;
  b[r][c] = Math.random() < 0.9 ? 2 : 4;
  return b;
};

// slide & merge a line left
export const slideAndMergeLineLeft = (line) => {
  const filtered = line.filter((x) => x !== 0);
  const result = [];
  let gained = 0;
  let moved = false;

  for (let i = 0; i < filtered.length; i++) {
    if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
      const m = filtered[i] * 2;
      result.push(m);
      gained += m;
      i++;
      moved = true;
    } else result.push(filtered[i]);
  }

  while (result.length < line.length) result.push(0);
  if (!moved) moved = !boardsEqual([line], [result]);

  return { line: result, moved, gained };
};

// move board
export const moveBoard = (board, direction) => {
  const n = board.length;
  let working = cloneBoard(board);
  let moved = false;
  let totalGained = 0;

  const processRowsLeft = (mat) => {
    const newMat = [];
    let anyMoved = false;
    let gainedSum = 0;
    for (let r = 0; r < n; r++) {
      const { line: newLine, moved: lineMoved, gained } = slideAndMergeLineLeft(mat[r]);
      newMat.push(newLine);
      anyMoved ||= lineMoved;
      gainedSum += gained;
    }
    return { newMat, anyMoved, gainedSum };
  };

  let processed;
  switch (direction) {
    case "left":
      processed = processRowsLeft(working);
      working = processed.newMat;
      moved = processed.anyMoved;
      totalGained = processed.gainedSum;
      break;
    case "right":
      working = reverseRows(working);
      processed = processRowsLeft(working);
      working = reverseRows(processed.newMat);
      moved = processed.anyMoved;
      totalGained = processed.gainedSum;
      break;
    case "up":
      processed = processRowsLeft(transpose(working));
      working = transpose(processed.newMat);
      moved = processed.anyMoved;
      totalGained = processed.gainedSum;
      break;
    case "down":
      processed = processRowsLeft(reverseRows(transpose(working)));
      working = transpose(reverseRows(processed.newMat));
      moved = processed.anyMoved;
      totalGained = processed.gainedSum;
      break;
    default:
      return { board: cloneBoard(board), moved: false, gained: 0 };
  }

  return { board: working, moved, gained: totalGained };
};

// check we can move?
export const canMove = (board) =>
  board.some((row) => row.includes(0)) ||
  board.some((row) => row.some((cell, i) => cell === row[i + 1])) ||
  transpose(board).some((row) => row.some((cell, i) => cell === row[i + 1]));

// Check if game won
export const hasWon = (board, goal = 2048) =>
  board.some((row) => row.some((cell) => cell >= goal));
