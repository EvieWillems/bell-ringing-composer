import { type PlaceDataArray } from "../types/methodGenerationTypes.ts";

export function parsePlaceDataMirrored(placeDataRaw: string[]): PlaceDataArray {
  const placeDataForward = placeDataRaw[0]
    .split(" ")
    .map((entry) =>
      entry != "x" ? entry.split("").map((place) => parseInt(place)) : [],
    );
  const placeDataBackward = placeDataForward.map((entry, i) =>
    i + 1 !== placeDataForward.length
      ? placeDataForward[placeDataForward.length - (i + 2)]
      : placeDataRaw[1].split("").map((place) => parseInt(place)),
  );
  return [...placeDataForward, ...placeDataBackward];
}

export function parsePlaceDataNotMirrored(
  placeDataRaw: string[],
): PlaceDataArray {
  const placeDataOut = placeDataRaw[0]
    .split(" ")
    .map((entry) =>
      entry != "x" ? entry.split("").map((place) => parseInt(place)) : [],
    );
  return placeDataOut;
}
