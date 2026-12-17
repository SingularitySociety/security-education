import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_FUKUDA = "Kyusuke";
const KOTODAMA_ENDO = "Chunta";

export const youthDividedIssuesDrama: Drama = {
  courseId: "youth-divided-issues",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "福田", detail: "文化祭の実行委員どうしのチャット（架空）" },
  actors: [
    {
      id: "fukuda",
      label: "福田さん（高校二年生・実行委員）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_FUKUDA },
    },
    {
      id: "endo",
      label: "遠藤さん（高校二年生・実行委員の会計）",
      avatarUrl: `${AVATARS}/ani`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_ENDO },
    },
  ],
  lines: [
    { speaker: "fukuda", text: "遠藤、文化祭の予算の動画、見た？ すごく分かりやすかった。", emotion: "happy" },
    { speaker: "fukuda", text: "三十万円、全部ステージに使えば、文化祭は全部よくなるって。", emotion: "happy" },
    { speaker: "endo", text: "動画？ 予算は、ステージと出し物と暑さ対策に分ける案だよね。", emotion: "neutral" },
    { speaker: "fukuda", text: "それがだめなんだって。来た人の八割は、ステージしか見ないらしい。", emotion: "relaxed" },
    { speaker: "endo", text: "その八割って、どこで、誰が数えたの？", emotion: "neutral" },
    { speaker: "fukuda", text: "数字が証明してるって、動画で言ってた。", emotion: "relaxed" },
    { speaker: "fukuda", text: "反対する人は分かってない、とも言ってたよ。", emotion: "neutral" },
    { speaker: "endo", text: "私、反対っていうか、暑さ対策も要ると思っただけで。", emotion: "neutral" },
    { speaker: "fukuda", text: "それが分かってないんだよ。テントなんて、なくても平気でしょ。", emotion: "angry" },
    { speaker: "fukuda", text: "遠藤のせいで文化祭がつまらなくなったら、どうするの？", emotion: "angry" },
    { speaker: "endo", text: "……そんな言い方、しなくても。", emotion: "sad" },
    { speaker: "fukuda", text: "明日の委員会で、全部ステージに変えよう。迷ってる時間はないから。", emotion: "neutral" },
    { speaker: "endo", text: "全部ステージなら、テントも飲み水もなくなるってことだよね。", emotion: "neutral" },
    { speaker: "endo", text: "でも、それで困る人は……。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "予算の使い道には、得をする人と、負担をする人がいます。",
      reading:
        "ja /josaɴ<t:予算> no<t:の> tsɯkaimitɕi<t:使い道> ɲi<t:に> wa<t:は> ‖<t:、> tokɯ<t:得> o<t:を> sɯɾɯ<t:する> çito<t:人> to<t:と> ‖<t:、> ɸɯtaɴ<t:負担> o<t:を> sɯɾɯ<t:する> çito<t:人> ɡa<t:が> imasɯ<t:います。> ↘/",
    },
    {
      text: "全部よくなると言い切って、反対する人を責める発信には、注意が必要です。",
      reading:
        "ja /dzembɯ<t:全部> jokɯ<t:よく> naɾɯ<t:なる> to<t:と> iikitte<t:言い切って> ‖<t:、> hantai<t:反対> sɯɾɯ<t:する> çito<t:人> o<t:を> semeɾɯ<t:責める> haɕɕiɴ<t:発信> ɲi<t:に> wa<t:は> ‖<t:、> tɕɯːi<t:注意> ɡa<t:が> çitsɯjoːdesɯ<t:必要です。> ↘/",
    },
    {
      text: "どこで立ち止まれるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> tatɕidomaɾeɾɯ<t:立ち止まれる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
