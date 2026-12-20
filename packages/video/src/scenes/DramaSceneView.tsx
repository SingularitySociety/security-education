import { AbsoluteFill, Html5Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import type { CSSProperties, ReactNode } from "react";
import { callStatus, type Drama, type DramaActor, type DramaManifest } from "../drama.ts";
import { captionFor, type CaptionLine } from "../dramaCaptionCases.ts";
import { DRAMA_GEOMETRY as G } from "../dramaColumn.ts";
import { dramaSoundCues, SFX_VOLUME, sfxFileName } from "../sfx.ts";
import { cardStyle, theme, tint } from "../theme.ts";
import { useLabels, useLanguage } from "../videoLanguage.tsx";
import {
  actorColumnStyle,
  actorFrameStyle,
  actorLabelStyle,
  captionStyle,
  messageStyle,
  pageStyle,
  panelsStyle,
} from "./dramaSceneStyles.ts";

const STOP_FADE_FRAMES = 6;
const BANNER_PILL_PADDING_Y_PX = 8;

type DramaSceneProps = { drama: Drama; manifest: DramaManifest; fps: number };

const toFrame = (seconds: number, fps: number): number => Math.round(seconds * fps);

const spokenAt = (manifest: DramaManifest, seconds: number) =>
  manifest.lines.find((line) => seconds >= line.startSeconds && seconds < line.endSeconds + 0.3);

const narrationAt = (manifest: DramaManifest, seconds: number) =>
  manifest.narration.find((line) => seconds >= line.startSeconds - 0.2 && seconds < line.endSeconds + 0.4);

const callerPillStyle: CSSProperties = {
  padding: `${BANNER_PILL_PADDING_Y_PX}px ${G.bannerPillPaddingXPx}px`,
  borderRadius: 999,
  backgroundColor: tint(theme.warning, 0.14),
  color: theme.warning,
  fontWeight: 800,
};

const callStatusStyle = (arriving: boolean): CSSProperties => ({
  ...cardStyle,
  padding: `${G.bannerStatusPaddingYPx}px ${G.bannerStatusPaddingXPx}px`,
  borderRadius: 40,
  backgroundColor: arriving ? theme.safe : theme.surface,
  color: arriving ? theme.onColor : theme.text,
  fontWeight: 700,
});

const CallBanner = ({ drama, arriving }: { drama: Drama; arriving: boolean }) => {
  const language = useLanguage();
  const labels = useLabels();
  return (
    <div
      data-drama-part="banner"
      style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: G.bannerFontPx }}
    >
      <span style={callerPillStyle}>{drama.caption}</span>
      <span style={callStatusStyle(arriving)}>
        {callStatus(drama.channel, arriving, language)} {labels.callerLine(drama.caller.name, drama.caller.detail)}
      </span>
    </div>
  );
};

type ActorPanelProps = { actor: DramaActor; track: string | undefined; speaking: boolean; stopped: boolean };

const ActorPanel = ({ actor, track, speaking, stopped }: ActorPanelProps) => {
  const state = { side: actor.side, speaking, stopped };
  return (
    <div style={actorColumnStyle(state)}>
      <div data-drama-part="portrait" style={actorFrameStyle(state)}>
        {track ? <OffthreadVideo src={staticFile(track)} transparent muted style={{ height: "100%" }} /> : null}
      </div>
      <div data-drama-part="actor-label" style={actorLabelStyle(actor.side)}>
        {actor.label}
      </div>
    </div>
  );
};

const Caption = ({ speaker, text, isMessage }: CaptionLine) => {
  const labels = useLabels();
  return (
    <div data-drama-part="caption" style={isMessage ? messageStyle(labels.messageMaxWidth) : captionStyle}>
      {speaker ? (
        <span style={{ color: theme.textMuted, marginRight: G.speakerGapPx }}>
          {isMessage ? labels.messageFrom(speaker) : speaker}
        </span>
      ) : null}
      {isMessage ? <br /> : null}
      {text}
    </div>
  );
};

