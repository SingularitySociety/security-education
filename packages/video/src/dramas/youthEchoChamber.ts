import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Liam" (young man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a young man's.
const KOTODAMA_AOKI = "Shion";
const KOTODAMA_MATSUDA = "Kyusuke";

export const youthEchoChamberDrama: Drama = {
  courseId: "youth-echo-chamber",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "青木さん", detail: "同じサークルの同級生とのチャット（架空）" },
  actors: [
    {
      id: "aoki",
      label: "青木さん（大学一年生）",
      avatarUrl: `${AVATARS}/emma`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_AOKI },
    },
    {
      id: "matsuda",
      label: "同じサークルの同級生、松田",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_MATSUDA },
    },
  ],
  lines: [
    { speaker: "aoki", text: "松田、見た？ 今年の学園祭、模擬店が禁止になるんだって。", emotion: "surprised" },
    { speaker: "aoki", text: "おすすめに出てくる投稿、みんな怒ってるよ。実行委員、ひどくない？", emotion: "angry" },
    { speaker: "matsuda", text: "え、そうなの？ それ、どこに書いてあったの？", emotion: "surprised" },
    { speaker: "aoki", text: "昨日から、そういう投稿ばっかり流れてくるの。何十件も見たよ。", emotion: "angry" },
    {
      speaker: "aoki",
      text: "サークルのグループでも、書き込んでる人はみんな、ありえないって言ってる。",
      emotion: "angry",
    },
    {
      speaker: "matsuda",
      text: "クラスの子は、火を使う店は、先に講習を受けるって言ってたけど。",
      emotion: "neutral",
    },
    { speaker: "aoki", text: "え、そうなの？ でも、みんなは違うこと言ってるよ。", emotion: "surprised" },
    { speaker: "matsuda", text: "俺も、まだちゃんと確かめてないんだけどさ。", emotion: "neutral" },
    { speaker: "aoki", text: "この、実行委員は学生の敵、っていう投稿、すごく伸びてるんだよ。", emotion: "angry" },
    { speaker: "matsuda", text: "反応が多いからって、学生みんながそう思ってるのかな。", emotion: "neutral" },
    { speaker: "aoki", text: "……私、違う話を聞くと、つい言い返したくなる。", emotion: "sad" },
    {
      speaker: "matsuda",
      text: "うん。言い合いにはしたくないし、今日は、この話はここまでにしよう。",
      emotion: "relaxed",
    },
    { speaker: "aoki", text: "……でも、みんな、こう言ってるんだもん。", emotion: "sad" },
    { speaker: "aoki", text: "今のうちに、私のアカウントでも広めておこうかな。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "おすすめに並ぶ投稿が、みんなの意見とは限りません。",
      reading:
        "ja /osɯsɯme<t:おすすめ> ɲi<t:に> naɾabɯ<t:並ぶ> toːkoː<t:投稿> ɡa<t:が> ‖<t:、> minna<t:みんな> no<t:の> ikeɴ<t:意見> to<t:と> wa<t:は> kaɡiɾimaseɴ<t:限りません。> ↘/",
    },
    {
      text: "怒りを呼ぶ投稿は、広まりやすいことがあります。",
      reading:
        "ja /ikaɾi<t:怒り> o<t:を> jobɯ<t:呼ぶ> toːkoː<t:投稿> wa<t:は> ‖<t:、> çiɾomaɾi<t:広まり> jasɯi<t:やすい> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "広める前に何ができるのか、一緒に見ていきましょう。",
      reading:
        "ja /çiɾomeɾɯ<t:広める> mae<t:前> ɲi<t:に> naɲi<t:何> ɡa<t:が> dekiɾɯ<t:できる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
