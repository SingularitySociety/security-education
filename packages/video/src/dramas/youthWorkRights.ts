import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a higher woman's.
const KOTODAMA_MANAGER = "Kamiyama";
const KOTODAMA_NAKAJIMA = "Kodama";

export const youthWorkRightsDrama: Drama = {
  courseId: "youth-work-rights",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "大川店長（架空）", detail: "アルバイト先の店長のアカウント" },
  actors: [
    {
      id: "manager",
      label: "アルバイト先の大川店長",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_MANAGER },
    },
    {
      id: "nakajima",
      label: "中島さん（高校二年生）",
      avatarUrl: `${AVATARS}/ani`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NAKAJIMA },
    },
  ],
  lines: [
    { speaker: "manager", text: "中島さん、明日から開店準備は、タイムカードを押す前にお願いね。", emotion: "neutral" },
    { speaker: "nakajima", text: "準備の時間って、給料は出ないんですか？", emotion: "surprised" },
    { speaker: "manager", text: "みんなやってるよ。準備は、仕事のうちに入らないから。", emotion: "relaxed" },
    {
      speaker: "manager",
      text: "それと、研修の動画は家で見ておいて。勉強だから、時給は出ないよ。",
      emotion: "neutral",
    },
    { speaker: "nakajima", text: "動画って、どのくらいの長さですか？", emotion: "neutral" },
    { speaker: "manager", text: "三時間くらいかな。経験になるし、将来きっと役に立つよ。", emotion: "happy" },
    { speaker: "nakajima", text: "来週はテストなので、シフトを減らしてもらえませんか。", emotion: "neutral" },
    { speaker: "manager", text: "人が足りないんだ。お客さんのためだと思って、夜十一時まで頼むよ。", emotion: "sad" },
    { speaker: "nakajima", text: "夜十一時……。もう、辞めようかなって考えていて。", emotion: "sad" },
    { speaker: "manager", text: "辞めるなら、代わりの人を連れてきてね。それが決まりだから。", emotion: "angry" },
    { speaker: "manager", text: "好きでこの店に来たんでしょ？ みんな、そうやって頑張ってるよ。", emotion: "neutral" },
    { speaker: "nakajima", text: "でも、代わりの人なんて、すぐには見つからなくて……。", emotion: "sad" },
    { speaker: "manager", text: "分かってくれればいいんだ。じゃあ、明日は早めに来てね。", emotion: "happy" },
    { speaker: "nakajima", text: "明日の準備も、夜十一時までのシフトも、断っちゃだめなのかな……。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、やる気や好きな気持ちを理由に、ただで働かせようとする言葉です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> jaɾɯki<t:やる気> ja<t:や> sɯkina<t:好きな> kimotɕi<t:気持ち> o<t:を> ɾijɯː<t:理由> ɲi<t:に> ‖<t:、> tada<t:ただ> de<t:で> hataɾakasejoː<t:働かせよう> to<t:と> sɯɾɯ<t:する> kotoba<t:言葉> desɯ<t:です。> ↘/",
    },
    {
      text: "準備や研修の時間も、店の指示なら、働いた時間です。",
      reading:
        "ja /dʑɯmbi<t:準備> ja<t:や> keɴɕɯː<t:研修> no<t:の> dʑikaɴ<t:時間> mo<t:も> ‖<t:、> mise<t:店> no<t:の> ɕidʑi<t:指示> naɾa<t:なら> ‖<t:、> hataɾaita<t:働いた> dʑikaɴ<t:時間> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで確かめればよいのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> taɕikameɾeba<t:確かめれば> joi<t:よい> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