const stopBoxStyle: CSSProperties = {
  marginTop: -160,
  padding: "28px 80px",
  borderRadius: 28,
  border: `8px solid ${theme.danger}`,
  backgroundColor: theme.surface,
  boxShadow: `0 30px 80px ${tint(theme.danger, 0.35)}`,
  fontSize: 96,
  fontWeight: 900,
  color: theme.danger,
};

const StopOverlay = ({ fromFrame }: { fromFrame: number }) => {
  const frame = useCurrentFrame();
  const labels = useLabels();
  const opacity = interpolate(frame, [fromFrame, fromFrame + STOP_FADE_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ opacity, justifyContent: "center", alignItems: "center", pointerEvents: "none" }}>
      <div style={stopBoxStyle}>{labels.dramaStop}</div>
    </AbsoluteFill>
  );
};

const SoundEffects = ({ drama, manifest, fps }: DramaSceneProps) =>
  dramaSoundCues(drama, manifest).map((cue) => (
    <Sequence
      key={`${cue.effect}-${cue.startSeconds}`}
      from={toFrame(cue.startSeconds, fps)}
      durationInFrames={cue.durationSeconds === undefined ? undefined : Math.max(1, toFrame(cue.durationSeconds, fps))}
      layout="none"
    >
      <Html5Audio src={staticFile(sfxFileName(cue.effect))} volume={SFX_VOLUME[cue.effect]} />
    </Sequence>
  ));

const DramaAudio = ({ drama, manifest, fps }: DramaSceneProps) => (
  <>
    <SoundEffects drama={drama} manifest={manifest} fps={fps} />
    {[...manifest.lines, ...manifest.narration].map((line) => (
      <Sequence key={line.audio} from={toFrame(line.startSeconds, fps)} layout="none">
        <Html5Audio src={staticFile(line.audio)} />
      </Sequence>
    ))}
  </>
);

const currentCaption = (drama: Drama, manifest: DramaManifest, seconds: number): CaptionLine => {
  if (seconds >= manifest.stopSeconds) return captionFor(drama, undefined, narrationAt(manifest, seconds)?.text ?? "");
  const line = spokenAt(manifest, seconds);
  return captionFor(drama, line?.speaker, line?.text ?? "");
};

const leftFirst = (a: DramaActor, b: DramaActor): number => (a.side === b.side ? 0 : a.side === "left" ? -1 : 1);

type DramaSceneFrameProps = {
  drama: Drama;
  tracks: Readonly<Record<string, string | undefined>>;
  speaker?: string;
  stopped: boolean;
  arriving: boolean;
  caption: CaptionLine;
  children?: ReactNode;
};

/** The drama page without sound: banner, portraits and caption, laid out in one column. */
export const DramaSceneFrame = ({
  drama,
  tracks,
  speaker,
  stopped,
  arriving,
  caption,
  children,
}: DramaSceneFrameProps) => (
  <AbsoluteFill style={pageStyle}>
    <CallBanner drama={drama} arriving={arriving} />
    <div style={panelsStyle}>
      {[...drama.actors].sort(leftFirst).map((actor) => (
        <ActorPanel
          key={actor.id}
          actor={actor}
          track={tracks[actor.id]}
          speaking={speaker === actor.id}
          stopped={stopped}
        />
      ))}
    </div>
    <Caption {...caption} />
    {children}
  </AbsoluteFill>
);

export const DramaSceneView = ({ drama, manifest, fps }: DramaSceneProps) => {
  const seconds = useCurrentFrame() / fps;
  const stopped = seconds >= manifest.stopSeconds;
  return (
    <DramaSceneFrame
      drama={drama}
      tracks={manifest.tracks}
      speaker={stopped ? undefined : spokenAt(manifest, seconds)?.speaker}
      stopped={stopped}
      arriving={seconds < (manifest.lines[0]?.startSeconds ?? 0)}
      caption={currentCaption(drama, manifest, seconds)}
    >
      {stopped ? <StopOverlay fromFrame={toFrame(manifest.stopSeconds, fps)} /> : null}
      <DramaAudio drama={drama} manifest={manifest} fps={fps} />
    </DramaSceneFrame>
  );
};
