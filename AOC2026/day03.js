const R = require('ramda');
const U = require('./util.js');

const input = U.getInput(__filename);

const grid = R.compose(
  R.map(R.split('')),
  R.split("\n"))(input);

const isSquare = (grid, i, j, w, h) => (
                               grid[i        ][j        ] === '#'
                            && grid[i + w    ][j - h    ] === '#'
                            && grid[i + h    ][j + w    ] === '#'
                            && grid[i + w + h][j + w - h] === '#')

const countSquares = (grid) => {
  let alignedCount = 0;
  let count = 0;

  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid.length - 1; j++) {
      for (let w = 1; Math.max(i, j) + w < grid.length; w++) {
        for (let h = 1; Math.min(i, j) + h < grid.length && j - h >= 0 && i + w + h < grid.length; h++) {
          if (isSquare(grid, i, j, w, h)) count++;
        }
      }
    }
  }
  return [alignedCount, alignedCount + count];
};

const [alignedCount, totalCount] = countSquares(grid);
console.log(alignedCount);
console.log(totalCount);
