import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_HIGUCHI = "Kamiyama";
const KOTODAMA_HIRANO = "Shion";

export const over40InterviewQuestionsDrama: Drama = {
  courseId: "over40-interview-questions",
  channel: "video",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "樋口課長（架空の社員）", detail: "中途採用の、オンラインでの面接" },
  actors: [
    {
      id: "higuchi",
      label: "樋口課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_HIGUCHI },
    },
    {
      id: "hirano",
      label: "平野さん（三十代）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_HIRANO },
    },
  ],
  lines: [
    {
      speaker: "higuchi",
      text: "平野さん、今日はよろしくお願いします。緊張しなくて大丈夫ですよ。ご出身はどちらですか。",
      emotion: "happy",
    },
    { speaker: "hirano", text: "よろしくお願いします。出身、ですか。", emotion: "surprised" },
    { speaker: "higuchi", text: "ご両親は、何のお仕事をされているんですか。", emotion: "neutral" },
    { speaker: "hirano", text: "家族のこと、ですか。それは、選考に関係があるのでしょうか。", emotion: "sad" },
    {
      speaker: "higuchi",
      text: "いえいえ、雑談ですよ。ところで、ご結婚のご予定は？　お子さんが生まれても、仕事を続けたいですか。",
      emotion: "happy",
    },
    { speaker: "hirano", text: "あの、それは、お答えしないといけませんか。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "出身や家族のこと、結婚の予定や、子どもが生まれたあとのことは、仕事の適性や能力とは関係のない質問です。",
      reading:
        "ja /ɕɯɕɕiɴ<t:出身> ja<t:や> kadzokɯ<t:家族> no<t:の> koto<t:こと> ‖<t:、> kekkoɴ<t:結婚> no<t:の> joteː<t:予定> ja<t:や> ‖<t:、> kodomo<t:子ども> ɡa<t:が> ɯmaɾeta<t:生まれた> ato<t:あと> no<t:の> koto<t:こと> wa<t:は> ‖<t:、> ɕiɡoto<t:仕事> no<t:の> tekiseː<t:適性> ja<t:や> noːɾʲokɯ<t:能力> to<t:と> wa<t:は> kaŋkeː<t:関係> no<t:の> nai<t:ない> ɕitsɯmoɴ<t:質問> desɯ<t:です。> ↘/",
    },
    {
      text: "雑談のつもりでも、面接で聞けば、合否に影響し、就職差別につながるおそれがあります。",
      reading:
        "ja /dzatsɯdaɴ<t:雑談> no<t:の> tsɯmoɾi<t:つもり> demo<t:でも> ‖<t:、> meɴsetsɯ<t:面接> de<t:で> kikeba<t:聞けば> ‖<t:、> ɡoːçi<t:合否> ɲi<t:に> eːkʲoː<t:影響> ɕi<t:し> ‖<t:、> ɕɯːɕokɯ<t:就職> sabetsɯ<t:差別> ɲi<t:に> tsɯnaɡaɾɯ<t:つながる> osoɾe<t:おそれ> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "面接で聞かないことと、代わりに聞けることを、一緒に見ていきましょう。",
      reading:
        "ja /meɴsetsɯ<t:面接> de<t:で> kikanai<t:聞かない> koto<t:こと> to<t:と> ‖<t:、> kawaɾiɲi<t:代わりに> kikeɾɯ<t:聞ける> koto<t:こと> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> miteikimaɕoː<t:見ていきましょう。> ↘/",
    },
  ],
};
