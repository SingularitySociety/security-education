import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a man's.
const KOTODAMA_CALLER = "Ishigaki";
const KOTODAMA_SATO = "Suginaka";

export const financialSupportTakeoverDrama: Drama = {
  courseId: "financial-support-takeover",
  channel: "phone",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "+1 (555) 010-0177", detail: "銀行のセキュリティ窓口を名乗る着信" },
  actors: [
    {
      id: "caller",
      label: "銀行の窓口を名乗る女",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "sato",
      label: "佐藤さん（会社員）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SATO },
    },
  ],
  lines: [
    { speaker: "caller", text: "佐藤様ですね。サンプル銀行、セキュリティ窓口です。", emotion: "neutral" },
    { speaker: "sato", text: "はい、佐藤です。銀行の方ですか。", emotion: "neutral" },
    { speaker: "caller", text: "お客様の口座から、海外への不審な送金が申し込まれています。", emotion: "neutral" },
    { speaker: "sato", text: "えっ、そんなの、申し込んでいません！", emotion: "surprised" },
    { speaker: "caller", text: "すぐに止めます。そのために、本人確認をさせてください。", emotion: "neutral" },
    { speaker: "sato", text: "はい、お願いします。", emotion: "sad" },
    { speaker: "caller", text: "いま、スマホに確認コードが届いたと思います。", emotion: "neutral" },
    { speaker: "sato", text: "あ、本当だ。届いています。", emotion: "surprised" },
    { speaker: "caller", text: "そのコードを、読み上げてください。", emotion: "neutral" },
    { speaker: "sato", text: "えっと、コードは……。", emotion: "neutral" },
    { speaker: "caller", text: "急いでください。送金が完了してしまいます。", emotion: "angry" },
    { speaker: "sato", text: "は、はい！ 言います。いち、なな、さん……", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、銀行のサポートを装った乗っ取りです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɡiŋkoː<t:銀行> no<t:の> sapoːto<t:サポート> o<t:を> josoːtta<t:装った> nottoɾi<t:乗っ取り> desɯ<t:です。> ↘/",
    },
    {
      text: "本物の銀行が、確認コードを聞くことはありません。",
      reading:
        "ja /hommono<t:本物> no<t:の> ɡiŋkoː<t:銀行> ɡa<t:が> ‖<t:、> kakɯɲiŋkoːdo<t:確認コード> o<t:を> kikɯ<t:聞く> koto<t:こと> wa<t:は> aɾimaseɴ<t:ありません。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
