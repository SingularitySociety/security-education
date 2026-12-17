import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a man's voice and a high young woman's.
const KOTODAMA_SENPAI = "Kyusuke";
const KOTODAMA_MORI = "Chunta";

export const youthMlmDrama: Drama = {
  courseId: "youth-mlm",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "高橋先輩", detail: "サークルの先輩のエスエヌエスのアカウント" },
  actors: [
    {
      id: "senpai",
      label: "サークルの高橋先輩",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SENPAI },
    },
    {
      id: "mori",
      label: "森さん（大学二年生）",
      avatarUrl: `${AVATARS}/ani`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MORI },
    },
  ],
  lines: [
    { speaker: "senpai", text: "久しぶり！ 今度、将来の話をしようよ。会わせたい人がいるんだ。", emotion: "happy" },
    { speaker: "mori", text: "先輩、お久しぶりです。将来の話って、何ですか？", emotion: "neutral" },
    {
      speaker: "senpai",
      text: "実は今、月30万の権利収入があるんだ。働かなくても入ってくるお金だよ。",
      emotion: "happy",
    },
    { speaker: "mori", text: "月30万ですか！ どうやって稼いでいるんですか？", emotion: "surprised" },
    { speaker: "senpai", text: "最初に40万円の商品を買って、会員になるだけ。", emotion: "neutral" },
    { speaker: "mori", text: "40万円なんて、学生には無理ですよ。", emotion: "sad" },
    { speaker: "senpai", text: "学生ローンで借りれば大丈夫。すぐに返せるから。", emotion: "relaxed" },
    { speaker: "senpai", text: "友だちを二人紹介すれば、元が取れる仕組みなんだ。", emotion: "happy" },
    { speaker: "mori", text: "それって、マルチじゃないんですか？", emotion: "surprised" },
    { speaker: "senpai", text: "マルチじゃない、ネットワークビジネス。全然違うから。", emotion: "neutral" },
    { speaker: "senpai", text: "親には、まだ言わないでね。説明が難しいから。", emotion: "neutral" },
    { speaker: "senpai", text: "説明会の席は、今週で締め切り。今日中に返事して。", emotion: "neutral" },
    { speaker: "mori", text: "気になります。でも、どうしよう……。", emotion: "neutral" },
    { speaker: "mori", text: "先輩が言うなら、行っても大丈夫なのかな。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、マルチ商法の勧誘です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> maɾɯtɕi<t:マルチ> ɕoːhoː<t:商法> no<t:の> kaɴjɯː<t:勧誘> desɯ<t:です。> ↘/",
    },
    {
      text: "楽なもうけ話と、借金のすすめが重なったら、危ないサインです。",
      reading:
        "ja /ɾakɯ<t:楽> na<t:な> moːkebanaɕi<t:もうけ話> to<t:と> ‖<t:、> ɕakkiɴ<t:借金> no<t:の> sɯsɯme<t:すすめ> ɡa<t:が> kasanattaɾa<t:重なったら> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
