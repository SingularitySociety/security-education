import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Brian" (deep man).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a low man's.
const KOTODAMA_ITO = "Kyusuke";
const KOTODAMA_TAKAHASHI = "Kamiyama";

export const over40GenderRolesDrama: Drama = {
  courseId: "over40-gender-roles",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "伊藤さん（架空の社員）", detail: "課長あての、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "ito",
      label: "伊藤さん（三十代）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_ITO },
    },
    {
      id: "takahashi",
      label: "高橋課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_TAKAHASHI },
    },
  ],
  lines: [
    { speaker: "ito", text: "課長、少しいいですか。来月、子どもが生まれる予定なんです。", emotion: "happy" },
    { speaker: "takahashi", text: "おお、それはよかった。", emotion: "happy" },
    { speaker: "ito", text: "それで、育児休業を取りたいと考えています。", emotion: "neutral" },
    { speaker: "takahashi", text: "えっ、本当に休むの？ 男の人なのに、珍しいね。", emotion: "surprised" },
    { speaker: "ito", text: "はい。妻と相談して、決めました。", emotion: "neutral" },
    { speaker: "takahashi", text: "でも、今は忙しい時期だしなあ。昇進にも響くかもしれないよ。", emotion: "neutral" },
    { speaker: "ito", text: "……やっぱり、迷惑ですよね。", emotion: "sad" },
    { speaker: "takahashi", text: "まあ、子育ては、奥さんに任せるという手もあるんじゃない？", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "育児休業は、男性も女性も、法律で取ることができます。",
      reading:
        "ja /ikɯdʑi<t:育児> kʲɯːɡʲoː<t:休業> wa<t:は> ‖<t:、> daɴseː<t:男性> mo<t:も> dʑoseː<t:女性> mo<t:も> ‖<t:、> hoːɾitsɯ<t:法律> de<t:で> toɾɯ<t:取る> koto<t:こと> ɡa<t:が> dekimasɯ<t:できます。> ↘/",
    },
    {
      text: "休業の申し出を理由に、不利益をほのめかすことは、ハラスメントに当たることがあります。",
      reading:
        "ja /kʲɯːɡʲoː<t:休業> no<t:の> moːɕide<t:申し出> o<t:を> ɾijɯː<t:理由> ɲi<t:に> ‖<t:、> ɸɯɾieki<t:不利益> o<t:を> honomekasɯ<t:ほのめかす> koto<t:こと> wa<t:は> ‖<t:、> haɾasɯmento<t:ハラスメント> ɲi<t:に> ataɾɯ<t:当たる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "性別で役割を決めつけていないか、一緒に見ていきましょう。",
      reading:
        "ja /seːbetsɯ<t:性別> de<t:で> jakɯwaɾi<t:役割> o<t:を> kimetsɯkete<t:決めつけて> inai<t:いない> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
