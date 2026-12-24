import { placeDataRaw } from "./placeInputRaw.js";

function parsePlaceData(placeDataRaw: string): ("x" | number[])[] {
  const placeDataParsed = placeDataRaw
    .split(" ")
    .map((entry) =>
      entry != "x" ? entry.split("").map((place) => parseInt(place)) : entry,
    );
  return placeDataParsed;
}

const parsed = parsePlaceData(placeDataRaw);
parsed.forEach((entry) => {
  entry === "x"
    ? console.log(entry)
    : entry.forEach((place) => console.log(place.toString()));
});

console.log("done");
