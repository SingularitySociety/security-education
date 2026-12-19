import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_YOKOYAMA = "Kamiyama";
const KOTODAMA_UCHIDA = "Shion";

export const over40DrinkingDrama: Drama = {
  courseId: "over40-drinking",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "横山課長（架空の社員）", detail: "歓迎会の日の午後、部下に届いた社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "yokoyama",
      label: "横山課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_YOKOYAMA },
    },
    {
      id: "uchida",
      label: "内田さん（二十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_UCHIDA },
    },
  ],
  lines: [
    { speaker: "yokoyama", text: "今夜の歓迎会、内田さんも来るよね。主役なんだから。", emotion: "happy" },
    {
      speaker: "uchida",
      text: "はい、伺います。ただ、お酒は飲まないので、ウーロン茶にさせてください。",
      emotion: "neutral",
    },
    { speaker: "yokoyama", text: "えっ、なんで？ 体質？ それとも、何か薬でも飲んでるの？", emotion: "surprised" },
    { speaker: "uchida", text: "いえ、その……。理由は、ちょっと。", emotion: "sad" },
    {
      speaker: "yokoyama",
      text: "最初の一杯くらい、付き合いだよ。二次会もあるから、空けといてね。",
      emotion: "happy",
    },
    { speaker: "uchida", text: "……はい。分かりました。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "お酒を飲まない理由を聞き出したり、一杯だけ、と勧めたりすると、断りにくくしてしまうことがあります。",
      reading:
        "ja /osake<t:お酒> o<t:を> nomanai<t:飲まない> ɾijɯː<t:理由> o<t:を> kikidaɕitaɾi<t:聞き出したり> ‖<t:、> ippai<t:一杯> dake<t:だけ> ‖<t:、> to<t:と> sɯsɯmetaɾi<t:勧めたり> sɯɾɯto<t:すると> ‖<t:、> kotowaɾiɲikɯkɯ<t:断りにくく> ɕite<t:して> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "飲むかどうか、二次会に行くかどうかは、本人が決めることです。",
      reading:
        "ja /nomɯ<t:飲む> kadoːka<t:かどうか> ‖<t:、> ɲidʑikai<t:二次会> ɲi<t:に> ikɯ<t:行く> kadoːka<t:かどうか> wa<t:は> ‖<t:、> hoɲɲiɴ<t:本人> ɡa<t:が> kimeɾɯ<t:決める> kotodesɯ<t:ことです。> ↘/",
    },
    {
      text: "飲み会で、お酒を強いない方法を、一緒に見ていきましょう。",
      reading:
        "ja /nomikai<t:飲み会> de<t:で> ‖<t:、> osake<t:お酒> o<t:を> ɕiinai<t:強いない> hoːhoː<t:方法> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> miteikimaɕoː<t:見ていきましょう。> ↘/",
    },
  ],
};
