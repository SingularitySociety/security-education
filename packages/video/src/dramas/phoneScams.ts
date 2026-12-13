import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a woman's.
const KOTODAMA_CALLER = "Kitahara";
const KOTODAMA_SATO = "Mikko";

export const phoneScamsDrama: Drama = {
  courseId: "phone-scams",
  channel: "phone",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "+1 (555) 010-0110", detail: "警察署を名乗る着信" },
  actors: [
    {
      id: "caller",
      label: "警察官を名乗る男",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "sato",
      label: "佐藤さん（会社員）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SATO },
    },
  ],
  lines: [
    { speaker: "caller", text: "もしもし。佐藤さんのお電話で、よろしいですか。", emotion: "neutral" },
    { speaker: "sato", text: "はい、佐藤ですが……。", emotion: "neutral" },
    { speaker: "caller", text: "こちら、サンプル県警察、捜査二課の田中と申します。", emotion: "neutral" },
    { speaker: "sato", text: "え、警察……ですか？", emotion: "surprised" },
    {
      speaker: "caller",
      text: "落ち着いて聞いてください。あなた名義の口座が、詐欺事件に使われています。",
      emotion: "neutral",
    },
    { speaker: "sato", text: "えっ！ まったく心当たりがありません！", emotion: "surprised" },
    { speaker: "caller", text: "このままだと、あなたにも逮捕状が出ます。", emotion: "angry" },
    { speaker: "sato", text: "そんな……。私、何もしていません……。", emotion: "sad" },
    {
      speaker: "caller",
      text: "わかっています。だからこそ、潔白を証明していただきたいんです。",
      emotion: "relaxed",
    },
    {
      speaker: "caller",
      text: "ただし、これは捜査の秘密です。ご家族にも、会社にも、絶対に話さないでください。",
      emotion: "neutral",
    },
    { speaker: "sato", text: "は、はい……。どうすればいいですか。", emotion: "sad" },
    {
      speaker: "caller",
      text: "口座のお金を、いったん、こちらが指定する口座に移してください。調べが終われば、すぐにお返しします。",
      emotion: "neutral",
    },
    { speaker: "sato", text: "わかりました……。すぐに……。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、警察を名乗る詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> keːsatsɯ<t:警察> o<t:を> nanoɾɯ<t:名乗る> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "本物の警察が、お金を移させることはありません。",
      reading:
        "ja /hommono<t:本物> no<t:の> keːsatsɯ<t:警察> ɡa<t:が> ‖<t:、> okane<t:お金> o<t:を> ɯtsɯsaseɾɯ<t:移させる> koto<t:こと> wa<t:は> aɾimaseɴ<t:ありません。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
