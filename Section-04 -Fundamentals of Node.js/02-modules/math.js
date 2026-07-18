'use strict';

function sum(...args) {
  return args.reduce((curr, acc) => curr + acc);
}

function product(...args) {
  return args.reduce((curr, acc) => curr * acc);
}

const globalVar = 'Tushar';

module.exports = {
  sum,
  product,
  globalVar
};