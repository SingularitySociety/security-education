import type { Drama } from "../../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const KOTODAMA_FAKE_EMPLOYEE = "Ishigaki";
const KOTODAMA_DANIEL = "Kitahara";

export const englishPayrollTakeoverDrama: Drama = {
  courseId: "en-payroll-takeover",
  channel: "message",
  caption: "Reenactment (fictional)",
  caller: { name: "amanda.lee.0412@freemail.example", detail: "Daniel reads an email claiming to be from Amanda" },
  actors: [
    {
      id: "fakeEmployee",
      label: "Scammer posing as Amanda (Sales)",
      captionName: "Fake Amanda",
      avatarUrl: `${AVATARS}/marilyn`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_FAKE_EMPLOYEE },
    },
    {
      id: "daniel",
      label: "Daniel (payroll)",
      captionName: "Daniel",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_DANIEL },
    },
  ],
  lines: [
    { speaker: "fakeEmployee", text: "Hi, payroll team. This is Amanda Lee in Sales.", emotion: "neutral" },
    { speaker: "daniel", text: "An email from Amanda in Sales. Let's see.", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "I switched banks, so I need to change my direct deposit.", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "Oh, and could this month's pay go to the new account?", emotion: "relaxed" },
    { speaker: "daniel", text: "This month? The payroll cutoff is coming up soon.", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "My new account details are below.", emotion: "neutral" },
    { speaker: "daniel", text: "Wait, she's using a personal email address.", emotion: "surprised" },
    { speaker: "fakeEmployee", text: "My work laptop is acting up, so I'm using my personal email.", emotion: "sad" },
    { speaker: "daniel", text: "I should call the number we have on file.", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "I'm out at meetings all day and can't take calls.", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "Just reply to this email once the change is done.", emotion: "neutral" },
    { speaker: "daniel", text: "Well, payroll closes soon. I'll make the change.", emotion: "relaxed" },
  ],
  narration: [
    { text: "Wait! Stop right there.", reading: "Wait! Stop right there." },
    {
      text: "Someone is posing as Amanda to steal her pay.",
      reading: "Someone is posing as Amanda to steal her pay.",
    },
    {
      text: "Never change bank details based on an email alone.",
      reading: "Never change bank details based on an email alone.",
    },
    {
      text: "Let's look at the warning signs Daniel missed.",
      reading: "Let's look at the warning signs Daniel missed.",
    },
  ],
};
