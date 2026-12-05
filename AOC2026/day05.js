const R = require('ramda');
const U = require('./util.js');

const input = U.getInput(__filename);

const bksp = (n) => n < 10 ? 0 : parseInt(n.toString().slice(0, -1));
const toOct = (n) => parseInt(n.toString(8));
const append = R.curry((d, n) => n === 0 ? d : parseInt(n.toString() + d));
const replace = R.curry((a, b, n) => parseInt(n.toString().replaceAll(a, b)));

const btnToFct = (btn) => {
  switch (true) {
  case btn === "[bksp]": return bksp;
  case btn === "[oct]":  return toOct;
  case /\[\d+\]/.test(btn): return append(parseInt(btn.slice(1, -1)));
  case /\[\d+->\d+\]/.test(btn):
      const [a, b] = btn.match(/\d+/g);
      return replace(a, b);
  case /\[\*\d+\]/.test(btn):
      return R.multiply(...btn.match(/\d+/));
  case /\[\/\d+\]/.test(btn):
      return (n) => Math.floor(R.divide(n, ...btn.match(/\d+/)));
  }
};

const check = R.curry((f, n) => f(n) >= 10000 ? n : f(n));

const buttons = R.compose(
  R.append(R.identity),
  R.map((f) => check(f)),
  R.map(btnToFct),
  R.split(' '))(input);

const step = R.compose(
  R.uniq,
  R.ap(buttons));

const initial = [0];
const nums = step(step(step(initial)));

console.log(R.sum(nums));

const fixedPoint = (f, i) =>
  R.until(x => R.equals(x, f(x)), f, i);

console.log(R.sum(fixedPoint(step, initial)));
