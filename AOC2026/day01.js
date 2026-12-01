const R = require('ramda');
const U = require('./util.js');

const input = U.getInput(__filename);

const prod = R.compose(R.product, U.toIntArr, R.map(R.nth(0)));

const orderedNums = R.compose(
  R.sortBy(R.nth(1)),
  R.toPairs,
  R.map(R.length),
  R.groupBy(R.identity),
  U.toIntArr,
  R.split("\n"))(input);

const max = R.compose(prod, R.takeLast(3))(orderedNums);
console.log(max);

const min = R.compose(prod, R.take(3))(orderedNums);
console.log(min);
