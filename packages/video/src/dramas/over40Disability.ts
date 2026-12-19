import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_MARUYAMA = "Kamiyama";
const KOTODAMA_IMAI = "Shion";

export const over40DisabilityDrama: Drama = {
  courseId: "over40-disability",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: {
    name: "丸山課長（架空の社員）",
    detail: "取引先との打ち合わせの前に、部下に届いた社内チャットの個別のメッセージ",
  },
  actors: [
    {
      id: "maruyama",
      label: "丸山課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_MARUYAMA },
    },
    {
      id: "imai",
      label: "今井さん（四十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_IMAI },
    },
  ],
  lines: [
    {
      speaker: "maruyama",
      text: "今井さん、来月の取引先との打ち合わせ、河野さんに代わってもらうことにしたよ。",
      emotion: "neutral",
    },
    { speaker: "imai", text: "え、どうしてでしょうか。準備も進めていたのですが。", emotion: "surprised" },
    { speaker: "maruyama", text: "耳のこと、大変だろうと思ってね。無理しなくていいから。", emotion: "relaxed" },
    { speaker: "imai", text: "話す人の顔が見える席にしてもらえれば、参加できます。", emotion: "sad" },
    { speaker: "maruyama", text: "それと、チームのみんなにも、耳のことは話しておいたから。", emotion: "happy" },
    { speaker: "imai", text: "みんなに、ですか。私からは、まだ話していなかったんです。", emotion: "sad" },
    { speaker: "maruyama", text: "知っておいてもらったほうが、楽でしょう。よかれと思ってね。", emotion: "happy" },
    { speaker: "imai", text: "すみません、一度、お話しする時間をもらえますか。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "本人に聞かないまま、大変だろうと決めて仕事から外すと、働く機会を奪ってしまうことがあります。",
      reading:
        "ja /hoɲɲiɴ<t:本人> ɲi<t:に> kikanai<t:聞かない> mama<t:まま> ‖<t:、> taiheɴ<t:大変> daɾoː<t:だろう> to<t:と> kimete<t:決めて> ɕiɡoto<t:仕事> kaɾa<t:から> hadzɯsɯ<t:外す> to<t:と> ‖<t:、> hataɾakɯ<t:働く> kikai<t:機会> o<t:を> ɯbatte<t:奪って> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "本人の了解を得ずに、障害のことを周りに話すと、本人を傷つけることがあります。",
      reading:
        "ja /hoɲɲiɴ<t:本人> no<t:の> ɾʲoːkai<t:了解> o<t:を> edzɯɲi<t:得ずに> ‖<t:、> ɕoːɡai<t:障害> no<t:の> koto<t:こと> o<t:を> mawaɾi<t:周り> ɲi<t:に> hanasɯ<t:話す> to<t:と> ‖<t:、> hoɲɲiɴ<t:本人> o<t:を> kidzɯtsɯkeɾɯ<t:傷つける> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "障害のある同僚と働くときにできることを、一緒に見ていきましょう。",
      reading:
        "ja /ɕoːɡai<t:障害> no<t:の> aɾɯ<t:ある> doːɾʲoː<t:同僚> to<t:と> hataɾakɯ<t:働く> toki<t:とき> ɲi<t:に> dekiɾɯ<t:できる> koto<t:こと> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
