import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Brian" (deep, middle-aged man) and "Matilda" (warm woman).
const VOICE_BRIAN = "nPczCjzI2devNBz1zQrb";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a low man's voice and a high woman's.
const KOTODAMA_CALLER = "Kitahara";
const KOTODAMA_MORI = "Ishigaki";

export const youthFirstApartmentDrama: Drama = {
  courseId: "youth-first-apartment",
  channel: "phone",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "サンプル光ネットサポート（架空）", detail: "管理会社の委託を名乗る、入居の翌週の着信" },
  actors: [
    {
      id: "caller",
      label: "回線の窓口を名乗る男",
      avatarUrl: `${AVATARS}/ken`,
      side: "left",
      voices: { elevenlabs: VOICE_BRIAN, kotodama: KOTODAMA_CALLER },
    },
    {
      id: "okamoto",
      label: "岡本さん（大学一年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_MORI },
    },
  ],
  lines: [
    { speaker: "caller", text: "もしもし、岡本さんでしょうか。サンプル光ネットサポートです。", emotion: "neutral" },
    { speaker: "okamoto", text: "はい。どういったご用件でしょうか。", emotion: "neutral" },
    { speaker: "caller", text: "マンションの管理会社さんから委託を受けて、お電話しています。", emotion: "neutral" },
    { speaker: "okamoto", text: "管理会社さんから、ですか。", emotion: "surprised" },
    { speaker: "caller", text: "来月から、建物全体のネット回線が、新しい設備に切り替わるんです。", emotion: "neutral" },
    { speaker: "caller", text: "入居者の皆さまに、切り替えの手続きをお願いしております。", emotion: "neutral" },
    { speaker: "okamoto", text: "知りませんでした。手続きしないと、どうなるんですか？", emotion: "surprised" },
    { speaker: "caller", text: "手続きがないと、来月からネットが使えなくなるかもしれません。", emotion: "neutral" },
    { speaker: "okamoto", text: "それは困ります。オンラインの授業もあるので。", emotion: "sad" },
    { speaker: "caller", text: "ご安心ください。お電話で今すぐ終わりますし、料金も安くなります。", emotion: "happy" },
    { speaker: "okamoto", text: "あとから、書類で確かめることはできますか。", emotion: "neutral" },
    { speaker: "caller", text: "書面はあとで郵送します。締め切りが今日なので、先に手続きを。", emotion: "neutral" },
    {
      speaker: "caller",
      text: "では、お名前と生年月日、今のネット会社のお客様番号をお願いします。",
      emotion: "neutral",
    },
    { speaker: "okamoto", text: "わかりました。今、契約の書類を探しますね。", emotion: "relaxed" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "これは、管理会社の委託を名乗る、ネット回線の勧誘です。",
      reading:
        "ja /koɾe<t:これ> wa<t:は> ‖<t:、> kanɾi<t:管理> ɡaiɕa<t:会社> no<t:の> itakɯ<t:委託> o<t:を> nanoɾɯ<t:名乗る> ‖<t:、> netto<t:ネット> kaiseɴ<t:回線> no<t:の> kaɴjɯː<t:勧誘> desɯ<t:です。> ↘/",
    },
    {
      text: "建物全体の切り替えだと言って、今日中に手続きさせようとするのは、危ないサインです。",
      reading:
        "ja /tatemono<t:建物> dzentai<t:全体> no<t:の> kiɾikae<t:切り替え> da<t:だ> to<t:と> itte<t:言って> ‖<t:、> kʲoːdʑɯː<t:今日中> ɲi<t:に> tetsɯdzɯki<t:手続き> sasejoː<t:させよう> to<t:と> sɯɾɯ<t:する> no<t:の> wa<t:は> ‖<t:、> abɯnai<t:危ない> saiɴ<t:サイン> desɯ<t:です。> ↘/",
    },
    {
      text: "どこで確かめられるのか、一緒に見ていきましょう。",
      reading:
        "ja /doko<t:どこ> de<t:で> taɕikameɾaɾeɾɯ<t:確かめられる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
