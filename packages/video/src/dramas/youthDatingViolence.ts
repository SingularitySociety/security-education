import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a bright woman's.
const KOTODAMA_MAEDA = "Kyusuke";
const KOTODAMA_HASEGAWA = "Shion";

export const youthDatingViolenceDrama: Drama = {
  courseId: "youth-dating-violence",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "前田さん（架空のアカウント）", detail: "交際相手からの個別のメッセージ" },
  actors: [
    {
      id: "maeda",
      label: "交際相手の前田さん（大学三年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_MAEDA },
    },
    {
      id: "hasegawa",
      label: "長谷川さん（大学一年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_HASEGAWA },
    },
  ],
  lines: [
    { speaker: "maeda", text: "今どこ？ 既読がついてから、もう10分たってるよ。", emotion: "angry" },
    { speaker: "hasegawa", text: "ごめん、サークルの打ち合わせ中だった。", emotion: "surprised" },
    { speaker: "maeda", text: "誰と一緒？ 男もいるんでしょ。", emotion: "angry" },
    { speaker: "hasegawa", text: "みんなで、次のイベントの話をしてただけだよ。", emotion: "neutral" },
    { speaker: "maeda", text: "心配なんだよ。好きだから言ってるんだ。", emotion: "sad" },
    { speaker: "maeda", text: "位置情報、ずっと共有にしておいて。そうしたら安心できるから。", emotion: "neutral" },
    { speaker: "hasegawa", text: "ずっとは、ちょっと……。", emotion: "sad" },
    { speaker: "maeda", text: "隠すことがないなら、できるよね？", emotion: "neutral" },
    { speaker: "maeda", text: "あと、スマホのパスワードも教えて。付き合ってるなら普通でしょ。", emotion: "relaxed" },
    { speaker: "hasegawa", text: "それって、普通なのかな……。", emotion: "sad" },
    { speaker: "maeda", text: "そのサークル、もうやめたら？ 俺がいれば十分だよね。", emotion: "neutral" },
    { speaker: "hasegawa", text: "でも、友だちとも会えなくなっちゃう。", emotion: "sad" },
    { speaker: "maeda", text: "今すぐ共有して。できないなら、俺のこと好きじゃないってことだよね。", emotion: "angry" },
    { speaker: "hasegawa", text: "怒らせたくないし……位置情報、共有にしようかな。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、心配や好きという言葉で、相手の行動を縛ろうとするメッセージです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɕimpai<t:心配> ja<t:や> sɯki<t:好き> to<t:と> iɯ<t:いう> kotoba<t:言葉> de<t:で> ‖<t:、> aite<t:相手> no<t:の> koːdoː<t:行動> o<t:を> ɕibaɾoː<t:縛ろう> to<t:と> sɯɾɯ<t:する> messeːdʑi<t:メッセージ> desɯ<t:です。> ↘/",
    },
    {
      text: "居場所をいつも知らせるように迫ったり、パスワードを求めたり、友だちから引き離そうとしたりするのは、交際相手からの暴力のサインです。",
      reading:
        "ja /ibaɕo<t:居場所> o<t:を> itsɯmo<t:いつも> ɕiɾaseɾɯ<t:知らせる> joːɲi<t:ように> semattaɾi<t:迫ったり> ‖<t:、> pasɯwaːdo<t:パスワード> o<t:を> motometaɾi<t:求めたり> ‖<t:、> tomodatɕi<t:友だち> kaɾa<t:から> çikihanasoː<t:引き離そう> to<t:と> ɕitaɾi<t:したり> sɯɾɯ<t:する> no<t:の> wa<t:は> ‖<t:、> koːsai<t:交際> aite<t:相手> kaɾa<t:から> no<t:の> boːɾʲokɯ<t:暴力> no<t:の> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで気づけるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> kidzɯkeɾɯ<t:気づける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
