import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voice: "Matilda" (warm woman), for both women.
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low woman's voice and a high young one.
const KOTODAMA_STAFF = "Cammy";
const KOTODAMA_IKEDA = "Marlo";

export const youthBeautyAdsDrama: Drama = {
  courseId: "youth-beauty-ads",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "サロン・エグザンプル 相談窓口", detail: "エスエヌエスの広告から開いた、お店のチャット" },
  actors: [
    {
      id: "staff",
      label: "サロンの窓口担当",
      avatarUrl: `${AVATARS}/marilyn`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_STAFF },
    },
    {
      id: "ikeda",
      label: "池田さん（高校三年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_IKEDA },
    },
  ],
  lines: [
    {
      speaker: "staff",
      text: "広告を見てくださって、ありがとうございます！全身脱毛の相談窓口です。",
      emotion: "happy",
    },
    { speaker: "ikeda", text: "初回0円って、本当に無料なんですか？", emotion: "neutral" },
    {
      speaker: "staff",
      text: "はい。体験は無料です。そのあとは、12か月の通い放題コースをご案内しています。",
      emotion: "happy",
    },
    { speaker: "ikeda", text: "そのコースは、全部でいくらですか？", emotion: "neutral" },
    {
      speaker: "staff",
      text: "全部で18万円です。今月は、追加料金なしで通える期間もついていますよ。",
      emotion: "happy",
    },
    {
      speaker: "ikeda",
      text: "追加料金なしって、お金がかかるのは、最初の何回かだけなんですか？",
      emotion: "surprised",
    },
    {
      speaker: "staff",
      text: "細かい回数は、あとでご説明しますね。同じ年の子は、みんなもう始めてますよ。",
      emotion: "neutral",
    },
    { speaker: "ikeda", text: "途中でやめたくなったら、どうなりますか？", emotion: "neutral" },
    { speaker: "staff", text: "やめる人なんていないので、大丈夫です。お肌も一生つるつるですよ。", emotion: "relaxed" },
    { speaker: "ikeda", text: "一生、ですか？ 親に聞かないといけないかも。", emotion: "neutral" },
    { speaker: "staff", text: "保護者の同意は、画面でチェックするだけで大丈夫ですよ。", emotion: "relaxed" },
    {
      speaker: "staff",
      text: "今日なら、追加料金なしで通える期間をつけられます。あと一人なんです。",
      emotion: "neutral",
    },
    { speaker: "ikeda", text: "あと一人……。じゃあ、今のうちに申し込んだほうがいいのかな。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、今日だけ、みんなやってる、と言って、急いで契約させる勧誘です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> kʲoː<t:今日> dake<t:だけ> ‖<t:、> minna<t:みんな> jatteɾɯ<t:やってる> ‖<t:、> to<t:と> itte<t:言って> ‖<t:、> isoide<t:急いで> keːjakɯ<t:契約> saseɾɯ<t:させる> kaɴjɯː<t:勧誘> desɯ<t:です。> ↘/",
    },
    {
      text: "途中でやめるときの条件に答えず、保護者の同意を軽く扱うのは、危ないサインです。",
      reading:
        "ja /totɕɯː<t:途中> de<t:で> jameɾɯ<t:やめる> toki<t:とき> no<t:の> dʑoːkeɴ<t:条件> ɲi<t:に> kotaedzɯ<t:答えず> ‖<t:、> hoɡoɕa<t:保護者> no<t:の> doːi<t:同意> o<t:を> kaɾɯkɯ<t:軽く> atsɯkaɯ<t:扱う> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "申し込む前に何を確かめるのか、一緒に見ていきましょう。",
      reading:
        "ja /moːɕikomɯ<t:申し込む> mae<t:前> ɲi<t:に> naɲi<t:何> o<t:を> taɕikameɾɯ<t:確かめる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
