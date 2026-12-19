import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_MATSUMOTO = "Kitahara";
const KOTODAMA_OKADA = "Shion";

export const over40PrivateLifeDrama: Drama = {
  courseId: "over40-private-life",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "松本部長（架空の社員）", detail: "新しく来た社員に届いた、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "matsumoto",
      label: "松本部長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_MATSUMOTO },
    },
    {
      id: "okada",
      label: "岡田さん（三十代）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_OKADA },
    },
  ],
  lines: [
    {
      speaker: "matsumoto",
      text: "昨日の歓迎会、楽しかったね。岡田さんのこと、もっと知りたくてね。",
      emotion: "happy",
    },
    { speaker: "okada", text: "ありがとうございます。", emotion: "neutral" },
    { speaker: "matsumoto", text: "それで、結婚はまだなんだっけ？ いい人いないの？", emotion: "happy" },
    { speaker: "okada", text: "……そういう話は、ちょっと。", emotion: "sad" },
    {
      speaker: "matsumoto",
      text: "子どもは、早いほうがいいよ。うちの課の人にも、聞いてみようか。",
      emotion: "relaxed",
    },
    { speaker: "okada", text: "いえ、それは、やめていただけますか。", emotion: "surprised" },
    { speaker: "matsumoto", text: "心配して言ってるんだけどなあ。", emotion: "neutral" },
    { speaker: "okada", text: "……すみません。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "結婚や子どものことには、本人しか知らない、答えたくない事情があるかもしれません。",
      reading:
        "ja /kekkoɴ<t:結婚> ja<t:や> kodomo<t:子ども> no<t:の> koto<t:こと> ɲi<t:に> wa<t:は> ‖<t:、> hoɲɲiɴ<t:本人> ɕika<t:しか> ɕiɾanai<t:知らない> ‖<t:、> kotaetakɯnai<t:答えたくない> dʑidʑoː<t:事情> ɡa<t:が> aɾɯ<t:ある> ka<t:か> mo<t:も> ɕiɾemaseɴ<t:しれません。> ↘/",
    },
    {
      text: "上司に聞かれると、断ることも難しくなります。",
      reading:
        "ja /dʑoːɕi<t:上司> ɲi<t:に> kikaɾeɾɯ<t:聞かれる> to<t:と> ‖<t:、> kotowaɾɯ<t:断る> koto<t:こと> mo<t:も> mɯdzɯkaɕikɯ<t:難しく> naɾimasɯ<t:なります。> ↘/",
    },
    {
      text: "私生活に踏み込まない話し方を、一緒に見ていきましょう。",
      reading:
        "ja /ɕiseːkatsɯ<t:私生活> ɲi<t:に> ɸɯmikomanai<t:踏み込まない> hanaɕikata<t:話し方> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
