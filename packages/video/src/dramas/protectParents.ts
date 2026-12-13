import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voice: "Brian" (deep, middle-aged man), for both men.
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a younger, higher man's voice and a low older man's.
const KOTODAMA_CALLER = "Kyusuke";
const KOTODAMA_FATHER = "Kamiyama";

export const protectParentsDrama: Drama = {
  courseId: "protect-parents",
  channel: "phone",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "+1 (555) 010-0123", detail: "息子を名乗る、家の電話への着信" },
  actors: [
    {
      id: "caller",
      label: "息子を名乗る男",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "father",
      label: "山田さんの父（七十代）",
      avatarUrl: `${AVATARS}/sensei`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_FATHER },
    },
  ],
  lines: [
    { speaker: "caller", text: "もしもし、オレだよ、オレ。", emotion: "happy" },
    { speaker: "father", text: "ん？ 声が、いつもと違うな。", emotion: "neutral" },
    { speaker: "caller", text: "かぜをひいちゃってさ。声が変なんだ。", emotion: "sad" },
    { speaker: "father", text: "そうか。大丈夫か。", emotion: "neutral" },
    { speaker: "caller", text: "それと、スマホをなくして、番号が変わったんだ。", emotion: "neutral" },
    { speaker: "father", text: "そうなのか。じゃあ、新しい番号だな。", emotion: "neutral" },
    { speaker: "caller", text: "実は、会社の大事なお金をなくしちゃって……。", emotion: "sad" },
    { speaker: "father", text: "なに！ いくらなんだ。", emotion: "surprised" },
    { speaker: "caller", text: "三百万円。今日中に要るんだ。", emotion: "sad" },
    { speaker: "caller", text: "父さん、お願い。誰にも言わないで。", emotion: "sad" },
    { speaker: "father", text: "わかった。すぐに用意する。", emotion: "sad" },
    { speaker: "caller", text: "会社の人が、家まで取りに行くから。", emotion: "relaxed" },
    { speaker: "father", text: "そうか……。待っているからな。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、息子のふりをした、オレオレ詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> mɯsɯko<t:息子> no<t:の> ɸɯɾi<t:ふり> o<t:を> ɕita<t:した> ‖<t:、> oɾeoɾe<t:オレオレ> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "お金の話が出たら、一度切って、前から知っている番号にかけ直します。",
      reading:
        "ja /okane<t:お金> no<t:の> hanaɕi<t:話> ɡa<t:が> detaɾa<t:出たら> ‖<t:、> itɕido<t:一度> kitte<t:切って> ‖<t:、> mae<t:前> kaɾa<t:から> ɕitteiɾɯ<t:知っている> baŋɡoː<t:番号> ɲi<t:に> kakenaoɕimasɯ<t:かけ直します。> ↘/",
    },
    {
      text: "家族で何を決めておくか、一緒に見ていきましょう。",
      reading:
        "ja /kadzokɯ<t:家族> de<t:で> naɲi<t:何> o<t:を> kimete<t:決めて> okɯ<t:おく> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
