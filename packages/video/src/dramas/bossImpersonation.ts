import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: the lowest man's voice and a woman's.
const KOTODAMA_FAKE_CEO = "Poporo";
const KOTODAMA_SUZUKI = "Cammy";

export const bossImpersonationDrama: Drama = {
  courseId: "boss-impersonation",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "山田 一郎", detail: "社長を名乗るチャット" },
  actors: [
    {
      id: "fakeCeo",
      label: "社長を名乗る人物",
      avatarUrl: `${AVATARS}/sensei`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_FAKE_CEO },
    },
    {
      id: "suzuki",
      label: "鈴木さん（経理担当）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SUZUKI },
    },
  ],
  lines: [
    { speaker: "fakeCeo", text: "お疲れさま。グループ作成ありがとう。", emotion: "relaxed" },
    { speaker: "suzuki", text: "社長から直接なんて、珍しいな。", emotion: "surprised" },
    { speaker: "fakeCeo", text: "経理の担当はあなたで合っていますか？", emotion: "neutral" },
    { speaker: "suzuki", text: "はい、経理の鈴木です。", emotion: "neutral" },
    { speaker: "fakeCeo", text: "社外秘の案件で、取引先への前払いが必要です。", emotion: "neutral" },
    { speaker: "fakeCeo", text: "本日中に、下記の口座へ振り込んでください。", emotion: "neutral" },
    { speaker: "suzuki", text: "本日中ですか。いつもの承認は……。", emotion: "surprised" },
    { speaker: "fakeCeo", text: "承認はあとで私が回します。今回は急ぎです。", emotion: "angry" },
    { speaker: "fakeCeo", text: "この件は、まだ社内でも内密にお願いします。", emotion: "neutral" },
    { speaker: "suzuki", text: "念のため、お電話で確認させてください。", emotion: "neutral" },
    { speaker: "fakeCeo", text: "会議中で電話には出られません。", emotion: "neutral" },
    { speaker: "fakeCeo", text: "完了したら、振込明細の画像をここに送ってください。", emotion: "neutral" },
    { speaker: "suzuki", text: "社長の指示なら……すぐ手続きします。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、社長になりすました詐欺です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɕatɕoː<t:社長> ɲi<t:に> naɾisɯmaɕita<t:なりすました> saɡi<t:詐欺> desɯ<t:です。> ↘/",
    },
    {
      text: "急ぎ、内密、別の連絡手段がそろったら、まず止まります。",
      reading:
        "ja /isoɡi<t:急ぎ> ‖<t:、> naimitsɯ<t:内密> ‖<t:、> betsɯ<t:別> no<t:の> ɾenɾakɯɕɯdaɴ<t:連絡手段> ɡa<t:が> soɾottaɾa<t:そろったら> ‖<t:、> madzɯ<t:まず> tomaɾimasɯ<t:止まります。> ↘/",
    },
    {
      text: "どこで見抜けるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> minɯkeɾɯ<t:見抜ける> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
