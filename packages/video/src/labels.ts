import { REVIEW_LABELS, type CourseLanguage, type ReviewLabels } from "@security-education/course";
import type { DramaChannel } from "./drama.ts";
import { theme } from "./theme.ts";

export type VideoLabels = {
  fontFamily: string;
  titleBadge: string;
  brand: string;
  messageFrom: (speaker: string) => string;
  dramaStop: string;
  /** English words are longer, so an English message bubble takes the full width to stay within two lines. */
  messageMaxWidth: string;
  passwordStatus: ReviewLabels["passwordStatus"];
  notes: ReviewLabels["notes"];
  channel: { phone: string; chat: string; video: string };
  urlVerdict: ReviewLabels["urlVerdict"];
  speakerSeparator: string;
  callStatus: Record<DramaChannel, { arriving: string; ongoing: string }>;
  callerLine: (name: string, detail: string) => string;
};

export const VIDEO_LABELS: Record<CourseLanguage, VideoLabels> = {
  ja: {
    fontFamily: theme.fontFamily,
    titleBadge: "セキュリティ講座",
    brand: "セキュリティ教育",
    messageFrom: (speaker) => `${speaker}からのメッセージ`,
    dramaStop: "ちょっと待って！",
    messageMaxWidth: "78%",
    passwordStatus: REVIEW_LABELS.ja.passwordStatus,
    notes: REVIEW_LABELS.ja.notes,
    channel: { phone: "通話中", chat: "チャット", video: "ビデオ通話" },
    urlVerdict: REVIEW_LABELS.ja.urlVerdict,
    speakerSeparator: "：",
    callStatus: {
      phone: { arriving: "着信中", ongoing: "通話中" },
      video: { arriving: "ビデオ通話の着信", ongoing: "ビデオ通話中" },
      message: { arriving: "新着メッセージ", ongoing: "メッセージのやりとり" },
    },
    callerLine: (name, detail) => `${name}（${detail}）`,
  },
  en: {
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    titleBadge: "Security course",
    brand: "Scam awareness",
    messageFrom: (speaker) => `Message from ${speaker}`,
    dramaStop: "Wait!",
    messageMaxWidth: "100%",
    passwordStatus: REVIEW_LABELS.en.passwordStatus,
    notes: REVIEW_LABELS.en.notes,
    channel: { phone: "On a call", chat: "Chat", video: "Video call" },
    urlVerdict: REVIEW_LABELS.en.urlVerdict,
    speakerSeparator: ": ",
    callStatus: {
      phone: { arriving: "Incoming call", ongoing: "On a call" },
      video: { arriving: "Incoming video call", ongoing: "On a video call" },
      message: { arriving: "New message", ongoing: "Messaging" },
    },
    callerLine: (name, detail) => `${name} (${detail})`,
  },
};
