import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Matilda" (warm woman) and "Brian" (deep man).
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a high woman's voice and a low man's.
const KOTODAMA_OGAWA = "Shion";
const KOTODAMA_FUJITA = "Kamiyama";

export const over40CaregivingDrama: Drama = {
  courseId: "over40-caregiving",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "小川さん（架空の社員）", detail: "夜、課長に送った社内チャットの個別のメッセージ" },
  actors: [
    {
      id: "ogawa",
      label: "小川さん（四十代）",
      avatarUrl: `${AVATARS}/reika`,
      side: "left",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_OGAWA },
    },
    {
      id: "fujita",
      label: "藤田課長（五十代）",
      avatarUrl: `${AVATARS}/ken`,
      side: "right",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_FUJITA },
    },
  ],
  lines: [
    {
      speaker: "ogawa",
      text: "課長、夜にすみません。父が倒れて、入院しました。来週、病院や役所の手続きで、何日か休ませてください。",
      emotion: "sad",
    },
    { speaker: "fujita", text: "それは大変だね。でも、来週は一番忙しい時期だよ。", emotion: "surprised" },
    { speaker: "fujita", text: "介護は、ほかの家族で何とかならないの？", emotion: "neutral" },
    {
      speaker: "ogawa",
      text: "兄は遠くに住んでいて、近くにいるのは私だけなんです。介護休業のことも、人事に聞いてみたくて。",
      emotion: "sad",
    },
    { speaker: "fujita", text: "介護休業なんて取ったら、戻る席はないと思ってね。", emotion: "angry" },
    {
      speaker: "fujita",
      text: "いっそ、お父さんのために、仕事を辞めるのも一つの道じゃない？",
      emotion: "relaxed",
    },
    { speaker: "ogawa", text: "そう、ですね。少し、考えてみます。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "介護休業を取るなら戻る席はない、と不利益をほのめかすことは、ハラスメントに当たることがあります。",
      reading:
        "ja /kaiɡokʲɯːɡʲoː<t:介護休業> o<t:を> toɾɯ<t:取る> naɾa<t:なら> modoɾɯ<t:戻る> seki<t:席> wa<t:は> nai<t:ない> ‖<t:、> to<t:と> ɸɯɾieki<t:不利益> o<t:を> honomekasɯ<t:ほのめかす> koto<t:こと> wa<t:は> ‖<t:、> haɾasɯmento<t:ハラスメント> ɲi<t:に> ataɾɯ<t:当たる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "介護と仕事を両立するための制度や、地域の相談窓口があります。",
      reading:
        "ja /kaiɡo<t:介護> to<t:と> ɕiɡoto<t:仕事> o<t:を> ɾʲoːɾitsɯ<t:両立> sɯɾɯ<t:する> tameno<t:ための> seːdo<t:制度> ja<t:や> ‖<t:、> tɕiiki<t:地域> no<t:の> soːdammadoɡɯtɕi<t:相談窓口> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "一人で抱えずに、仕事を続ける方法を、一緒に見ていきましょう。",
      reading:
        "ja /çitoɾi<t:一人> de<t:で> kakaedzɯ<t:抱えず> ɲi<t:に> ‖<t:、> ɕiɡoto<t:仕事> o<t:を> tsɯdzɯkeɾɯ<t:続ける> hoːhoː<t:方法> o<t:を> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
