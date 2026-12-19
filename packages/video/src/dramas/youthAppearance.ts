import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_KIRYU = "Kyusuke";
const KOTODAMA_MANABE = "Chunta";

export const youthAppearanceDrama: Drama = {
  courseId: "youth-appearance",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "桐生さん（架空のアカウント）", detail: "部活の同期からの個別のメッセージ" },
  actors: [
    {
      id: "kiryu",
      label: "部活の同期の桐生さん（高校二年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_KIRYU },
    },
    {
      id: "manabe",
      label: "真鍋さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MANABE },
    },
  ],
  lines: [
    { speaker: "kiryu", text: "大会の集合写真、見た？ 鷲尾、後ろの列で一人だけ頭が出てる。", emotion: "happy" },
    { speaker: "kiryu", text: "もう、あだ名は「電柱」で決まりだな。", emotion: "happy" },
    { speaker: "manabe", text: "え、それ、本人の前でも言ってるの？", emotion: "surprised" },
    { speaker: "kiryu", text: "言ってるよ。本人も笑ってたし、いじりだって。", emotion: "relaxed" },
    { speaker: "kiryu", text: "それと、鷲尾のアイコン、加工しすぎじゃない？", emotion: "happy" },
    { speaker: "kiryu", text: "加工前のこの写真と並べて、部のストーリーに上げようと思う。", emotion: "happy" },
    { speaker: "manabe", text: "本人に、聞いてからにしたら？", emotion: "neutral" },
    { speaker: "kiryu", text: "部員しか見ないし、二十四時間で消えるから平気だよ。", emotion: "relaxed" },
    { speaker: "kiryu", text: "それに「脚長い」ってほめてるんだから、悪口じゃないでしょ。", emotion: "relaxed" },
    { speaker: "kiryu", text: "上げたら、真鍋も何かスタンプ押してよ。", emotion: "happy" },
    { speaker: "manabe", text: "でも、鷲尾さん、最近お昼をほとんど食べてないみたいで。", emotion: "sad" },
    { speaker: "kiryu", text: "考えすぎだって。ノリが悪いと思われるよ。", emotion: "neutral" },
    { speaker: "manabe", text: "そっか。スタンプ一つくらいなら、いいのかな。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "体型や顔のことを笑いにする言葉は、冗談のつもりでも、言われた人を傷つけることがあります。",
      reading:
        "ja /taikeː<t:体型> ja<t:や> kao<t:顔> no<t:の> koto<t:こと> o<t:を> waɾai<t:笑い> ɲi<t:に> sɯɾɯ<t:する> kotoba<t:言葉> wa<t:は> ‖<t:、> dʑoːdaɴ<t:冗談> no<t:の> tsɯmoɾi<t:つもり> demo<t:でも> ‖<t:、> iwaɾeta<t:言われた> çito<t:人> o<t:を> kidzɯtsɯkeɾɯ<t:傷つける> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "加工する前の写真を、本人に断らずに並べて見せるのも、同じです。",
      reading:
        "ja /kakoː<t:加工> sɯɾɯ<t:する> mae<t:前> no<t:の> ɕaɕiɴ<t:写真> o<t:を> ‖<t:、> hoɲɲiɴ<t:本人> ɲi<t:に> kotowaɾadzɯɲi<t:断らずに> naɾabete<t:並べて> miseɾɯ<t:見せる> no<t:の> mo<t:も> ‖<t:、> onadʑi<t:同じ> desɯ<t:です。> ↘/",
    },
    {
      text: "笑いの空気の中で、どう止めればよいか、一緒に見ていきましょう。",
      reading:
        "ja /waɾai<t:笑い> no<t:の> kɯːki<t:空気> no<t:の> naka<t:中> de<t:で> ‖<t:、> doː<t:どう> tomeɾeba<t:止めれば> joi<t:よい> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
