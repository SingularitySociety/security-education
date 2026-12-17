import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high young woman's.
const KOTODAMA_SENDER = "Kamiyama";
const KOTODAMA_KOBAYASHI = "Chunta";

export const youthPseudoscienceDrama: Drama = {
  courseId: "youth-pseudoscience",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "@study_boost_example", detail: "勉強法を発信するSNSのアカウント" },
  actors: [
    {
      id: "sender",
      label: "勉強法の発信者を名乗る相手",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "kobayashi",
      label: "小林さん（高校二年生）",
      avatarUrl: `${AVATARS}/ani`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_KOBAYASHI },
    },
  ],
  lines: [
    { speaker: "sender", text: "はじめまして！ いつも投稿を見てくれてありがとう。", emotion: "happy" },
    { speaker: "sender", text: "テスト前って、集中が続かなくて困らない？", emotion: "neutral" },
    { speaker: "kobayashi", text: "困ってます。すぐスマホを見ちゃって。", emotion: "sad" },
    { speaker: "sender", text: "このサプリ、飲むだけで集中力が上がるんだ。", emotion: "happy" },
    { speaker: "sender", text: "有名大学の研究で、証明済みなんだよ。", emotion: "neutral" },
    { speaker: "kobayashi", text: "研究で証明されてるなら、すごいですね。", emotion: "surprised" },
    { speaker: "sender", text: "テスト前の子は、みんな使ってるよ。", emotion: "relaxed" },
    { speaker: "kobayashi", text: "薬みたいなものですか？ 体は大丈夫ですか？", emotion: "neutral" },
    { speaker: "sender", text: "病院の薬より、ずっと体にやさしいから安心して。", emotion: "relaxed" },
    { speaker: "sender", text: "今なら初回980円。定期コースで申し込んでね。", emotion: "happy" },
    { speaker: "kobayashi", text: "定期コースって、二回目からはいくらですか？", emotion: "neutral" },
    { speaker: "sender", text: "細かいことは、届いてから見れば大丈夫。", emotion: "neutral" },
    { speaker: "sender", text: "このキャンペーン、今夜で終わっちゃうよ。", emotion: "neutral" },
    { speaker: "kobayashi", text: "今夜までか。じゃあ、今すぐ注文しよう。", emotion: "happy" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、科学っぽい言葉で、商品を売り込む手口です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> kaɡakɯppoi<t:科学っぽい> kotoba<t:言葉> de<t:で> ‖<t:、> ɕoːçiɴ<t:商品> o<t:を> ɯɾikomɯ<t:売り込む> teɡɯtɕi<t:手口> desɯ<t:です。> ↘/",
    },
    {
      text: "研究で証明、と言うだけで、中身や代金の条件を見せないのは、危ないサインです。",
      reading:
        "ja /keŋkʲɯː<t:研究> de<t:で> ɕoːmei<t:証明> ‖<t:、> to<t:と> jɯː<t:言う> dake<t:だけ> de<t:で> ‖<t:、> nakami<t:中身> ja<t:や> daikiɴ<t:代金> no<t:の> dʑoːkeɴ<t:条件> o<t:を> misenai<t:見せない> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
