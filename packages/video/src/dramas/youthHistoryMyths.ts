import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high woman's.
const KOTODAMA_SUGANO = "Kyusuke";
const KOTODAMA_SHIBATA = "Shion";

export const youthHistoryMythsDrama: Drama = {
  courseId: "youth-history-myths",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "菅野くん", detail: "同じクラスの友だちとのチャット（架空）" },
  actors: [
    {
      id: "sugano",
      label: "菅野さん（高校二年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_SUGANO },
    },
    {
      id: "shibata",
      label: "柴田さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SHIBATA },
    },
  ],
  lines: [
    { speaker: "sugano", text: "柴田、この動画見た？ 「教科書が教えない、ひばり浜の本当の歴史」。", emotion: "happy" },
    { speaker: "shibata", text: "町の堤防の話？ 中学の授業で、地域の歴史を調べたよね。", emotion: "neutral" },
    {
      speaker: "sugano",
      text: "あれ、うそだったんだって。町の人が力を合わせて造った、なんて作り話。",
      emotion: "surprised",
    },
    { speaker: "sugano", text: "本当は、町の有力者が手柄にするために、話を作ったらしいよ。", emotion: "neutral" },
    { speaker: "shibata", text: "え、そうなの？ どうして分かったの？", emotion: "surprised" },
    { speaker: "sugano", text: "古い手紙の写真が出てたんだ。隠された真実ってやつ。", emotion: "happy" },
    { speaker: "shibata", text: "その手紙って、誰がいつ書いたものなの？", emotion: "neutral" },
    {
      speaker: "sugano",
      text: "そこまでは言ってなかった。でも、有名な歴史学者も「教科書はうそだらけ」って。",
      emotion: "relaxed",
    },
    { speaker: "sugano", text: "同じ題の本も出てて、本屋で山積み。すごく売れてるんだよ。", emotion: "happy" },
    { speaker: "shibata", text: "でも、資料館には、古い記録も展示されてたよね。", emotion: "neutral" },
    { speaker: "sugano", text: "研究者たちが、みんなでごまかしてるだけだって。", emotion: "relaxed" },
    { speaker: "sugano", text: "続きは有料会員だけなんだけど、俺、入ろうかな。", emotion: "happy" },
    { speaker: "sugano", text: "教科書も資料館も、全部うそ。柴田も見てみなよ。", emotion: "happy" },
    { speaker: "shibata", text: "ねえ、その話、どこに書いて……", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "出典が示されていない話は、そのままでは確かめようがありません。",
      reading:
        "ja /ɕɯtteɴ<t:出典> ɡa<t:が> ɕimesaɾete<t:示されて> inai<t:いない> hanaɕi<t:話> wa<t:は> ‖<t:、> sono<t:その> mama<t:まま> de<t:で> wa<t:は> taɕikamejoː<t:確かめよう> ɡa<t:が> aɾimaseɴ<t:ありません。> ↘/",
    },
    {
      text: "本が売れていることも、有名な人の言葉も、それだけでは証拠になりません。",
      reading:
        "ja /hoɴ<t:本> ɡa<t:が> ɯɾete<t:売れて> iɾɯ<t:いる> koto<t:こと> mo<t:も> ‖<t:、> jɯːmeː<t:有名> na<t:な> çito<t:人> no<t:の> kotoba<t:言葉> mo<t:も> ‖<t:、> soɾe<t:それ> dake<t:だけ> de<t:で> wa<t:は> ɕoːko<t:証拠> ɲi<t:に> naɾimaseɴ<t:なりません。> ↘/",
    },
    {
      text: "どこで立ち止まれるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> tatɕidomaɾeɾɯ<t:立ち止まれる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
