import fs from "node:fs";
import type { MethodArray } from "../types/methodGenerationTypes.ts";
import generateMethodFromPlaces from "./generateMethodFromPlaces.ts";
import { parsePlaceDataMirrored } from "./parsePlaceData.ts";
import { placeDataRaw } from "./placeInputRaw.ts";

const parsed = parsePlaceDataMirrored(placeDataRaw);

const method = generateMethodFromPlaces(parsed, 8);

const blue = "\x1b[34m";
const red = "\x1b[31m";
const white = "\x1b[37m";
const reset = "\x1b[0m";

const colourMap = method.map((line) =>
  line.map((c) => (c === 1 ? red : c === 2 ? blue : white)),
);

function writeMethodToFile(method: MethodArray): void {
  fs.promises.writeFile("./methodOut.json", "");
  fs.promises.appendFile(
    "methodOut.json",
    `{"method":${"[" + method.map((line) => "[" + line + "]") + "]"}}`,
  );
  //   method.forEach(async (line, y) => {
  //     let lineOut = "";
  //     line.forEach(async (c, x) => {
  //       lineOut += method[y][x] + " ";
  //     });
  //     fs.promises.appendFile("methodOut.txt", (await lineOut) + "\n");
  //     if ((y + 1) % parsed.length === 0) {
  //       fs.promises.appendFile("methodOut.txt", "\n\n");
  //     }
  //   });
}

function logMethod(method: MethodArray): void {
  method.forEach((line, y) => {
    let lineOut = "";
    line.forEach((c, x) => {
      process.stdout.write(colourMap[y][x] + method[y][x] + reset + " ");
      lineOut += method[y][x] + " ";
    });
    process.stdout.write("\n");
    if ((y + 1) % parsed.length === 0) {
      process.stdout.write("\n\n");
    }
  });
}

writeMethodToFile(method);

logMethod(method);

console.log("done");

if (method.length >= 100000) {
  console.log("exceeded limit");
}
