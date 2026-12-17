import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high woman's.
const KOTODAMA_SHIMIZU = "Kyusuke";
const KOTODAMA_SAITO = "Shion";

export const youthElectionInfoDrama: Drama = {
  courseId: "youth-election-info",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "清水先輩", detail: "大学生の先輩とのチャット（架空）" },
  actors: [
    {
      id: "shimizu",
      label: "大学生の先輩 清水",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_SHIMIZU },
    },
    {
      id: "saito",
      label: "斎藤さん（高校三年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SAITO },
    },
  ],
  lines: [
    {
      speaker: "shimizu",
      text: "斎藤、久しぶり。今度の市長選挙、俺、ある候補者の応援をしてるんだ。",
      emotion: "happy",
    },
    {
      speaker: "shimizu",
      text: "この候補に投票してほしいっていう投稿、共有してくれない？ 拡散希望ってついてるやつ。",
      emotion: "happy",
    },
    { speaker: "saito", text: "選挙のこと、私、あんまり分からなくて。", emotion: "neutral" },
    { speaker: "shimizu", text: "ボタン押すだけだから。高校生でも、みんなやってるよ。", emotion: "relaxed" },
    { speaker: "saito", text: "でも、私、まだ十七歳ですよ。投票日には十八になるけど。", emotion: "neutral" },
    { speaker: "shimizu", text: "投票できるなら、もう同じでしょ。気にしすぎ。", emotion: "relaxed" },
    { speaker: "shimizu", text: "あと、もう一人の候補が話してる、この短い動画も広めてよ。", emotion: "relaxed" },
    { speaker: "saito", text: "この動画の前後って、どんな話だったんですか？", emotion: "neutral" },
    { speaker: "shimizu", text: "三十秒の切り抜きだけど、これで十分だって。", emotion: "relaxed" },
    {
      speaker: "shimizu",
      text: "この候補に投票してっていうお願いも、クラスのみんなにメールで送っといてよ。",
      emotion: "happy",
    },
    { speaker: "saito", text: "メールで送っても、大丈夫なんですか？", emotion: "neutral" },
    { speaker: "shimizu", text: "手伝ってくれたら、今度ご飯おごるから。", emotion: "happy" },
    { speaker: "shimizu", text: "今日中にお願い。投票日まで、もう時間がないんだ。", emotion: "neutral" },
    { speaker: "saito", text: "先輩の頼みだし、共有くらいなら……。", emotion: "neutral" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "十八歳未満の人は、投票を呼びかける投稿の共有など、選挙運動ができません。",
      reading:
        "ja /dʑɯːhassai<t:十八歳> mimaɴ<t:未満> no<t:の> çito<t:人> wa<t:は> ‖<t:、> toːçoː<t:投票> o<t:を> jobikakeɾɯ<t:呼びかける> toːkoː<t:投稿> no<t:の> kʲoːjɯː<t:共有> nado<t:など> ‖<t:、> seŋkʲo<t:選挙> ɯndoː<t:運動> ɡa<t:が> dekimaseɴ<t:できません。> ↘/",
    },
    {
      text: "一般の有権者は、十八歳以上でも、メールで選挙運動はできません。",
      reading:
        "ja /ippaɴ<t:一般> no<t:の> jɯːkeɴɕa<t:有権者> wa<t:は> ‖<t:、> dʑɯːhassai<t:十八歳> idʑoː<t:以上> demo<t:でも> ‖<t:、> meːɾɯ<t:メール> de<t:で> seŋkʲo<t:選挙> ɯndoː<t:運動> wa<t:は> dekimaseɴ<t:できません。> ↘/",
    },
    {
      text: "広める前に、何を確かめるのか、一緒に見ていきましょう。",
      reading:
        "ja /çiɾomeɾɯ<t:広める> mae<t:前> ɲi<t:に> ‖<t:、> naɲi<t:何> o<t:を> taɕikameɾɯ<t:確かめる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
