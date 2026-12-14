import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_SENDER = "Kyusuke";
const KOTODAMA_TAYLOR = "Kodama";

export const englishSmishingDrama: Drama = {
  courseId: "en-smishing",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "(202) 555-0187", detail: "Text claiming to be a delivery company" },
  actors: [
    {
      id: "sender",
      label: "Fake courier",
      captionName: "Courier",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "taylor",
      label: "Jessica Taylor (office worker)",
      captionName: "Jessica",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_TAYLOR },
    },
  ],
  lines: [
    {
      speaker: "sender",
      text: "Example Courier: We missed you today. Your package is on hold.",
      emotion: "neutral",
    },
    { speaker: "taylor", text: "A package? Maybe it's the thing I ordered online yesterday.", emotion: "neutral" },
    {
      speaker: "sender",
      text: "To book a new delivery, tap: example-courier-redelivery.example",
      emotion: "neutral",
    },
    { speaker: "taylor", text: "Let me tap it. Oh, it's the delivery company's page.", emotion: "happy" },
    { speaker: "sender", text: "Please enter your card number to pay the $1.99 redelivery fee.", emotion: "neutral" },
    { speaker: "taylor", text: "A fee? Well, it's only two bucks.", emotion: "neutral" },
    {
      speaker: "sender",
      text: "Thank you! Next, please install our tracking app.",
      emotion: "happy",
    },
    { speaker: "taylor", text: "An app too? Ugh, what a hassle.", emotion: "sad" },
    { speaker: "sender", text: "Without the app, we can't deliver your package.", emotion: "neutral" },
    { speaker: "taylor", text: "Oh no, I need that package. Okay, I'll install it.", emotion: "surprised" },
    { speaker: "sender", text: "Tap the button below to allow the install.", emotion: "neutral" },
    { speaker: "taylor", text: "So I just tap Allow? Okay, here goes.", emotion: "relaxed" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a fake text pretending to be from a delivery company.",
      reading: "This is a fake text pretending to be from a delivery company.",
    },
    {
      text: "The link does not go to the company's official website.",
      reading: "The link does not go to the company's official website.",
    },
    {
      text: "Let's look at where she could have spotted it.",
      reading: "Let's look at where she could have spotted it.",
    },
  ],
};
