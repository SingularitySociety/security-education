import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voice: "Matilda" (warm woman), for both women.
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a mid woman's voice and a high young one.
const KOTODAMA_SELLER = "Mikko";
const KOTODAMA_SATO = "Marlo";

export const p2pTradeScamsDrama: Drama = {
  courseId: "p2p-trade-scams",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "@ticket_yuzuru_example", detail: "SNSの「譲ります」投稿の相手" },
  actors: [
    {
      id: "seller",
      label: "チケットを譲ると言う相手",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SELLER },
    },
    {
      id: "sato",
      label: "佐藤さん",
      avatarUrl: `${AVATARS}/emma`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SATO },
    },
  ],
  lines: [
    { speaker: "seller", text: "DMありがとうございます。ライブのチケット、定価でお譲りします。", emotion: "happy" },
    { speaker: "sato", text: "本当ですか！ ずっと探していたんです。", emotion: "happy" },
    { speaker: "seller", text: "ほかにも三人から連絡が来ています。お早めにどうぞ。", emotion: "neutral" },
    { speaker: "sato", text: "ぜひ、私に譲ってください！", emotion: "surprised" },
    { speaker: "seller", text: "信用してもらえるよう、身分証とチケットの画像を送りますね。", emotion: "relaxed" },
    { speaker: "seller", text: "（画像）こちらです。席は、ステージに近いほうです。", emotion: "happy" },
    { speaker: "sato", text: "本物みたい。安心しました。", emotion: "relaxed" },
    { speaker: "seller", text: "今日中に、コード決済で送金してくれた方に決めます。", emotion: "neutral" },
    { speaker: "sato", text: "公式のリセールで出してもらえませんか？", emotion: "neutral" },
    { speaker: "seller", text: "手数料がかかるので、直接のほうがお互いに得ですよ。", emotion: "relaxed" },
    { speaker: "seller", text: "送金が確認できたら、すぐにチケットを送ります。", emotion: "neutral" },
    { speaker: "sato", text: "わかりました。今から送金しますね。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、個人どうしの取引を装った詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> kodʑiɴ<t:個人> doːɕi<t:どうし> no<t:の> toɾiçiki<t:取引> o<t:を> josoːtta<t:装った> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "先に送金させて、そのまま消えるのが、よくある手口です。",
      reading:
        "ja /saki<t:先> ɲi<t:に> soːkiɴ<t:送金> sasete<t:させて> ‖<t:、> sonomama<t:そのまま> kieɾɯ<t:消える> no<t:の> ɡa<t:が> ‖<t:、> jokɯ<t:よく> aɾɯ<t:ある> teɡɯtɕi<t:手口> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
