import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: the lowest man's voice and a high woman's.
const KOTODAMA_CALLER = "Poporo";
const KOTODAMA_SASAKI = "Shion";

export const fakePoliceDrama: Drama = {
  courseId: "fake-police",
  channel: "video",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "捜査担当（自称）", detail: "警察官を名乗るSNSのビデオ通話" },
  actors: [
    {
      id: "caller",
      label: "警察官を名乗る男",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "sasaki",
      label: "佐々木さん（三十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SASAKI },
    },
  ],
  lines: [
    { speaker: "caller", text: "佐々木さん、映っていますね。サンプル県警察の田中です。", emotion: "neutral" },
    { speaker: "sasaki", text: "はい……。本当に、警察の方なんですか。", emotion: "surprised" },
    { speaker: "caller", text: "こちらが警察手帳です。画面をよく見てください。", emotion: "neutral" },
    { speaker: "sasaki", text: "……本物みたいですね。", emotion: "neutral" },
    { speaker: "caller", text: "そして、これが、あなたの逮捕状です。", emotion: "angry" },
    { speaker: "sasaki", text: "逮捕状！？ 私、何もしていません！", emotion: "surprised" },
    { speaker: "caller", text: "疑いを晴らすには、協力していただくしかありません。", emotion: "neutral" },
    { speaker: "caller", text: "本人確認です。運転免許証を、画面に映してください。", emotion: "neutral" },
    { speaker: "sasaki", text: "は、はい……。これで、いいですか。", emotion: "sad" },
    {
      speaker: "caller",
      text: "これは捜査の秘密です。家族にも、会社にも話さないでください。",
      emotion: "neutral",
    },
    { speaker: "sasaki", text: "わかりました。誰にも言いません。", emotion: "sad" },
    {
      speaker: "caller",
      text: "では、資金調査のため、指定の口座にお金を振り込んでください。",
      emotion: "neutral",
    },
    { speaker: "caller", text: "調べが済めば、すぐにお返しします。", emotion: "relaxed" },
    { speaker: "sasaki", text: "わかりました……。今から、振り込みます。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、ニセ警察詐欺です。",
      reading: "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɲise<t:ニセ> keːsatsɯ<t:警察> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "本物の警察が、ビデオ通話で逮捕状を見せることはありません。",
      reading:
        "ja /hommono<t:本物> no<t:の> keːsatsɯ<t:警察> ɡa<t:が> ‖<t:、> bideotsɯːwa<t:ビデオ通話> de<t:で> taihodʑoː<t:逮捕状> o<t:を> miseɾɯ<t:見せる> koto<t:こと> wa<t:は> aɾimaseɴ<t:ありません。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
