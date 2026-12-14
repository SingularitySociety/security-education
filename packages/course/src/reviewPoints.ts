import type { CourseLanguage } from "./language.ts";
import type {
  CodeLine,
  ConversationMessage,
  ConversationNotesKind,
  ConversationScene,
  EmailSample,
  FlowStep,
  PasswordRow,
  Scene,
  SmsSample,
  UrlScene,
} from "./types.ts";

export type ReviewUrl = {
  url: string;
  isFake: boolean;
  verdictLabel: string;
  note: string;
};

export type ReviewPassword = {
  service: string;
  password: string;
  statusLabel: string;
};

export type ReviewBody =
  | { kind: "subtitle"; text: string }
  | { kind: "points"; points: string[] }
  | { kind: "email"; email: EmailSample; redFlags: string[] }
  | { kind: "sms"; sms: SmsSample; redFlags: string[] }
  | { kind: "urls"; urls: ReviewUrl[] }
  | { kind: "passwords"; rows: ReviewPassword[] }
  | {
      kind: "conversation";
      contactName: string;
      contactDetail: string;
      messages: ConversationMessage[];
      redFlags: string[];
      notesKind: ConversationNotesKind;
      notesHeading: string;
    }
  | { kind: "code"; language: string; lines: CodeLine[]; notes: string[] }
  | { kind: "flow"; steps: FlowStep[] };

export type ReviewSection = {
  sceneId: string;
  heading: string;
  narration: string;
  body: ReviewBody;
};

export type ReviewLabels = {
  emailExample: string;
  smsExample: string;
  conversationExample: Record<ConversationScene["channel"], string>;
  notes: Record<ConversationNotesKind, string>;
  urlVerdict: Record<UrlScene["urls"][number]["verdict"], string>;
  passwordStatus: Record<PasswordRow["status"], string>;
};

/** Fixed words around a course's own text, shared by the review pages and the video slides. */
export const REVIEW_LABELS: Record<CourseLanguage, ReviewLabels> = {
  ja: {
    emailExample: "例：届いたメール",
    smsExample: "例：届いたSMS",
    conversationExample: {
      phone: "例：電話でのやりとり",
      chat: "例：チャットでのやりとり",
      video: "例：ビデオ通話でのやりとり",
    },
    notes: { redFlags: "ここが怪しい", keyPoints: "ここがポイント" },
    urlVerdict: { safe: "公式", fake: "偽物" },
    passwordStatus: { leaked: "漏えい", reused: "同じパスワードで突破", guessed: "推測で突破" },
  },
  en: {
    emailExample: "Example: an email",
    smsExample: "Example: a text message",
    conversationExample: { phone: "Example: a phone call", chat: "Example: a chat", video: "Example: a video call" },
    notes: { redFlags: "Red flags", keyPoints: "Key points" },
    urlVerdict: { safe: "Official", fake: "Fake" },
    passwordStatus: { leaked: "Leaked", reused: "Reused and broken", guessed: "Guessed" },
  },
};

export const EMAIL_EXAMPLE_HEADING = REVIEW_LABELS.ja.emailExample;
export const SMS_EXAMPLE_HEADING = REVIEW_LABELS.ja.smsExample;
export const CONVERSATION_EXAMPLE_HEADINGS = REVIEW_LABELS.ja.conversationExample;
export const CONVERSATION_NOTES_HEADINGS = REVIEW_LABELS.ja.notes;

export const conversationNotesKind = (scene: ConversationScene): ConversationNotesKind => scene.notesKind ?? "redFlags";

const toReviewUrl = (row: UrlScene["urls"][number], labels: ReviewLabels): ReviewUrl => ({
  url: row.parts.map((part) => part.text).join(""),
  isFake: row.verdict === "fake",
  verdictLabel: labels.urlVerdict[row.verdict],
  note: row.note,
});

const toReviewPassword = (row: PasswordRow, labels: ReviewLabels): ReviewPassword => ({
  service: row.service,
  password: row.parts.map((part) => part.text).join(""),
  statusLabel: labels.passwordStatus[row.status],
});

const flagLabels = (scene: { redFlags: readonly { label: string }[] }): string[] =>
  scene.redFlags.map((flag) => flag.label);

const assertNever = (value: never): never => {
  throw new Error(`Unknown scene kind: ${JSON.stringify(value)}`);
};

const headingAndBody = (scene: Scene, labels: ReviewLabels): Pick<ReviewSection, "heading" | "body"> => {
  switch (scene.kind) {
    case "title":
      return { heading: scene.title, body: { kind: "subtitle", text: scene.subtitle } };
    case "points":
      return { heading: scene.heading, body: { kind: "points", points: [...scene.points] } };
    case "email":
      return {
        heading: labels.emailExample,
        body: { kind: "email", email: scene.email, redFlags: flagLabels(scene) },
      };
    case "sms":
      return { heading: labels.smsExample, body: { kind: "sms", sms: scene.sms, redFlags: flagLabels(scene) } };
    case "url":
      return {
        heading: scene.heading,
        body: { kind: "urls", urls: scene.urls.map((row) => toReviewUrl(row, labels)) },
      };
    case "passwords":
      return {
        heading: scene.heading,
        body: { kind: "passwords", rows: scene.rows.map((row) => toReviewPassword(row, labels)) },
      };
    case "conversation":
      return {
        heading: labels.conversationExample[scene.channel],
        body: {
          kind: "conversation",
          contactName: scene.contactName,
          contactDetail: scene.contactDetail,
          messages: [...scene.messages],
          redFlags: [...scene.redFlags],
          notesKind: conversationNotesKind(scene),
          notesHeading: labels.notes[conversationNotesKind(scene)],
        },
      };
    case "code":
      return {
        heading: scene.heading,
        body: { kind: "code", language: scene.language, lines: [...scene.lines], notes: [...scene.notes] },
      };
    case "flow":
      return { heading: scene.heading, body: { kind: "flow", steps: [...scene.steps] } };
    default:
      return assertNever(scene);
  }
};

export const toReviewSection = (scene: Scene, language: CourseLanguage = "ja"): ReviewSection => ({
  sceneId: scene.id,
  narration: scene.narration,
  ...headingAndBody(scene, REVIEW_LABELS[language]),
});

export const toReviewSections = (scenes: readonly Scene[], language: CourseLanguage = "ja"): ReviewSection[] =>
  scenes.map((scene) => toReviewSection(scene, language));
