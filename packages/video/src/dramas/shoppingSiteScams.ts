import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_REFUND = "Kamiyama";
const KOTODAMA_YAMAMOTO = "Ishigaki";

export const shoppingSiteScamsDrama: Drama = {
  courseId: "shopping-site-scams",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "サンプルストア 返金窓口", detail: "メールから友だち追加した相手" },
  actors: [
    {
      id: "refund",
      label: "返金担当を名乗る人物",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_REFUND },
    },
    {
      id: "yamamoto",
      label: "山本さん（靴を注文した人）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_YAMAMOTO },
    },
  ],
  lines: [
    { speaker: "refund", text: "友だち追加ありがとうございます。返金窓口です。", emotion: "neutral" },
    { speaker: "yamamoto", text: "よかった。靴の代金、返ってくるんですね。", emotion: "happy" },
    { speaker: "refund", text: "ご注文の靴は欠品のため、キャンセルとなりました。", emotion: "neutral" },
    { speaker: "refund", text: "返金はコード決済で行います。アプリを開いてください。", emotion: "neutral" },
    { speaker: "yamamoto", text: "はい、開きました。", emotion: "neutral" },
    { speaker: "refund", text: "本日中に手続きしないと、返金できなくなります。", emotion: "neutral" },
    { speaker: "yamamoto", text: "えっ、それは困ります。", emotion: "surprised" },
    { speaker: "refund", text: "通話しながら、画面共有で手順をご案内します。", emotion: "relaxed" },
    { speaker: "yamamoto", text: "画面共有……ですか。わかりました。", emotion: "neutral" },
    { speaker: "refund", text: "表示された金額を入れて、「送る」を押してください。", emotion: "neutral" },
    { speaker: "yamamoto", text: "返金なのに、こちらから送るんですか？", emotion: "surprised" },
    { speaker: "refund", text: "受け取りを確かめるための操作です。すぐに戻ります。", emotion: "relaxed" },
    { speaker: "yamamoto", text: "そういうものなんですね……。押しますね。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、返金を口実にした詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> heŋkiɴ<t:返金> o<t:を> koːdʑitsɯ<t:口実> ɲi<t:に> ɕita<t:した> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "返金を受け取るのに、お金を送る操作は要りません。",
      reading:
        "ja /heŋkiɴ<t:返金> o<t:を> ɯketoɾɯ<t:受け取る> noɲi<t:のに> ‖<t:、> okane<t:お金> o<t:を> okɯɾɯ<t:送る> soːsa<t:操作> wa<t:は> iɾimaseɴ<t:要りません。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
