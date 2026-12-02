const coloursPattern = ["r", "o", "y", "g", "b", "v"];
function* generatePattern() {
  let i = 0;
  while (true) {
    yield coloursPattern[i % coloursPattern.length];
    i++;
  }
}

const first = (input: string) => {
  const pattern = generatePattern();
  let totalDistance = 0;
  pattern.next(); // init starting position
  for (const desiredColour of input) {
    let c = pattern.next().value;
    while (c != desiredColour) {
      totalDistance++;
      c = pattern.next().value;
    }
    totalDistance++;
  }
  return totalDistance.toString();
};

const expectedFirstSolution = "30";

function getInstructionFurthestFromCurrent(
  current: string,
  pool: string[],
): string {
  let poolSize = pool.length;
  let target =
    pool[Math.abs(((pool.indexOf(current) || 0) - poolSize) % poolSize)];
  return target!;
}

function* getNextLongestInstruction(input: string) {
  const m = new Map<string, number>();
  // init entries in map so they are ordered correctly
  for (const c of coloursPattern) {
    if (!input.includes(c)) {
      continue;
    }
    m.set(c, 0);
  }

  const chars = input.split("");

  for (const c of chars) {
    let count = m.getOrInsert(c, 0);
    count++;
    m.set(c, count);
  }

  let last = chars[0]!;
  yield last;
  while (m.size > 0) {
    decrementMap(last);
    if (m.size === 0) {
      break;
    }
    last = getInstructionFurthestFromCurrent(last, m.keys().toArray());
    yield last;
  }

  function decrementMap(c: string) {
    let count = m.get(c)!;
    count--;
    if (count === 0) {
      m.delete(c);
    } else {
      m.set(c, count);
    }
  }
}

const second = (input: string) => {
  const pattern = generatePattern();
  let totalDistance = 0;
  pattern.next(); // init starting position
  let last: string | undefined = undefined;
  for (const desiredColour of getNextLongestInstruction(input)) {
    let c = pattern.next().value;
    console.log(desiredColour);
    while (c != desiredColour) {
      totalDistance++;
      c = pattern.next().value;
    }
    totalDistance++;
  }
  return totalDistance.toString();
};

const expectedSecondSolution = "32";

export { expectedFirstSolution, expectedSecondSolution, first, second };
