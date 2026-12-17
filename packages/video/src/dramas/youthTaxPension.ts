import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_INOUE = "Suginaka";
const KOTODAMA_SASAKI = "Shion";

export const youthTaxPensionDrama: Drama = {
  courseId: "youth-tax-pension",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "井上先輩（架空）", detail: "サークルの先輩のアカウント" },
  actors: [
    {
      id: "inoue",
      label: "サークルの井上先輩",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_INOUE },
    },
    {
      id: "sasaki",
      label: "佐々木さん（大学二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SASAKI },
    },
  ],
  lines: [
    { speaker: "inoue", text: "佐々木、二十歳おめでとう！ 年金の封筒、もう届いた？", emotion: "happy" },
    { speaker: "sasaki", text: "届きました。まだ開けてないんですけど、どうしようかと思って。", emotion: "neutral" },
    { speaker: "inoue", text: "あれは放っておけばいいよ。払うだけ損だから。", emotion: "relaxed" },
    { speaker: "sasaki", text: "放っておいて、本当に大丈夫なんですか？", emotion: "surprised" },
    { speaker: "inoue", text: "大丈夫。俺らが年を取る頃には、どうせもらえないって。", emotion: "relaxed" },
    { speaker: "inoue", text: "うちのサークル、払ってるやつなんていないよ。", emotion: "neutral" },
    { speaker: "sasaki", text: "毎月一万七千円以上って聞いて、正直きついです。", emotion: "sad" },
    { speaker: "inoue", text: "だろ？ その分、バイト代は自分のために使いな。", emotion: "happy" },
    { speaker: "inoue", text: "あと、年収が百三万を超えたら、親の扶養から外れて大変だよ。", emotion: "neutral" },
    { speaker: "sasaki", text: "えっ、今年はもう、百万円近くあるかも……。", emotion: "surprised" },
    { speaker: "inoue", text: "じゃあ、年末のシフトは全部断りな。それが常識。", emotion: "neutral" },
    { speaker: "inoue", text: "親に言うと面倒だから、自分で決めちゃえばいいよ。", emotion: "relaxed" },
    { speaker: "sasaki", text: "封筒は開けずにしまって、シフトも断ろうかな……。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、古い金額と、条件を省いた言い切りです。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> ɸɯɾɯi<t:古い> kiŋɡakɯ<t:金額> to<t:と> ‖<t:、> dʑoːkeɴ<t:条件> o<t:を> habɯita<t:省いた> iikiɾi<t:言い切り> desɯ<t:です。> ↘/",
    },
    {
      text: "年金は放っておかないでください。",
      reading: "ja /neŋkiɴ<t:年金> wa<t:は> hoːtte<t:放って> okanaide<t:おかないで> kɯdasai<t:ください。> ↘/",
    },
    {
      text: "払えないときは、申請できる制度があります。",
      reading:
        "ja /haɾaenai<t:払えない> toki<t:とき> wa<t:は> ‖<t:、> ɕiɴseː<t:申請> dekiɾɯ<t:できる> seːdo<t:制度> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "どこで確かめればよいのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> taɕikameɾeba<t:確かめれば> joi<t:よい> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
