class Solution {
  isValidSudoku(board) {
    // so to be able to solve this problem whT WE WANT IS TGART:
    // we need 3 diff arrays to check and then puut the sets inside them so:
    let rows = [];
    let cols = [];
    let boxes = [];


    // now we need to fill these boxes up with sets so for that we will use a loop to fill them up:
    for(let i = 0; i<9; i++){
        rows.push(new Set());
        cols.push(new Set());
        boxes.push(new Set());
    }


    // now that is in place now we need a way to check what aer the rows n cols inside the sets:
    for(let r = 0; r<9; r++){
        for(let c = 0; c<9; c++){
            const val = board[r][c];


            // now to see if the box is empty then we just continue:
            if(val === '.') continue;

            // now this is the formula to get cell in each box so keep this in mind
            const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);

            // now we wanna compare against the answer to see if it is inside the :
            if(rows[r].has(val) || cols[c].has(val) || boxes[b].has(val)){
                return false;
            }


            rows[r].add(val);
            cols[c].add(val);
            boxes[b].add(val);
        }
    }

    return true

  }
}