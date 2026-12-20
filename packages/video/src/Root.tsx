import { Composition, staticFile } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { findKidsCourse, findVideoCourse, videoCourses } from "@security-education/course";
import { CourseVideo, type CourseVideoProps } from "./CourseVideo.tsx";
import { dramaFrames, dramaManifestFileName, isDramaManifest } from "./drama.ts";
import { findDrama } from "./dramas/index.ts";
import { remakeCommand } from "./remakeHints.ts";
import { DramaLayoutCheck, type DramaLayoutCheckProps } from "./scenes/DramaLayoutCheck.tsx";
import { OG_IMAGE_HEIGHT_PX, OG_IMAGE_WIDTH_PX, OgImage } from "./OgImage.tsx";
import { dialogueTimingProblems } from "./kidsStage.ts";
import { isSentenceTimings, sentenceTimingsFileName } from "./subtitles.ts";
import { durationsFileName, isVoiceDurations, sceneFramesFor, VIDEO_FPS } from "./voice.ts";
import { DRAMA_LAYOUT_CHECK_ID } from "./dramaLayoutCheck.ts";
import { VIDEO_HEIGHT_PX, VIDEO_WIDTH_PX } from "./videoSize.ts";
const PLACEHOLDER_FRAMES = 1;

const STATIC_FETCH_TIMEOUT_MS = 30_000;

const fetchStaticJson = async (fileName: string, abortSignal: AbortSignal, makeWith: string): Promise<unknown> => {
  const url = staticFile(fileName);
  const deadline = AbortSignal.timeout(STATIC_FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: AbortSignal.any([abortSignal, deadline]) });
    if (!response.ok) throw new Error(`Failed to load ${url} (${response.status}). Run \`${makeWith}\` first.`);
    return await response.json();
  } catch (error) {
    if (deadline.aborted && !abortSignal.aborted)
      throw new Error(`${url}: no answer within ${STATIC_FETCH_TIMEOUT_MS} ms`, { cause: error });
    throw error;
  }
};

const loadDurations = async (courseId: string, abortSignal: AbortSignal) => {
  const durations = await fetchStaticJson(durationsFileName(courseId), abortSignal, remakeCommand("voice", courseId));
  if (!isVoiceDurations(durations)) throw new Error(`Malformed narration durations for ${courseId}`);
  return durations;
};

const loadDramaManifest = async (courseId: string, abortSignal: AbortSignal) => {
  const manifest = await fetchStaticJson(
    dramaManifestFileName(courseId),
    abortSignal,
    remakeCommand("drama", courseId),
  );
  if (!isDramaManifest(manifest)) throw new Error(`Malformed drama manifest for ${courseId}`);
  return manifest;
};

const loadSceneFrames = async (courseId: string, abortSignal: AbortSignal): Promise<number[]> => {
  const course = findVideoCourse(courseId);
  if (!course) throw new Error(`Unknown course: ${courseId}`);
  const durations = await loadDurations(course.id, abortSignal);
  const narrationSeconds = course.scenes.map((scene) => durations[scene.id] ?? 0);
  if (narrationSeconds.some((seconds) => seconds === 0)) {
    throw new Error(`Narration missing for some scenes of ${course.id}. Run \`${remakeCommand("voice", course.id)}\`.`);
  }
  return narrationSeconds.map((seconds) => sceneFramesFor(seconds, VIDEO_FPS));
};

const loadOpening = async (courseId: string, abortSignal: AbortSignal) => {
  if (!findDrama(courseId)) return undefined;
  const manifest = await loadDramaManifest(courseId, abortSignal);
  return { frames: dramaFrames(manifest.durationSeconds, VIDEO_FPS), manifest };
};

const loadDialogueSpans = async (courseId: string, abortSignal: AbortSignal) => {
  const course = findKidsCourse(courseId);
  if (!course) return undefined;
  const remake = remakeCommand("voice", courseId);
  const timings = await fetchStaticJson(sentenceTimingsFileName(courseId), abortSignal, remake);
  if (!isSentenceTimings(timings)) throw new Error(`Malformed line timings for ${courseId}`);
  const problems = dialogueTimingProblems(course.scenes, timings, await loadDurations(courseId, abortSignal));
  if (problems.length > 0)
    throw new Error(`Line timings for ${courseId} do not match the script; run \`${remake}\`.\n${problems.join("\n")}`);
  return timings;
};

const calculateMetadata: CalculateMetadataFunction<CourseVideoProps> = async ({ props, abortSignal }) => {
  const sceneFrames = await loadSceneFrames(props.courseId, abortSignal);
  const drama = await loadOpening(props.courseId, abortSignal);
  const dialogueSpans = await loadDialogueSpans(props.courseId, abortSignal);
  const courseFrames = sceneFrames.reduce((sum, frames) => sum + frames, 0);
  return {
    durationInFrames: courseFrames + (drama?.frames ?? 0),
    props: { ...props, sceneFrames, drama, dialogueSpans },
  };
};

const videoSize = {
  fps: VIDEO_FPS,
  width: VIDEO_WIDTH_PX,
  height: VIDEO_HEIGHT_PX,
  durationInFrames: PLACEHOLDER_FRAMES,
};

const CourseComposition = ({ courseId }: { courseId: string }) => (
  <Composition
    id={courseId}
    component={CourseVideo}
    defaultProps={{ courseId, sceneFrames: [] }}
    calculateMetadata={calculateMetadata}
    {...videoSize}
  />
);

const layoutCheckMetadata: CalculateMetadataFunction<DramaLayoutCheckProps> = ({ props }) => ({
  durationInFrames: Math.max(PLACEHOLDER_FRAMES, props.cases.length),
});

export const Root = () => (
  <>
    {videoCourses.map((course) => (
      <CourseComposition key={course.id} courseId={course.id} />
    ))}
    <Composition
      id={DRAMA_LAYOUT_CHECK_ID}
      component={DramaLayoutCheck}
      defaultProps={{ cases: [] }}
      calculateMetadata={layoutCheckMetadata}
      {...videoSize}
    />
    <Composition
      id="og-image"
      component={OgImage}
      defaultProps={{ title: "", tagline: "" }}
      durationInFrames={PLACEHOLDER_FRAMES}
      fps={VIDEO_FPS}
      width={OG_IMAGE_WIDTH_PX}
      height={OG_IMAGE_HEIGHT_PX}
    />
  </>
);
