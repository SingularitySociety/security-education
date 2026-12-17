import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voice: "Matilda" (warm woman), for both women.
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low woman's voice and a bright one, far apart in pitch.
const KOTODAMA_COUNSELOR = "Cammy";
const KOTODAMA_OGAWA = "Shion";

export const youthAdultContractsDrama: Drama = {
  courseId: "youth-adult-contracts",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "サロン・サンプル 予約窓口", detail: "無料体験のあとに届いた、お店のアカウント" },
  actors: [
    {
      id: "counselor",
      label: "サロンのカウンセラー",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_COUNSELOR },
    },
    {
      id: "ogawa",
      label: "小川さん（大学一年生）",
      avatarUrl: `${AVATARS}/emma`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_OGAWA },
    },
  ],
  lines: [
    { speaker: "counselor", text: "今日は、無料体験に来てくださって、ありがとうございました！", emotion: "happy" },
    { speaker: "ogawa", text: "こちらこそ。肌がつるつるになって、うれしかったです。", emotion: "happy" },
    { speaker: "counselor", text: "実は、体験に来た方だけの特別プランがあるんです。", emotion: "neutral" },
    { speaker: "counselor", text: "全身の脱毛が通い放題で、今日の契約なら半額の30万円です。", emotion: "happy" },
    { speaker: "ogawa", text: "30万円……。学生なので、そんなに払えないです。", emotion: "surprised" },
    { speaker: "counselor", text: "大丈夫。ローンを組めば、月々たったの5千円ですよ。", emotion: "relaxed" },
    { speaker: "ogawa", text: "月々5千円なら、バイト代で払えるかも。", emotion: "neutral" },
    {
      speaker: "counselor",
      text: "就職の面接までにきれいにしておかないと、印象で損しちゃいますよ。",
      emotion: "neutral",
    },
    { speaker: "ogawa", text: "そうなのかな……。何回払いで、全部でいくらになりますか？", emotion: "neutral" },
    { speaker: "counselor", text: "細かいことは、契約のときにお店で説明しますね。", emotion: "relaxed" },
    { speaker: "ogawa", text: "一度、持ち帰って考えてもいいですか？", emotion: "neutral" },
    { speaker: "counselor", text: "半額は今日までなんです。親に話すと、反対されちゃいますよ。", emotion: "neutral" },
    { speaker: "counselor", text: "もう18歳だから、親の同意はいりません。自分で決めましょう。", emotion: "happy" },
    { speaker: "ogawa", text: "そうですよね……。じゃあ、今日のうちに決めたほうが……。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、高額な契約を、その場で決めさせる勧誘です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> koːɡakɯ<t:高額> na<t:な> keːjakɯ<t:契約> o<t:を> ‖<t:、> sono<t:その> ba<t:場> de<t:で> kimesaseɾɯ<t:決めさせる> kaɴjɯː<t:勧誘> desɯ<t:です。> ↘/",
    },
    {
      text: "総額や回数を答えずに、今日だけと急がせるのは、危ないサインです。",
      reading:
        "ja /soːɡakɯ<t:総額> ja<t:や> kaisɯː<t:回数> o<t:を> kotaedzɯɲi<t:答えずに> ‖<t:、> kʲoː<t:今日> dake<t:だけ> to<t:と> isoɡaseɾɯ<t:急がせる> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで確かめればよいのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> taɕikameɾeba<t:確かめれば> joi<t:よい> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
