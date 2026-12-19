import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_CHIBA = "Kamiyama";
const KOTODAMA_KUBO = "Shion";

export const over40GenerativeAiDrama: Drama = {
  courseId: "over40-generative-ai",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "千葉部長（架空の社員）", detail: "部下に届いた、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "chiba",
      label: "千葉部長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CHIBA },
    },
    {
      id: "kubo",
      label: "久保さん（三十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_KUBO },
    },
  ],
  lines: [
    { speaker: "chiba", text: "久保さん、明日の提案書、生成エーアイで下書きを作ったよ。", emotion: "happy" },
    {
      speaker: "chiba",
      text: "取引先の見積もりと、担当の方の名前や連絡先も、そのまま貼って頼んだんだ。",
      emotion: "relaxed",
    },
    {
      speaker: "kubo",
      text: "え、取引先の資料を、そのまま入れたんですか。会社の決まりでは、どうなっていましたっけ。",
      emotion: "surprised",
    },
    { speaker: "chiba", text: "細かいことはいいよ。市場の伸びの数字と、出典まで付けてくれた。", emotion: "happy" },
    { speaker: "kubo", text: "その数字と出典、元の資料で確かめましたか。", emotion: "neutral" },
    {
      speaker: "chiba",
      text: "エーアイが出したんだから、合ってるでしょ。このまま、先方に送っておいて。",
      emotion: "neutral",
    },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "生成AIは、もっともらしくても、間違った答えを返すことがあります。",
      reading:
        "ja /seːseː<t:生成> eːai<t:AI> wa<t:は> ‖<t:、> mottomoɾaɕikɯtemo<t:もっともらしくても> ‖<t:、> matɕiɡatta<t:間違った> kotae<t:答え> o<t:を> kaesɯ<t:返す> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "入れる前には会社の決まりを、使う前には元の資料を、確かめましょう。",
      reading:
        "ja /iɾeɾɯ<t:入れる> mae<t:前> ɲi<t:に> wa<t:は> kaiɕa<t:会社> no<t:の> kimaɾi<t:決まり> o<t:を> ‖<t:、> tsɯkaɯ<t:使う> mae<t:前> ɲi<t:に> wa<t:は> moto<t:元> no<t:の> ɕiɾʲoː<t:資料> o<t:を> ‖<t:、> taɕikamemaɕoː<t:確かめましょう。> ↘/",
    },
    {
      text: "生成AIを仕事に使うときの注意を、一緒に見ていきましょう。",
      reading:
        "ja /seːseː<t:生成> eːai<t:AI> o<t:を> ɕiɡoto<t:仕事> ɲi<t:に> tsɯkaɯ<t:使う> toki<t:とき> no<t:の> tɕɯːi<t:注意> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
