import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Liam" (young man).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a young man's.
const KOTODAMA_SASAKI = "Kamiyama";
const KOTODAMA_AOKI = "Kyusuke";

export const over40SogiDrama: Drama = {
  courseId: "over40-sogi",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "佐々木課長（架空の社員）", detail: "飲み会の帰りに後輩へ送った、個別のメッセージ" },
  actors: [
    {
      id: "sasaki",
      label: "佐々木課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_SASAKI },
    },
    {
      id: "aoki",
      label: "青木さん（二十代）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_AOKI },
    },
  ],
  lines: [
    { speaker: "sasaki", text: "今日はおつかれ。青木くん、今日も盛り上げてくれたね。", emotion: "happy" },
    { speaker: "aoki", text: "おつかれさまでした。", emotion: "neutral" },
    { speaker: "sasaki", text: "ところで、彼女いないの？ しぐさも、ちょっとおねえっぽいよね。", emotion: "happy" },
    { speaker: "aoki", text: "……はは、そうですかね。", emotion: "sad" },
    { speaker: "sasaki", text: "もしかして、そっち系なの？ なんてね。", emotion: "relaxed" },
    { speaker: "aoki", text: "……いえ、その……。", emotion: "sad" },
    { speaker: "sasaki", text: "冗談だって。次の飲み会も、よろしく頼むよ。", emotion: "happy" },
    { speaker: "aoki", text: "……はい。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "しぐさや話し方だけで、その人の性的指向や性自認は分かりません。",
      reading:
        "ja /ɕiɡɯsa<t:しぐさ> ja<t:や> hanaɕikata<t:話し方> dake<t:だけ> de<t:で> ‖<t:、> sono<t:その> çito<t:人> no<t:の> seːteki<t:性的> ɕikoː<t:指向> ja<t:や> seːdʑiɲiɴ<t:性自認> wa<t:は> wakaɾimaseɴ<t:分かりません。> ↘/",
    },
    {
      text: "性のあり方を笑いのネタにすると、言われた人も、そばで聞いている人も、深く傷つくことがあります。",
      reading:
        "ja /seː<t:性> no<t:の> aɾikata<t:あり方> o<t:を> waɾai<t:笑い> no<t:の> neta<t:ネタ> ɲi<t:に> sɯɾɯ<t:する> to<t:と> ‖<t:、> iwaɾeta<t:言われた> çito<t:人> mo<t:も> ‖<t:、> soba<t:そば> de<t:で> kiite<t:聞いて> iɾɯ<t:いる> çito<t:人> mo<t:も> ‖<t:、> ɸɯkakɯ<t:深く> kidzɯtsɯkɯ<t:傷つく> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "からかいのネタにしない言葉づかいを、一緒に見ていきましょう。",
      reading:
        "ja /kaɾakai<t:からかい> no<t:の> neta<t:ネタ> ɲi<t:に> ɕinai<t:しない> kotobadzɯkai<t:言葉づかい> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
