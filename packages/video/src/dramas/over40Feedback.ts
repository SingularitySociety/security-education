import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Brian" (deep man).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a low man's.
const KOTODAMA_FUJII = "Kyusuke";
const KOTODAMA_MURAKAMI = "Kamiyama";

export const over40FeedbackDrama: Drama = {
  courseId: "over40-feedback",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "藤井さん（架空の社員）", detail: "課長あての、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "fujii",
      label: "藤井さん（二十代）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_FUJII },
    },
    {
      id: "murakami",
      label: "村上課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_MURAKAMI },
    },
  ],
  lines: [
    { speaker: "fujii", text: "課長、少しお伝えしたいことがあります。", emotion: "neutral" },
    { speaker: "murakami", text: "どうしたの？", emotion: "neutral" },
    {
      speaker: "fujii",
      text: "昨日の会議で、みんなの前で「これだから若いのは」と言われたのが、つらかったです。",
      emotion: "sad",
    },
    { speaker: "murakami", text: "え、そんなつもりじゃなかったよ。冗談だよ、冗談。", emotion: "surprised" },
    { speaker: "fujii", text: "冗談でも、みんなの前だったので……。", emotion: "sad" },
    {
      speaker: "murakami",
      text: "昔は、もっときついことを、みんな言われてたよ。ちょっと気にしすぎじゃないかな。",
      emotion: "relaxed",
    },
    { speaker: "fujii", text: "そう、ですか。", emotion: "sad" },
    { speaker: "murakami", text: "まあ、次からは、打たれ強くね。", emotion: "happy" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "言った側に悪気がなくても、相手が受け取ったつらさは、本当にあったことです。",
      reading:
        "ja /itta<t:言った> ɡawa<t:側> ɲi<t:に> waɾɯɡi<t:悪気> ɡa<t:が> nakɯtemo<t:なくても> ‖<t:、> aite<t:相手> ɡa<t:が> ɯketotta<t:受け取った> tsɯɾasa<t:つらさ> wa<t:は> ‖<t:、> hontoː<t:本当> ɲi<t:に> atta<t:あった> koto<t:こと> desɯ<t:です。> ↘/",
    },
    {
      text: "冗談だと返すと、相手は、もう何も言えなくなることがあります。",
      reading:
        "ja /dʑoːdaɴ<t:冗談> da<t:だ> to<t:と> kaesɯ<t:返す> to<t:と> ‖<t:、> aite<t:相手> wa<t:は> ‖<t:、> moː<t:もう> naɲi<t:何> mo<t:も> ienakɯ<t:言えなく> naɾɯ<t:なる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "指摘されたときの受け止め方を、一緒に見ていきましょう。",
      reading:
        "ja /ɕiteki<t:指摘> saɾeta<t:された> toki<t:とき> no<t:の> ɯketomekata<t:受け止め方> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
