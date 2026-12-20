import os from "node:os";
import { renderFrames, selectComposition } from "@remotion/renderer";
import { allDramaCaptionCases, pageRowsFor, type DramaCaptionCase } from "../src/dramaCaptionCases.ts";
import { portraitRoomPx } from "../src/dramaColumn.ts";
import {
  DRAMA_LAYOUT_CHECK_ID,
  dramaLayoutProblems,
  parseDramaLayoutLog,
  type DramaLayoutMeasure,
} from "../src/dramaLayoutCheck.ts";
import { findDrama } from "../src/dramas/index.ts";
import { withBundle } from "./bundle.ts";

const HALF = 2;
const WORST_SHOWN = 5;

/** `--worst <n>` checks only the n captions the estimate thinks leave the least portrait room. */
const worstCountOf = (args: readonly string[]): number | undefined => {
  const index = args.indexOf("--worst");
  if (index < 0) return undefined;
  const count = Number(args[index + 1]);
  if (!Number.isInteger(count) || count <= 0)
    throw new Error(`--worst needs a positive whole number, got ${args[index + 1]}`);
  return count;
};

const estimatedRoomPx = (dramaCase: DramaCaptionCase): number => {
  const drama = findDrama(dramaCase.courseId);
  if (!drama) throw new Error(`Unknown drama: ${dramaCase.courseId}`);
  return portraitRoomPx(pageRowsFor(drama, dramaCase));
};

const selectCases = (args: readonly string[]): DramaCaptionCase[] => {
  const courses = args.filter((arg, index) => !arg.startsWith("--") && args[index - 1] !== "--worst");
  const cases = allDramaCaptionCases().filter((c) => courses.length === 0 || courses.includes(c.courseId));
  const worst = worstCountOf(args);
  if (worst === undefined) return cases;
  return [...cases].sort((a, b) => estimatedRoomPx(a) - estimatedRoomPx(b)).slice(0, worst);
};

const measureCases = async (serveUrl: string, cases: DramaCaptionCase[]): Promise<Map<number, DramaLayoutMeasure>> => {
  const measures = new Map<number, DramaLayoutMeasure>();
  const inputProps = { cases };
  const composition = await selectComposition({ serveUrl, id: DRAMA_LAYOUT_CHECK_ID, inputProps });
  await renderFrames({
    serveUrl,
    composition,
    inputProps,
    imageFormat: "none",
    outputDir: null,
    concurrency: Math.max(1, Math.floor(os.availableParallelism() / HALF)),
    onStart: () => undefined,
    onFrameUpdate: () => undefined,
    onBrowserLog: (log) => {
      const parsed = parseDramaLayoutLog(log.text);
      if (parsed?.measure) measures.set(parsed.index, parsed.measure);
    },
  });
  return measures;
};

const describeCase = (dramaCase: DramaCaptionCase): string =>
  `${dramaCase.courseId} [${dramaCase.speakerId ?? "narration"}] ${dramaCase.text}`;

const report = (cases: DramaCaptionCase[], measures: Map<number, DramaLayoutMeasure>): number => {
  const problems = cases.flatMap((dramaCase, index) => {
    const measure = measures.get(index);
    if (!measure) return [`${describeCase(dramaCase)}: not measured`];
    return dramaLayoutProblems(measure).map((problem) => `${describeCase(dramaCase)}: ${problem}`);
  });
  problems.forEach((problem) => console.log(problem));
  const smallest = (index: number): number => Math.min(...(measures.get(index)?.portraitHeightsPx ?? [Infinity]));
  const tightest = cases.map((_, index) => index).sort((a, b) => smallest(a) - smallest(b));
  tightest.slice(0, WORST_SHOWN).forEach((index) => {
    const dramaCase = cases[index];
    if (!dramaCase) return;
    const estimate = Math.round(estimatedRoomPx(dramaCase));
    console.log(`portrait ${Math.round(smallest(index))}px (estimated ${estimate}px): ${describeCase(dramaCase)}`);
  });
  console.log(`${cases.length} captions checked, ${problems.length} problems`);
  return problems.length;
};

const main = async (): Promise<void> => {
  const cases = selectCases(process.argv.slice(2));
  await withBundle(async (serveUrl) => {
    const measures = await measureCases(serveUrl, cases);
    if (report(cases, measures) > 0) process.exitCode = 1;
  });
};

await main();
