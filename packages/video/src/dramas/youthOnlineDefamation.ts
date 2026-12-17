import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_SHO = "Kyusuke";
const KOTODAMA_MURAKAMI = "Chunta";

export const youthOnlineDefamationDrama: Drama = {
  courseId: "youth-online-defamation",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "2年3組の仲良しグループ", detail: "友だちのグループチャット（架空）" },
  actors: [
    {
      id: "sho",
      label: "同級生の翔",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_SHO },
    },
    {
      id: "murakami",
      label: "村上さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MURAKAMI },
    },
  ],
  lines: [
    { speaker: "sho", text: "見てこれ。隣のクラスのあいつ、授業中の寝顔。ウケるでしょ。", emotion: "happy" },
    { speaker: "murakami", text: "え、それ、勝手に撮ったの？", emotion: "surprised" },
    { speaker: "sho", text: "ネタだよ、ネタ。あいつ、いつも偉そうだし。", emotion: "relaxed" },
    { speaker: "sho", text: "誰でも見られる別のアカウントにも載せたら、もう反応が百件来てる。", emotion: "happy" },
    { speaker: "murakami", text: "名前とか、出してないよね？", emotion: "neutral" },
    { speaker: "sho", text: "学校名だけ。見れば、誰だかみんな分かるし。", emotion: "relaxed" },
    { speaker: "sho", text: "村上も、そっちの投稿に何か一言コメントしてよ。", emotion: "happy" },
    { speaker: "murakami", text: "なんて書けばいいの？", emotion: "neutral" },
    { speaker: "sho", text: "キモいとか、ウザいとか。みんな言ってるから平気だって。", emotion: "relaxed" },
    { speaker: "murakami", text: "でも、本人が見たら、傷つくかも。", emotion: "sad" },
    { speaker: "sho", text: "匿名のアカウントだから、誰が書いたかなんて分からないよ。", emotion: "relaxed" },
    { speaker: "sho", text: "書かないなら、村上はノリが悪いって言われるよ。", emotion: "neutral" },
    { speaker: "murakami", text: "みんな書いてるし、一言くらいなら……。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "匿名で書いても、手続きによって、書いた人が分かることがあります。",
      reading:
        "ja /tokɯmeː<t:匿名> de<t:で> kaitemo<t:書いても> ‖<t:、> tetsɯdzɯki<t:手続き> ɲi<t:に> jotte<t:よって> ‖<t:、> kaita<t:書いた> çito<t:人> ɡa<t:が> wakaɾɯ<t:分かる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "みんなが言っていても、書き込みの責任は、書いた本人に問われることがあります。",
      reading:
        "ja /minna<t:みんな> ɡa<t:が> itte<t:言って> itemo<t:いても> ‖<t:、> kakikomi<t:書き込み> no<t:の> sekiɲiɴ<t:責任> wa<t:は> ‖<t:、> kaita<t:書いた> hoɲɲiɴ<t:本人> ɲi<t:に> towaɾeɾɯ<t:問われる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "どこで止まれるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> tomaɾeɾɯ<t:止まれる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
