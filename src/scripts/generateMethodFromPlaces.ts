import { placeDataRaw } from "./placeInputRaw.js";

type PlaceDataArray = number[][];
type MethodArray = Number[][];

function parsePlaceData(placeDataRaw: string, lineEnd: string): PlaceDataArray {
  const placeDataForward = placeDataRaw
    .split(" ")
    .map((entry) =>
      entry != "x" ? entry.split("").map((place) => parseInt(place)) : [],
    );
  const placeDataBackward = placeDataForward.map((entry, i) =>
    i + 1 !== placeDataForward.length
      ? placeDataForward[placeDataForward.length - (i + 2)]
      : lineEnd.split("").map((place) => parseInt(place)),
  );
  return [...placeDataForward, ...placeDataBackward];
}

function generateMethodFromPlaces(
  placeData: PlaceDataArray,
  bells: number,
): MethodArray {
  const methodOut: number[][] = [[]];

  for (let x = 1; x < bells + 1; x++) {
    methodOut[0].push(x);
  }

  let placeIndex = 0;
  while (true) {
    const current = methodOut[methodOut.length - 1];
    const swaps: ("s" | "l" | "r" | "x")[] = current.map((x) =>
      placeData[placeIndex % placeData.length].includes(current.indexOf(x) + 1)
        ? "x"
        : "s",
    );
    swaps.forEach((s, i, swaps) => {
      if (s !== "x") {
        if (i !== 0) {
          if (swaps[i - 1] == "r") {
            swaps[i] = "l";
          } else {
            swaps[i] = "r";
          }
        } else {
          swaps[i] = "r";
        }
      }
    });
    const next = current.map((bell, i) =>
      swaps[i] === "l"
        ? current[i - 1]
        : swaps[i] === "r"
          ? current[i + 1]
          : current[i],
    );
    if (!methodOut.every((line) => !line.every((b, i) => b === next[i]))) {
      methodOut.push(next);
      return methodOut;
    }
    methodOut.push(next);

    placeIndex++;
    if (methodOut.length >= 1000000) {
      return methodOut;
    }
  }
}

const parsed = parsePlaceData(placeDataRaw, "14");

const method = generateMethodFromPlaces(parsed, 8);

const blue = "\x1b[34m";
const red = "\x1b[31m";
const white = "\x1b[37m";
const reset = "\x1b[0m";

const colourMap = method.map((line) =>
  line.map((c) => (c === 1 ? red : c === 4 ? blue : white)),
);

method.forEach((line, y) => {
  line.forEach((c, x) => {
    (process.stdout.write(colourMap[y][x] + method[y][x] + reset),
      process.stdout.write(" "));
  });
  process.stdout.write("\n");
  if ((y + 1) % parsed.length === 0) {
    process.stdout.write("\n\n");
  }
});

console.log("done");

if (method.length >= 100000) {
  console.log("exceeded limit");
}
