import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Liam" (young man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a bright woman's voice and a young man's.
const KOTODAMA_MIO = "Shion";
const KOTODAMA_ISHIKAWA = "Kyusuke";

export const youthOnlineGamblingDrama: Drama = {
  courseId: "youth-online-gambling",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "@sample_lucky_mio", detail: "スポーツの予想を発信するSNSのアカウント（架空）" },
  actors: [
    {
      id: "mio",
      label: "試合の予想を発信するミオ",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MIO },
    },
    {
      id: "ishikawa",
      label: "石川さん（大学一年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_ISHIKAWA },
    },
  ],
  lines: [
    { speaker: "mio", text: "コメントありがとう！ 昨日の試合、私は当てて3万円勝ったよ。", emotion: "happy" },
    { speaker: "ishikawa", text: "すごいですね。どこで賭けたんですか？", emotion: "surprised" },
    { speaker: "mio", text: "海外のサイトだよ。向こうの政府の許可があるから、合法なの。", emotion: "relaxed" },
    { speaker: "ishikawa", text: "でも、賭けごとって20歳からじゃないんですか？", emotion: "neutral" },
    { speaker: "mio", text: "それは競馬とかの話。海外のサイトなら関係ないよ。", emotion: "relaxed" },
    { speaker: "mio", text: "今なら私の紹介コードで、入金なしで3万円分のボーナスがもらえるの。", emotion: "happy" },
    { speaker: "ishikawa", text: "お金を入れなくていいなら、損はしないのかな。", emotion: "neutral" },
    { speaker: "mio", text: "負けない必勝法のノートも、プレゼントするね。勝率は8割だよ。", emotion: "happy" },
    { speaker: "ishikawa", text: "勝ったお金は、ちゃんと引き出せるんですか？", emotion: "neutral" },
    { speaker: "mio", text: "もちろん。大学の学費くらい、すぐ稼げるよ。", emotion: "happy" },
    { speaker: "mio", text: "ただ、このボーナスは、今夜の試合が始まるまでなんだ。", emotion: "neutral" },
    { speaker: "ishikawa", text: "今夜の試合なら、僕も見るつもりでした。", emotion: "happy" },
    { speaker: "mio", text: "周りには言わないでね。紹介の枠が減っちゃうから。", emotion: "neutral" },
    { speaker: "ishikawa", text: "無料のボーナスだけなら、試してもいいかな……。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "海外で許可を受けたサイトでも、日本から賭けると、罪に問われることがあります。",
      reading:
        "ja /kaiɡai<t:海外> de<t:で> kʲoka<t:許可> o<t:を> ɯketa<t:受けた> saito<t:サイト> demo<t:でも> ‖<t:、> ɲihoɴ<t:日本> kaɾa<t:から> kakeɾɯ<t:賭ける> to<t:と> ‖<t:、> tsɯmi<t:罪> ɲi<t:に> towaɾeɾɯ<t:問われる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "無料のボーナスや必勝法、今夜まで、という言葉は、引き込むための誘いです。",
      reading:
        "ja /mɯɾʲoː<t:無料> no<t:の> boːnasɯ<t:ボーナス> ja<t:や> çiɕɕoːhoː<t:必勝法> ‖<t:、> koɴja<t:今夜> made<t:まで> ‖<t:、> to<t:と> iɯ<t:いう> kotoba<t:言葉> wa<t:は> ‖<t:、> çikikomɯ<t:引き込む> tame<t:ため> no<t:の> sasoi<t:誘い> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
