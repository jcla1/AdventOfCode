const R = require('ramda');
const U = require('./util.js');

const input = U.getInput(__filename);

const colors = "roygbv";
const distance = (cur, next) => {
  if (cur === next) return 6;
  return (6 + colors.indexOf(next) - colors.indexOf(cur)) % 6;
}

const totalDistance = R.reduce(([cur, d], next) => [next, d + distance(cur, next)], ["r", 0], input)[1];
console.log(totalDistance);

const tallies = R.compose(
  R.map(R.length),
  R.groupBy(R.identity),
  R.split(''))(input);

for (let i = 0; i < colors.length; i++) {
  const color = colors[i];
  if (tallies[color]) continue;
  tallies[color] = 0;
}

const argMaxBy = R.curry((fn, list) =>
  R.isEmpty(list) ? undefined : R.reduce(R.maxBy(fn), list[0], list)
);

const getMaxDistColor = (cur) => argMaxBy((next) =>
  tallies[next] > 0 ? distance(cur, next) : 0, R.keys(tallies));

let currentColor = "r";
let maxDistance = 0;
while (U.maximum(R.values(tallies)) > 0) {
  const next = getMaxDistColor(currentColor);
  // Potential for optimizing: we know, if tallies[next] > 1, that we'll stay on
  // that color until that color's tally has reached zero.
  maxDistance += distance(currentColor, next);
  tallies[next]--;
  currentColor = next;
}
console.log(maxDistance);
