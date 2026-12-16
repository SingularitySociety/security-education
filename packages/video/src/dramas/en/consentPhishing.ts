import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_SENDER = "Mikko";
const KOTODAMA_DANIEL = "Kitahara";

export const englishConsentPhishingDrama: Drama = {
  courseId: "en-consent-phishing",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "Example Forum event team", detail: "An account that has never contacted him before" },
  actors: [
    {
      id: "sender",
      label: "Someone claiming to be an event team",
      captionName: "Event team",
      avatarUrl: `${AVATARS}/marilyn`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "daniel",
      label: "Daniel (office worker)",
      captionName: "Daniel",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_DANIEL },
    },
  ],
  lines: [
    { speaker: "sender", text: "Hello! This is the event team for Example Forum.", emotion: "happy" },
    { speaker: "daniel", text: "Example Forum? I've never heard of it.", emotion: "neutral" },
    { speaker: "sender", text: "We'd love you to speak about your recent project.", emotion: "happy" },
    { speaker: "daniel", text: "My project? That's a surprise. Tell me more.", emotion: "happy" },
    { speaker: "sender", text: "The details are in a shared folder. Please open the link below.", emotion: "neutral" },
    { speaker: "daniel", text: "A sign-in page. It's the real page for the service I use.", emotion: "relaxed" },
    { speaker: "daniel", text: "Password, then the code from my phone. Okay.", emotion: "neutral" },
    {
      speaker: "daniel",
      text: "Huh. Now it asks if I want to allow an app to access my account.",
      emotion: "surprised",
    },
    { speaker: "sender", text: 'That just confirms who you are. Please click "Allow."', emotion: "relaxed" },
    { speaker: "daniel", text: "It says it can read my email and my files...", emotion: "neutral" },
    { speaker: "sender", text: "Just so you know, the documents are only available today.", emotion: "neutral" },
    { speaker: "daniel", text: "Today only? All right, I'll click Allow.", emotion: "neutral" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This scam can give someone access to your email and files without your password.",
      reading: "This scam can give someone access to your email and files without your password.",
    },
    {
      text: "Being asked to allow an app just to view a document is a warning sign.",
      reading: "Being asked to allow an app just to view a document is a warning sign.",
    },
    {
      text: "Let's see where Daniel could have spotted it.",
      reading: "Let's see where Daniel could have spotted it.",
    },
  ],
};
