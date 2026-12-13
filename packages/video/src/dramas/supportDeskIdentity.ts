import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a man's voice and a woman's.
const KOTODAMA_CALLER = "Kitahara";
const KOTODAMA_NAKAMURA = "Mikko";

export const supportDeskIdentityDrama: Drama = {
  courseId: "support-desk-identity",
  channel: "phone",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "+1 (555) 010-0142", detail: "会員本人を名乗る、サポート窓口への着信" },
  actors: [
    {
      id: "caller",
      label: "会員本人を名乗る男",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "nakamura",
      label: "中村さん（サポート窓口）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_NAKAMURA },
    },
  ],
  lines: [
    { speaker: "nakamura", text: "はい、サンプルサービス、サポート窓口の中村です。", emotion: "neutral" },
    { speaker: "caller", text: "会員の鈴木です。スマホをなくして、ログインできないんです。", emotion: "sad" },
    { speaker: "nakamura", text: "それは、お困りですね。", emotion: "sad" },
    { speaker: "caller", text: "登録の電話番号とメールを、今すぐこの番号に変えてください。", emotion: "neutral" },
    { speaker: "nakamura", text: "変更の前に、ご本人確認をさせてください。", emotion: "neutral" },
    { speaker: "caller", text: "名前も生年月日も住所も言えます。それで十分でしょう？", emotion: "angry" },
    { speaker: "nakamura", text: "決まりで、登録済みの番号に折り返すことになっていて……。", emotion: "sad" },
    { speaker: "caller", text: "そのスマホを、なくしたって言ってるんですよ！", emotion: "angry" },
    { speaker: "caller", text: "今日中に仕事で使うんです。急いでください。", emotion: "angry" },
    { speaker: "nakamura", text: "申し訳ありません……。では、生年月日から伺います。", emotion: "sad" },
    { speaker: "caller", text: "四月一日生まれ、住所はサンプル県です。", emotion: "neutral" },
    { speaker: "nakamura", text: "確認できました。新しい番号に変更しますね。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、会員本人になりすました、乗っ取りの電話です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> kaiiɴ<t:会員> hoɲɲiɴ<t:本人> ɲi<t:に> naɾisɯmaɕita<t:なりすました> ‖<t:、> nottoɾi<t:乗っ取り> no<t:の> deɴwa<t:電話> desɯ<t:です。> ↘/",
    },
    {
      text: "名前や生年月日を知っていても、本人の証拠にはなりません。",
      reading:
        "ja /namae<t:名前> ja<t:や> seːneŋɡappi<t:生年月日> o<t:を> ɕitte<t:知って> itemo<t:いても> ‖<t:、> hoɲɲiɴ<t:本人> no<t:の> ɕoːko<t:証拠> ɲi<t:に> wa<t:は> naɾimaseɴ<t:なりません。> ↘/",
    },
    {
      text: "どう確かめればよいのか、一緒に見ていきましょう。",
      reading:
        "ja /doː<t:どう> taɕikameɾeba<t:確かめれば> joi<t:よい> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
