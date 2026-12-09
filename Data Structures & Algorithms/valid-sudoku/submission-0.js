class Solution {
  isValidSudoku(board) {
    // One Set per row, per column and per box (9 of each).
    // A Set remembers which digits we've already seen there.
    const rows = [];
    const cols = [];
    const boxes = [];
    for (let i = 0; i < 9; i++) {
      rows.push(new Set());
      cols.push(new Set());
      boxes.push(new Set());
    }

    // Visit every cell once
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = board[r][c];

        // Empty cell, nothing to check
        if (val === '.') continue;

        // Which 3x3 box is this cell in? (0 to 8)
        // floor(r/3) = box row, floor(c/3) = box column
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);

        // Seen this digit already in this row, column or box? Then it's invalid
        if (rows[r].has(val) || cols[c].has(val) || boxes[b].has(val)) {
          return false;
        }

        // Otherwise remember it in all three places
        rows[r].add(val);
        cols[c].add(val);
        boxes[b].add(val);
      }
    }

    // Got through every cell with no duplicates
    return true;
  }
}