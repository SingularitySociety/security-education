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
  caller: { name: "買い取りの担当を名乗る木村", detail: "エスエヌエスのダイレクトメッセージ" },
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
    { speaker: "kimura", text: "それ、3万円で買い取ります。キャッシュカードを郵送するだけです。", emotion: "happy" },
    { speaker: "yamaguchi", text: "口座を売るって、大丈夫なんですか？", emotion: "surprised" },
    { speaker: "kimura", text: "使っていない口座だから、誰も困りません。みんなやってますよ。", emotion: "relaxed" },
    { speaker: "kimura", text: "暗証番号も、紙に書いて一緒に入れてください。", emotion: "neutral" },
    { speaker: "yamaguchi", text: "その口座、何に使うんですか？", emotion: "neutral" },
    { speaker: "kimura", text: "会社のお金を分けて管理するためです。詳しくは言えないけど。", emotion: "neutral" },
    {
      speaker: "kimura",
      text: "スマホも一台、新しく契約して渡してくれたら、あと2万円。料金はこっちで払います。",
      emotion: "happy",
    },
    { speaker: "yamaguchi", text: "契約するのは、私の名前で、ですよね？", emotion: "neutral" },
    { speaker: "kimura", text: "そう、名前を借りるだけ。1か月たったら解約していいから。", emotion: "relaxed" },
    { speaker: "kimura", text: "このことは、家族にも言わないでね。今日中なら、少し上乗せします。", emotion: "neutral" },
    { speaker: "yamaguchi", text: "5万円あれば、教科書代になるかも……。", emotion: "relaxed" },
    { speaker: "yamaguchi", text: "じゃあ、カードを封筒に入れて……。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、口座やスマホを、詐欺などの道具として集める誘いです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> koːdza<t:口座> ja<t:や> sɯmaho<t:スマホ> o<t:を> ‖<t:、> saɡi<t:詐欺> nado<t:など> no<t:の> doːɡɯ<t:道具> to<t:と> ɕite<t:して> atsɯmeɾɯ<t:集める> sasoi<t:誘い> desɯ<t:です。> ↘/",
    },
    {
      text: "使い道を言わずに、カードや暗証番号、あなたの名前での契約を求めるのは、危ないサインです。",
      reading:
        "ja /tsɯkaimitɕi<t:使い道> o<t:を> iwadzɯɲi<t:言わずに> ‖<t:、> kaːdo<t:カード> ja<t:や> aɴɕoːbaŋɡoː<t:暗証番号> ‖<t:、> anata<t:あなた> no<t:の> namae<t:名前> de<t:で> no<t:の> keijakɯ<t:契約> o<t:を> motomeɾɯ<t:求める> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
