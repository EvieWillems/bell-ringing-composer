import type {
  MethodArray,
  PlaceDataArray,
} from "@/types/methodGenerationTypes.ts";

export default function generateMethodFromPlaces(
  placeData: PlaceDataArray,
  bells: number,
): MethodArray {
  const methodOut: MethodArray = [[]];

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
