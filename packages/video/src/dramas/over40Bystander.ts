import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_SAKAMOTO = "Kitahara";
const KOTODAMA_NOGUCHI = "Shion";

export const over40BystanderDrama: Drama = {
  courseId: "over40-bystander",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "坂本さん（架空の社員）", detail: "会議のあと、同僚に送った社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "sakamoto",
      label: "坂本さん（四十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SAKAMOTO },
    },
    {
      id: "noguchi",
      label: "野口さん（三十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NOGUCHI },
    },
  ],
  lines: [
    { speaker: "sakamoto", text: "さっきの会議、おつかれ。部長の言い方、きつかったね。", emotion: "neutral" },
    { speaker: "noguchi", text: "……はい。おつかれさまです。", emotion: "sad" },
    { speaker: "sakamoto", text: "まあ、あの人も悪気はないから。気にしないのがいちばんだよ。", emotion: "relaxed" },
    { speaker: "noguchi", text: "……そうですね。", emotion: "sad" },
    {
      speaker: "sakamoto",
      text: "なんなら、ぼくから人事に話しておこうか？ 野口さんの名前は出さないから。",
      emotion: "happy",
    },
    { speaker: "noguchi", text: "え、それは、少し待ってもらえますか。", emotion: "surprised" },
    { speaker: "sakamoto", text: "大丈夫、大丈夫。こういうのは早いほうがいいから。", emotion: "happy" },
    { speaker: "noguchi", text: "……すみません、少し考えさせてください。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "悪気はない、気にしないで、という言葉は、言われた人のつらさを、小さく扱ってしまうことがあります。",
      reading:
        "ja /waɾɯɡi<t:悪気> wa<t:は> nai<t:ない> ‖<t:、> ki<t:気> ɲi<t:に> ɕinaide<t:しないで> ‖<t:、> to<t:と> iɯ<t:いう> kotoba<t:言葉> wa<t:は> ‖<t:、> iwaɾeta<t:言われた> çito<t:人> no<t:の> tsɯɾasa<t:つらさ> o<t:を> ‖<t:、> tɕiːsakɯ<t:小さく> atsɯkatte<t:扱って> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "本人が少し待ってほしいと言っているのに、本人に代わって話を進めると、追いつめてしまうことがあります。",
      reading:
        "ja /hoɲɲiɴ<t:本人> ɡa<t:が> sɯkoɕi<t:少し> matte<t:待って> hoɕiː<t:ほしい> to<t:と> itte<t:言って> iɾɯ<t:いる> noɲi<t:のに> ‖<t:、> hoɲɲiɴ<t:本人> ɲi<t:に> kawatte<t:代わって> hanaɕi<t:話> o<t:を> sɯsɯmeɾɯ<t:進める> to<t:と> ‖<t:、> oitsɯmete<t:追いつめて> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "見ていた側にできることを、一緒に見ていきましょう。",
      reading:
        "ja /mite<t:見て> ita<t:いた> ɡawa<t:側> ɲi<t:に> dekiɾɯ<t:できる> koto<t:こと> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
