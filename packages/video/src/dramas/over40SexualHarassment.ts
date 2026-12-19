import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_MORI = "Kitahara";
const KOTODAMA_KOBAYASHI = "Shion";

export const over40SexualHarassmentDrama: Drama = {
  courseId: "over40-sexual-harassment",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "森部長（架空の社員）", detail: "部下に届いた、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "mori",
      label: "森部長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_MORI },
    },
    {
      id: "kobayashi",
      label: "小林さん（二十代）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_KOBAYASHI },
    },
  ],
  lines: [
    { speaker: "mori", text: "昨日の飲み会、楽しかったね。小林さんがいると、場が明るくなるよ。", emotion: "happy" },
    { speaker: "kobayashi", text: "ありがとうございます。", emotion: "neutral" },
    { speaker: "mori", text: "今度の土曜、二人で食事でもどう？", emotion: "happy" },
    { speaker: "kobayashi", text: "すみません、週末は予定がありまして。", emotion: "neutral" },
    { speaker: "mori", text: "じゃあ、次の週は？ 仕事の相談にも乗るよ。", emotion: "relaxed" },
    { speaker: "kobayashi", text: "……少し、考えさせてください。", emotion: "sad" },
    { speaker: "mori", text: "昨日も、肩をたたいたら、笑ってくれたじゃない。", emotion: "happy" },
    { speaker: "kobayashi", text: "それは……。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "断られても誘い続けること、仕事に必要のない接触は、セクハラに当たることがあります。",
      reading:
        "ja /kotowaɾaɾetemo<t:断られても> sasoi<t:誘い> tsɯdzɯkeɾɯ<t:続ける> koto<t:こと> ‖<t:、> ɕiɡoto<t:仕事> ɲi<t:に> çitsɯjoː<t:必要> no<t:の> nai<t:ない> seɕɕokɯ<t:接触> wa<t:は> ‖<t:、> sekɯhaɾa<t:セクハラ> ɲi<t:に> ataɾɯ<t:当たる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "上司と部下のように立場に差があると、はっきり断ることは、とても難しいのです。",
      reading:
        "ja /dʑoːɕi<t:上司> to<t:と> bɯka<t:部下> no<t:の> joː<t:よう> ɲi<t:に> tatɕiba<t:立場> ɲi<t:に> sa<t:差> ɡa<t:が> aɾɯ<t:ある> to<t:と> ‖<t:、> hakkiɾi<t:はっきり> kotowaɾɯ<t:断る> koto<t:こと> wa<t:は> ‖<t:、> totemo<t:とても> mɯdzɯkaɕii<t:難しい> no<t:の> desɯ<t:です。> ↘/",
    },
    {
      text: "相手の目線で、言葉と行動を見直していきましょう。",
      reading:
        "ja /aite<t:相手> no<t:の> meseɴ<t:目線> de<t:で> ‖<t:、> kotoba<t:言葉> to<t:と> koːdoː<t:行動> o<t:を> minaoɕite<t:見直して> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
