import { AbsoluteFill, Html5Audio, Sequence, Series, staticFile, useVideoConfig } from "remotion";
import { courseLanguage, findVideoCourse, voiceFileName } from "@security-education/course";
import { VIDEO_LABELS } from "./labels.ts";
import { VideoLanguage } from "./videoLanguage.tsx";
import type { Course, Scene } from "@security-education/course";
import type { DramaManifest } from "./drama.ts";
import { findDrama } from "./dramas/index.ts";
import { SFX_VOLUME, sceneSoundCues, sfxFileName } from "./sfx.ts";
import { theme } from "./theme.ts";
import { SCENE_LEAD_IN_FRAMES, SCENE_TAIL_FRAMES } from "./voice.ts";
import { Backdrop } from "./scenes/Backdrop.tsx";
import { DramaSceneView } from "./scenes/DramaSceneView.tsx";
import { SceneShell } from "./scenes/SceneShell.tsx";
import { SceneView } from "./scenes/SceneView.tsx";

/** A course with a drama opens with it; the frame count is computed with the course's own timing. */
export type DramaOpening = { frames: number; manifest: DramaManifest };

export type CourseVideoProps = {
  courseId: string;
  sceneFrames: number[];
  drama?: DramaOpening;
};

type SoundEffectsProps = { scene: Scene; index: number; narrationFrames: number };

const SceneSoundEffects = ({ scene, index, narrationFrames }: SoundEffectsProps) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {sceneSoundCues(scene, index, narrationFrames, fps).map((cue) => (
        <Sequence
          key={`${cue.effect}-${cue.fromFrame}`}
          from={cue.fromFrame}
          durationInFrames={cue.durationFrames}
          layout="none"
        >
          <Html5Audio src={staticFile(sfxFileName(cue.effect))} volume={SFX_VOLUME[cue.effect]} />
        </Sequence>
      ))}
    </>
  );
};

type SceneWithVoiceProps = { course: Course; scene: Scene; index: number; frames: number; soundEffects: boolean };

const SceneWithVoice = ({ course, scene, index, frames, soundEffects }: SceneWithVoiceProps) => {
  const narrationFrames = frames - SCENE_LEAD_IN_FRAMES - SCENE_TAIL_FRAMES;
  return (
    <SceneShell courseTitle={course.title} sceneIndex={index} sceneCount={course.scenes.length} frames={frames}>
      <SceneView scene={scene} narrationFrames={narrationFrames} />
      <Sequence from={SCENE_LEAD_IN_FRAMES} layout="none">
        <Html5Audio src={staticFile(voiceFileName(course.id, scene.id))} />
      </Sequence>
      {soundEffects ? <SceneSoundEffects scene={scene} index={index} narrationFrames={narrationFrames} /> : null}
    </SceneShell>
  );
};

const OpeningDrama = ({ courseId, opening }: { courseId: string; opening: DramaOpening }) => {
  const { fps } = useVideoConfig();
  const drama = findDrama(courseId);
  if (!drama) throw new Error(`No drama for ${courseId}`);
  return <DramaSceneView drama={drama} manifest={opening.manifest} fps={fps} />;
};

const courseScenes = ({
  course,
  sceneFrames,
  soundEffects,
}: {
  course: Course;
  sceneFrames: number[];
  soundEffects: boolean;
}) =>
  course.scenes.map((scene, index) => (
    <Series.Sequence key={scene.id} durationInFrames={sceneFrames[index] ?? 1}>
      <SceneWithVoice
        course={course}
        scene={scene}
        index={index}
        frames={sceneFrames[index] ?? 1}
        soundEffects={soundEffects}
      />
    </Series.Sequence>
  ));

export const CourseVideo = ({ courseId, sceneFrames, drama }: CourseVideoProps) => {
  const course = findVideoCourse(courseId);
  if (!course) throw new Error(`Unknown course: ${courseId}`);
  const language = courseLanguage(courseId);
  return (
    <VideoLanguage language={language}>
      <AbsoluteFill
        style={{ backgroundColor: theme.background, fontFamily: VIDEO_LABELS[language].fontFamily, color: theme.text }}
      >
        <Backdrop />
        <Series>
          {drama ? (
            <Series.Sequence durationInFrames={drama.frames}>
              <OpeningDrama courseId={courseId} opening={drama} />
            </Series.Sequence>
          ) : null}
          {courseScenes({ course, sceneFrames, soundEffects: drama !== undefined })}
        </Series>
      </AbsoluteFill>
    </VideoLanguage>
  );
};
