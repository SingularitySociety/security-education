import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_SENDER = "Suginaka";
const KOTODAMA_SUZUKI = "Shion";

export const realtimePhishingDrama: Drama = {
  courseId: "realtime-phishing",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "notice@sample-bank-service.example.com", detail: "銀行を名乗るメールと、QRコードの先の偽サイト" },
  actors: [
    {
      id: "sender",
      label: "銀行を名乗る偽サイト",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "suzuki",
      label: "鈴木さん（会社員）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SUZUKI },
    },
  ],
  lines: [
    { speaker: "sender", text: "【口座制限告知書】お客様の口座のご利用を、一時制限しました。", emotion: "neutral" },
    { speaker: "suzuki", text: "制限？ 私の口座が？", emotion: "surprised" },
    { speaker: "sender", text: "スマートフォンで下のQRコードを読み取り、制限を解除してください。", emotion: "neutral" },
    { speaker: "suzuki", text: "QRコードね。スマホで読めばいいのか。", emotion: "neutral" },
    { speaker: "sender", text: "サンプル銀行ログイン。IDとパスワードを入力してください。", emotion: "neutral" },
    { speaker: "suzuki", text: "いつもの銀行の画面だ。入れておこう。", emotion: "relaxed" },
    { speaker: "sender", text: "ご登録のスマホに、確認コードをお送りしました。", emotion: "neutral" },
    { speaker: "suzuki", text: "あ、本当だ。銀行からコードが届いた。", emotion: "surprised" },
    { speaker: "sender", text: "届いた確認コードを、こちらに入力してください。", emotion: "neutral" },
    { speaker: "suzuki", text: "確認コードまであるなら、安心だよね。", emotion: "happy" },
    { speaker: "sender", text: "コードは数分で無効になります。お早めにご入力ください。", emotion: "angry" },
    { speaker: "suzuki", text: "急がなきゃ。えっと、この数字を入れて……。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、QRコードで偽のサイトに誘う、フィッシングです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> kʲɯːaːɾɯkoːdo<t:QRコード> de<t:で> ɲise<t:偽> no<t:の> saito<t:サイト> ɲi<t:に> sasoɯ<t:誘う> ‖<t:、> ɸiɕɕiŋɡɯ<t:フィッシング> desɯ<t:です。> ↘/",
    },
    {
      text: "偽の画面に入れた確認コードは、その場で犯人に使われます。",
      reading:
        "ja /ɲise<t:偽> no<t:の> ɡameɴ<t:画面> ɲi<t:に> iɾeta<t:入れた> kakɯɲiŋkoːdo<t:確認コード> wa<t:は> ‖<t:、> sono<t:その> ba<t:場> de<t:で> haɲɲiɴ<t:犯人> ɲi<t:に> tsɯkawaɾemasɯ<t:使われます。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
