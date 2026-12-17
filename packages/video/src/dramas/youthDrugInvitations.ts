import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high young woman's.
const KOTODAMA_SENPAI = "Suginaka";
const KOTODAMA_MATSUMOTO = "Marlo";

export const youthDrugInvitationsDrama: Drama = {
  courseId: "youth-drug-invitations",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "サークルの先輩", detail: "エスエヌエスのダイレクトメッセージ" },
  actors: [
    {
      id: "senpai",
      label: "サークルの先輩",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SENPAI },
    },
    {
      id: "matsumoto",
      label: "松本さん（大学一年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MATSUMOTO },
    },
  ],
  lines: [
    { speaker: "senpai", text: "松本さん、今週末、うちに何人か集まるんだけど、来ない？", emotion: "happy" },
    { speaker: "matsumoto", text: "週末ですか？ 何をするんですか？", emotion: "neutral" },
    { speaker: "senpai", text: "ちょっとリラックスできるもの、用意してあるんだ。", emotion: "relaxed" },
    { speaker: "matsumoto", text: "リラックスできるもの？ お酒ですか？", emotion: "neutral" },
    { speaker: "senpai", text: "ううん、大麻。海外だと合法だし、お酒より体に悪くないって。", emotion: "relaxed" },
    { speaker: "matsumoto", text: "え、大麻ですか？ それって、捕まりますよね。", emotion: "surprised" },
    { speaker: "senpai", text: "大丈夫だって。サークルのみんなやってるし、誰にもばれてないよ。", emotion: "neutral" },
    { speaker: "senpai", text: "最初は一回だけ、試すだけでいいから。", emotion: "happy" },
    { speaker: "matsumoto", text: "でも、ちょっと怖いです。", emotion: "sad" },
    { speaker: "senpai", text: "怖がりすぎ。来ないと、サークルで浮いちゃうよ？", emotion: "neutral" },
    { speaker: "senpai", text: "気に入ったら、友だちに分けてあげれば、お金にもなるし。", emotion: "happy" },
    { speaker: "matsumoto", text: "分けるって、売るってことですか？", emotion: "surprised" },
    { speaker: "senpai", text: "ちょっと手伝うだけ。このことは、まだ誰にも内緒ね。", emotion: "neutral" },
    { speaker: "matsumoto", text: "みんなやってるなら……。週末、行ってみようかな……。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、大麻を勧めて、仲間に引き込もうとする誘いです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> taima<t:大麻> o<t:を> sɯsɯmete<t:勧めて> ‖<t:、> nakama<t:仲間> ɲi<t:に> çikikomoː<t:引き込もう> to<t:と> sɯɾɯ<t:する> sasoi<t:誘い> desɯ<t:です。> ↘/",
    },
    {
      text: "合法だ、みんなやっている、という言葉は、断りにくくするための決まり文句です。",
      reading:
        "ja /ɡoːhoː<t:合法> da<t:だ> ‖<t:、> minna<t:みんな> jatte<t:やって> iɾɯ<t:いる> ‖<t:、> to<t:と> iɯ<t:いう> kotoba<t:言葉> wa<t:は> ‖<t:、> kotowaɾi<t:断り> ɲikɯkɯ<t:にくく> sɯɾɯ<t:する> tame<t:ため> no<t:の> kimaɾimoŋkɯ<t:決まり文句> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
