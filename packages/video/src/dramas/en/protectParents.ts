import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// The caller poses as the daughter, so the two speakers get the two different voices.
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_CALLER = "Shion";
const KOTODAMA_FATHER = "Kamiyama";

export const englishProtectParentsDrama: Drama = {
  courseId: "en-protect-parents",
  channel: "phone",
  caption: "Reenactment (fictional)",
  caller: { name: "(312) 555-0142", detail: "A call to the home phone, claiming to be his daughter" },
  actors: [
    {
      id: "caller",
      label: "Woman posing as his daughter",
      captionName: "Caller",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "father",
      label: "Sarah's father (in his seventies)",
      captionName: "Father",
      avatarUrl: `${AVATARS}/sensei`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_FATHER },
    },
  ],
  lines: [
    { speaker: "caller", text: "Hi, Dad. It's me.", emotion: "happy" },
    { speaker: "father", text: "Hm? You don't sound like yourself.", emotion: "neutral" },
    { speaker: "caller", text: "I have a bad cold, so my voice sounds off.", emotion: "sad" },
    { speaker: "father", text: "Oh, I see. Are you all right?", emotion: "neutral" },
    { speaker: "caller", text: "And I lost my phone, so I'm calling from a different number.", emotion: "neutral" },
    { speaker: "father", text: "Oh. What happened?", emotion: "neutral" },
    { speaker: "caller", text: "Dad, I'm in real trouble. I was in a car accident.", emotion: "sad" },
    { speaker: "father", text: "What? How bad is it? What do you need?", emotion: "surprised" },
    {
      speaker: "caller",
      text: "I need eight thousand dollars to settle this with the other driver. Today.",
      emotion: "sad",
    },
    { speaker: "caller", text: "Please don't tell anyone. I'm so embarrassed.", emotion: "sad" },
    { speaker: "father", text: "Eight thousand dollars? I need a minute.", emotion: "sad" },
    { speaker: "caller", text: "Dad, someone's already on the way to pick up the cash.", emotion: "relaxed" },
    { speaker: "father", text: "Wait. Someone's coming to my house right now?", emotion: "sad" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a scam. The caller is only pretending to be his daughter.",
      reading: "This is a scam. The caller is only pretending to be his daughter.",
    },
    {
      text: "If a courier is on the way, keep the door shut and call nine one one. Don't hand over any money.",
      reading: "If a courier is on the way, keep the door shut and call nine one one. Don't hand over any money.",
    },
    {
      text: "Let's see how the plan Sarah and her father made helped him stop the scam.",
      reading: "Let's see how the plan Sarah and her father made helped him stop the scam.",
    },
  ],
};
