import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_NAKAGAWA = "Kamiyama";
const KOTODAMA_ISHII = "Shion";

export const over40AppearanceDrama: Drama = {
  courseId: "over40-appearance",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "中川課長（架空の社員）", detail: "部下に届いた、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "nakagawa",
      label: "中川課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_NAKAGAWA },
    },
    {
      id: "ishii",
      label: "石井さん（三十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_ISHII },
    },
  ],
  lines: [
    { speaker: "nakagawa", text: "石井さん、久しぶりの出社だね。", emotion: "happy" },
    { speaker: "ishii", text: "はい。今日から、またよろしくお願いします。", emotion: "neutral" },
    { speaker: "nakagawa", text: "あれ、ちょっと太った？ 休みの間、ゆっくりしすぎたんじゃない？", emotion: "happy" },
    { speaker: "ishii", text: "……そう、見えますか。", emotion: "sad" },
    { speaker: "nakagawa", text: "冗談だよ。でも、前のほうが、すっきりしてたかな。", emotion: "relaxed" },
    { speaker: "ishii", text: "薬の影響で、少し変わってしまって……。", emotion: "sad" },
    { speaker: "nakagawa", text: "あ、そうなの。まあ、気にしない、気にしない。", emotion: "relaxed" },
    { speaker: "ishii", text: "……はい。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "体型や顔についての一言は、冗談のつもりでも、相手を評価する言葉になります。",
      reading:
        "ja /taikeː<t:体型> ja<t:や> kao<t:顔> ɲi<t:に> tsɯite<t:ついて> no<t:の> çitokoto<t:一言> wa<t:は> ‖<t:、> dʑoːdaɴ<t:冗談> no<t:の> tsɯmoɾi<t:つもり> demo<t:でも> ‖<t:、> aite<t:相手> o<t:を> çoːka<t:評価> sɯɾɯ<t:する> kotoba<t:言葉> ɲi<t:に> naɾimasɯ<t:なります。> ↘/",
    },
    {
      text: "見た目の変化の陰には、本人しか知らない事情があるかもしれません。",
      reading:
        "ja /mita<t:見た> me<t:目> no<t:の> heŋka<t:変化> no<t:の> kaɡe<t:陰> ɲi<t:に> wa<t:は> ‖<t:、> hoɲɲiɴ<t:本人> ɕika<t:しか> ɕiɾanai<t:知らない> dʑidʑoː<t:事情> ɡa<t:が> aɾɯ<t:ある> ka<t:か> mo<t:も> ɕiɾemaseɴ<t:しれません。> ↘/",
    },
    {
      text: "見た目を話題にしない声のかけ方を、一緒に見ていきましょう。",
      reading:
        "ja /mita<t:見た> me<t:目> o<t:を> wadai<t:話題> ɲi<t:に> ɕinai<t:しない> koe<t:声> no<t:の> kakekata<t:かけ方> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
