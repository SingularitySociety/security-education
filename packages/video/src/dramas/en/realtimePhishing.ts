import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_SENDER = "Suginaka";
const KOTODAMA_NICOLE = "Shion";

export const englishRealtimePhishingDrama: Drama = {
  courseId: "en-realtime-phishing",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "notice@example-bank-service.example", detail: "A fake bank email, and the site behind its QR code" },
  actors: [
    {
      id: "sender",
      label: "Fake site posing as a bank",
      captionName: "Fake bank",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "nicole",
      label: "Nicole (office worker)",
      captionName: "Nicole",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NICOLE },
    },
  ],
  lines: [
    { speaker: "sender", text: "Notice: We have temporarily restricted your account.", emotion: "neutral" },
    { speaker: "nicole", text: "Restricted? My account?", emotion: "surprised" },
    { speaker: "sender", text: "Scan the QR code below with your phone to remove it.", emotion: "neutral" },
    { speaker: "nicole", text: "A QR code. There's a link on my phone. I'll open it.", emotion: "neutral" },
    { speaker: "sender", text: "Example Bank sign-in. Enter your username and password.", emotion: "neutral" },
    { speaker: "nicole", text: "It looks just like my bank's page. I'll sign in.", emotion: "relaxed" },
    { speaker: "sender", text: "We sent a verification code to your phone.", emotion: "neutral" },
    { speaker: "nicole", text: "Oh, it's true. A code just came from my bank.", emotion: "surprised" },
    { speaker: "sender", text: "Enter the code you received here.", emotion: "neutral" },
    { speaker: "nicole", text: "There's even a code, so it must be safe.", emotion: "happy" },
    { speaker: "sender", text: "Your code expires soon. Please enter it now.", emotion: "neutral" },
    { speaker: "nicole", text: "I'd better hurry. Let me type in these numbers...", emotion: "neutral" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is phishing that uses a QR code to lead you to a fake site.",
      reading: "This is phishing that uses a QR code to lead you to a fake site.",
    },
    {
      text: "A scammer can use the code you enter on a fake page right away.",
      reading: "A scammer can use the code you enter on a fake page right away.",
    },
    {
      text: "Let's see where Nicole could have spotted it.",
      reading: "Let's see where Nicole could have spotted it.",
    },
  ],
};
