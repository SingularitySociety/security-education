import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Liam" (young man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a young man's.
const KOTODAMA_NISHIMURA = "Shion";
const KOTODAMA_MAEDA = "Kyusuke";

export const over40OutingDrama: Drama = {
  courseId: "over40-outing",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "西村課長（架空の社員）", detail: "チームの先輩社員に届いた、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "nishimura",
      label: "西村課長（四十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NISHIMURA },
    },
    {
      id: "maeda",
      label: "前田さん（三十代）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_MAEDA },
    },
  ],
  lines: [
    { speaker: "nishimura", text: "前田さん、ちょっといい？ ここだけの話なんだけど。", emotion: "neutral" },
    { speaker: "maeda", text: "はい、なんでしょう。", emotion: "neutral" },
    {
      speaker: "nishimura",
      text: "小野さんね、パートナーが同性なんだって。この前、面談で本人から聞いたの。",
      emotion: "neutral",
    },
    { speaker: "maeda", text: "え……それ、僕が聞いてもいい話なんですか。", emotion: "surprised" },
    {
      speaker: "nishimura",
      text: "心配だから、知っておいたほうがいいと思って。飲み会の話題とか、気をつけてあげてね。",
      emotion: "relaxed",
    },
    { speaker: "maeda", text: "小野さんは、伝えていいって言ってたんですか？", emotion: "neutral" },
    { speaker: "nishimura", text: "言ってないけど、悪い話じゃないでしょう。", emotion: "neutral" },
    { speaker: "maeda", text: "……そう、ですか。", emotion: "sad" },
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
