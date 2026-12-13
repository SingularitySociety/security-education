import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a woman's voice and a low older man's.
const KOTODAMA_SENDER = "Cammy";
const KOTODAMA_SATO = "Poporo";

export const phishingDrama: Drama = {
  courseId: "phishing",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "support@sample-bank.account-verify.example.com", detail: "銀行を名乗るメール" },
  actors: [
    {
      id: "sender",
      label: "銀行を名乗る送り主",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SENDER },
    },
    {
      id: "sato",
      label: "佐藤さん（自宅のパソコンで）",
      avatarUrl: `${AVATARS}/sensei`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SATO },
    },
  ],
  lines: [
    { speaker: "sender", text: "【重要】お客様のアカウントを一時停止しました。", emotion: "neutral" },
    { speaker: "sato", text: "えっ、いつもの銀行からだ。停止って、どういうこと？", emotion: "surprised" },
    { speaker: "sender", text: "不審なログインを検知したため、ご利用を止めています。", emotion: "neutral" },
    { speaker: "sato", text: "不審なログイン？ 心当たりはないけど……。", emotion: "sad" },
    { speaker: "sender", text: "24時間以内に本人確認をしない場合、アカウントは永久に凍結されます。", emotion: "angry" },
    { speaker: "sato", text: "凍結されたら、お金を引き出せないじゃないか。", emotion: "surprised" },
    { speaker: "sender", text: "下のボタンから、今すぐ本人確認をお願いします。", emotion: "neutral" },
    { speaker: "sato", text: "とにかく押そう。……いつもの銀行の画面だな。", emotion: "relaxed" },
    { speaker: "sender", text: "IDとパスワードを入力してください。", emotion: "neutral" },
    { speaker: "sato", text: "IDは、これで。パスワードは、ええと……。", emotion: "neutral" },
    { speaker: "sender", text: "入力が終わったら、［確認する］を押してください。", emotion: "happy" },
    { speaker: "sato", text: "よし、これで元通りになるはずだ。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、銀行のふりをした、偽のメールです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɡiŋkoː<t:銀行> no<t:の> ɸɯɾi<t:ふり> o<t:を> ɕita<t:した> ‖<t:、> ɲise<t:偽> no<t:の> meːɾɯ<t:メール> desɯ<t:です。> ↘/",
    },
    {
      text: "差出人のドメインが、銀行の公式のものと違います。",
      reading:
        "ja /saɕidaɕiɲiɴ<t:差出人> no<t:の> domeiɴ<t:ドメイン> ɡa<t:が> ‖<t:、> ɡiŋkoː<t:銀行> no<t:の> koːɕiki<t:公式> no<t:の> mono<t:もの> to<t:と> tɕiɡaimasɯ<t:違います。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
