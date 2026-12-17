import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high young woman's.
const KOTODAMA_KIMURA = "Kitahara";
const KOTODAMA_YAMAGUCHI = "Marlo";

export const youthAccountSellingDrama: Drama = {
  courseId: "youth-account-selling",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "買い取りの担当を名乗る木村", detail: "エスエヌエスでの一対一のチャット" },
  actors: [
    {
      id: "kimura",
      label: "買い取りの担当を名乗る木村",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_KIMURA },
    },
    {
      id: "yamaguchi",
      label: "山口さん（大学一年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_YAMAGUCHI },
    },
  ],
  lines: [
    { speaker: "kimura", text: "投稿を見てくれて、ありがとう。使っていない口座はありますか？", emotion: "happy" },
    { speaker: "yamaguchi", text: "高校のときに作った口座が、一つあります。", emotion: "neutral" },
    { speaker: "kimura", text: "それなら、買い取れますよ。手続きは簡単です。", emotion: "happy" },
    { speaker: "yamaguchi", text: "口座を売るって、大丈夫なんですか？", emotion: "surprised" },
    { speaker: "kimura", text: "使っていない口座だから、誰も困りません。みんなやってますよ。", emotion: "relaxed" },
    { speaker: "kimura", text: "口座を使うための情報も、教えてもらいます。", emotion: "neutral" },
    { speaker: "yamaguchi", text: "その口座、何に使うんですか？", emotion: "neutral" },
    { speaker: "kimura", text: "会社の仕事です。それ以上は、ちょっと説明できないんですよ。", emotion: "neutral" },
    {
      speaker: "kimura",
      text: "スマホも一台、新しく契約して渡してくれたら、さらにお礼を出します。料金はこっちで払います。",
      emotion: "happy",
    },
    { speaker: "yamaguchi", text: "えっ、私の名前で契約するんですか？", emotion: "neutral" },
    { speaker: "kimura", text: "そう、名前を借りるだけ。あとで解約すれば大丈夫だから。", emotion: "relaxed" },
    { speaker: "kimura", text: "このことは、家族にも言わないでね。今日中なら、少し上乗せします。", emotion: "neutral" },
    { speaker: "yamaguchi", text: "教科書代の足しにはなるかも……。", emotion: "relaxed" },
    { speaker: "yamaguchi", text: "でも、本当に渡しちゃっていいのかな……。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "この誘いに乗ると、口座やスマホが、詐欺などの道具にされるおそれがあります。",
      reading:
        "ja /kono<t:この> sasoi<t:誘い> ɲi<t:に> noɾɯ<t:乗る> to<t:と> ‖<t:、> koːdza<t:口座> ja<t:や> sɯmaho<t:スマホ> ɡa<t:が> ‖<t:、> saɡi<t:詐欺> nado<t:など> no<t:の> doːɡɯ<t:道具> ɲi<t:に> saɾeɾɯ<t:される> osoɾe<t:おそれ> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "使い道をはっきり説明せずに、口座を使うための情報や、あなたの名前での契約を求めるのは、危ないサインです。",
      reading:
        "ja /tsɯkaimitɕi<t:使い道> o<t:を> hakkiɾi<t:はっきり> setsɯmeː<t:説明> sedzɯ<t:せず> ɲi<t:に> ‖<t:、> koːdza<t:口座> o<t:を> tsɯkaɯ<t:使う> tameno<t:ための> dʑoːhoː<t:情報> ja<t:や> ‖<t:、> anata<t:あなた> no<t:の> namae<t:名前> de<t:で> no<t:の> keijakɯ<t:契約> o<t:を> motomeɾɯ<t:求める> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
