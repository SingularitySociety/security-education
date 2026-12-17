import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high young woman's.
const KOTODAMA_STRANGER = "Kitahara";
const KOTODAMA_NAKAMURA = "Marlo";

export const youthPaidDatingDrama: Drama = {
  courseId: "youth-paid-dating",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "知らない大人のアカウント", detail: "エスエヌエスのダイレクトメッセージ" },
  actors: [
    {
      id: "stranger",
      label: "知らない大人のアカウント",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_STRANGER },
    },
    {
      id: "nakamura",
      label: "中村さん（高校二年生）",
      avatarUrl: `${AVATARS}/emma`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NAKAMURA },
    },
  ],
  lines: [
    { speaker: "stranger", text: "はじめまして。投稿を見て、感じのいい子だなと思って連絡しました。", emotion: "happy" },
    { speaker: "nakamura", text: "え、どなたですか？", emotion: "surprised" },
    {
      speaker: "stranger",
      text: "怪しい者じゃないよ。仕事をしている大人で、話し相手を探してるんだ。",
      emotion: "relaxed",
    },
    {
      speaker: "stranger",
      text: "食事だけでいいんだ。一緒にご飯を食べてくれたら、お礼もちゃんとするよ。",
      emotion: "happy",
    },
    { speaker: "nakamura", text: "食事だけで、お金がもらえるんですか？", emotion: "neutral" },
    { speaker: "stranger", text: "今どき、みんなやってるよ。軽いアルバイトだと思えばいい。", emotion: "relaxed" },
    { speaker: "nakamura", text: "でも私、まだ高校生です。", emotion: "neutral" },
    { speaker: "stranger", text: "年は関係ないよ。誰にも言わなければ、大丈夫だから。", emotion: "neutral" },
    { speaker: "stranger", text: "顔が分かる写真、一枚送ってくれる？ 確かめたいだけだから。", emotion: "happy" },
    { speaker: "nakamura", text: "写真ですか……。", emotion: "sad" },
    { speaker: "stranger", text: "ここだと話しにくいから、別のアプリに移ろう。親には内緒ね。", emotion: "neutral" },
    { speaker: "stranger", text: "土曜日、駅まで車で迎えに行くよ。", emotion: "happy" },
    { speaker: "nakamura", text: "車で、ですか？ お店で会うんですよね？", emotion: "surprised" },
    {
      speaker: "stranger",
      text: "行き先は、会ってから決めよう。今週だけの特別なお礼だから、早く返事して。",
      emotion: "neutral",
    },
    { speaker: "nakamura", text: "食事だけなら……。返事、しちゃおうかな……。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、食事だけ、と持ちかけて、十八歳未満の人を呼び出そうとするメッセージです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɕokɯdʑi<t:食事> dake<t:だけ> ‖<t:、> to<t:と> motɕikakete<t:持ちかけて> ‖<t:、> dʑɯːhassai<t:十八歳> mimaɴ<t:未満> no<t:の> çito<t:人> o<t:を> jobidasoː<t:呼び出そう> to<t:と> sɯɾɯ<t:する> messeːdʑi<t:メッセージ> desɯ<t:です。> ↘/",
    },
    {
      text: "内緒にして、車で迎えに行く、早く返事して、という言葉は、危険につながる決まり文句です。",
      reading:
        "ja /naiɕo<t:内緒> ɲi<t:に> ɕite<t:して> ‖<t:、> kɯɾɯma<t:車> de<t:で> mɯkae<t:迎え> ɲi<t:に> ikɯ<t:行く> ‖<t:、> hajakɯ<t:早く> heɲdʑi<t:返事> ɕite<t:して> ‖<t:、> to<t:と> iɯ<t:いう> kotoba<t:言葉> wa<t:は> ‖<t:、> kikeɴ<t:危険> ɲi<t:に> tsɯnaɡaɾɯ<t:つながる> kimaɾimoŋkɯ<t:決まり文句> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
