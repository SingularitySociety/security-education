import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_SHIMIZU = "Kitahara";
const KOTODAMA_MORITA = "Shion";

export const over40GenerationsDrama: Drama = {
  courseId: "over40-generations",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "清水さん（架空の社員）", detail: "年下の課長あての、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "shimizu",
      label: "清水さん（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SHIMIZU },
    },
    {
      id: "morita",
      label: "森田課長（三十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MORITA },
    },
  ],
  lines: [
    { speaker: "shimizu", text: "課長、新人の近藤さんの、電話当番の件なんですが。", emotion: "neutral" },
    { speaker: "morita", text: "はい、どうしました？", emotion: "neutral" },
    {
      speaker: "shimizu",
      text: "今の若い世代は、電話が苦手でしょう。当番から外しておきますね。",
      emotion: "relaxed",
    },
    { speaker: "morita", text: "近藤さん本人には、聞いてみましたか？", emotion: "neutral" },
    { speaker: "shimizu", text: "聞かなくても分かりますよ。最近の若い者は、みんなそうですから。", emotion: "happy" },
    {
      speaker: "morita",
      text: "そういえば、来月からの新しい勤怠システム、清水さんは、もう年だから難しいですよね。",
      emotion: "neutral",
    },
    { speaker: "shimizu", text: "え、いや、使えると思いますけど。", emotion: "surprised" },
    { speaker: "morita", text: "無理しなくていいですよ。設定は、近藤さんにお願いしますから。", emotion: "happy" },
    { speaker: "shimizu", text: "そう、ですか。分かりました。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "世代の傾向の話は、目の前の一人に、当てはまるとは限りません。",
      reading:
        "ja /seːdai<t:世代> no<t:の> keːkoː<t:傾向> no<t:の> hanaɕi<t:話> wa<t:は> ‖<t:、> me<t:目> no<t:の> mae<t:前> no<t:の> çitoɾi<t:一人> ɲi<t:に> ‖<t:、> atehamaɾɯ<t:当てはまる> to<t:と> wa<t:は> kaɡiɾimaseɴ<t:限りません。> ↘/",
    },
    {
      text: "若い人にも、年上の人にも、同じことが言えます。",
      reading:
        "ja /wakai<t:若い> çito<t:人> ɲi<t:に> mo<t:も> ‖<t:、> toɕiɯe<t:年上> no<t:の> çito<t:人> ɲi<t:に> mo<t:も> ‖<t:、> onadʑi<t:同じ> koto<t:こと> ɡa<t:が> iemasɯ<t:言えます。> ↘/",
    },
    {
      text: "世代で決めつけない話し方を、一緒に見ていきましょう。",
      reading:
        "ja /seːdai<t:世代> de<t:で> kimetsɯkenai<t:決めつけない> hanaɕikata<t:話し方> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
