import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a man's.
const KOTODAMA_FAKE_EMPLOYEE = "Shion";
const KOTODAMA_TANAKA = "Suginaka";

export const payrollTakeoverDrama: Drama = {
  courseId: "payroll-takeover",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "misaki.sato.0412@freemail.example", detail: "社員を名乗るメール" },
  actors: [
    {
      id: "fakeEmployee",
      label: "社員の佐藤さんを名乗る人物",
      avatarUrl: `${AVATARS}/marilyn`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_FAKE_EMPLOYEE },
    },
    {
      id: "tanaka",
      label: "田中さん（人事・給与担当）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_TANAKA },
    },
  ],
  lines: [
    { speaker: "fakeEmployee", text: "人事部ご担当者様。営業二課の佐藤です。", emotion: "neutral" },
    { speaker: "tanaka", text: "営業二課の佐藤さんか。何だろう。", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "メインの銀行を変えたので、給与の振込先を変えたいです。", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "今月の給与から、新しい口座でお願いできますか。", emotion: "relaxed" },
    { speaker: "tanaka", text: "今月分なら、締め切りが近いな。", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "新しい口座は、下記のとおりです。", emotion: "neutral" },
    { speaker: "tanaka", text: "あれ、会社のアドレスじゃないな……。", emotion: "surprised" },
    { speaker: "fakeEmployee", text: "会社のパソコンが不調で、個人のメールから失礼します。", emotion: "sad" },
    { speaker: "tanaka", text: "念のため、内線で本人に聞いてみようかな。", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "外出と会議が続いていて、電話に出られません。", emotion: "neutral" },
    { speaker: "fakeEmployee", text: "変更が済んだら、このメールにご返信ください。", emotion: "neutral" },
    { speaker: "tanaka", text: "忙しそうだし、このまま変更しておこう。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、社員になりすまして、振込先を変えさせる手口です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɕaiɴ<t:社員> ɲi<t:に> naɾisɯmaɕite<t:なりすまして> ‖<t:、> ɸɯɾikomisaki<t:振込先> o<t:を> kaesaseɾɯ<t:変えさせる> teɡɯtɕi<t:手口> desɯ<t:です。> ↘/",
    },
    {
      text: "メールだけで、口座を変えてはいけません。",
      reading:
        "ja /meːɾɯ<t:メール> dake<t:だけ> de<t:で> ‖<t:、> koːdza<t:口座> o<t:を> kaete<t:変えて> wa<t:は> ikemaseɴ<t:いけません。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
