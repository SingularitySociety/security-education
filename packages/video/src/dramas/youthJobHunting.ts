import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high young woman's.
const KOTODAMA_KATAOKA = "Kitahara";
const KOTODAMA_FUJITA = "Marlo";

export const youthJobHuntingDrama: Drama = {
  courseId: "youth-job-hunting",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "@kataoka_haruka_example", detail: "先輩社員を名乗るエスエヌエスのアカウント（架空のアカウント）" },
  actors: [
    {
      id: "kataoka",
      label: "先輩社員を名乗る片岡",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_KATAOKA },
    },
    {
      id: "fujita",
      label: "藤田さん（大学三年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_FUJITA },
    },
  ],
  lines: [
    {
      speaker: "kataoka",
      text: "藤田さん、はじめまして。ハルカ商事で働いている片岡です。同じ大学の先輩です。",
      emotion: "happy",
    },
    { speaker: "fujita", text: "はじめまして。ご連絡、ありがとうございます。", emotion: "neutral" },
    { speaker: "kataoka", text: "就活、がんばってるみたいだね。社員訪問、受けてあげるよ。", emotion: "happy" },
    { speaker: "fujita", text: "うれしいです。会社のオフィスに伺えばいいですか？", emotion: "happy" },
    { speaker: "kataoka", text: "会社だと話しにくいから、金曜の夜八時に、駅前のお店でどう？", emotion: "relaxed" },
    { speaker: "kataoka", text: "個室を取っておくね。お酒を飲みながらのほうが、本音で話せるから。", emotion: "happy" },
    { speaker: "fujita", text: "夜なんですね……。大学の窓口を通さなくても、大丈夫ですか？", emotion: "surprised" },
    { speaker: "kataoka", text: "大学や人事には、内緒にしておいて。特別に会うんだから。", emotion: "neutral" },
    { speaker: "kataoka", text: "連絡は、このアカウントだけでお願いね。", emotion: "neutral" },
    { speaker: "fujita", text: "片岡さんのこと、会社のサイトで調べてもいいですか？", emotion: "neutral" },
    { speaker: "kataoka", text: "調べなくて大丈夫。気に入ったら、人事に推薦もしてあげられるよ。", emotion: "relaxed" },
    { speaker: "fujita", text: "推薦って、本当にしてもらえるんですか？", emotion: "surprised" },
    { speaker: "kataoka", text: "ほかの学生も会いたがってるから、今夜中に返事をちょうだい。", emotion: "neutral" },
    { speaker: "fujita", text: "推薦がもらえるなら、行ったほうがいいのかな……。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、先輩社員を名乗って、二人きりで会おうとする誘いです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> sempai<t:先輩> ɕaiɴ<t:社員> o<t:を> nanotte<t:名乗って> ‖<t:、> ɸɯtaɾikiɾi<t:二人きり> de<t:で> aoː<t:会おう> to<t:と> sɯɾɯ<t:する> sasoi<t:誘い> desɯ<t:です。> ↘/",
    },
    {
      text: "夜の個室やお酒、内緒にしてという言葉は、危ないサインです。",
      reading:
        "ja /joɾɯ<t:夜> no<t:の> koɕitsɯ<t:個室> ja<t:や> osake<t:お酒> ‖<t:、> naiɕo<t:内緒> ɲi<t:に> ɕite<t:して> to<t:と> iɯ<t:いう> kotoba<t:言葉> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
