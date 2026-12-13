import { Composition, staticFile } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { courses, findCourse } from "@security-education/course";
import { CourseVideo, type CourseVideoProps } from "./CourseVideo.tsx";
import { dramaManifestFileName, isDramaManifest, trialCompositionId } from "./drama.ts";
import { dramas } from "./dramas/index.ts";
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

const calculateMetadata: CalculateMetadataFunction<CourseVideoProps> = async ({ props, abortSignal }) => {
  const course = findCourse(props.courseId);
  if (!course) throw new Error(`Unknown course: ${props.courseId}`);
  const durations = await loadDurations(course.id, abortSignal);
  const narrationSeconds = course.scenes.map((scene) => durations[scene.id] ?? 0);
  if (narrationSeconds.some((seconds) => seconds === 0)) {
    throw new Error(`Narration missing for some scenes of ${course.id}. Run \`yarn video:voice\`.`);
  }
  const sceneFrames = narrationSeconds.map((seconds) => sceneFramesFor(seconds, VIDEO_FPS));
  const durationInFrames = sceneFrames.reduce((sum, frames) => sum + frames, 0);
  return { durationInFrames, props: { ...props, sceneFrames } };
};

const loadDramaManifest = async (courseId: string, abortSignal: AbortSignal) => {
  const url = staticFile(dramaManifestFileName(courseId));
  const response = await fetch(url, { signal: abortSignal });
  if (!response.ok) throw new Error(`Failed to load ${url} (${response.status}). Run \`yarn video:drama\` first.`);
  const manifest: unknown = await response.json();
  if (!isDramaManifest(manifest)) throw new Error(`Malformed drama manifest in ${url}`);
  return manifest;
};

const calculateTrialMetadata: CalculateMetadataFunction<CourseVideoProps> = async (options) => {
  const course = await calculateMetadata(options);
  const manifest = await loadDramaManifest(options.props.courseId, options.abortSignal);
  const dramaFrames = Math.ceil(manifest.durationSeconds * VIDEO_FPS);
  const courseFrames = course.durationInFrames ?? 0;
  return {
    durationInFrames: courseFrames + dramaFrames,
    props: { ...options.props, ...course.props, trial: { dramaFrames, manifest } },
  };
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

const TrialComposition = ({ courseId }: { courseId: string }) => (
  <Composition
    id={trialCompositionId(courseId)}
    component={CourseVideo}
    defaultProps={{ courseId, sceneFrames: [] }}
    calculateMetadata={calculateTrialMetadata}
    {...videoSize}
  />
);

export const Root = () => (
  <>
    {courses.map((course) => (
      <CourseComposition key={course.id} courseId={course.id} />
    ))}
    {dramas.map((drama) => (
      <TrialComposition key={drama.courseId} courseId={drama.courseId} />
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
