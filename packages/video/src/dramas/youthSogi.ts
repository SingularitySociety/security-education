import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_KASHIWAGI = "Kyusuke";
const KOTODAMA_NONOMURA = "Chunta";

export const youthSogiDrama: Drama = {
  courseId: "youth-sogi",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "柏木さん（架空のアカウント）", detail: "同じクラスの友だちからの個別のメッセージ" },
  actors: [
    {
      id: "kashiwagi",
      label: "同じクラスの柏木さん（高校二年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_KASHIWAGI },
    },
    {
      id: "nonomura",
      label: "野々村さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NONOMURA },
    },
  ],
  lines: [
    { speaker: "kashiwagi", text: "さっきの昼休み、見た？ 瀬川、またハンドクリーム塗ってた。", emotion: "happy" },
    { speaker: "kashiwagi", text: "しゃべり方もオネエっぽいし、あいつ、きっとそうだよね。", emotion: "neutral" },
    { speaker: "nonomura", text: "え、それ、瀬川さんに直接言ったの？", emotion: "surprised" },
    { speaker: "kashiwagi", text: "言ったよ。本人も笑ってたし、ただのノリだって。", emotion: "relaxed" },
    { speaker: "kashiwagi", text: "クラスのグループにも、流しとこうと思って。", emotion: "happy" },
    { speaker: "nonomura", text: "本人が見たら、嫌なんじゃないかな。", emotion: "neutral" },
    { speaker: "kashiwagi", text: "冗談だって。そういう人、うちのクラスにいるわけないし。", emotion: "relaxed" },
    { speaker: "kashiwagi", text: "流したら、野々村も何かスタンプ押してよ。", emotion: "happy" },
    { speaker: "nonomura", text: "でも、瀬川さん、最近グループで全然しゃべらないよね。", emotion: "sad" },
    { speaker: "kashiwagi", text: "考えすぎ。ノリが悪いと思われるよ。", emotion: "neutral" },
    { speaker: "nonomura", text: "……そっか。スタンプだけなら、いいのかな。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "しぐさや話し方から、その人の性のあり方は分かりません。",
      reading:
        "ja /ɕiɡɯsa<t:しぐさ> ja<t:や> hanaɕikata<t:話し方> kaɾa<t:から> ‖<t:、> sono<t:その> çito<t:人> no<t:の> seː<t:性> no<t:の> aɾikata<t:あり方> wa<t:は> wakaɾimaseɴ<t:分かりません。> ↘/",
    },
    {
      text: "性のあり方を笑いのネタにすると、言われた人も、そばで見ている人も、深く傷つくことがあります。",
      reading:
        "ja /seː<t:性> no<t:の> aɾikata<t:あり方> o<t:を> waɾai<t:笑い> no<t:の> neta<t:ネタ> ɲi<t:に> sɯɾɯ<t:する> to<t:と> ‖<t:、> iwaɾeta<t:言われた> çito<t:人> mo<t:も> ‖<t:、> soba<t:そば> de<t:で> mite<t:見て> iɾɯ<t:いる> çito<t:人> mo<t:も> ‖<t:、> ɸɯkakɯ<t:深く> kidzɯtsɯkɯ<t:傷つく> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "スタンプを押す前に何ができるか、一緒に見ていきましょう。",
      reading:
        "ja /sɯtampɯ<t:スタンプ> o<t:を> osɯ<t:押す> mae<t:前> ɲi<t:に> naɲi<t:何> ɡa<t:が> dekiɾɯ<t:できる> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
