import { useLayoutEffect } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { captionFor, type DramaCaptionCase } from "../dramaCaptionCases.ts";
import { DRAMA_LAYOUT_LOG_PREFIX, type DramaLayoutMeasure } from "../dramaLayoutCheck.ts";
import { findDrama } from "../dramas/index.ts";
import { VIDEO_LABELS } from "../labels.ts";
import { theme } from "../theme.ts";
import { VideoLanguage } from "../videoLanguage.tsx";
import { DramaSceneFrame } from "./DramaSceneView.tsx";
import { afterLayout } from "./SceneFit.tsx";

export type DramaLayoutCheckProps = { cases: DramaCaptionCase[] };

const partsOf = (part: string): Element[] => [...document.querySelectorAll(`[data-drama-part="${part}"]`)];
const rectsOf = (part: string): DOMRect[] => partsOf(part).map((element) => element.getBoundingClientRect());

const innerBottomPx = (element: Element): number => {
  const style = getComputedStyle(element);
  const insetPx = parseFloat(style.borderBottomWidth) + parseFloat(style.paddingBottom);
  return element.getBoundingClientRect().bottom - insetPx;
};

const textBottomPx = (element: Element): number => {
  const range = document.createRange();
  range.selectNodeContents(element);
  return Math.max(...[...range.getClientRects()].map((rect) => rect.bottom));
};

const measurePage = (): DramaLayoutMeasure | undefined => {
  const caption = partsOf("caption")[0];
  const [banner] = rectsOf("banner");
  const portraits = rectsOf("portrait");
  if (!caption || !banner || portraits.length === 0) return undefined;
  const captionRect = caption.getBoundingClientRect();
  return {
    bannerBottomPx: banner.bottom,
    portraitTopPx: Math.min(...portraits.map((rect) => rect.top)),
    portraitHeightsPx: portraits.map((rect) => rect.height),
    labelBottomPx: Math.max(...rectsOf("actor-label").map((rect) => rect.bottom)),
    captionTopPx: captionRect.top,
    captionBottomPx: captionRect.bottom,
    captionInnerBottomPx: innerBottomPx(caption),
    textBottomPx: textBottomPx(caption),
  };
};

/** Logs the drawn page's measurements once fonts are in, so `yarn drama:layout` can read them from the browser. */
const useLogMeasure = (index: number): void => {
  useLayoutEffect(() => {
    const handle = delayRender(`Measuring drama layout case ${index}`);
    const measure = async (): Promise<void> => {
      await afterLayout();
      console.log(`${DRAMA_LAYOUT_LOG_PREFIX}${JSON.stringify({ index, measure: measurePage() ?? null })}`);
      continueRender(handle);
    };
    void measure();
  }, [index]);
};

/** One caption case per frame, drawn on the real drama page without portraits' video or sound. */
export const DramaLayoutCheck = ({ cases }: DramaLayoutCheckProps) => {
  const index = useCurrentFrame();
  useLogMeasure(index);
  const dramaCase = cases[index];
  const drama = dramaCase ? findDrama(dramaCase.courseId) : undefined;
  if (!dramaCase || !drama) return null;
  const caption = captionFor(drama, dramaCase.speakerId, dramaCase.text);
  return (
    <VideoLanguage language={dramaCase.language}>
      <AbsoluteFill
        style={{
          backgroundColor: theme.background,
          fontFamily: VIDEO_LABELS[dramaCase.language].fontFamily,
          color: theme.text,
        }}
      >
        <DramaSceneFrame
          drama={drama}
          tracks={{}}
          speaker={dramaCase.speakerId}
          stopped={dramaCase.speakerId === undefined}
          arriving={false}
          caption={caption}
        />
      </AbsoluteFill>
    </VideoLanguage>
  );
};
