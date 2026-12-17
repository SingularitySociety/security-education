import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_SOTA = "Kyusuke";
const KOTODAMA_KONDO = "Marlo";

export const youthOnlineFlamingDrama: Drama = {
  courseId: "youth-online-flaming",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "バイト仲間のグループ", detail: "友だちのグループチャット（架空）" },
  actors: [
    {
      id: "sota",
      label: "同じバイトの同級生、颯太",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_SOTA },
    },
    {
      id: "kondo",
      label: "近藤さん（高校二年生）",
      avatarUrl: `${AVATARS}/emma`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_KONDO },
    },
  ],
  lines: [
    { speaker: "sota", text: "閉店作業おわった？ 店長、もう帰ったよ。", emotion: "happy" },
    { speaker: "sota", text: "これ撮ってアップしよう。売り物のパンでキャッチボール。", emotion: "happy" },
    { speaker: "kondo", text: "え、それ、明日売るパンじゃないの？", emotion: "surprised" },
    { speaker: "sota", text: "落とさなきゃ平気だって。ちょっとしたネタだよ。", emotion: "relaxed" },
    { speaker: "sota", text: "近藤はスマホで撮るだけでいいから。", emotion: "happy" },
    { speaker: "kondo", text: "制服のまま映るよね。どの店か分かっちゃわない？", emotion: "neutral" },
    { speaker: "sota", text: "仲いい友だちにしか見えない設定で載せるから。", emotion: "relaxed" },
    { speaker: "sota", text: "それに、時間がたったら勝手に消えるやつにする。", emotion: "relaxed" },
    { speaker: "kondo", text: "でも、見た人が保存したら残るよ。", emotion: "neutral" },
    { speaker: "sota", text: "大丈夫、みんなやってるって。絶対、みんな笑うから。", emotion: "happy" },
    { speaker: "sota", text: "近藤は映らないんだから、いいじゃん。撮るだけだよ。", emotion: "neutral" },
    { speaker: "kondo", text: "うーん……。", emotion: "sad" },
    { speaker: "sota", text: "ほら、もう始めるよ。早くカメラ回して。", emotion: "happy" },
    { speaker: "kondo", text: "私が映らないなら……撮るだけなら、いいのかな。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "見せる相手をしぼっても、見た人が保存して、広めることがあります。",
      reading:
        "ja /miseɾɯ<t:見せる> aite<t:相手> o<t:を> ɕibottemo<t:しぼっても> ‖<t:、> mita<t:見た> çito<t:人> ɡa<t:が> hodzoɴ<t:保存> ɕite<t:して> ‖<t:、> çiɾomeɾɯ<t:広める> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "頼まれて撮った人も、事情を知って実行を助ければ、責任を問われることがあります。",
      reading:
        "ja /tanomaɾete<t:頼まれて> totta<t:撮った> çito<t:人> mo<t:も> ‖<t:、> dʑidʑoː<t:事情> o<t:を> ɕitte<t:知って> dʑikkoː<t:実行> o<t:を> tasɯkeɾeba<t:助ければ> ‖<t:、> sekiɲiɴ<t:責任> o<t:を> towaɾeɾɯ<t:問われる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "どこで断れるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> kotowaɾeɾɯ<t:断れる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
