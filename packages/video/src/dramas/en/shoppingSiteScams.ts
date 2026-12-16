import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_REFUND = "Kamiyama";
const KOTODAMA_RACHEL = "Ishigaki";

export const englishShoppingSiteScamsDrama: Drama = {
  courseId: "en-shopping-site-scams",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "Example Store Refund Desk", detail: "Added from a link in an email" },
  actors: [
    {
      id: "refund",
      label: "Scammer posing as a refund agent",
      captionName: "Refund agent",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_REFUND },
    },
    {
      id: "rachel",
      label: "Rachel (ordered sneakers)",
      captionName: "Rachel",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_RACHEL },
    },
  ],
  lines: [
    { speaker: "refund", text: "Hi Rachel, thanks for adding us. This is the refund desk.", emotion: "neutral" },
    { speaker: "rachel", text: "Oh, good. So I'm getting my money back for the sneakers?", emotion: "happy" },
    { speaker: "refund", text: "Yes. Your sneakers are out of stock, so we canceled the order.", emotion: "neutral" },
    { speaker: "refund", text: "If we don't finish today, the refund will expire.", emotion: "neutral" },
    { speaker: "rachel", text: "Oh no, I don't want that to happen.", emotion: "surprised" },
    { speaker: "refund", text: "Install this screen-sharing app, and I'll guide you.", emotion: "relaxed" },
    { speaker: "rachel", text: "Screen sharing? Well... okay. You can see my screen now.", emotion: "neutral" },
    { speaker: "refund", text: "Now log in to your bank. I'm sending you ninety dollars.", emotion: "neutral" },
    {
      speaker: "refund",
      text: "Oh no! I sent nine hundred dollars. Send back eight hundred ten.",
      emotion: "surprised",
    },
    { speaker: "rachel", text: "Wait, I have to send money to get a refund?", emotion: "surprised" },
    { speaker: "refund", text: "I could lose my job over this. Please, it has to be today.", emotion: "sad" },
    { speaker: "rachel", text: "I don't want you to lose your job. Okay, I'll send it now.", emotion: "neutral" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a scam. The refund agent is a fake.",
      reading: "This is a scam. The refund agent is a fake.",
    },
    {
      text: "You never need to send money to get a refund.",
      reading: "You never need to send money to get a refund.",
    },
    {
      text: "Let's see where Rachel could have spotted it, together.",
      reading: "Let's see where Rachel could have spotted it, together.",
    },
  ],
};
