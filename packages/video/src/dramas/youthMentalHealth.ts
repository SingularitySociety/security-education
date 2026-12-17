import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_SAKAMOTO = "Kyusuke";
const KOTODAMA_HARADA = "Chunta";

export const youthMentalHealthDrama: Drama = {
  courseId: "youth-mental-health",
  channel: "message",
  caption: "再現ドラマ（架空）。つらければ止めて、信頼できる大人に相談を",
  caller: { name: "坂本さん（架空のアカウント）", detail: "同じクラスの友だちからの個別のメッセージ" },
  actors: [
    {
      id: "sakamoto",
      label: "坂本さん（高校二年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_SAKAMOTO },
    },
    {
      id: "harada",
      label: "原田さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_HARADA },
    },
  ],
  lines: [
    { speaker: "sakamoto", text: "今日、部活に来なかったね。大丈夫？", emotion: "neutral" },
    { speaker: "harada", text: "うん、ちょっと疲れてて。", emotion: "sad" },
    { speaker: "sakamoto", text: "最近、昼ごはんもあんまり食べてないよね。", emotion: "neutral" },
    { speaker: "harada", text: "なんか、食べる気がしないんだ。", emotion: "sad" },
    { speaker: "harada", text: "夜も、あんまり眠れなくて。", emotion: "sad" },
    { speaker: "sakamoto", text: "えっ、いつから？", emotion: "surprised" },
    { speaker: "harada", text: "もう何週間か、ずっとそんな感じ。", emotion: "sad" },
    { speaker: "harada", text: "好きだった動画も、最近は見ても楽しくない。", emotion: "sad" },
    { speaker: "sakamoto", text: "テスト前だし、疲れてるのかもね。", emotion: "neutral" },
    { speaker: "harada", text: "授業も、ぜんぜん頭に入ってこなくて。", emotion: "sad" },
    { speaker: "harada", text: "こんなことで悩むの、甘えなのかな。", emotion: "sad" },
    { speaker: "sakamoto", text: "甘えってことはないと思うけど……。", emotion: "neutral" },
    { speaker: "harada", text: "誰にも言わないでね。親にも心配かけたくないし。", emotion: "sad" },
    {
      speaker: "sakamoto",
      text: "そっか……。でも、気のせい……。いや、なんて言えばいいんだろう。がんば……",
      emotion: "neutral",
    },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "坂本さんは、原田さんを励まそうとしています。",
      reading:
        "ja /sakamoto<t:坂本> saɴ<t:さん> wa<t:は> ‖<t:、> haɾada<t:原田> saɴ<t:さん> o<t:を> haɡemasoː<t:励まそう> to<t:と> ɕite<t:して> imasɯ<t:います。> ↘/",
    },
    {
      text: "でも、眠れない、食べられない、楽しくない日が続くのは、心の不調のサインかもしれません。",
      reading:
        "ja /demo<t:でも> ‖<t:、> nemɯɾenai<t:眠れない> ‖<t:、> tabeɾaɾenai<t:食べられない> ‖<t:、> tanoɕikɯnai<t:楽しくない> çi<t:日> ɡa<t:が> tsɯdzɯkɯ<t:続く> no<t:の> wa<t:は> ‖<t:、> kokoɾo<t:心> no<t:の> ɸɯtɕoː<t:不調> no<t:の> saiɴ<t:サイン> ka<t:か> mo<t:も> ɕiɾemaseɴ<t:しれません。> ↘/",
    },
    {
      text: "どんな言葉なら、気持ちを受け止められるでしょうか。",
      reading:
        "ja /donna<t:どんな> kotoba<t:言葉> naɾa<t:なら> ‖<t:、> kimotɕi<t:気持ち> o<t:を> ɯketomeɾaɾeɾɯ<t:受け止められる> deɕoːka<t:でしょうか。> ↗/",
    },
    {
      text: "秘密にして、と頼まれたときのことも、一緒に見ていきましょう。",
      reading:
        "ja /çimitsɯ<t:秘密> ɲi<t:に> ɕite<t:して> ‖<t:、> to<t:と> tanomaɾeta<t:頼まれた> toki<t:とき> no<t:の> koto<t:こと> mo<t:も> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
