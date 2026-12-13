import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_CALLER = "Kamiyama";
const KOTODAMA_NAKAMURA = "Ishigaki";

export const fakeBillingDrama: Drama = {
  courseId: "fake-billing",
  channel: "phone",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "+1 (555) 010-0137", detail: "未納を知らせるSMSに書かれた番号" },
  actors: [
    {
      id: "caller",
      label: "料金管理センターを名乗る男",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "nakamura",
      label: "中村さん（会社員）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NAKAMURA },
    },
  ],
  lines: [
    { speaker: "caller", text: "はい、料金管理センターです。", emotion: "neutral" },
    { speaker: "nakamura", text: "あの、料金が未納だというSMSが届いたんですが……。", emotion: "sad" },
    { speaker: "caller", text: "有料動画サイトの利用料金が、長く未納になっています。", emotion: "neutral" },
    { speaker: "nakamura", text: "そんなサイト、使った覚えがありません。", emotion: "surprised" },
    { speaker: "caller", text: "本日中にお支払いがないと、裁判の手続きに移ります。", emotion: "angry" },
    { speaker: "nakamura", text: "裁判ですか！？ それは困ります……。", emotion: "surprised" },
    { speaker: "caller", text: "ご安心ください。今日払えば、裁判を取り下げられます。", emotion: "relaxed" },
    { speaker: "nakamura", text: "どうやって払えばいいんですか。", emotion: "sad" },
    {
      speaker: "caller",
      text: "コンビニで電子マネーのカードを買って、裏の番号を教えてください。",
      emotion: "neutral",
    },
    { speaker: "caller", text: "店員に何か聞かれたら、大丈夫です、と答えてください。", emotion: "neutral" },
    { speaker: "nakamura", text: "わかりました。今からコンビニに行きます。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、身に覚えのない料金を払わせる、架空請求です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> mi<t:身> ɲi<t:に> oboe<t:覚え> no<t:の> nai<t:ない> ɾʲoːkiɴ<t:料金> o<t:を> haɾawaseɾɯ<t:払わせる> ‖<t:、> kakɯːseːkʲɯː<t:架空請求> desɯ<t:です。> ↘/",
    },
    {
      text: "電子マネーのカードを買って番号を教えて、と言われたら、すべて詐欺です。",
      reading:
        "ja /deɴɕimaneː<t:電子マネー> no<t:の> kaːdo<t:カード> o<t:を> katte<t:買って> baŋɡoː<t:番号> o<t:を> oɕiete<t:教えて> ‖<t:、> to<t:と> iwaɾetaɾa<t:言われたら> ‖<t:、> sɯbete<t:すべて> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
