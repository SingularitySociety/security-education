import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a light man's voice and a woman's.
const KOTODAMA_AGENT = "Kyusuke";
const KOTODAMA_KIMURA = "Ishigaki";

export const fakeSideJobsDrama: Drama = {
  courseId: "fake-side-jobs",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "副業サポート事務局", detail: "SNSの広告から登録した相手" },
  actors: [
    {
      id: "agent",
      label: "副業の担当を名乗る鈴木",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_AGENT },
    },
    {
      id: "kimura",
      label: "木村さん（会社員）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_KIMURA },
    },
  ],
  lines: [
    { speaker: "agent", text: "ご登録ありがとうございます！ 担当の鈴木です。", emotion: "happy" },
    { speaker: "agent", text: "お仕事は、動画にいいねを押すだけ。1日3万円も可能です。", emotion: "happy" },
    { speaker: "kimura", text: "いいねだけで？ 本当ですか。", emotion: "surprised" },
    { speaker: "agent", text: "まずは試しに、三つの動画にいいねをお願いします。", emotion: "neutral" },
    { speaker: "kimura", text: "押しました。これで終わりですか？", emotion: "neutral" },
    { speaker: "agent", text: "完了です！ 報酬の三千円を、お振り込みしました。", emotion: "happy" },
    { speaker: "kimura", text: "本当に入ってる！ すごい！", emotion: "happy" },
    { speaker: "agent", text: "次は、チームで進める大きなお仕事です。", emotion: "neutral" },
    { speaker: "agent", text: "残念ですが、チームの作業が失敗しました。", emotion: "sad" },
    { speaker: "agent", text: "連帯責任で、50万円の入金が必要です。", emotion: "neutral" },
    { speaker: "kimura", text: "えっ、そんなお金はありません。", emotion: "surprised" },
    {
      speaker: "agent",
      text: "あとで報酬と一緒に返金されます。借り入れの手続きも手伝いますよ。",
      emotion: "relaxed",
    },
    { speaker: "kimura", text: "返ってくるなら……。どうすればいいですか。", emotion: "sad" },
    { speaker: "agent", text: "画面を見ながら案内するので、このアプリを入れてください。", emotion: "neutral" },
    { speaker: "kimura", text: "わかりました。入れてみます。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、偽の副業の詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɲise<t:偽> no<t:の> ɸɯkɯɡʲoː<t:副業> no<t:の> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "稼ぐための仕事なのに、自分がお金を払うのは、おかしな話です。",
      reading:
        "ja /kaseɡɯ<t:稼ぐ> tame<t:ため> no<t:の> ɕiɡoto<t:仕事> nanoɲi<t:なのに> ‖<t:、> dʑibɯɴ<t:自分> ɡa<t:が> okane<t:お金> o<t:を> haɾaɯ<t:払う> no<t:の> wa<t:は> ‖<t:、> okaɕina<t:おかしな> hanaɕi<t:話> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
