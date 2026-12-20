import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Liam" (young man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a young man's.
const KOTODAMA_HIBINO = "Shion";
const KOTODAMA_KIRIYAMA = "Kyusuke";

export const youthAssumptionsDrama: Drama = {
  courseId: "youth-assumptions",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "日比野さん（架空のアカウント）", detail: "文化祭の係について、同級生からの個別のメッセージ" },
  actors: [
    {
      id: "hibino",
      label: "文化祭の実行委員、日比野さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_HIBINO },
    },
    {
      id: "kiriyama",
      label: "同じクラスの桐山さん（高校二年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_KIRIYAMA },
    },
  ],
  lines: [
    { speaker: "hibino", text: "桐山、文化祭の係、決めといたよ。", emotion: "happy" },
    { speaker: "kiriyama", text: "え、もう？ みんなに聞いたの？", emotion: "surprised" },
    { speaker: "hibino", text: "時間ないし。桐山は英語の案内板ね。帰国子女だもんね。", emotion: "relaxed" },
    { speaker: "kiriyama", text: "英語、そんなに得意じゃないよ。小さいころに二年いただけだし。", emotion: "sad" },
    { speaker: "hibino", text: "またまた。発音とか、絶対きれいでしょ。", emotion: "happy" },
    {
      speaker: "hibino",
      text: "宮坂さんはおとなしいから、受付は無理だよね。裏で飾りを作ってもらう。",
      emotion: "neutral",
    },
    { speaker: "kiriyama", text: "宮坂さん、受付をやってみたいって、言ってなかったっけ。", emotion: "neutral" },
    { speaker: "hibino", text: "言ってたかな？ 人前は苦手そうに見えるけど。", emotion: "neutral" },
    { speaker: "hibino", text: "あと、大槻はバイトで忙しいだろうから、準備の日は外しといた。", emotion: "relaxed" },
    { speaker: "kiriyama", text: "それ、大槻には聞いた？", emotion: "surprised" },
    { speaker: "hibino", text: "みんなのためを思って決めたんだけど。", emotion: "sad" },
    { speaker: "kiriyama", text: "それは分かるけど、本人の気持ちもあるんじゃないかな。", emotion: "neutral" },
    { speaker: "hibino", text: "大丈夫だって。じゃあ、このままクラスのグループに出しとくね。", emotion: "happy" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、日比野さんが、本人たちに聞かずに、思い込みで係を決めようとしている場面です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> çibino<t:日比野> saɴ<t:さん> ɡa<t:が> ‖<t:、> hoɲɲiɴ<t:本人> tatɕi<t:たち> ɲi<t:に> kikadzɯɲi<t:聞かずに> ‖<t:、> omoikomi<t:思い込み> de<t:で> kakaɾi<t:係> o<t:を> kimejoː<t:決めよう> to<t:と> ɕite<t:して> iɾɯ<t:いる> bameɴ<t:場面> desɯ<t:です。> ↘/",
    },
    {
      text: "悪気がなくても、決めつけで、相手のやりたいことや事情が見えなくなることがあります。",
      reading:
        "ja /waɾɯɡi<t:悪気> ɡa<t:が> nakɯtemo<t:なくても> ‖<t:、> kimetsɯke<t:決めつけ> de<t:で> ‖<t:、> aite<t:相手> no<t:の> jaɾitai<t:やりたい> koto<t:こと> ja<t:や> dʑidʑoː<t:事情> ɡa<t:が> mienakɯ<t:見えなく> naɾɯ<t:なる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "決める前に何ができるのか、一緒に見ていきましょう。",
      reading:
        "ja /kimeɾɯ<t:決める> mae<t:前> ɲi<t:に> naɲi<t:何> ɡa<t:が> dekiɾɯ<t:できる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
