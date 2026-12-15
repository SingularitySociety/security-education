import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_RECRUITER = "Kamiyama";
const KOTODAMA_EMILY = "Kodama";

export const englishFakeJobOffersDrama: Drama = {
  courseId: "en-fake-job-offers",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "(202) 555-0164", detail: "Text from someone claiming to be a recruiter" },
  actors: [
    {
      id: "recruiter",
      label: "Scammer posing as a recruiter",
      captionName: "Recruiter",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_RECRUITER },
    },
    {
      id: "emily",
      label: "Emily (college senior)",
      captionName: "Emily",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_EMILY },
    },
  ],
  lines: [
    { speaker: "recruiter", text: "Hi Emily, I'm Mark, a recruiter with Example Design.", emotion: "neutral" },
    { speaker: "recruiter", text: "I saw your résumé. Our remote job pays forty dollars an hour.", emotion: "happy" },
    { speaker: "emily", text: "Really? I'd love to hear more!", emotion: "happy" },
    { speaker: "recruiter", text: "Great. We'll do the interview right here, by chat.", emotion: "neutral" },
    { speaker: "emily", text: "An interview by chat? Okay, sure.", emotion: "neutral" },
    { speaker: "recruiter", text: "Do you use a computer every day, and can you start next week?", emotion: "neutral" },
    { speaker: "emily", text: "Yes, I use one for class, and I can start next week.", emotion: "neutral" },
    { speaker: "recruiter", text: "That's all for the interview. Congratulations, you're hired!", emotion: "happy" },
    { speaker: "emily", text: "Wait, already? That's amazing!", emotion: "surprised" },
    { speaker: "recruiter", text: "For onboarding, send photos of both sides of your license.", emotion: "neutral" },
    {
      speaker: "recruiter",
      text: "Also your Social Security number and a photo of your debit card.",
      emotion: "neutral",
    },
    { speaker: "emily", text: "When will I get an offer letter with the pay and hours?", emotion: "neutral" },
    { speaker: "recruiter", text: "Later. Spots are filling fast, so please send them today.", emotion: "neutral" },
    { speaker: "emily", text: "Okay. I'll take the photos and send them now.", emotion: "relaxed" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "This is a scam. The recruiter is a fake.",
      reading: "This is a scam. The recruiter is a fake.",
    },
    {
      text: "A job offer after a chat-only interview, then a request for your ID, is a warning sign.",
      reading: "A job offer after a chat-only interview, then a request for your ID, is a warning sign.",
    },
    {
      text: "Let's see where Emily could have spotted it.",
      reading: "Let's see where Emily could have spotted it.",
    },
  ],
};
