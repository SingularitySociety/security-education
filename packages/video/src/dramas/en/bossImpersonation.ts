import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_FAKE_CEO = "Kitahara";
const KOTODAMA_LISA = "Shion";

export const englishBossImpersonationDrama: Drama = {
  courseId: "en-boss-impersonation",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "(415) 555-0178", detail: 'Texts from "Robert Hayes, CEO" (self-described)' },
  actors: [
    {
      id: "fakeCeo",
      label: "Scammer posing as the CEO",
      captionName: "Fake CEO",
      avatarUrl: `${AVATARS}/sensei`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_FAKE_CEO },
    },
    {
      id: "lisa",
      label: "Lisa (accounts payable)",
      captionName: "Lisa",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_LISA },
    },
  ],
  lines: [
    { speaker: "fakeCeo", text: "Hi, Lisa. It's Robert. Thanks for getting back to me.", emotion: "relaxed" },
    { speaker: "lisa", text: "Hi, Robert. I got your email. Is everything okay?", emotion: "surprised" },
    { speaker: "fakeCeo", text: "You're the one who handles vendor payments, right?", emotion: "neutral" },
    { speaker: "lisa", text: "Yes, I handle those.", emotion: "neutral" },
    {
      speaker: "fakeCeo",
      text: "It's a confidential deal, and a new vendor needs a prepayment.",
      emotion: "neutral",
    },
    { speaker: "fakeCeo", text: "Please wire it today. I'll text you the account details.", emotion: "neutral" },
    { speaker: "lisa", text: "Today? What about the usual approval?", emotion: "surprised" },
    { speaker: "fakeCeo", text: "I'll sign off on it later. This one is urgent.", emotion: "angry" },
    { speaker: "fakeCeo", text: "And keep this between us. No one else knows yet.", emotion: "neutral" },
    { speaker: "lisa", text: "To be safe, could I give you a quick call?", emotion: "neutral" },
    { speaker: "fakeCeo", text: "I'm in meetings all day and can't take calls.", emotion: "neutral" },
    { speaker: "fakeCeo", text: "Text me a photo of the wire receipt when it's done.", emotion: "neutral" },
    { speaker: "lisa", text: "All right. I'll make an exception and send it now.", emotion: "sad" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a scam. The texts are not from the real CEO.",
      reading: "This is a scam. The texts are not from the real CEO.",
    },
    {
      text: "Urgency, secrecy, or a new way of contacting you. Any one is a reason to stop and check.",
      reading: "Urgency, secrecy, or a new way of contacting you. Any one is a reason to stop and check.",
    },
    {
      text: "Let's look at where Lisa could have spotted it, together.",
      reading: "Let's look at where Lisa could have spotted it, together.",
    },
  ],
};
