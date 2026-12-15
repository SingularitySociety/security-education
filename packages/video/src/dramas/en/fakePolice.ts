import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_CALLER = "Poporo";
const KOTODAMA_JESSICA = "Shion";

export const englishFakePoliceDrama: Drama = {
  courseId: "en-fake-police",
  channel: "video",
  caption: "Reenactment (fictional)",
  caller: { name: '"Special Agent Cole" (self-described)', detail: "Video call on a messaging app" },
  actors: [
    {
      id: "caller",
      label: "Man posing as an FBI agent",
      captionName: "Fake agent",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "jessica",
      label: "Jessica (in her thirties)",
      captionName: "Jessica",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_JESSICA },
    },
  ],
  lines: [
    { speaker: "caller", text: "Jessica, I can see you now. This is Special Agent Cole, FBI.", emotion: "neutral" },
    { speaker: "jessica", text: "Okay... Are you really with the FBI?", emotion: "surprised" },
    { speaker: "caller", text: "I'm showing you my badge and ID. Can you see them?", emotion: "neutral" },
    { speaker: "jessica", text: "They... look real.", emotion: "neutral" },
    { speaker: "caller", text: "And this is the warrant for your arrest.", emotion: "angry" },
    { speaker: "jessica", text: "A warrant? I haven't done anything!", emotion: "surprised" },
    { speaker: "caller", text: "To clear your name, you'll need to cooperate fully.", emotion: "neutral" },
    { speaker: "caller", text: "First, hold your driver's license up to the camera.", emotion: "neutral" },
    { speaker: "jessica", text: "Um, okay... Like this?", emotion: "sad" },
    {
      speaker: "caller",
      text: "This case is sealed. Don't tell your family, your boss, or the bank.",
      emotion: "neutral",
    },
    { speaker: "jessica", text: "I understand. I won't tell anyone.", emotion: "sad" },
    {
      speaker: "caller",
      text: "Now move your savings into the safe government account I'll give you.",
      emotion: "neutral",
    },
    { speaker: "caller", text: "Once you're cleared, every dollar comes right back.", emotion: "relaxed" },
    { speaker: "jessica", text: "All right... I'll send it now.", emotion: "sad" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a scam. The caller is only pretending to be an FBI agent.",
      reading: "This is a scam. The caller is only pretending to be an FBI agent.",
    },
    {
      text: "Don't show your ID to an unexpected caller. A real government agent won't tell you to transfer your money for safekeeping.",
      reading:
        "Don't show your ID to an unexpected caller. A real government agent won't tell you to transfer your money for safekeeping.",
    },
    {
      text: "Let's look at how to spot it, together.",
      reading: "Let's look at how to spot it, together.",
    },
  ],
};
