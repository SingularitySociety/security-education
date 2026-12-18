import type { Drama } from "../drama.ts";

const AVATARS =
  "https://raw.githubusercontent.com/receptron/mulmocast-media/dac26a4b23a06c75a6654956f222eddbc3d81222/avatars";

// ElevenLabs premade voices: "Liam" (young man) and "Matilda" (warm woman).
const VOICE_LIAM = "TX3LPaxmHKxFdv7VOQHJ";
const VOICE_MATILDA = "XrExE9yKIg1WjnnlVkGX";
// Kotodama (SpiralAI) speakers, chosen by measured pitch: a young man's voice and a high young woman's.
const KOTODAMA_UEDA = "Kyusuke";
const KOTODAMA_YOKOYAMA = "Chunta";

export const youthHiddenCrimesDrama: Drama = {
  courseId: "youth-hidden-crimes",
  channel: "message",
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "上田さん（架空のアカウント）", detail: "部活の仲間からの個別のメッセージ" },
  actors: [
    {
      id: "ueda",
      label: "部活の仲間の上田さん（高校二年生）",
      avatarUrl: `${AVATARS}/seiya`,
      side: "left",
      voices: { elevenlabs: VOICE_LIAM, kotodama: KOTODAMA_UEDA },
    },
    {
      id: "yokoyama",
      label: "横山さん（高校二年生）",
      avatarUrl: `${AVATARS}/ane`,
      side: "right",
      voices: { elevenlabs: VOICE_MATILDA, kotodama: KOTODAMA_YOKOYAMA },
    },
  ],
  lines: [
    { speaker: "ueda", text: "練習のあと、一年のシューズ、また隠しといた。", emotion: "happy" },
    { speaker: "yokoyama", text: "え、また？ 昨日も、ずっと探してたよ。", emotion: "surprised" },
    { speaker: "ueda", text: "探してるところ、動画に撮ったんだ。", emotion: "happy" },
    { speaker: "ueda", text: "部のグループにも、これから流そうかな。", emotion: "relaxed" },
    { speaker: "yokoyama", text: "待って。本人は、撮られたこと知ってるの？", emotion: "neutral" },
    { speaker: "ueda", text: "知らないと思うけど。まあ、いじりだから。", emotion: "relaxed" },
    { speaker: "ueda", text: "あと、明日のジュース代も、あいつに立て替えさせよう。", emotion: "happy" },
    { speaker: "yokoyama", text: "この前の分も、まだ返してないよね。", emotion: "neutral" },
    { speaker: "ueda", text: "後輩なんだから、それくらい当たり前でしょ。", emotion: "neutral" },
    { speaker: "ueda", text: "横山も、明日は撮る係ね。", emotion: "happy" },
    { speaker: "yokoyama", text: "あの子、最近、部活に来るのがつらそうだったけど……。", emotion: "sad" },
    { speaker: "ueda", text: "考えすぎだって。本気じゃないし、ただのノリだから。", emotion: "relaxed" },
    { speaker: "yokoyama", text: "それって……。", emotion: "sad" },
  ],
  narration: [
    { text: "ちょっと待ってください。", reading: "ja /tɕotto<t:ちょっと> matte<t:待って> kɯdasai<t:ください。> ↘/" },
    {
      text: "人の物を隠したり、断れない相手にお金を出させたり、本人に無断で動画を広めたりすることは、いじりでは片づけられません。",
      reading:
        "ja /çito<t:人> no<t:の> mono<t:物> o<t:を> kakɯɕitaɾi<t:隠したり> ‖<t:、> kotowaɾenai<t:断れない> aite<t:相手> ɲi<t:に> okane<t:お金> o<t:を> dasasetaɾi<t:出させたり> ‖<t:、> hoɲɲiɴ<t:本人> ɲi<t:に> mɯdaɴ<t:無断> de<t:で> doːɡa<t:動画> o<t:を> çiɾometaɾi<t:広めたり> sɯɾɯ<t:する> koto<t:こと> wa<t:は> ‖<t:、> idʑiɾi<t:いじり> de<t:で> wa<t:は> katadzɯkeɾaɾemaseɴ<t:片づけられません。> ↘/",
    },
    {
      text: "したことによっては、犯罪に当たることがあります。",
      reading:
        "ja /ɕita<t:した> koto<t:こと> ɲi<t:に> jotte<t:よって> wa<t:は> ‖<t:、> handzai<t:犯罪> ɲi<t:に> ataɾɯ<t:当たる> koto<t:こと> ɡa<t:が> aɾimasɯ<t:あります。> ↘/",
    },
    {
      text: "軽い呼び名に、何が隠れているのか、一緒に見ていきましょう。",
      reading:
        "ja /kaɾɯi<t:軽い> jobina<t:呼び名> ɲi<t:に> ‖<t:、> naɲi<t:何> ɡa<t:が> kakɯɾete<t:隠れて> iɾɯ<t:いる> no<t:の> ka<t:か> ‖<t:、> iɕɕo<t:一緒> ɲi<t:に> mite<t:見て> ikimaɕoː<t:いきましょう。> ↘/",
    },
  ],
};
