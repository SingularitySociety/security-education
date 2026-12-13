import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a man's.
const KOTODAMA_CALLER = "Kodama";
const KOTODAMA_SUZUKI = "President";

export const aiVoiceImpersonationDrama: Drama = {
  courseId: "ai-voice-impersonation",
  channel: "video",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "取引先 経理担当", detail: "招待メールのリンクから参加したビデオ会議" },
  actors: [
    {
      id: "caller",
      label: "取引先の田中さん（AIで作った偽の映像）",
      avatarUrl: `${AVATARS}/ane`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "suzuki",
      label: "鈴木さん（経理部長）",
      avatarUrl: `${AVATARS}/sensei`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SUZUKI },
    },
  ],
  lines: [
    { speaker: "caller", text: "鈴木さん、いつもお世話になっております。", emotion: "happy" },
    { speaker: "suzuki", text: "ああ、田中さん。こちらこそ、お世話になっています。", emotion: "happy" },
    { speaker: "caller", text: "実は、監査の都合で、今月から振込先の口座が変わります。", emotion: "neutral" },
    { speaker: "suzuki", text: "そうですか。急なお話ですね。", emotion: "surprised" },
    { speaker: "caller", text: "新しい口座は、このあとメールでお送りします。", emotion: "neutral" },
    { speaker: "suzuki", text: "念のため、変更の書面もいただけますか。", emotion: "neutral" },
    { speaker: "caller", text: "書面は、来月お送りします。", emotion: "relaxed" },
    {
      speaker: "caller",
      text: "今週の支払いに間に合わせたいので、まずはメールの口座でお願いします。",
      emotion: "neutral",
    },
    { speaker: "suzuki", text: "うーん……。顔も声も、いつもの田中さんだしな。", emotion: "neutral" },
    { speaker: "caller", text: "遅れると、こちらの監査で問題になってしまうんです。", emotion: "sad" },
    { speaker: "suzuki", text: "わかりました。今日中に、新しい口座へ振り込みます。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、AIで作った顔と声のなりすましです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> eːai<t:AI> de<t:で> tsɯkɯtta<t:作った> kao<t:顔> to<t:と> koe<t:声> no<t:の> naɾisɯmaɕi<t:なりすまし> desɯ<t:です。> ↘/",
    },
    {
      text: "見慣れた顔と声でも、振込先の変更は、前から知っている番号で確かめます。",
      reading:
        "ja /minaɾeta<t:見慣れた> kao<t:顔> to<t:と> koe<t:声> demo<t:でも> ‖<t:、> ɸɯɾikomisaki<t:振込先> no<t:の> heŋkoː<t:変更> wa<t:は> ‖<t:、> mae<t:前> kaɾa<t:から> ɕitteiɾɯ<t:知っている> baŋɡoː<t:番号> de<t:で> taɕikamemasɯ<t:確かめます。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
