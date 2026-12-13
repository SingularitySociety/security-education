import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high young woman's voice and a man's.
const KOTODAMA_FRIEND_ACCOUNT = "Chunta";
const KOTODAMA_TANAKA = "Kyusuke";

export const chatImpersonationDrama: Drama = {
  courseId: "chat-impersonation",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "佐藤 美咲", detail: "いつもの友だちのアカウント" },
  actors: [
    {
      id: "friendAccount",
      label: "友人の佐藤さんのアカウント",
      avatarUrl: `${AVATARS}/ani`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_FRIEND_ACCOUNT },
    },
    {
      id: "tanaka",
      label: "田中さん（佐藤さんの友人）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_TANAKA },
    },
  ],
  lines: [
    { speaker: "friendAccount", text: "久しぶり！今ちょっといい？", emotion: "happy" },
    { speaker: "tanaka", text: "美咲さん、久しぶり。どうしたの？", emotion: "happy" },
    { speaker: "friendAccount", text: "急ぎでお願いがあって。困ってるの。", emotion: "sad" },
    { speaker: "tanaka", text: "いいよ。何かあった？", emotion: "neutral" },
    { speaker: "friendAccount", text: "コンビニで電子マネーを一万円分買ってくれない？", emotion: "neutral" },
    { speaker: "tanaka", text: "電子マネー？ 自分では買えないの？", emotion: "surprised" },
    { speaker: "friendAccount", text: "今、手が離せなくて。あとで必ず返すから。", emotion: "sad" },
    { speaker: "friendAccount", text: "カードの裏の番号を、写真で送ってほしい。", emotion: "neutral" },
    { speaker: "tanaka", text: "電話で話したほうが早くない？", emotion: "neutral" },
    { speaker: "friendAccount", text: "今、電話に出られないんだ。ごめんね。", emotion: "sad" },
    { speaker: "tanaka", text: "そっか……。美咲さんの頼みなら、買ってくるよ。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、乗っ取られたアカウントからのなりすましです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> nottoɾaɾeta<t:乗っ取られた> akaɯnto<t:アカウント> kaɾano<t:からの> naɾisɯmaɕi<t:なりすまし> desɯ<t:です。> ↘/",
    },
    {
      text: "電子マネーの番号を送って、と頼まれたら、相手が誰でも疑います。",
      reading:
        "ja /deɴɕimaneː<t:電子マネー> no<t:の> baŋɡoː<t:番号> o<t:を> okɯtte<t:送って> ‖<t:、> to<t:と> tanomaɾetaɾa<t:頼まれたら> ‖<t:、> aite<t:相手> ɡa<t:が> daɾe<t:誰> demo<t:でも> ɯtaɡaimasɯ<t:疑います。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
