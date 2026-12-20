import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_KOMATSU = "Kyusuke";
const KOTODAMA_MIYOSHI = "Chunta";

export const youthOutingDrama: Drama = {
  courseId: "youth-outing",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "小松さん（架空のアカウント）", detail: "サークルの同期からの個別のメッセージ" },
  actors: [
    {
      id: "komatsu",
      label: "サークルの同期の小松さん（大学一年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_KOMATSU },
    },
    {
      id: "miyoshi",
      label: "三好さん（大学一年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MIYOSHI },
    },
  ],
  lines: [
    { speaker: "komatsu", text: "三好、藤崎のことで、ちょっといい？", emotion: "neutral" },
    { speaker: "komatsu", text: "最近、サークルの集まりに来ないよね。何か聞いてない？", emotion: "neutral" },
    { speaker: "miyoshi", text: "うーん、聞いてることは、あるけど……。", emotion: "neutral" },
    { speaker: "komatsu", text: "え、何？ 心配してるんだから、教えてよ。", emotion: "surprised" },
    { speaker: "miyoshi", text: "本人から、まだだれにも言わないでって言われてて。", emotion: "sad" },
    { speaker: "komatsu", text: "ここだけの話にするから。だれにも言わない。", emotion: "relaxed" },
    { speaker: "komatsu", text: "みんなも気にしてるし、知っておいたほうが、藤崎のためだって。", emotion: "relaxed" },
    { speaker: "miyoshi", text: "藤崎のため、か……。", emotion: "neutral" },
    { speaker: "komatsu", text: "そうそう。話してくれたら、ぼくもうまく気をつかえるし。", emotion: "happy" },
    { speaker: "miyoshi", text: "……じゃあ、ここだけの話ね。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "本人の許可なく、その人の性のあり方を、ほかの人に話すことを、アウティングと言います。",
      reading:
        "ja /hoɲɲiɴ<t:本人> no<t:の> kʲoka<t:許可> nakɯ<t:なく> ‖<t:、> sono<t:その> çito<t:人> no<t:の> seː<t:性> no<t:の> aɾikata<t:あり方> o<t:を> ‖<t:、> hoka<t:ほか> no<t:の> çito<t:人> ɲi<t:に> hanasɯ<t:話す> koto<t:こと> o<t:を> ‖<t:、> aɯtiŋɡɯ<t:アウティング> to<t:と> iimasɯ<t:言います。> ↘/",
    },
    {
      text: "心配する気持ちからでも、本人を深く傷つけることがあります。",
      reading:
        "ja /ɕimpai<t:心配> sɯɾɯ<t:する> kimotɕi<t:気持ち> kaɾa<t:から> demo<t:でも> ‖<t:、> hoɲɲiɴ<t:本人> o<t:を> ɸɯkakɯ<t:深く> kidzɯtsɯkeɾɯ<t:傷つける> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "打ち明けられたことの扱い方を、一緒に見ていきましょう。",
      reading:
        "ja /ɯtɕiakeɾaɾeta<t:打ち明けられた> koto<t:こと> no<t:の> atsɯkaikata<t:扱い方> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
