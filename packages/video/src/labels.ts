import type { CourseLanguage } from "@security-education/course";
import { theme } from "./theme.ts";

export type VideoLabels = {
  fontFamily: string;
  titleBadge: string;
  brand: string;
  messageFrom: (speaker: string) => string;
  dramaStop: string;
  passwordStatus: { leaked: string; reused: string; guessed: string };
  channel: { phone: string; chat: string; video: string };
  urlVerdict: { safe: string; fake: string };
  speakerSeparator: string;
};

export const VIDEO_LABELS: Record<CourseLanguage, VideoLabels> = {
  ja: {
    fontFamily: theme.fontFamily,
    titleBadge: "セキュリティ講座",
    brand: "セキュリティ教育",
    messageFrom: (speaker) => `${speaker}からのメッセージ`,
    dramaStop: "ちょっと待って！",
    passwordStatus: { leaked: "漏えい", reused: "同じパスワードで突破", guessed: "推測で突破" },
    channel: { phone: "通話中", chat: "チャット", video: "ビデオ通話" },
    urlVerdict: { safe: "公式", fake: "偽物" },
    speakerSeparator: "：",
  },
  en: {
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    titleBadge: "Security course",
    brand: "Scam awareness",
    messageFrom: (speaker) => `Message from ${speaker}`,
    dramaStop: "Wait!",
    passwordStatus: { leaked: "Leaked", reused: "Reused and broken", guessed: "Guessed" },
    channel: { phone: "On a call", chat: "Chat", video: "Video call" },
    urlVerdict: { safe: "Official", fake: "Fake" },
    speakerSeparator: ": ",
  },
};
