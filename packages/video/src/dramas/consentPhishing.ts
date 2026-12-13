import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a woman's voice and a man's.
const KOTODAMA_SENDER = "Mikko";
const KOTODAMA_YAMAMOTO = "Kitahara";

export const consentPhishingDrama: Drama = {
  courseId: "consent-phishing",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "サンプル会議 運営事務局", detail: "初めて連絡してきたアカウント" },
  actors: [
    {
      id: "sender",
      label: "イベント事務局を名乗る相手",
      avatarUrl: `${AVATARS}/marilyn`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "yamamoto",
      label: "山本さん（会社員）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_YAMAMOTO },
    },
  ],
  lines: [
    { speaker: "sender", text: "はじめまして。サンプル会議の運営事務局です。", emotion: "happy" },
    { speaker: "yamamoto", text: "サンプル会議？ 初めて聞く名前だな。", emotion: "neutral" },
    {
      speaker: "sender",
      text: "来月のフォーラムに、登壇者としてご招待したく、ご連絡しました。",
      emotion: "happy",
    },
    { speaker: "yamamoto", text: "登壇？ 僕に？ それは光栄だな。", emotion: "happy" },
    { speaker: "sender", text: "詳細資料は共有フォルダにあります。下のリンクから開いてください。", emotion: "neutral" },
    { speaker: "yamamoto", text: "ログイン画面だ。いつものサービスの、本物の画面だな。", emotion: "relaxed" },
    { speaker: "yamamoto", text: "パスワードと、確認コードを入れて、と。", emotion: "neutral" },
    { speaker: "yamamoto", text: "あれ、アプリにアクセスを許可しますか、だって。", emotion: "surprised" },
    {
      speaker: "sender",
      text: "閲覧のための本人確認です。そのまま［許可］を押していただければ大丈夫です。",
      emotion: "relaxed",
    },
    { speaker: "yamamoto", text: "メールとファイルを読む、と書いてあるけど……。", emotion: "neutral" },
    { speaker: "sender", text: "なお、資料の公開は本日までとなっております。", emotion: "neutral" },
    { speaker: "yamamoto", text: "今日までか。じゃあ、許可を押そう。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、パスワードを盗まずに、アカウントを乗っ取る手口です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> pasɯwaːdo<t:パスワード> o<t:を> nɯsɯmadzɯ<t:盗まず> ɲi<t:に> ‖<t:、> akaɯnto<t:アカウント> o<t:を> nottoɾɯ<t:乗っ取る> teɡɯtɕi<t:手口> desɯ<t:です。> ↘/",
    },
    {
      text: "資料を見るだけなのに、アプリの許可を求めるのは、おかしなことです。",
      reading:
        "ja /ɕiɾʲoː<t:資料> o<t:を> miɾɯ<t:見る> dake<t:だけ> na<t:な> no<t:の> ɲi<t:に> ‖<t:、> apɯɾi<t:アプリ> no<t:の> kʲoka<t:許可> o<t:を> motomeɾɯ<t:求める> no<t:の> wa<t:は> ‖<t:、> okaɕina<t:おかしな> koto<t:こと> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
