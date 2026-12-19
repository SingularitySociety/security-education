import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_YAMADA = "Kamiyama";
const KOTODAMA_SATO = "Shion";

export const over40UnconsciousBiasDrama: Drama = {
  courseId: "over40-unconscious-bias",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "山田部長（架空の社員）", detail: "社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "yamada",
      label: "山田部長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_YAMADA },
    },
    {
      id: "sato",
      label: "佐藤さん（三十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_SATO },
    },
  ],
  lines: [
    { speaker: "yamada", text: "佐藤さん、新しい案件の担当は、木村さんにお願いしたよ。", emotion: "neutral" },
    { speaker: "sato", text: "えっ、そうなんですか。私も、やりたいと思っていたんですけど。", emotion: "surprised" },
    { speaker: "yamada", text: "お子さん、まだ小さいでしょう。大変だと思ってね。", emotion: "relaxed" },
    { speaker: "sato", text: "聞いてもらえたら、家族と相談して、調整できました。", emotion: "sad" },
    { speaker: "yamada", text: "いやいや、無理しなくていいよ。家のことも大変だろうから。", emotion: "happy" },
    { speaker: "sato", text: "木村さんにも、今の仕事の状況や、ご希望を聞いてみましたか……。", emotion: "neutral" },
    { speaker: "yamada", text: "男なんだから、そこは何とかするでしょう。", emotion: "relaxed" },
    { speaker: "sato", text: "そう、ですか……。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "山田さんは、本人に聞かずに、佐藤さんの事情を決めつけ、木村さんの事情も見落としていました。",
      reading:
        "ja /jamada<t:山田> saɴ<t:さん> wa<t:は> ‖<t:、> hoɲɲiɴ<t:本人> ɲi<t:に> kikadzɯ<t:聞かず> ɲi<t:に> ‖<t:、> satoː<t:佐藤> saɴ<t:さん> no<t:の> dʑidʑoː<t:事情> o<t:を> kimetsɯke<t:決めつけ> ‖<t:、> kimɯɾa<t:木村> saɴ<t:さん> no<t:の> dʑidʑoː<t:事情> mo<t:も> miotoɕite<t:見落として> imaɕita<t:いました。> ↘/",
    },
    {
      text: "悪気がなくても、一人の機会を奪い、別の人の負担を増やすことがあります。",
      reading:
        "ja /waɾɯɡi<t:悪気> ɡa<t:が> nakɯtemo<t:なくても> ‖<t:、> çitoɾi<t:一人> no<t:の> kikai<t:機会> o<t:を> ɯbai<t:奪い> ‖<t:、> betsɯ<t:別> no<t:の> çito<t:人> no<t:の> ɸɯtaɴ<t:負担> o<t:を> ɸɯjasɯ<t:増やす> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "だれにでもある思い込みに、どう気づけばよいか、一緒に見ていきましょう。",
      reading:
        "ja /daɾe<t:だれ> ɲi<t:に> demo<t:でも> aɾɯ<t:ある> omoikomi<t:思い込み> ɲi<t:に> ‖<t:、> doː<t:どう> kidzɯkeba<t:気づけば> joi<t:よい> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
