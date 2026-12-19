import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_TAKAGI = "Kamiyama";
const KOTODAMA_TANIGUCHI = "Shion";

export const over40OverworkDrama: Drama = {
  courseId: "over40-overwork",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "高木部長（架空の社員）", detail: "夜十時すぎ、部下に届いた社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "takagi",
      label: "高木部長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_TAKAGI },
    },
    {
      id: "taniguchi",
      label: "谷口さん（三十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_TANIGUCHI },
    },
  ],
  lines: [
    {
      speaker: "takagi",
      text: "明日の朝九時の会議までに、提案の資料を全部直しておいて。",
      emotion: "neutral",
    },
    {
      speaker: "taniguchi",
      text: "今、会社を出たところです。今週は毎晩遅くて、ほとんど眠れていません。",
      emotion: "sad",
    },
    { speaker: "taniguchi", text: "全部を朝までに直すのは、難しいかもしれません。", emotion: "sad" },
    {
      speaker: "takagi",
      text: "おれが若いころは、徹夜なんて当たり前だった。気合いで何とかなるよ。",
      emotion: "angry",
    },
    { speaker: "takagi", text: "寝ないでやれば終わるだろう。頼んだよ。", emotion: "neutral" },
    { speaker: "taniguchi", text: "……分かりました。なんとかします。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "寝ないでやれ、気合いで何とかなる、という言葉は、無理を重ねさせてしまうことがあります。",
      reading:
        "ja /nenaide<t:寝ないで> jaɾe<t:やれ> ‖<t:、> kiai<t:気合い> de<t:で> nantoka<t:何とか> naɾɯ<t:なる> ‖<t:、> to<t:と> iɯ<t:いう> kotoba<t:言葉> wa<t:は> ‖<t:、> mɯɾi<t:無理> o<t:を> kasanesasete<t:重ねさせて> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "足りないのは、気合いではなく、時間や人手かもしれません。",
      reading:
        "ja /taɾinai<t:足りない> no<t:の> wa<t:は> ‖<t:、> kiai<t:気合い> de<t:で> wa<t:は> nakɯ<t:なく> ‖<t:、> dʑikaɴ<t:時間> ja<t:や> çitode<t:人手> kamoɕiɾemaseɴ<t:かもしれません。> ↘/",
    },
    {
      text: "根性論で無理をさせず、仕事の量と期限を見直す方法を、一緒に見ていきましょう。",
      reading:
        "ja /koɲdʑoːɾoɴ<t:根性論> de<t:で> mɯɾi<t:無理> o<t:を> sasedzɯ<t:させず> ‖<t:、> ɕiɡoto<t:仕事> no<t:の> ɾʲoː<t:量> to<t:と> kiɡeɴ<t:期限> o<t:を> minaosɯ<t:見直す> hoːhoː<t:方法> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> miteikimaɕoː<t:見ていきましょう。> ↘/",
    },
  ],
};
