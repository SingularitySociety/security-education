import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_GOTO = "Kamiyama";
const KOTODAMA_NAKAYAMA = "Shion";

export const over40HealthClaimsDrama: Drama = {
  courseId: "over40-health-claims",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "後藤部長（架空の社員）", detail: "部下に届いた、社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "goto",
      label: "後藤部長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_GOTO },
    },
    {
      id: "nakayama",
      label: "中山さん（四十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NAKAYAMA },
    },
  ],
  lines: [
    {
      speaker: "goto",
      text: "中山さん、血圧の薬、やめたんだよ。このサプリだけで下がるって、広告で見てね。",
      emotion: "happy",
    },
    {
      speaker: "goto",
      text: "医者は薬を出したいから、教えてくれないんだって。体験談も、たくさん載ってたよ。",
      emotion: "relaxed",
    },
    {
      speaker: "nakayama",
      text: "えっ、お薬を、ご自分の判断でやめたんですか。お医者さんには、相談されましたか。",
      emotion: "surprised",
    },
    {
      speaker: "goto",
      text: "通院も、もうやめたよ。中山さんも、最近、健康診断の数字が気になるって言ってたよね。",
      emotion: "neutral",
    },
    { speaker: "goto", text: "初回は五百円だから、リンクを送っておくね。来週、感想を聞かせてよ。", emotion: "happy" },
    { speaker: "nakayama", text: "あの、ええと……。少し、考えてみます。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "治療中の薬を、自分の判断でやめると、病気が悪くなるおそれがあります。",
      reading:
        "ja /tɕiɾʲoːtɕɯː<t:治療中> no<t:の> kɯsɯɾi<t:薬> o<t:を> ‖<t:、> dʑibɯɴ<t:自分> no<t:の> handaɴ<t:判断> de<t:で> jameɾɯto<t:やめると> ‖<t:、> bʲoːki<t:病気> ɡa<t:が> waɾɯkɯnaɾɯ<t:悪くなる> osoɾe<t:おそれ> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "上の立場から勧めると、部下は、断りにくいこともあります。",
      reading:
        "ja /ɯe<t:上> no<t:の> tatɕiba<t:立場> kaɾa<t:から> sɯsɯmeɾɯto<t:勧めると> ‖<t:、> bɯka<t:部下> wa<t:は> ‖<t:、> kotowaɾiɲikɯi<t:断りにくい> koto<t:こと> mo<t:も> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "健康の情報や広告を、どう確かめるか、一緒に見ていきましょう。",
      reading:
        "ja /keŋkoː<t:健康> no<t:の> dʑoːhoː<t:情報> ja<t:や> koːkokɯ<t:広告> o<t:を> ‖<t:、> doː<t:どう> taɕikameɾɯ<t:確かめる> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
