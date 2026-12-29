import generateMethodFromPlaces from "@/scripts/generateMethodFromPlaces.ts";
import { parsePlaceDataMirrored } from "@/scripts/parsePlaceData.ts";
import { MethodArray } from "@/types/methodGenerationTypes";
import assert from "node:assert";
import fs from "node:fs";

async function readMethodFromFile(
  filepath: string,
): Promise<{ method: MethodArray }> {
  try {
    const data = await fs.promises.readFile(filepath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    throw new Error(err instanceof Error ? err.message : "could not load file");
  }
}

describe("generateMethodFromPlaces", () => {
  it("correctly generates Cambridge Surprise Major", async () => {
    // const CSMRaw = await readMethodFromFile(
    //   "__tests__/methodComparisons/CambridgeSurpriseMajor.txt",
    // );
    // const CSM = CSMRaw.split("\n").map((line) =>
    //   line
    //     .trimEnd()
    //     .split(" ")
    //     .map((c) => parseInt(c)),
    // );
    const CSM = await readMethodFromFile(
      "__tests__/methodComparisons/CambridgeSurpriseMajor.json",
    );
    const input = parsePlaceDataMirrored([
      "x 38 x 14 x 1258 x 36 x 14 x 58 x 16 x 78",
      "12",
    ]);
    const result = generateMethodFromPlaces(input, 8);
    // assert.equal(result.length, CSM.length);
    assert.deepEqual(result, CSM.method);
  });
});
