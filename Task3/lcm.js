function greatestCommonDivisor(a, b) {
  while (b !== 0n) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a;
}

function isNaturalNumber(value) {
  return typeof value === "string" && /^[0-9]+$/.test(value) && BigInt(value) > 0n;
}

function lowestCommonMultiple(x, y) {
  if (!isNaturalNumber(x) || !isNaturalNumber(y)) {
    return "NaN";
  }

  const a = BigInt(x);
  const b = BigInt(y);
  return ((a / greatestCommonDivisor(a, b)) * b).toString();
}

module.exports = lowestCommonMultiple;
