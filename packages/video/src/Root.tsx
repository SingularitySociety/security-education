import { Composition, staticFile } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { courses, findCourse } from "@security-education/course";
import { CourseVideo, type CourseVideoProps } from "./CourseVideo.tsx";
import { dramaFrames, dramaManifestFileName, isDramaManifest } from "./drama.ts";
import { findDrama } from "./dramas/index.ts";
import { OG_IMAGE_HEIGHT_PX, OG_IMAGE_WIDTH_PX, OgImage } from "./OgImage.tsx";
import { durationsFileName, isVoiceDurations, sceneFramesFor, VIDEO_FPS } from "./voice.ts";

const WIDTH_PX = 1920;
const HEIGHT_PX = 1080;
const PLACEHOLDER_FRAMES = 1;

const loadDurations = async (courseId: string, abortSignal: AbortSignal) => {
  const url = staticFile(durationsFileName(courseId));
  const response = await fetch(url, { signal: abortSignal });
  if (!response.ok) throw new Error(`Failed to load ${url} (${response.status}). Run \`yarn video:voice\` first.`);
  const durations: unknown = await response.json();
  if (!isVoiceDurations(durations)) throw new Error(`Malformed narration durations in ${url}`);
  return durations;
};

const loadDramaManifest = async (courseId: string, abortSignal: AbortSignal) => {
  const url = staticFile(dramaManifestFileName(courseId));
  const response = await fetch(url, { signal: abortSignal });
  if (!response.ok) throw new Error(`Failed to load ${url} (${response.status}). Run \`yarn video:drama\` first.`);
  const manifest: unknown = await response.json();
  if (!isDramaManifest(manifest)) throw new Error(`Malformed drama manifest in ${url}`);
  return manifest;
};

const loadSceneFrames = async (courseId: string, abortSignal: AbortSignal): Promise<number[]> => {
  const course = findCourse(courseId);
  if (!course) throw new Error(`Unknown course: ${courseId}`);
  const durations = await loadDurations(course.id, abortSignal);
  const narrationSeconds = course.scenes.map((scene) => durations[scene.id] ?? 0);
  if (narrationSeconds.some((seconds) => seconds === 0)) {
    throw new Error(`Narration missing for some scenes of ${course.id}. Run \`yarn video:voice\`.`);
  }
  return narrationSeconds.map((seconds) => sceneFramesFor(seconds, VIDEO_FPS));
};

const loadOpening = async (courseId: string, abortSignal: AbortSignal) => {
  if (!findDrama(courseId)) return undefined;
  const manifest = await loadDramaManifest(courseId, abortSignal);
  return { frames: dramaFrames(manifest.durationSeconds, VIDEO_FPS), manifest };
};

const calculateMetadata: CalculateMetadataFunction<CourseVideoProps> = async ({ props, abortSignal }) => {
  const sceneFrames = await loadSceneFrames(props.courseId, abortSignal);
  const drama = await loadOpening(props.courseId, abortSignal);
  const courseFrames = sceneFrames.reduce((sum, frames) => sum + frames, 0);
  return { durationInFrames: courseFrames + (drama?.frames ?? 0), props: { ...props, sceneFrames, drama } };
};

const videoSize = { fps: VIDEO_FPS, width: WIDTH_PX, height: HEIGHT_PX, durationInFrames: PLACEHOLDER_FRAMES };

const CourseComposition = ({ courseId }: { courseId: string }) => (
  <Composition
    id={courseId}
    component={CourseVideo}
    defaultProps={{ courseId, sceneFrames: [] }}
    calculateMetadata={calculateMetadata}
    {...videoSize}
  />
);

export const Root = () => (
  <>
    {courses.map((course) => (
      <CourseComposition key={course.id} courseId={course.id} />
    ))}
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
