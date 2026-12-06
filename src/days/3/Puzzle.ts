type Point = { x: number; y: number };
type SquareCoordinates = { p1: Point; p2: Point; p3: Point; p4: Point };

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

const searchForSquares = (
  map: boolean[][],
  x: number,
  y: number,
  angle: number,
  squares: SquareCoordinates[],
) => {
  let width = map[0]!.length;
  let height = map.length;
  for (let offset = 0; offset < map.length - y; offset++) {
    const radians = (angle * Math.PI) / 180;
    const x2 = x + Math.round(Math.cos(radians) * offset);
    const y2 = y + Math.round(Math.sin(radians) * offset);
    if (
      (x2 === x && y2 === y) ||
      x2 >= width ||
      y2 >= height ||
      x2 < 0 ||
      y2 < 0
    ) {
      continue;
    }

    let isTreeAt2 = map[y2]![x2];
    if (!isTreeAt2) {
      continue;
    }
    let theta = ((angle + 90) * Math.PI) / 180;
    const x3 = x2 + Math.round(Math.cos(theta) * offset);
    const y3 = y2 + Math.round(Math.sin(theta) * offset);
    if (x3 >= width || y3 >= height || x3 < 0 || y3 < 0) {
      continue;
    }
    let isTreeAt3 = map[y3]![x3];
    if (!isTreeAt3) {
      continue;
    }

    let prime = ((angle + 90 + 90) * Math.PI) / 180;
    const x4 = x3 + Math.round(Math.cos(prime) * offset);
    const y4 = y3 + Math.round(Math.sin(prime) * offset);
    if (x4 >= width || y4 >= height || x4 < 0 || y4 < 0) {
      continue;
    }
    let isTreeAt4 = map[y4]![x4];
    if (!isTreeAt4) {
      continue;
    }
    if (
      !squares.find(
        (val) =>
          val.p1.x === x &&
          val.p1.y === y &&
          val.p2.x === x2 &&
          val.p2.y === y2 &&
          val.p3.x === x3 &&
          val.p3.y === y3 &&
          val.p4.x === x4 &&
          val.p4.y === y4,
      )
    )
      squares.push({
        p1: { x, y },
        p2: { x: x2, y: y2 },
        p3: { x: x3, y: y3 },
        p4: { x: x4, y: y4 },
      });
    continue;
  }
};

const first = (input: string) => {
  const map = parse(input);
  let squareCoords: SquareCoordinates[] = [];
  for (let y = 0; y < map.length; y++) {
    let line = map[y]!;
    for (let x = 0; x < line.length; x++) {
      let isTreeAtCurrentCoord = line[x]!;
      if (!isTreeAtCurrentCoord) {
        continue;
      }
    }
  }
  console.log(squareCoords.length);
};

const expectedFirstSolution = "30";

const second = (input: string) => {
  const map = parse(input);
  let squareCoords: SquareCoordinates[] = [];
  for (let y = 0; y < map.length; y++) {
    let line = map[y]!;
    for (let x = 0; x < line.length; x++) {
      let isTreeAtCurrentCoord = line[x]!;
      if (!isTreeAtCurrentCoord) {
        continue;
      }

      for (let ang = 0; ang < 360; ang += 1) {
        searchForSquares(map, x, y, ang, squareCoords);
      }
    }
  }
  console.log(squareCoords.length);
  console.log(JSON.stringify(squareCoords, null, 2));
};

const expectedSecondSolution = "32";

export { expectedFirstSolution, expectedSecondSolution, first, second };
