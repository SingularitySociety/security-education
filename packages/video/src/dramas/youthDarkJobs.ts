import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high young woman's.
const KOTODAMA_SENPAI = "Kamiyama";
const KOTODAMA_TANAKA = "Chunta";

export const youthDarkJobsDrama: Drama = {
  courseId: "youth-dark-jobs",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "地元の先輩", detail: "エスエヌエスのダイレクトメッセージ" },
  actors: [
    {
      id: "senpai",
      label: "地元の先輩",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SENPAI },
    },
    {
      id: "tanaka",
      label: "田中さん（高校三年生）",
      avatarUrl: `${AVATARS}/ani`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_TANAKA },
    },
  ],
  lines: [
    { speaker: "senpai", text: "久しぶり。いいバイトがあるんだけど、やらない？", emotion: "happy" },
    { speaker: "tanaka", text: "先輩、お久しぶりです。どんなバイトですか？", emotion: "neutral" },
    { speaker: "senpai", text: "荷物を運ぶだけで、日給5万。その日のうちに払われるよ。", emotion: "happy" },
    { speaker: "tanaka", text: "5万も？ 運ぶだけで、そんなにもらえるんですか？", emotion: "surprised" },
    { speaker: "senpai", text: "完全にホワイト案件だから、心配いらない。", emotion: "relaxed" },
    { speaker: "senpai", text: "お前だから紹介するんだ。ほかのやつには言うなよ。", emotion: "neutral" },
    { speaker: "tanaka", text: "何を運ぶんですか？ 会社の名前は？", emotion: "neutral" },
    { speaker: "senpai", text: "細かいことは、当日、社長から連絡が来るから。", emotion: "neutral" },
    { speaker: "senpai", text: "ここから先は、別のアプリにしよう。やりとりも残らないし。", emotion: "neutral" },
    { speaker: "tanaka", text: "別のアプリが必要なんですか？", emotion: "neutral" },
    {
      speaker: "senpai",
      text: "うん。あと、登録用に学生証と顔写真も送って。社長に見せるだけだから。",
      emotion: "neutral",
    },
    { speaker: "tanaka", text: "学生証も、ですか？ ちょっと不安です。", emotion: "sad" },
    { speaker: "senpai", text: "俺もやってるし、大丈夫。今日中に返事しないと、枠が埋まるよ。", emotion: "neutral" },
    { speaker: "tanaka", text: "先輩が言うなら……。じゃあ、アプリを入れて、写真も……。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、犯罪の実行役を集める、闇バイトの誘いです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> handzai<t:犯罪> no<t:の> dʑikkoːjakɯ<t:実行役> o<t:を> atsɯmeɾɯ<t:集める> ‖<t:、> jamibaito<t:闇バイト> no<t:の> sasoi<t:誘い> desɯ<t:です。> ↘/",
    },
    {
      text: "中身を言わない高額な仕事で、身分証の写真を求めるのは、危ないサインです。",
      reading:
        "ja /nakami<t:中身> o<t:を> iwanai<t:言わない> koːɡakɯ<t:高額> na<t:な> ɕiɡoto<t:仕事> de<t:で> ‖<t:、> mibɯɴɕoː<t:身分証> no<t:の> ɕaɕiɴ<t:写真> o<t:を> motomeɾɯ<t:求める> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
