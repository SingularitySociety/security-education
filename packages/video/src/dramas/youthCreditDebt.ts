import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a bright woman's.
const KOTODAMA_LENDER = "Kamiyama";
const KOTODAMA_OGAWA = "Shion";

export const youthCreditDebtDrama: Drama = {
  courseId: "youth-credit-debt",
  channel: "message",
  caption: "再現ドラマ（もし連絡してしまったら・架空の話です）",
  caller: { name: "個人の貸し手（架空）", detail: "個人間融資をうたうSNSのアカウント" },
  actors: [
    {
      id: "lender",
      label: "個人の貸し手を名乗る相手",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_LENDER },
    },
    {
      id: "ogawa",
      label: "小川さん（大学二年生）",
      avatarUrl: `${AVATARS}/ani`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_OGAWA },
    },
  ],
  lines: [
    { speaker: "lender", text: "メッセージありがとう。お金、困ってるんだよね？", emotion: "happy" },
    { speaker: "ogawa", text: "後払いとリボの支払いが重なって、今月払えそうになくて……。", emotion: "sad" },
    { speaker: "lender", text: "大丈夫。審査なし、ブラックでもオーケー。今日中に5万円送れるよ。", emotion: "happy" },
    { speaker: "ogawa", text: "本当ですか？ カードの会社には、もう借りられなくて。", emotion: "surprised" },
    { speaker: "lender", text: "個人どうしの貸し借りだから、借金って感じじゃないよ。", emotion: "relaxed" },
    { speaker: "lender", text: "返すのは、1週間後に7万円。それだけ。", emotion: "neutral" },
    { speaker: "ogawa", text: "1週間で、2万円も増えるんですか？", emotion: "surprised" },
    { speaker: "lender", text: "急ぎの人を助けてるんだから、そのくらい普通だよ。", emotion: "neutral" },
    { speaker: "lender", text: "手続きに、学生証の写真を送って。", emotion: "neutral" },
    { speaker: "lender", text: "あと、実家とバイト先の電話番号も教えてね。", emotion: "neutral" },
    { speaker: "ogawa", text: "どうして、家族やバイト先の番号まで要るんですか。", emotion: "neutral" },
    { speaker: "lender", text: "念のためだよ。今日の枠は、あと一人だけ。", emotion: "neutral" },
    { speaker: "ogawa", text: "支払い、明日までなんです……。", emotion: "sad" },
    { speaker: "lender", text: "なら急いで。写真が届いたら、すぐ振り込むよ。", emotion: "happy" },
    { speaker: "ogawa", text: "わかりました。今、学生証の写真を撮りますね。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、個人間融資を名乗る、ヤミ金の誘いです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> kodʑiŋkaɴ<t:個人間> jɯːɕi<t:融資> o<t:を> nanoɾɯ<t:名乗る> ‖<t:、> jamikiɴ<t:ヤミ金> no<t:の> sasoi<t:誘い> desɯ<t:です。> ↘/",
    },
    {
      text: "審査なしで貸し、一週間で何割もの利息を取り、家族の連絡先まで聞くのは、危ないサインです。",
      reading:
        "ja /ɕiɴsa<t:審査> naɕi<t:なし> de<t:で> kaɕi<t:貸し> ‖<t:、> iɕɕɯːkaɴ<t:一週間> de<t:で> naɴwaɾi<t:何割> mo<t:も> no<t:の> ɾisokɯ<t:利息> o<t:を> toɾi<t:取り> ‖<t:、> kadzokɯ<t:家族> no<t:の> ɾenɾakɯsaki<t:連絡先> made<t:まで> kikɯ<t:聞く> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
