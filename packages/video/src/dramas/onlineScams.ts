import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a bright woman's voice and a very low man's.
const KOTODAMA_MISAKI = "Shion";
const KOTODAMA_YAMAMOTO = "Poporo";

export const onlineScamsDrama: Drama = {
  courseId: "online-scams",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "投資アシスタント 美咲", detail: "SNSの広告から友だち追加した相手" },
  actors: [
    {
      id: "misaki",
      label: "アシスタントを名乗る美咲",
      avatarUrl: `${AVATARS}/ani`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MISAKI },
    },
    {
      id: "yamamoto",
      label: "山本さん",
      avatarUrl: `${AVATARS}/ken`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_YAMAMOTO },
    },
  ],
  lines: [
    { speaker: "misaki", text: "ご登録ありがとうございます。アシスタントの美咲です。", emotion: "happy" },
    { speaker: "misaki", text: "先生の無料講座のご案内です。もうけ方を、無料でお教えします。", emotion: "happy" },
    { speaker: "yamamoto", text: "広告に出ていた、あの先生の講座ですか。", emotion: "neutral" },
    { speaker: "misaki", text: "はい。今だけ、参加者限定の投資グループにご招待できます。", emotion: "neutral" },
    { speaker: "yamamoto", text: "本当に、もうかるんですか？", emotion: "surprised" },
    { speaker: "misaki", text: "先生の銘柄は、勝率九割以上。元本も保証します。", emotion: "relaxed" },
    { speaker: "yamamoto", text: "元本保証なら、損はしないんですね。", emotion: "happy" },
    { speaker: "misaki", text: "グループの皆さんは、毎月しっかり利益を出していますよ。", emotion: "happy" },
    { speaker: "misaki", text: "参加には、専用アプリへの登録と、最初の入金が必要です。", emotion: "neutral" },
    { speaker: "yamamoto", text: "いくらから始められますか。", emotion: "neutral" },
    { speaker: "misaki", text: "十万円からです。枠が少ないので、今日中にお願いします。", emotion: "neutral" },
    { speaker: "yamamoto", text: "今日中ですか。じゃあ、振込の準備をします。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、チャットアプリに誘う投資詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> tɕatto<t:チャット> apɯɾi<t:アプリ> ɲi<t:に> sasoɯ<t:誘う> toːɕi<t:投資> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "元本を保証するという投資の誘いは、詐欺のサインです。",
      reading:
        "ja /ɡampoɴ<t:元本> o<t:を> hoɕoː<t:保証> sɯɾɯ<t:する> toiɯ<t:という> toːɕi<t:投資> no<t:の> sasoi<t:誘い> wa<t:は> ‖<t:、> saɡi<t:詐欺> no<t:の> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
