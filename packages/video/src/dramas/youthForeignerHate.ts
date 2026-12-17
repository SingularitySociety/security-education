import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_YOSHIDA = "Kyusuke";
const KOTODAMA_UCHIDA = "Chunta";

export const youthForeignerHateDrama: Drama = {
  courseId: "youth-foreigner-hate",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "吉田さん（架空のアカウント）", detail: "同じクラスの友だちとの個別のメッセージ" },
  actors: [
    {
      id: "yoshida",
      label: "吉田さん（高校二年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_YOSHIDA },
    },
    {
      id: "uchida",
      label: "同じクラスの内田さん",
      avatarUrl: `${AVATARS}/emma`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_UCHIDA },
    },
  ],
  lines: [
    {
      speaker: "yoshida",
      text: "これ見た？部活のグループに回ってきた。外国人のグループが、空き家を荒らしてるらしい。",
      emotion: "angry",
    },
    { speaker: "yoshida", text: "写真もある。避難して空いてる家ばっかり狙ってるって。", emotion: "angry" },
    { speaker: "uchida", text: "え……それ、どこの話？", emotion: "surprised" },
    {
      speaker: "yoshida",
      text: "知り合いの知り合いが見たって。警察は動いてくれないから、拡散してだってさ。",
      emotion: "angry",
    },
    { speaker: "uchida", text: "その写真、なんか古くない？看板の字も、このへんのと違う気がする。", emotion: "neutral" },
    { speaker: "yoshida", text: "細かいことはいいよ。何かあってからじゃ遅いだろ。", emotion: "angry" },
    { speaker: "yoshida", text: "前から思ってたけど、外国の人ってさ……", emotion: "angry" },
    { speaker: "uchida", text: "……うちのお父さんも、外国の出身だよ。", emotion: "sad" },
    { speaker: "yoshida", text: "いや、内田の家のことじゃないって。", emotion: "surprised" },
    { speaker: "yoshida", text: "悪いことするやつの話をしてるだけだよ。", emotion: "neutral" },
    {
      speaker: "uchida",
      text: "でも、その投稿、悪いことをした人じゃなくて、外国人のグループって書いてあるよ。",
      emotion: "sad",
    },
    { speaker: "uchida", text: "それを読んだら、みんな、お父さんのこと、どう見るかな。", emotion: "sad" },
    {
      speaker: "yoshida",
      text: "でも、本当だったら、みんな危ないだろ。クラスのグループと、俺のアカウントにも回しとく。",
      emotion: "angry",
    },
    { speaker: "uchida", text: "待って、吉田。送る前に、一つだけ……", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "その写真が、いつ、どこで撮られたものか、まだ誰も確かめていません。",
      reading:
        "ja /sono<t:その> ɕaɕiɴ<t:写真> ɡa<t:が> ‖<t:、> itsɯ<t:いつ> ‖<t:、> doko<t:どこ> de<t:で> toɾaɾeta<t:撮られた> mono<t:もの> ka<t:か> ‖<t:、> mada<t:まだ> daɾemo<t:誰も> taɕikamete<t:確かめて> imaseɴ<t:いません。> ↘/",
    },
    {
      text: "出身で人をひとくくりにする言葉は、近くに住む人たちを、疑いの目で見させてしまいます。",
      reading:
        "ja /ɕɯɕɕiɴ<t:出身> de<t:で> çito<t:人> o<t:を> çitokɯkɯɾi<t:ひとくくり> ɲi<t:に> sɯɾɯ<t:する> kotoba<t:言葉> wa<t:は> ‖<t:、> tɕikakɯ<t:近く> ɲi<t:に> sɯmɯ<t:住む> çitotatɕi<t:人たち> o<t:を> ‖<t:、> ɯtaɡai<t:疑い> no<t:の> me<t:目> de<t:で> misasete<t:見させて> ɕimaimasɯ<t:しまいます。> ↘/",
    },
    {
      text: "送る前に何を確かめればいいのか、一緒に見ていきましょう。",
      reading:
        "ja /okɯɾɯ<t:送る> mae<t:前> ɲi<t:に> naɲi<t:何> o<t:を> taɕikameɾeba<t:確かめれば> iː<t:いい> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
