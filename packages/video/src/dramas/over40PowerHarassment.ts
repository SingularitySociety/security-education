import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Liam" (young man).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a young man's.
const KOTODAMA_YOSHIDA = "Kamiyama";
const KOTODAMA_ONO = "Kyusuke";

export const over40PowerHarassmentDrama: Drama = {
  courseId: "over40-power-harassment",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "吉田課長（架空の社員）", detail: "会議のあと、部下に届いた社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "yoshida",
      label: "吉田課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_YOSHIDA },
    },
    {
      id: "ono",
      label: "大野さん（三十代）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_ONO },
    },
  ],
  lines: [
    { speaker: "yoshida", text: "大野、さっきの見積もりの間違い、どういうつもりだ。", emotion: "angry" },
    { speaker: "ono", text: "申し訳ありません。確認が足りませんでした。", emotion: "sad" },
    { speaker: "yoshida", text: "何年この仕事をやってるんだ。みんなの前で言われて当然だぞ。", emotion: "angry" },
    { speaker: "ono", text: "……はい。", emotion: "sad" },
    {
      speaker: "yoshida",
      text: "おれも若いころは、机をたたかれて、怒鳴られて育ったんだ。愛のムチだと思え。",
      emotion: "relaxed",
    },
    { speaker: "yoshida", text: "これくらいで落ち込むようなら、辞めてしまえ。", emotion: "angry" },
    { speaker: "ono", text: "……すみません。次は、気をつけます。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "ミスを指摘することは、仕事に必要な指導です。",
      reading:
        "ja /misɯ<t:ミス> o<t:を> ɕiteki<t:指摘> sɯɾɯ<t:する> koto<t:こと> wa<t:は> ‖<t:、> ɕiɡoto<t:仕事> ɲi<t:に> çitsɯjoː<t:必要> na<t:な> ɕidoː<t:指導> desɯ<t:です。> ↘/",
    },
    {
      text: "けれども、人前で長く責めたり、辞めてしまえ、と言ったりすると、指導とは言えなくなることがあります。",
      reading:
        "ja /keɾedomo<t:けれども> ‖<t:、> çitomae<t:人前> de<t:で> naɡakɯ<t:長く> semetaɾi<t:責めたり> ‖<t:、> jamete<t:辞めて> ɕimae<t:しまえ> ‖<t:、> to<t:と> ittaɾi<t:言ったり> sɯɾɯ<t:する> to<t:と> ‖<t:、> ɕidoː<t:指導> to<t:と> wa<t:は> ienakɯ<t:言えなく> naɾɯ<t:なる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "パワハラにならない指導の形を、一緒に見ていきましょう。",
      reading:
        "ja /pawahaɾa<t:パワハラ> ɲi<t:に> naɾanai<t:ならない> ɕidoː<t:指導> no<t:の> katatɕi<t:形> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
