import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_FAKE_CEO = "Kitahara";
const KOTODAMA_RIVERA = "Kodama";

export const englishAiVoiceImpersonationDrama: Drama = {
  courseId: "en-ai-voice-impersonation",
  channel: "video",
  caption: "Reenactment (fictional)",
  caller: { name: '"David, CEO"', detail: "Video meeting from a link in an email" },
  actors: [
    {
      id: "caller",
      label: "David, the company's CEO (AI impersonation)",
      captionName: "Fake CEO",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_FAKE_CEO },
    },
    {
      id: "rivera",
      label: "Maria (finance manager)",
      captionName: "Maria",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_RIVERA },
    },
  ],
  lines: [
    { speaker: "caller", text: "Maria, thanks for jumping on so fast.", emotion: "happy" },
    { speaker: "rivera", text: "Of course, David. What's going on?", emotion: "neutral" },
    { speaker: "caller", text: "We're closing a private deal today. It's very confidential.", emotion: "neutral" },
    { speaker: "rivera", text: "Wow. Okay, how can I help?", emotion: "surprised" },
    {
      speaker: "caller",
      text: "Wire forty-eight thousand dollars to the new vendor account I'll send.",
      emotion: "neutral",
    },
    { speaker: "rivera", text: "Sure. I'll get the usual second approval first.", emotion: "neutral" },
    { speaker: "caller", text: "No time for that. The deal falls apart if we're late.", emotion: "angry" },
    { speaker: "caller", text: "And keep this quiet until we announce it.", emotion: "neutral" },
    { speaker: "rivera", text: "Hmm... It really does look and sound like David.", emotion: "neutral" },
    { speaker: "caller", text: "I'm counting on you, Maria.", emotion: "relaxed" },
    { speaker: "rivera", text: "All right. I'll send it right after this call.", emotion: "relaxed" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a deepfake. AI copied the CEO's face and voice.",
      reading: "This is a deepfake. AI copied the CEO's face and voice.",
    },
    {
      text: "Even if you recognize the face, verify the payment with a number you already trust.",
      reading: "Even if you recognize the face, verify the payment with a number you already trust.",
    },
    {
      text: "Follow the usual approval steps.",
      reading: "Follow the usual approval steps.",
    },
    {
      text: "Let's see what Maria could have checked before sending the money.",
      reading: "Let's see what Maria could have checked before sending the money.",
    },
  ],
};
