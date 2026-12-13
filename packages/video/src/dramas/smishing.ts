import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high woman's.
const KOTODAMA_SENDER = "Kyusuke";
const KOTODAMA_TAKAHASHI = "Kodama";

export const smishingDrama: Drama = {
  courseId: "smishing",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "+1 (555) 010-0187", detail: "配送業者を名乗るSMS" },
  actors: [
    {
      id: "sender",
      label: "配送業者を名乗る送り主",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "takahashi",
      label: "高橋さん（会社員）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_TAKAHASHI },
    },
  ],
  lines: [
    {
      speaker: "sender",
      text: "【ハヤテ配送】お荷物をお届けに伺いましたが、ご不在のため持ち帰りました。",
      emotion: "neutral",
    },
    { speaker: "takahashi", text: "あれ、荷物？ 昨日ネットで買ったものかな。", emotion: "neutral" },
    {
      speaker: "sender",
      text: "再配達のご依頼は、こちらから。hayate-redelivery.example.com",
      emotion: "neutral",
    },
    { speaker: "takahashi", text: "押してみよう。……あ、配送会社のページだ。", emotion: "happy" },
    { speaker: "sender", text: "再配達の手数料として、カード番号をご入力ください。", emotion: "neutral" },
    { speaker: "takahashi", text: "手数料？ まあ、少しならいいか。", emotion: "neutral" },
    {
      speaker: "sender",
      text: "ご入力ありがとうございます。続いて、追跡用の専用アプリを入れてください。",
      emotion: "happy",
    },
    { speaker: "takahashi", text: "アプリまで？ なんだか面倒だなあ。", emotion: "sad" },
    { speaker: "sender", text: "アプリを入れないと、お荷物をお届けできません。", emotion: "neutral" },
    { speaker: "takahashi", text: "それは困る。じゃあ、入れておこう。", emotion: "surprised" },
    { speaker: "sender", text: "下のボタンから、インストールを許可してください。", emotion: "neutral" },
    { speaker: "takahashi", text: "許可を押せばいいのかな……。押してみよう。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、配送業者のふりをした、偽のSMSです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> haisoːɡʲoːɕa<t:配送業者> no<t:の> ɸɯɾi<t:ふり> o<t:を> ɕita<t:した> ‖<t:、> ɲise<t:偽> no<t:の> esɯemɯesɯ<t:SMS> desɯ<t:です。> ↘/",
    },
    {
      text: "リンクの行き先は、配送業者の公式のドメインではありません。",
      reading:
        "ja /ɾiŋkɯ<t:リンク> no<t:の> ikisaki<t:行き先> wa<t:は> ‖<t:、> haisoːɡʲoːɕa<t:配送業者> no<t:の> koːɕiki<t:公式> no<t:の> domeiɴ<t:ドメイン> de<t:で> wa<t:は> aɾimaseɴ<t:ありません。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
