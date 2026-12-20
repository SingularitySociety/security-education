import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Liam" (young man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high young woman's voice and a young man's.
const KOTODAMA_UTSUMI = "Chunta";
const KOTODAMA_KOJIMA = "Kyusuke";

export const youthBystanderDrama: Drama = {
  courseId: "youth-bystander",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "内海さん（架空のアカウント）", detail: "部活の先輩からの個別のメッセージ" },
  actors: [
    {
      id: "utsumi",
      label: "部活の先輩の内海さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_UTSUMI },
    },
    {
      id: "kojima",
      label: "小島さん（高校一年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_KOJIMA },
    },
  ],
  lines: [
    { speaker: "utsumi", text: "さっきの部のグループ、見た？ 長尾先輩の言い方、きつかったね。", emotion: "neutral" },
    { speaker: "kojima", text: "……はい。見ました。", emotion: "sad" },
    { speaker: "utsumi", text: "まあ、先輩も悪気はないから。気にしないのがいちばんだよ。", emotion: "relaxed" },
    { speaker: "kojima", text: "……そうですね。", emotion: "sad" },
    {
      speaker: "utsumi",
      text: "明日の練習の前に、私から顧問に話しとくよ。小島の名前は出さないから。",
      emotion: "happy",
    },
    { speaker: "kojima", text: "でも、遅刻した一年って、僕だけです。少し待ってもらえますか。", emotion: "surprised" },
    { speaker: "utsumi", text: "大丈夫だって。次の練習までに、何とかしたいし。", emotion: "happy" },
    { speaker: "kojima", text: "……すみません、どうするか、少し考えさせてください。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "悪気はない、気にしないで、という言葉は、言われた人のつらさを、小さく扱ってしまうことがあります。",
      reading:
        "ja /waɾɯɡi<t:悪気> wa<t:は> nai<t:ない> ‖<t:、> ki<t:気> ɲi<t:に> ɕinaide<t:しないで> ‖<t:、> to<t:と> iɯ<t:いう> kotoba<t:言葉> wa<t:は> ‖<t:、> iwaɾeta<t:言われた> çito<t:人> no<t:の> tsɯɾasa<t:つらさ> o<t:を> ‖<t:、> tɕiːsakɯ<t:小さく> atsɯkatte<t:扱って> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "名前を出さなくても、遅刻した一年生が一人なら、だれのことか分かってしまいます。",
      reading:
        "ja /namae<t:名前> o<t:を> dasanakɯte<t:出さなくて> mo<t:も> ‖<t:、> tɕikokɯ<t:遅刻> ɕita<t:した> itɕineɴseː<t:一年生> ɡa<t:が> çitoɾi<t:一人> naɾa<t:なら> ‖<t:、> daɾe<t:だれ> no<t:の> koto<t:こと> ka<t:か> wakatte<t:分かって> ɕimaimasɯ<t:しまいます。> ↘/",
    },
    {
      text: "本人が少し待ってほしいと言っているのに、本人に代わって話を進めると、追いつめてしまうことがあります。",
      reading:
        "ja /hoɲɲiɴ<t:本人> ɡa<t:が> sɯkoɕi<t:少し> matte<t:待って> hoɕiː<t:ほしい> to<t:と> itte<t:言って> iɾɯ<t:いる> noɲi<t:のに> ‖<t:、> hoɲɲiɴ<t:本人> ɲi<t:に> kawatte<t:代わって> hanaɕi<t:話> o<t:を> sɯsɯmeɾɯ<t:進める> to<t:と> ‖<t:、> oitsɯmete<t:追いつめて> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "見ていた側にできることを、一緒に見ていきましょう。",
      reading:
        "ja /mite<t:見て> ita<t:いた> ɡawa<t:側> ɲi<t:に> dekiɾɯ<t:できる> koto<t:こと> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
