import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_SENDER = "Cammy";
const KOTODAMA_MICHAEL = "Poporo";

export const englishPhishingDrama: Drama = {
  courseId: "en-phishing",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "support@example-bank.account-verify.example", detail: "Email claiming to be a bank" },
  actors: [
    {
      id: "sender",
      label: "Email posing as a bank",
      captionName: "Email",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "michael",
      label: "Michael (at his home computer)",
      captionName: "Michael",
      avatarUrl: `${AVATARS}/sensei`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_MICHAEL },
    },
  ],
  lines: [
    { speaker: "sender", text: "IMPORTANT: Your account has been suspended.", emotion: "neutral" },
    { speaker: "michael", text: "Huh? It's from my bank. Suspended? What does that mean?", emotion: "surprised" },
    {
      speaker: "sender",
      text: "We detected a suspicious sign-in, so your account is on hold.",
      emotion: "neutral",
    },
    { speaker: "michael", text: "A suspicious sign-in? I don't know anything about that...", emotion: "sad" },
    {
      speaker: "sender",
      text: "Verify within twenty-four hours, or your account will be closed.",
      emotion: "angry",
    },
    { speaker: "michael", text: "Closed? Then I can't get to my money!", emotion: "surprised" },
    { speaker: "sender", text: "Please click the button below to verify your identity now.", emotion: "neutral" },
    {
      speaker: "michael",
      text: "I'd better check. Oh, this looks just like my bank's sign-in page.",
      emotion: "relaxed",
    },
    { speaker: "sender", text: "Enter your username and password.", emotion: "neutral" },
    { speaker: "michael", text: "Username, there. And my password is, um...", emotion: "neutral" },
    { speaker: "sender", text: "When you're done, click Confirm.", emotion: "happy" },
    { speaker: "michael", text: "I entered everything. Why does it just say checking?", emotion: "relaxed" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a fake email pretending to be from a bank.",
      reading: "This is a fake email pretending to be from a bank.",
    },
    {
      text: "The sender's domain is not the bank's official one.",
      reading: "The sender's domain is not the bank's official one.",
    },
    {
      text: "Let's see which warning signs Michael missed.",
      reading: "Let's see which warning signs Michael missed.",
    },
  ],
};
