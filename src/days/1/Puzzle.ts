const parse = (input: string) => {
  const lines = input.split("\n");
  const numbers = lines.filter((l) => !!l).map((l) => Number(l));
  let occurrences = new Map<number, number>();
  numbers.reduce((accu, num) => {
    let sum = accu.getOrInsert(num, 0);
    sum++;
    accu.set(num, sum);
    return accu;
  }, occurrences);
  return occurrences;
};

const first = (input: string) => {
  const occurrences = parse(input);

  const sorted = occurrences
    .entries()
    .toArray()
    .sort(([, countA], [, countB]) => countB - countA);
  const top3 = sorted.slice(0, 3);

  return top3.reduce((sum, [num]) => (sum *= num), 1).toString();
};

const expectedFirstSolution = "186276";

const second = (input: string) => {
  const occurrences = parse(input);

  const sorted = occurrences
    .entries()
    .toArray()
    .sort(([, countA], [, countB]) => countB - countA);
  const bottom3 = sorted.slice(-3);
  console.log(bottom3);
  return bottom3.reduce((sum, [num]) => (sum *= num), 1).toString();
};

const expectedSecondSolution = "193050";

export { expectedFirstSolution, expectedSecondSolution, first, second };
