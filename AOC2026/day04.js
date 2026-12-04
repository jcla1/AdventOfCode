const R = require('ramda');
const U = require('./util.js');

const input = U.getInput(__filename);

const barcodes = R.compose(
  R.split("\n"))(input);

const indexOfFirstMismatch = (inPrefix, bc) => {
  let prefix = [...inPrefix];

  const matches = (i) => {
    if (bc[i] === '?') return true;

    if (prefix[i % prefix.length] === '?') {
      prefix[i % prefix.length] = bc[i];
      return true;
    }

    return prefix[i % prefix.length] === bc[i];
  };

  for (let i = 0; i < bc.length; i++) {
    if (!matches(i)) return i;
  }
  return -1;
};

const countMinInstr = (bc) => {
  let prefix = bc[0];

  let i = indexOfFirstMismatch(prefix, bc);
  while (i !== -1) {
    // Could try to be more clever here, but it is
    // unclear how to count the minimum necessary
    // extention of the prefix.
    prefix = bc.slice(0, prefix.length + 1);

    i = indexOfFirstMismatch(prefix, bc);
  }
  return prefix.length;
};

const totalInstrCount = R.compose(
  R.sum,
  R.map(countMinInstr))(barcodes);

console.log(totalInstrCount);

const longBarcode = R.reduce(R.concat, "", barcodes);
console.log(countMinInstr(longBarcode));
