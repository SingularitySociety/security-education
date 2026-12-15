import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_AMY = "Cammy";
const KOTODAMA_TOM = "President";

export const englishInvestmentRomanceScamsDrama: Drama = {
  courseId: "en-investment-romance-scams",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "(202) 555-0147", detail: "Met through a wrong-number text" },
  actors: [
    {
      id: "amy",
      label: 'Online contact calling herself "Amy"',
      captionName: "Amy",
      avatarUrl: `${AVATARS}/marilyn`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_AMY },
    },
    {
      id: "tom",
      label: "Tom (retired)",
      captionName: "Tom",
      avatarUrl: `${AVATARS}/sensei`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_TOM },
    },
  ],
  lines: [
    { speaker: "amy", text: "Hi Jason! Are we still on for coffee tomorrow?", emotion: "neutral" },
    { speaker: "tom", text: "Sorry, I think you have the wrong number. My name is Tom.", emotion: "neutral" },
    { speaker: "amy", text: "Oh, I'm so sorry! But maybe it was meant to be.", emotion: "happy" },
    { speaker: "amy", text: "Would you like to keep chatting on another app?", emotion: "relaxed" },
    { speaker: "tom", text: "Well, maybe for a little while.", emotion: "relaxed" },
    { speaker: "amy", text: "Tom, it's been three months. I love talking to you every day.", emotion: "happy" },
    { speaker: "tom", text: "Me too, Amy. Our chats really cheer me up.", emotion: "happy" },
    { speaker: "amy", text: "How's the investment I told you about? What does the app show?", emotion: "neutral" },
    { speaker: "tom", text: "The app says I've made more than I ever expected.", emotion: "happy" },
    { speaker: "amy", text: "Tom, I need a favor with my investing. Only you can help.", emotion: "sad" },
    { speaker: "amy", text: "My partner will send money to your account. Please send it on.", emotion: "neutral" },
    { speaker: "tom", text: "A stranger's money, through my account?", emotion: "surprised" },
    { speaker: "amy", text: "Keep ten percent. If the bank asks, say it's a gift.", emotion: "relaxed" },
    { speaker: "amy", text: "And please don't tell anyone about this.", emotion: "neutral" },
    { speaker: "tom", text: "Well... if it's for you, Amy, I'll do it.", emotion: "neutral" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This scam uses romance and an investment offer to gain Tom's trust.",
      reading: "This scam uses romance and an investment offer to gain Tom's trust.",
    },
    {
      text: "Moving a stranger's money through your own account can make you part of the scam.",
      reading: "Moving a stranger's money through your own account can make you part of the scam.",
    },
    {
      text: "Let's look at how to spot it, together.",
      reading: "Let's look at how to spot it, together.",
    },
  ],
};
