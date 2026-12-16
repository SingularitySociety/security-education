import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_SELLER = "Kamiyama";
const KOTODAMA_JESSICA = "Shion";

export const englishP2pTradeScamsDrama: Drama = {
  courseId: "en-p2p-trade-scams",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "@tix_resale_example", detail: 'From a social media post: "Selling 2 tickets"' },
  actors: [
    {
      id: "seller",
      label: "Scammer posing as a ticket seller",
      captionName: "Seller",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SELLER },
    },
    {
      id: "jessica",
      label: "Jessica (wants concert tickets)",
      captionName: "Jessica",
      avatarUrl: `${AVATARS}/emma`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_JESSICA },
    },
  ],
  lines: [
    { speaker: "seller", text: "Thanks for reaching out! Both tickets are still available.", emotion: "happy" },
    { speaker: "jessica", text: "I've been trying to get tickets for weeks!", emotion: "happy" },
    { speaker: "seller", text: "Three other people have asked about them, so be quick.", emotion: "neutral" },
    { speaker: "jessica", text: "Oh, please. I'd really love to have them!", emotion: "surprised" },
    { speaker: "seller", text: "I can send you pictures of my ID and the tickets.", emotion: "relaxed" },
    { speaker: "seller", text: "Here they are. The seats are close to the stage.", emotion: "happy" },
    { speaker: "jessica", text: "Okay, those look like real tickets to me.", emotion: "relaxed" },
    { speaker: "seller", text: "First person to send the money through the app gets them.", emotion: "neutral" },
    {
      speaker: "jessica",
      text: "Could you sell them through the official resale site instead?",
      emotion: "neutral",
    },
    { speaker: "seller", text: "They charge fees. We both save money this way.", emotion: "relaxed" },
    { speaker: "seller", text: "As soon as I see the payment, I'll send the tickets.", emotion: "neutral" },
    { speaker: "jessica", text: "Okay. I'll send the money now.", emotion: "neutral" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a ticket scam disguised as a private sale.",
      reading: "This is a ticket scam disguised as a private sale.",
    },
    {
      text: "The scammer gets you to pay first, then disappears.",
      reading: "The scammer gets you to pay first, then disappears.",
    },
    {
      text: "Let's look at the warning signs Jessica missed.",
      reading: "Let's look at the warning signs Jessica missed.",
    },
  ],
};
