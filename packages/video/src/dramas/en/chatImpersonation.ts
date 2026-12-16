import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_FRIEND_ACCOUNT = "Chunta";
const KOTODAMA_RYAN = "Kyusuke";

export const englishChatImpersonationDrama: Drama = {
  courseId: "en-chat-impersonation",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "Megan Brooks", detail: "A longtime friend's account" },
  actors: [
    {
      id: "friendAccount",
      label: "Megan's account (a friend)",
      captionName: "Megan",
      avatarUrl: `${AVATARS}/ani`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_FRIEND_ACCOUNT },
    },
    {
      id: "ryan",
      label: "Ryan (Megan's friend)",
      captionName: "Ryan",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_RYAN },
    },
  ],
  lines: [
    { speaker: "friendAccount", text: "Hey! Long time. Are you around right now?", emotion: "happy" },
    { speaker: "ryan", text: "Megan! It's been a while. What's up?", emotion: "happy" },
    { speaker: "friendAccount", text: "I need a quick favor. I'm kind of in a bind.", emotion: "sad" },
    { speaker: "ryan", text: "Sure. What happened?", emotion: "neutral" },
    {
      speaker: "friendAccount",
      text: "Could you pick up a couple of gift cards for me?",
      emotion: "neutral",
    },
    { speaker: "ryan", text: "Gift cards? Can't you buy them yourself?", emotion: "surprised" },
    { speaker: "friendAccount", text: "I'm stuck in a meeting. I'll pay you back tonight.", emotion: "sad" },
    { speaker: "friendAccount", text: "Just send me photos of the backs, including the PINs.", emotion: "neutral" },
    { speaker: "ryan", text: "Wouldn't it be faster to just talk on the phone?", emotion: "neutral" },
    { speaker: "friendAccount", text: "I can't take calls right now. Sorry!", emotion: "sad" },
    { speaker: "ryan", text: "Okay... For you, Megan, I'll go get them.", emotion: "relaxed" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "Someone has taken over Megan's account and is pretending to be her.",
      reading: "Someone has taken over Megan's account and is pretending to be her.",
    },
    {
      text: "If anyone asks you to buy gift cards and send the numbers, stop, whoever it seems to be.",
      reading: "If anyone asks you to buy gift cards and send the numbers, stop, whoever it seems to be.",
    },
    {
      text: "Let's see how Ryan could have checked.",
      reading: "Let's see how Ryan could have checked.",
    },
  ],
};
