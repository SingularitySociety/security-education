import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_WADA = "Kamiyama";
const KOTODAMA_MORIMOTO = "Shion";

export const over40ForeignRootsDrama: Drama = {
  courseId: "over40-foreign-roots",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: {
    name: "和田課長（架空の社員）",
    detail: "異動してきた初日に、新しい部下に届いた社内チャットの個別のメッセージ",
  },
  actors: [
    {
      id: "wada",
      label: "和田課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_WADA },
    },
    {
      id: "morimoto",
      label: "森本さん（三十代）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MORIMOTO },
    },
  ],
  lines: [
    { speaker: "wada", text: "森本さん、今日からよろしく。日本語、うまいね。どこの国の人？", emotion: "happy" },
    { speaker: "morimoto", text: "よろしくお願いします。生まれも育ちも、日本なんです。", emotion: "neutral" },
    { speaker: "wada", text: "そうなの？　じゃあ、ご両親のどちらかが、外国の方かな。", emotion: "surprised" },
    { speaker: "morimoto", text: "家族のことは、職場ではあまり話していなくて。", emotion: "sad" },
    { speaker: "wada", text: "そうか。でも、英語はできるよね。来週の海外との会議、通訳を頼むよ。", emotion: "happy" },
    { speaker: "morimoto", text: "英語は、仕事で使えるほどではないんです。", emotion: "sad" },
    { speaker: "wada", text: "またまた。チームのみんなにも、もう伝えておいたから。", emotion: "happy" },
    { speaker: "morimoto", text: "一度、お話しする時間をいただけますか。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "見た目から出身を決めつけて、家族のことまで聞くと、相手を傷つけることがあります。",
      reading:
        "ja /mitame<t:見た目> kaɾa<t:から> ɕɯɕɕiɴ<t:出身> o<t:を> kimetsɯkete<t:決めつけて> ‖<t:、> kadzokɯ<t:家族> no<t:の> koto<t:こと> made<t:まで> kikɯ<t:聞く> to<t:と> ‖<t:、> aite<t:相手> o<t:を> kidzɯtsɯkeɾɯ<t:傷つける> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "英語ができるはずだと決めて、仕事を任せるのも、決めつけの一つです。",
      reading:
        "ja /eːɡo<t:英語> ɡa<t:が> dekiɾɯ<t:できる> hadzɯ<t:はず> da<t:だ> to<t:と> kimete<t:決めて> ‖<t:、> ɕiɡoto<t:仕事> o<t:を> makaseɾɯ<t:任せる> no<t:の> mo<t:も> ‖<t:、> kimetsɯke<t:決めつけ> no<t:の> çitotsɯ<t:一つ> desɯ<t:です。> ↘/",
    },
    {
      text: "外国にルーツのある同僚と働くときにできることを、一緒に見ていきましょう。",
      reading:
        "ja /ɡaikokɯ<t:外国> ɲi<t:に> ɾɯːtsɯ<t:ルーツ> no<t:の> aɾɯ<t:ある> doːɾʲoː<t:同僚> to<t:と> hataɾakɯ<t:働く> toki<t:とき> ɲi<t:に> dekiɾɯ<t:できる> koto<t:こと> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
