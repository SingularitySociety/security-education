import { execFile } from "node:child_process";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { sfxDir } from "../src/sfx.ts";

const run = promisify(execFile);

const packageDir = fileURLToPath(new URL("../", import.meta.url));
const scoresDir = path.join(packageDir, "sfx");
const outDir = path.join(packageDir, "public", sfxDir);
const jinglescript = path.join(packageDir, "..", "..", "node_modules", ".bin", "jinglescript");

const renderScore = async (scoreFile: string): Promise<void> => {
  const name = path.basename(scoreFile, ".json");
  const args = ["render", path.join(scoresDir, scoreFile), "-o", path.join(outDir, `${name}.wav`)];
  try {
    await run(jinglescript, args);
  } catch (error) {
    throw new Error(`jinglescript failed on ${scoreFile}: ${String(error)}`, { cause: error });
  }
  console.log(`sfx: ${name}`);
};

const main = async (): Promise<void> => {
  await mkdir(outDir, { recursive: true });
  const scores = (await readdir(scoresDir)).filter((file) => file.endsWith(".json"));
  for (const score of scores) {
    await renderScore(score);
  }
};

await main();
