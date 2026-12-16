import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_CALLER = "Mikko";
const KOTODAMA_MARK = "Suginaka";

export const englishFinancialSupportTakeoverDrama: Drama = {
  courseId: "en-financial-support-takeover",
  channel: "phone",
  caption: "Reenactment (fictional)",
  caller: { name: "(800) 555-0177", detail: "Says it's Example Bank's security team" },
  actors: [
    {
      id: "caller",
      label: "Scammer posing as bank security",
      captionName: "Fake bank",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "mark",
      label: "Mark (office worker)",
      captionName: "Mark",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_MARK },
    },
  ],
  lines: [
    { speaker: "caller", text: "Hello, is this Mark? This is Example Bank's security team.", emotion: "neutral" },
    { speaker: "mark", text: "Yes, this is Mark. You're calling from my bank?", emotion: "neutral" },
    {
      speaker: "caller",
      text: "There's a large overseas transfer on your account.",
      emotion: "neutral",
    },
    { speaker: "mark", text: "What? I never asked for anything like that!", emotion: "surprised" },
    { speaker: "caller", text: "We can stop it. First, I need to verify your identity.", emotion: "neutral" },
    { speaker: "mark", text: "Okay, please stop that transfer right away.", emotion: "sad" },
    { speaker: "caller", text: "A verification code should be on your phone.", emotion: "neutral" },
    { speaker: "mark", text: "Oh, you're right. It just came in.", emotion: "surprised" },
    { speaker: "caller", text: "Please read that code to me.", emotion: "neutral" },
    { speaker: "mark", text: "Um, let me see. The code is...", emotion: "neutral" },
    { speaker: "caller", text: "Hurry. The transfer's about to go through.", emotion: "angry" },
    { speaker: "mark", text: "Okay, okay! I'll read it to you now.", emotion: "sad" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "That caller is trying to take over Mark's account.",
      reading: "That caller is trying to take over Mark's account.",
    },
    {
      text: "Never read a verification code to anyone who calls you.",
      reading: "Never read a verification code to anyone who calls you.",
    },
    {
      text: "Now let's see another way Mark could be targeted, by text.",
      reading: "Now let's see another way Mark could be targeted, by text.",
    },
  ],
};
