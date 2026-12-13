import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a higher woman's.
const KOTODAMA_RECRUITER = "Kamiyama";
const KOTODAMA_SATO = "Kodama";

export const fakeJobOffersDrama: Drama = {
  courseId: "fake-job-offers",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "@sample_recruit_example", detail: "採用担当を名乗るSNSのアカウント" },
  actors: [
    {
      id: "recruiter",
      label: "採用担当を名乗る中村",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_RECRUITER },
    },
    {
      id: "sato",
      label: "佐藤さん（大学四年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SATO },
    },
  ],
  lines: [
    { speaker: "recruiter", text: "はじめまして。サンプルデザイン株式会社の採用担当、中村です。", emotion: "neutral" },
    { speaker: "recruiter", text: "プロフィールを見ました。在宅で、月給45万円のお仕事です。", emotion: "happy" },
    { speaker: "sato", text: "え、本当ですか？ ぜひ、お話を聞きたいです！", emotion: "happy" },
    { speaker: "recruiter", text: "面接は、こちらのチャットアプリで行います。", emotion: "neutral" },
    { speaker: "sato", text: "チャットで面接なんですね。わかりました。", emotion: "neutral" },
    { speaker: "recruiter", text: "では質問です。パソコンは、ふだん使っていますか？", emotion: "neutral" },
    { speaker: "sato", text: "はい、大学のレポートで毎日使っています。", emotion: "neutral" },
    { speaker: "recruiter", text: "面接は以上です。おめでとうございます、内定です！", emotion: "happy" },
    { speaker: "sato", text: "えっ、もう内定ですか？ うれしいです！", emotion: "surprised" },
    {
      speaker: "recruiter",
      text: "入社の手続きに、免許証とマイナンバーカードの写真をお願いします。",
      emotion: "neutral",
    },
    { speaker: "recruiter", text: "給与の振込先として、キャッシュカードの写真もください。", emotion: "neutral" },
    { speaker: "sato", text: "契約書や、働く条件の書面は、いつもらえますか。", emotion: "neutral" },
    { speaker: "recruiter", text: "あとで送ります。枠が埋まるので、今日中にお願いします。", emotion: "neutral" },
    { speaker: "sato", text: "わかりました。今、写真を撮って送りますね。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、偽の採用担当による詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɲise<t:偽> no<t:の> saijoː<t:採用> tantoː<t:担当> ɲijoɾɯ<t:による> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "チャットだけで内定を出し、すぐに身分証の写真を求めるのは、危ないサインです。",
      reading:
        "ja /tɕatto<t:チャット> dake<t:だけ> de<t:で> naitei<t:内定> o<t:を> daɕi<t:出し> ‖<t:、> sɯɡɯɲi<t:すぐに> mibɯɴɕoː<t:身分証> no<t:の> ɕaɕiɴ<t:写真> o<t:を> motomeɾɯ<t:求める> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
