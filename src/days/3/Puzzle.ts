const parse = (input: string) => {
  const lines = input
    .trim()
    .split("\n")
    .filter((line) => !!line.length);
  const map = lines.reduce(
    (arr, line) => {
      arr.push(line.split("").map((c) => c === "#"));
      return arr;
    },
    [] as Array<boolean[]>,
  );
  return map;
};

const first = (input: string) => {
  const map = parse(input);
  let squareCoords: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let y = 0; y < map.length; y++) {
    let line = map[y]!;
    for (let x = 0; x < line.length; x++) {
      let isTreeAtCurrentCoord = line[x]!;
      if (!isTreeAtCurrentCoord) {
        continue;
      }

      for (let offset = 0; offset < map.length - y; offset++) {
        if (x + offset === x && y + offset === y) {
          continue;
        }
        let isTreeAtCurrentOffsetCoord = line[x + offset]!;
        if (!isTreeAtCurrentOffsetCoord) {
          continue;
        }
        let candidateLine = map[y + offset]!;
        if (candidateLine[x] && candidateLine[x + offset]) {
          squareCoords.push({
            x1: x,
            y1: y,
            x2: x + offset,
            y2: y + offset,
          });
          continue;
        }
      }
    }
  }
  console.log(squareCoords.length);
};

const expectedFirstSolution = "30";

const second = (input: string) => {
  return "";
};

const expectedSecondSolution = "32";

export { expectedFirstSolution, expectedSecondSolution, first, second };
