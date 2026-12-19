import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_SHIOMI = "Kyusuke";
const KOTODAMA_MAKITA = "Chunta";

export const youthGenderRolesDrama: Drama = {
  courseId: "youth-gender-roles",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "2年4組 文化祭の連絡", detail: "クラスのグループチャット（架空）" },
  actors: [
    {
      id: "shiomi",
      label: "文化祭の実行委員の汐見",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_SHIOMI },
    },
    {
      id: "makita",
      label: "蒔田さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MAKITA },
    },
  ],
  lines: [
    {
      speaker: "shiomi",
      text: "文化祭の係、決めておいたよ。大道具と机運びは男子、飾りつけと受付は女子ね。",
      emotion: "happy",
    },
    { speaker: "makita", text: "え、もう決まったの？ みんなの希望は聞かないの？", emotion: "surprised" },
    { speaker: "shiomi", text: "毎年このやり方だし、そのほうが早いでしょ。", emotion: "relaxed" },
    { speaker: "makita", text: "私、大道具をやりたかったんだ。のこぎりを使うの、けっこう得意で。", emotion: "neutral" },
    { speaker: "shiomi", text: "いやいや、大道具は力仕事だから。女子にはきついって。", emotion: "relaxed" },
    {
      speaker: "shiomi",
      text: "蒔田さんは字がきれいだし、女子なんだから、看板の飾りつけのほうが向いてるよ。",
      emotion: "happy",
    },
    { speaker: "makita", text: "字がきれいなのは、女子だからじゃないと思うけど。", emotion: "neutral" },
    { speaker: "shiomi", text: "気を使って言ってるんだよ。けがでもしたら困るし。", emotion: "neutral" },
    {
      speaker: "shiomi",
      text: "辻堂も衣装をやりたいって言ってたけど、男子なんだから、大道具に入れといた。",
      emotion: "relaxed",
    },
    { speaker: "makita", text: "辻堂くんにも、聞いてみたほうがいいんじゃない？", emotion: "neutral" },
    { speaker: "shiomi", text: "今さら変えたら、みんなが混乱するって。もう表に書いちゃったし。", emotion: "neutral" },
    { speaker: "makita", text: "そっか。じゃあ、私は飾りつけでいいや。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "気を使ったつもりでも、性別だけで、役割を決めつけてしまうことがあります。",
      reading:
        "ja /ki<t:気> o<t:を> tsɯkatta<t:使った> tsɯmoɾi<t:つもり> demo<t:でも> ‖<t:、> seːbetsɯ<t:性別> dake<t:だけ> de<t:で> ‖<t:、> jakɯwaɾi<t:役割> o<t:を> kimetsɯkete<t:決めつけて> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "係は、性別ではなく、一人ひとりの希望と得意を聞いて、決められます。",
      reading:
        "ja /kakaɾi<t:係> wa<t:は> ‖<t:、> seːbetsɯ<t:性別> de<t:で> wa<t:は> nakɯ<t:なく> ‖<t:、> çitoɾiçitoɾi<t:一人ひとり> no<t:の> kiboː<t:希望> to<t:と> tokɯi<t:得意> o<t:を> kiite<t:聞いて> ‖<t:、> kimeɾaɾemasɯ<t:決められます。> ↘/",
    },
    {
      text: "どう言いかえればよいのか、一緒に見ていきましょう。",
      reading:
        "ja /doː<t:どう> iikaeɾeba<t:言いかえれば> joi<t:よい> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
