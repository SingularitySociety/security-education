import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_KAWAI = "Suginaka";
const KOTODAMA_YAMASHITA = "Shion";

export const youthCultRecruitingDrama: Drama = {
  courseId: "youth-cult-recruiting",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "@kawai_study_example", detail: "勉強会に誘うエスエヌエスのアカウント（架空）" },
  actors: [
    {
      id: "kawai",
      label: "勉強会に誘う先輩、河合",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_KAWAI },
    },
    {
      id: "yamashita",
      label: "山下さん（大学一年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_YAMASHITA },
    },
  ],
  lines: [
    { speaker: "kawai", text: "この前は、アンケートに答えてくれてありがとう！ 河合です。", emotion: "happy" },
    { speaker: "yamashita", text: "あ、キャンパスで声をかけてくれた人ですね。", emotion: "neutral" },
    { speaker: "kawai", text: "今度、将来を考える勉強会があるんだ。無料だよ。", emotion: "happy" },
    { speaker: "yamashita", text: "どこのサークルですか？ 名前を教えてください。", emotion: "neutral" },
    {
      speaker: "kawai",
      text: "名前は、来てくれたら話すね。先に聞くと、先入観が入っちゃうから。",
      emotion: "relaxed",
    },
    { speaker: "yamashita", text: "そうなんですか。なんだか、少し不安です。", emotion: "sad" },
    { speaker: "kawai", text: "大丈夫。山下さんのこと、ずっと応援したいと思ってるんだ。", emotion: "happy" },
    { speaker: "kawai", text: "それと、このことは親や友だちには、まだ言わないでね。", emotion: "neutral" },
    { speaker: "yamashita", text: "え、どうして言っちゃだめなんですか？", emotion: "surprised" },
    { speaker: "kawai", text: "反対されると、せっかくの気づきが台無しになるから。", emotion: "neutral" },
    { speaker: "kawai", text: "将来のことって、一人で考えてると、どんどん不安になるよね。", emotion: "sad" },
    { speaker: "yamashita", text: "それは、そうかもしれません……。", emotion: "sad" },
    { speaker: "kawai", text: "週末の勉強会、席があと一つだけなんだ。今日中に決めてね。", emotion: "neutral" },
    { speaker: "yamashita", text: "河合さんがそう言うなら、行ってみようかな……。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、正体を隠した勧誘です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɕoːtai<t:正体> o<t:を> kakɯɕita<t:隠した> kaɴjɯː<t:勧誘> desɯ<t:です。> ↘/",
    },
    {
      text: "団体の名前を言わず、家族に話さないでと言うのは、危ないサインです。",
      reading:
        "ja /dantai<t:団体> no<t:の> namae<t:名前> o<t:を> iwadzɯ<t:言わず> ‖<t:、> kadzokɯ<t:家族> ɲi<t:に> hanasanaide<t:話さないで> to<t:と> iɯ<t:言う> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
