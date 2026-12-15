import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_CALLER = "Kamiyama";
const KOTODAMA_SUSAN = "Ishigaki";

export const englishFakeBillingDrama: Drama = {
  courseId: "en-fake-billing",
  channel: "phone",
  caption: "Reenactment (fictional)",
  caller: { name: "(202) 555-0137", detail: "Number in a past-due text" },
  actors: [
    {
      id: "caller",
      label: "Scammer posing as a billing representative",
      captionName: "Caller",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "susan",
      label: "Susan (office worker)",
      captionName: "Susan",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SUSAN },
    },
  ],
  lines: [
    { speaker: "caller", text: "Account Services, billing department.", emotion: "neutral" },
    { speaker: "susan", text: "Hi... I got a text saying my account is past due.", emotion: "sad" },
    { speaker: "caller", text: "Our records show your streaming bill is several months overdue.", emotion: "neutral" },
    { speaker: "susan", text: "Streaming? I've never signed up for anything like that.", emotion: "surprised" },
    { speaker: "caller", text: "If you don't pay today, this goes to court.", emotion: "angry" },
    { speaker: "susan", text: "Court? Oh no, I can't have that...", emotion: "surprised" },
    { speaker: "caller", text: "Don't worry. Pay today, and we'll stop the legal action.", emotion: "relaxed" },
    { speaker: "susan", text: "How do I pay?", emotion: "sad" },
    {
      speaker: "caller",
      text: "Buy gift cards at a store, then read me the card numbers and PINs.",
      emotion: "neutral",
    },
    { speaker: "caller", text: "If the cashier asks, just say they're gifts for your family.", emotion: "neutral" },
    { speaker: "susan", text: "Okay. I'll go to the store right now.", emotion: "sad" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a fake bill for a service Susan never used.",
      reading: "This is a fake bill for a service Susan never used.",
    },
    {
      text: "Anyone who demands payment with gift cards is a scammer.",
      reading: "Anyone who demands payment with gift cards is a scammer.",
    },
    {
      text: "Let's see which warning signs Susan missed.",
      reading: "Let's see which warning signs Susan missed.",
    },
  ],
};
