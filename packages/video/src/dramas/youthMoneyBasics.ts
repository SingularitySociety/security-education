import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Brian" (deep man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a bright woman's voice and a young man's.
const KOTODAMA_MISAKI = "Shion";
const KOTODAMA_TAKAHASHI = "Kyusuke";

export const youthMoneyBasicsDrama: Drama = {
  courseId: "youth-money-basics",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "美咲", detail: "高校の同級生からのメッセージ" },
  actors: [
    {
      id: "misaki",
      label: "高校の同級生、美咲",
      avatarUrl: `${AVATARS}/ani`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MISAKI },
    },
    {
      id: "takahashi",
      label: "高橋さん（大学一年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_TAKAHASHI },
    },
  ],
  lines: [
    { speaker: "misaki", text: "久しぶり！ 高校で同じクラスだった美咲だよ。元気？", emotion: "happy" },
    { speaker: "takahashi", text: "美咲！ 久しぶり。元気だよ、大学にもだいぶ慣れた。", emotion: "happy" },
    { speaker: "misaki", text: "バイト、がんばってるんでしょ？ お金、ちゃんと増やしてる？", emotion: "neutral" },
    { speaker: "takahashi", text: "とりあえず、バイト代は銀行にためてるよ。", emotion: "relaxed" },
    { speaker: "misaki", text: "銀行に置いとくだけじゃ、損だよ。ほとんど増えないもん。", emotion: "neutral" },
    { speaker: "misaki", text: "元本保証で、毎月3パーセント増える運用があるの。", emotion: "happy" },
    { speaker: "takahashi", text: "毎月3パーセント？ そんなに増えるの？", emotion: "surprised" },
    { speaker: "misaki", text: "わたしも、10万円が13万円になったよ。ほら、この画面。", emotion: "happy" },
    { speaker: "takahashi", text: "すごい。でも、どこの会社がやってるの？", emotion: "neutral" },
    { speaker: "misaki", text: "名前は言えないけど、知り合いの先輩が運用してるから安心だよ。", emotion: "relaxed" },
    { speaker: "misaki", text: "今月で締め切りなんだ。先輩の個人名義の口座に振り込んでね。", emotion: "neutral" },
    { speaker: "takahashi", text: "親に相談してからでもいい？", emotion: "neutral" },
    { speaker: "misaki", text: "親に言うと反対されるから、内緒にしといたほうがいいよ。", emotion: "neutral" },
    { speaker: "takahashi", text: "そっか……。ためてた30万円、今、振り込んじゃっていいのかな。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "元本保証で、大きく増えるという話は、まず疑ってください。",
      reading:
        "ja /ɡampoɴ<t:元本> hoɕoː<t:保証> de<t:で> ‖<t:、> oːkikɯ<t:大きく> ɸɯeɾɯ<t:増える> to<t:と> iɯ<t:いう> hanaɕi<t:話> wa<t:は> ‖<t:、> madzɯ<t:まず> ɯtaɡatte<t:疑って> kɯdasai<t:ください。> ↘/",
    },
    {
      text: "友だちからの誘いでも、締め切りで急がせるのは、危ないサインです。",
      reading:
        "ja /tomodatɕi<t:友だち> kaɾa<t:から> no<t:の> sasoi<t:誘い> demo<t:でも> ‖<t:、> ɕimekiɾi<t:締め切り> de<t:で> isoɡaseɾɯ<t:急がせる> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
