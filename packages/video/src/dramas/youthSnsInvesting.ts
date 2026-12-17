import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high young woman's.
const KOTODAMA_INFLUENCER = "Kitahara";
const KOTODAMA_NISHIMURA = "Marlo";

export const youthSnsInvestingDrama: Drama = {
  courseId: "youth-sns-investing",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "@sample_fx_riku", detail: "投資で稼いでいると発信するSNSのアカウント（架空）" },
  actors: [
    {
      id: "influencer",
      label: "投資で稼ぐと発信するリク",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_INFLUENCER },
    },
    {
      id: "nishimura",
      label: "西村さん（大学一年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NISHIMURA },
    },
  ],
  lines: [
    {
      speaker: "influencer",
      text: "いいね、ありがとう！ 僕も大学生のとき、スマホだけで始めたんだ。",
      emotion: "happy",
    },
    { speaker: "nishimura", text: "いつも投稿を見ています。本当に月収80万なんですか？", emotion: "surprised" },
    {
      speaker: "influencer",
      text: "本当だよ。毎日の利益報告は、無料のグループチャットで見られるよ。",
      emotion: "happy",
    },
    { speaker: "nishimura", text: "すごいです。でも、投資って損をすることもありますよね。", emotion: "neutral" },
    {
      speaker: "influencer",
      text: "塾では、プロが値動きを分析して、毎日、売り買いの合図を送るよ。勝率は9割。",
      emotion: "relaxed",
    },
    { speaker: "influencer", text: "このやり方なら、毎月必ずプラスになるから安心して。", emotion: "happy" },
    { speaker: "nishimura", text: "始めるには、いくらかかるんですか？", emotion: "neutral" },
    { speaker: "influencer", text: "塾と自動売買ツールのセットで48万円。今月は、あと3枠だけ。", emotion: "neutral" },
    { speaker: "nishimura", text: "48万円なんて、持っていないです。", emotion: "sad" },
    {
      speaker: "influencer",
      text: "カードの分割か学生ローンで払えば大丈夫。1か月で取り返せるよ。",
      emotion: "relaxed",
    },
    { speaker: "influencer", text: "友だちを紹介すれば、1人につき5万円もらえるしね。", emotion: "happy" },
    { speaker: "nishimura", text: "その塾の会社は、金融庁に登録しているんですか？", emotion: "neutral" },
    { speaker: "influencer", text: "うちは登録してないよ。あれは大手のためのものだから。", emotion: "neutral" },
    { speaker: "influencer", text: "親には言わないほうがいい。反対されて、チャンスを逃すから。", emotion: "neutral" },
    { speaker: "nishimura", text: "枠がなくなる前に、申し込んだほうがいいのかな……。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、登録のない業者による、もうけ話の勧誘です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> toːɾokɯ<t:登録> no<t:の> nai<t:ない> ɡʲoːɕa<t:業者> ɲijoɾɯ<t:による> ‖<t:、> moːkebanaɕi<t:もうけ話> no<t:の> kaɴjɯː<t:勧誘> desɯ<t:です。> ↘/",
    },
    {
      text: "必ずもうかると言い切り、借金をすすめて急がせるのは、危ないサインです。",
      reading:
        "ja /kanaɾadzɯ<t:必ず> moːkaɾɯ<t:もうかる> to<t:と> iikiɾi<t:言い切り> ‖<t:、> ɕakkiɴ<t:借金> o<t:を> sɯsɯmete<t:すすめて> isoɡaseɾɯ<t:急がせる> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
