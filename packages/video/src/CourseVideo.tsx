import { AbsoluteFill, Html5Audio, Sequence, Series, staticFile, useVideoConfig } from "remotion";
import { courseLanguage, findKidsCourse, findVideoCourse, voiceFileName } from "@security-education/course";
import { VIDEO_LABELS } from "./labels.ts";
import { VideoLanguage } from "./videoLanguage.tsx";
import type { Course, DialogueScene, Scene } from "@security-education/course";
import type { DramaManifest } from "./drama.ts";
import { findDrama } from "./dramas/index.ts";
import { SFX_VOLUME, sceneSoundCues, sfxFileName } from "./sfx.ts";
import { theme } from "./theme.ts";
import { SCENE_LEAD_IN_FRAMES, SCENE_TAIL_FRAMES } from "./voice.ts";
import { Backdrop } from "./scenes/Backdrop.tsx";
import { DramaSceneView } from "./scenes/DramaSceneView.tsx";
import { SceneShell } from "./scenes/SceneShell.tsx";
import { SceneView } from "./scenes/SceneView.tsx";
import { KidsStage } from "./scenes/KidsStage.tsx";
import type { SentenceTimings } from "./subtitles.ts";

/** A course with a drama opens with it; the frame count is computed with the course's own timing. */
export type DramaOpening = { frames: number; manifest: DramaManifest };

export type CourseVideoProps = {
  courseId: string;
  sceneFrames: number[];
  drama?: DramaOpening;
  // Where each line of a lesson for students sits in its scene's audio, so the right character talks.
  dialogueSpans?: SentenceTimings;
};

// The board shrinks toward the top so the characters and their speech bubble fit below it.
const KIDS_BOARD_SCALE = 0.74;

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

type SceneWithVoiceProps = {
  course: Course;
  scene: Scene;
  index: number;
  frames: number;
  soundEffects: boolean;
  dialogue?: { scene: DialogueScene; spans: SentenceTimings };
};

const SceneWithVoice = ({ course, scene, index, frames, soundEffects, dialogue }: SceneWithVoiceProps) => {
  const narrationFrames = frames - SCENE_LEAD_IN_FRAMES - SCENE_TAIL_FRAMES;
  const board = <SceneView scene={scene} narrationFrames={narrationFrames} />;
  return (
    <SceneShell courseTitle={course.title} sceneIndex={index} sceneCount={course.scenes.length} frames={frames}>
      {dialogue ? (
        <div style={{ transform: `scale(${KIDS_BOARD_SCALE})`, transformOrigin: "50% 0%" }}>{board}</div>
      ) : (
        board
      )}
      {dialogue ? (
        <KidsStage
          dialogue={dialogue.scene.dialogue}
          spans={dialogue.spans[scene.id] ?? []}
          leadInFrames={SCENE_LEAD_IN_FRAMES}
        />
      ) : null}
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

const dialogueOf = (courseId: string, sceneId: string, spans: SentenceTimings | undefined) => {
  const scene = findKidsCourse(courseId)?.scenes.find((candidate) => candidate.id === sceneId);
  return scene && spans ? { scene, spans } : undefined;
};

const courseScenes = ({
  course,
  sceneFrames,
  soundEffects,
  dialogueSpans,
}: {
  course: Course;
  sceneFrames: number[];
  soundEffects: boolean;
  dialogueSpans?: SentenceTimings;
}) =>
  course.scenes.map((scene, index) => (
    <Series.Sequence key={scene.id} durationInFrames={sceneFrames[index] ?? 1}>
      <SceneWithVoice
        course={course}
        scene={scene}
        index={index}
        frames={sceneFrames[index] ?? 1}
        soundEffects={soundEffects}
        dialogue={dialogueOf(course.id, scene.id, dialogueSpans)}
      />
    </Series.Sequence>
  ));

export const CourseVideo = ({ courseId, sceneFrames, drama, dialogueSpans }: CourseVideoProps) => {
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
          {courseScenes({ course, sceneFrames, soundEffects: drama !== undefined, dialogueSpans })}
        </Series>
      </AbsoluteFill>
    </VideoLanguage>
  );
};
