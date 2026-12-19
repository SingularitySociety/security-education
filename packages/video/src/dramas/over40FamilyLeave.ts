import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Brian" (deep man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a low man's.
const KOTODAMA_IKEDA = "Shion";
const KOTODAMA_YAMAGUCHI = "Kamiyama";

export const over40FamilyLeaveDrama: Drama = {
  courseId: "over40-family-leave",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "池田さん（架空の社員）", detail: "朝、課長に送った社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "ikeda",
      label: "池田さん（三十代）",
      avatarUrl: `${AVATARS}/ane`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_IKEDA },
    },
    {
      id: "yamaguchi",
      label: "山口課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_YAMAGUCHI },
    },
  ],
  lines: [
    {
      speaker: "ikeda",
      text: "おはようございます。子どもが熱を出したので、今日は子の看護等休暇を取らせてください。",
      emotion: "sad",
    },
    { speaker: "yamaguchi", text: "また？ 時短なのに、さらに休むの？", emotion: "surprised" },
    { speaker: "ikeda", text: "申し訳ありません。午後の会議の資料は、昨日のうちに共有してあります。", emotion: "sad" },
    { speaker: "yamaguchi", text: "みんなにしわ寄せが行ってるの、分かってるよね。", emotion: "angry" },
    { speaker: "ikeda", text: "はい。本当に、すみません。", emotion: "sad" },
    {
      speaker: "yamaguchi",
      text: "これ以上休むなら、今の担当は任せられないな。考えておいて。",
      emotion: "neutral",
    },
    { speaker: "ikeda", text: "……分かりました。休みは、取りやめます。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "休むなら仕事は任せられない、と不利益をほのめかすことは、ハラスメントに当たることがあります。",
      reading:
        "ja /jasɯmɯ<t:休む> naɾa<t:なら> ɕiɡoto<t:仕事> wa<t:は> makaseɾaɾenai<t:任せられない> ‖<t:、> to<t:と> ɸɯɾieki<t:不利益> o<t:を> honomekasɯ<t:ほのめかす> koto<t:こと> wa<t:は> ‖<t:、> haɾasɯmento<t:ハラスメント> ɲi<t:に> ataɾɯ<t:当たる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "休む人を責めずに、仕事の分け方を見直して、周りの負担を減らしましょう。",
      reading:
        "ja /jasɯmɯ<t:休む> çito<t:人> o<t:を> semedzɯ<t:責めず> ɲi<t:に> ‖<t:、> ɕiɡoto<t:仕事> no<t:の> wakekata<t:分け方> o<t:を> minaoɕite<t:見直して> ‖<t:、> mawaɾi<t:周り> no<t:の> ɸɯtaɴ<t:負担> o<t:を> heɾaɕimaɕoː<t:減らしましょう。> ↘/",
    },
    {
      text: "制度を使う人を支える方法を、一緒に見ていきましょう。",
      reading:
        "ja /seːdo<t:制度> o<t:を> tsɯkaɯ<t:使う> çito<t:人> o<t:を> sasaeɾɯ<t:支える> hoːhoː<t:方法> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
