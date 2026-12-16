import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_CALLER = "Kitahara";
const KOTODAMA_MARIA = "Mikko";

export const englishSupportDeskIdentityDrama: Drama = {
  courseId: "en-support-desk-identity",
  channel: "phone",
  caption: "Reenactment (fictional)",
  caller: { name: "(312) 555-0142", detail: "Says he's the account holder, calling support" },
  actors: [
    {
      id: "caller",
      label: "Scammer posing as a customer",
      captionName: "Fake customer",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "maria",
      label: "Maria (support desk)",
      captionName: "Maria",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MARIA },
    },
  ],
  lines: [
    {
      speaker: "maria",
      text: "Thank you for calling Example Services support. This is Maria.",
      emotion: "neutral",
    },
    { speaker: "caller", text: "Hi, this is Steve Carter. I lost my phone, and I can't sign in.", emotion: "sad" },
    { speaker: "maria", text: "Oh, I'm sorry to hear that. Let's see what I can do.", emotion: "sad" },
    {
      speaker: "caller",
      text: "So, can you change my number to the one I'm calling from?",
      emotion: "neutral",
    },
    { speaker: "maria", text: "Before I change anything, I'll need to verify your identity.", emotion: "neutral" },
    {
      speaker: "caller",
      text: "I can give you my name, birthday, and address. That's enough, right?",
      emotion: "angry",
    },
    {
      speaker: "maria",
      text: "Our policy is to call you back at the number on file.",
      emotion: "sad",
    },
    { speaker: "caller", text: "That's the phone I lost! I just told you that!", emotion: "angry" },
    { speaker: "caller", text: "I need it for work today. Please, just hurry up.", emotion: "angry" },
    { speaker: "maria", text: "I'm so sorry. Okay, let's start with your date of birth.", emotion: "sad" },
    {
      speaker: "caller",
      text: "April first, nineteen eighty-five. And I live on Example Street.",
      emotion: "neutral",
    },
    { speaker: "maria", text: "All right. I'll go ahead and change your number now.", emotion: "relaxed" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This caller is posing as the customer to take over the account.",
      reading: "This caller is posing as the customer to take over the account.",
    },
    {
      text: "Knowing a name and a birthday doesn't prove who someone is.",
      reading: "Knowing a name and a birthday doesn't prove who someone is.",
    },
    {
      text: "Let's look at how Maria can check who's really calling.",
      reading: "Let's look at how Maria can check who's really calling.",
    },
  ],
};
