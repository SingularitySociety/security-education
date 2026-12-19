import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Brian" (deep man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a low man's.
const KOTODAMA_UEDA = "Shion";
const KOTODAMA_ISHIDA = "Kamiyama";

export const over40MentalHealthDrama: Drama = {
  courseId: "over40-mental-health",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "上田さん（架空の社員）", detail: "朝、課長に送った社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "ueda",
      label: "上田さん（三十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_UEDA },
    },
    {
      id: "ishida",
      label: "石田課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_ISHIDA },
    },
  ],
  lines: [
    {
      speaker: "ueda",
      text: "おはようございます。体調がすぐれないので、午前中だけ休ませていただけますか。",
      emotion: "sad",
    },
    { speaker: "ishida", text: "また？ 最近、多いね。夜ふかしでもしてるの？", emotion: "surprised" },
    { speaker: "ueda", text: "いえ……。このところ、夜あまり眠れなくて。", emotion: "sad" },
    { speaker: "ishida", text: "眠れないなんて、気合いが足りないんだよ。", emotion: "angry" },
    {
      speaker: "ishida",
      text: "おれが若いころは、多少つらくても休まなかった。甘えてないで、来られるなら来て。",
      emotion: "neutral",
    },
    { speaker: "ueda", text: "……分かりました。なんとか、行きます。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "気合いが足りない、甘えだ、という言葉は、つらさを打ち明けにくくしてしまうことがあります。",
      reading:
        "ja /kiai<t:気合い> ɡa<t:が> taɾinai<t:足りない> ‖<t:、> amaeda<t:甘えだ> ‖<t:、> to<t:と> iɯ<t:いう> kotoba<t:言葉> wa<t:は> ‖<t:、> tsɯɾasa<t:つらさ> o<t:を> ɯtɕiakeɲikɯkɯ<t:打ち明けにくく> ɕite<t:して> ɕimaɯ<t:しまう> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "いつもと違う様子に気づいたら、責めずに声をかけて、まず話を聞いてみましょう。",
      reading:
        "ja /itsɯmo<t:いつも> to<t:と> tɕiɡaɯ<t:違う> joːsɯ<t:様子> ɲi<t:に> kidzɯitaɾa<t:気づいたら> ‖<t:、> semedzɯ<t:責めず> ɲi<t:に> koe<t:声> o<t:を> kakete<t:かけて> ‖<t:、> madzɯ<t:まず> hanaɕi<t:話> o<t:を> kiite<t:聞いて> mimaɕoː<t:みましょう。> ↘/",
    },
    {
      text: "部下や同僚の心の不調に気づく方法を、一緒に見ていきましょう。",
      reading:
        "ja /bɯka<t:部下> ja<t:や> doːɾʲoː<t:同僚> no<t:の> kokoɾo<t:心> no<t:の> ɸɯtɕoː<t:不調> ɲi<t:に> kidzɯkɯ<t:気づく> hoːhoː<t:方法> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
