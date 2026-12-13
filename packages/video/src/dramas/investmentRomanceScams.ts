import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low woman's voice and an older man's.
const KOTODAMA_YUKI = "Cammy";
const KOTODAMA_NAKAMURA = "President";

export const investmentRomanceScamsDrama: Drama = {
  courseId: "investment-romance-scams",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "+1 (555) 010-0147", detail: "人違いのメッセージから知り合った相手" },
  actors: [
    {
      id: "yuki",
      label: "ユウキと名乗る相手",
      avatarUrl: `${AVATARS}/marilyn`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_YUKI },
    },
    {
      id: "nakamura",
      label: "中村さん",
      avatarUrl: `${AVATARS}/sensei`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_NAKAMURA },
    },
  ],
  lines: [
    { speaker: "yuki", text: "佐藤さん、明日の打ち合わせは駅前のカフェで大丈夫ですか？", emotion: "neutral" },
    { speaker: "nakamura", text: "あの、人違いですよ。私は中村といいます。", emotion: "neutral" },
    { speaker: "yuki", text: "失礼しました！ でも、これも何かのご縁ですね。", emotion: "happy" },
    { speaker: "yuki", text: "よければ、チャットアプリでお話ししませんか？", emotion: "relaxed" },
    { speaker: "nakamura", text: "まあ、少しくらいなら。", emotion: "relaxed" },
    { speaker: "yuki", text: "中村さんと毎日お話しできて、本当に楽しいです。", emotion: "happy" },
    { speaker: "nakamura", text: "私もですよ。ユウキさんと話すと、元気が出ます。", emotion: "happy" },
    { speaker: "yuki", text: "前におすすめした投資、画面で増えていますよね？", emotion: "neutral" },
    { speaker: "nakamura", text: "ええ、驚くほど増えています。", emotion: "happy" },
    { speaker: "yuki", text: "実は投資のことで、中村さんにしか頼めないお願いがあるの。", emotion: "sad" },
    {
      speaker: "yuki",
      text: "取引先から中村さんの口座にお金が届くので、この口座へ送ってほしいの。",
      emotion: "neutral",
    },
    { speaker: "nakamura", text: "知らない人のお金を、私の口座で？", emotion: "surprised" },
    { speaker: "yuki", text: "お礼に一割はもらって。銀行には、個人的な送金って言えば大丈夫。", emotion: "relaxed" },
    { speaker: "yuki", text: "このことは、誰にも言わないでね。", emotion: "neutral" },
    { speaker: "nakamura", text: "ユウキさんの頼みなら……。やってみます。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、投資やロマンスを口実にした詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> toːɕi<t:投資> ja<t:や> ɾomaɴsɯ<t:ロマンス> o<t:を> koːdʑitsɯ<t:口実> ɲi<t:に> ɕita<t:した> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "知らない人のお金を、自分の口座で送ると、詐欺の手伝いになってしまいます。",
      reading:
        "ja /ɕiɾanai<t:知らない> çito<t:人> no<t:の> okane<t:お金> o<t:を> ‖<t:、> dʑibɯɴ<t:自分> no<t:の> koːdza<t:口座> de<t:で> okɯɾɯ<t:送る> to<t:と> ‖<t:、> saɡi<t:詐欺> no<t:の> tetsɯdai<t:手伝い> ɲi<t:に> natte<t:なって> ɕimaimasɯ<t:しまいます。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
