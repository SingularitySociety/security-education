import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_CALLER = "Kitahara";
const KOTODAMA_LINDA = "Mikko";

export const englishPhoneScamsDrama: Drama = {
  courseId: "en-phone-scams",
  channel: "phone",
  caption: "Reenactment (fictional)",
  caller: { name: "(202) 555-0110", detail: "Caller ID: Sheriff's Office" },
  actors: [
    {
      id: "caller",
      label: "Caller posing as a deputy",
      captionName: "Caller",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "linda",
      label: "Linda (retired teacher)",
      captionName: "Linda",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_LINDA },
    },
  ],
  lines: [
    { speaker: "caller", text: "Hello. Am I speaking with Linda Harris?", emotion: "neutral" },
    { speaker: "linda", text: "Yes, this is Linda...", emotion: "neutral" },
    { speaker: "caller", text: "This is Deputy Mark Miller with the County Sheriff's Office.", emotion: "neutral" },
    { speaker: "linda", text: "The sheriff? Is something wrong?", emotion: "surprised" },
    {
      speaker: "caller",
      text: "Ma'am, stay calm. You missed your jury duty summons last month.",
      emotion: "neutral",
    },
    { speaker: "linda", text: "What? I never got any summons!", emotion: "surprised" },
    { speaker: "caller", text: "A judge signed a warrant for your arrest this morning.", emotion: "angry" },
    { speaker: "linda", text: "Oh no. I've never been in trouble in my life...", emotion: "sad" },
    {
      speaker: "caller",
      text: "I understand. That's why I'm calling first. We can clear this up today.",
      emotion: "relaxed",
    },
    {
      speaker: "caller",
      text: "But this is a sealed court matter. Don't tell your family or the bank.",
      emotion: "neutral",
    },
    { speaker: "linda", text: "Okay... What do I need to do?", emotion: "sad" },
    {
      speaker: "caller",
      text: "Pay a twenty-five-hundred-dollar bond at a Bitcoin machine today.",
      emotion: "neutral",
    },
    { speaker: "caller", text: "Stay on the line with me. You'll get it back after court.", emotion: "neutral" },
    { speaker: "linda", text: "All right... I'll go right now...", emotion: "sad" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a scam. The caller is only pretending to be a deputy.",
      reading: "This is a scam. The caller is only pretending to be a deputy.",
    },
    {
      text: "Real police do not call to threaten arrest and demand payment to avoid it.",
      reading: "Real police do not call to threaten arrest and demand payment to avoid it.",
    },
    {
      text: "Let's look at how to spot it, together.",
      reading: "Let's look at how to spot it, together.",
    },
  ],
};
