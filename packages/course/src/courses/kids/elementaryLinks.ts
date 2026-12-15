import { dialogueScene, kidsCourseId, macoro, marumo, type KidsCourse } from "../../kids.ts";

export const kidsElementaryLinksCourse: KidsCourse = {
  id: kidsCourseId("elementary", "links"),
  grade: "elementary",
  topic: "links",
  title: "そのメッセージ、おす前に",
  summary:
    "「プレゼントに当たりました」というメッセージを例に、よろこばせる・あせらせる・こわがらせるといったあやしいメッセージの合図、リンクをおさない・返事をしない・何も入れないこと、おうちの人に見せること、おしてしまったらすぐに話して、パスワードをいっしょに変えることを学びます。",
  scenes: [
    dialogueScene(
      {
        id: "intro",
        kind: "title",
        title: "そのメッセージ、おす前に",
        subtitle: "マルモ先生とマコロの、ネットの守り方",
      },
      [
        macoro("happy", "マルモ先生、見て！ゲーム機のプレゼントに当たったって、メッセージが来たよ。"),
        macoro("happy", "ここをおしてね、って書いてある。早くおさなきゃ！"),
        marumo("neutral", "ちょっと待って。おす前に、そのメッセージを、いっしょによく見てみよう。"),
      ],
    ),
    dialogueScene(
      {
        id: "sample",
        kind: "sms",
        sms: {
          sender: "プレゼント事務局",
          text: "【当選】おめでとうございます！ゲーム機が当たりました。きょうじゅうに、ここから受け取ってね",
          linkUrl: "https://present-get.example/",
        },
        redFlags: [
          { target: "sender", label: "知らない名前から来た" },
          { target: "text", label: "当選でよろこばせ、期限であせらせる" },
          { target: "link", label: "リンクをおさせようとする" },
        ],
      },
      [
        marumo("neutral", "これは作り話だよ。まず、送ってきたのは、知らない名前だね。"),
        macoro("neutral", "プレゼント事務局って、聞いたことがないかも。"),
        marumo("neutral", "当たった、とよろこばせて、きょうじゅうに、とあせらせている。"),
        marumo("neutral", "そして、ここをおして、とリンクをおさせようとしている。"),
        macoro("surprised", "おうぼなんて、していないのに、当たったっていうのも、へんだね。"),
        marumo("happy", "よく気がついたね。おうぼしていないのに当たった、というのも、あやしい合図なんだ。"),
      ],
    ),
    dialogueScene(
      {
        id: "signs",
        kind: "points",
        heading: "あやしいメッセージの合図",
        points: [
          "「当たった」「もらえる」とよろこばせる",
          "「いそいで」「きょうじゅう」とあせらせる",
          "「ゲームが使えなくなる」とこわがらせる",
          "知っている名前でも、にせもののことがある",
          "リンクをおさせようとする",
        ],
      },
      [
        marumo("neutral", "あやしいメッセージには、合図があるんだ。当たった、もらえる、とよろこばせる。"),
        marumo("neutral", "いそいで、きょうじゅう、とあせらせる。考える時間をなくすためなんだ。"),
        marumo("neutral", "ゲームのアカウントが使えなくなるよ、とこわがらせて、いそがせることもあるよ。"),
        macoro("sad", "ゲームが使えなくなるって言われたら、あわてて、おしちゃいそう。"),
        marumo("neutral", "知っているお店や会社の名前でも、にせもののことがある。"),
        macoro("surprised", "知っているお店の名前でも、すぐに信じちゃいけないんだね。"),
        marumo("neutral", "そして、リンクをおさせようとする。おすと、にせもののページに行くことがあるんだ。"),
      ],
    ),
    dialogueScene(
      {
        id: "dont",
        kind: "points",
        heading: "おさない、こたえない",
        points: ["リンクをおさない", "返事をしない", "名前や住所、パスワードを入れない", "おうちの人に見せる"],
      },
      [
        macoro("neutral", "じゃあ、どうすればいいの？"),
        marumo("relaxed", "リンクをおさない。返事もしない。"),
        macoro("neutral", "「いりません」とか「本当ですか」って、返事をするのも、だめ？"),
        marumo("neutral", "うん。どんな返事も、しないでおこう。"),
        marumo("neutral", "名前や住所、パスワードは、ぜったいに入れない。"),
        macoro("neutral", "名前だけなら、入れてもいいのかな？"),
        marumo("neutral", "名前だけでもだめだよ。あやしいページでは、何を聞かれても、何も入れずにとじようね。"),
        marumo("relaxed", "そして、本当かどうか分からないときは、おうちの人に見せよう。"),
      ],
    ),
    dialogueScene(
      {
        id: "pressed",
        kind: "flow",
        heading: "おしてしまったら",
        steps: [
          { label: "それ以上、何も入れない", detail: "ページをとじる", tone: "safe" },
          { label: "すぐに、おうちの人に話す", detail: "ひとりでかかえこまない", tone: "safe" },
          { label: "入れたものを伝える", detail: "パスワードは、すぐに変える", tone: "safe" },
        ],
      },
      [
        macoro("sad", "もし、もうおしちゃっていたら？"),
        marumo("neutral", "それ以上、何も入れないで、ページをとじよう。"),
        marumo(
          "relaxed",
          "すぐに、おうちの人に話そう。おしてしまっても、ひとりでかかえこまなくていいんだよ。おうちの人に話しにくいときは、先生に相談してもいいよ。",
        ),
        macoro("neutral", "名前やパスワードを、もう入れちゃっていたら？"),
        marumo(
          "neutral",
          "名前やパスワードを入れてしまったら、何を入れたかも伝えよう。パスワードは、おうちの人といっしょに、本物のアプリやページから、すぐに変えようね。早く話すほど、守れることがふえるよ。",
        ),
        macoro("relaxed", "ひとりでなやまないで、何を入れたかを、すぐに話せばいいんだね。"),
      ],
    ),
    dialogueScene(
      {
        id: "summary",
        kind: "points",
        heading: "きょうのやくそく",
        points: [
          "「当たった」「いそいで」は、あやしい合図",
          "リンクをおさない、返事をしない",
          "名前やパスワードを入れない",
          "分からないときは、おうちの人に見せる",
          "おしてしまったら、すぐに話す",
        ],
      },
      [
        marumo("happy", "きょうのやくそくを、たしかめよう。"),
        macoro("happy", "当たった、いそいで、は、あやしい合図。リンクをおさない、返事をしない。"),
        macoro("happy", "名前やパスワードを入れない。分からないときは、おうちの人に見せる。"),
        macoro("happy", "おしてしまったら、すぐに話す！"),
        marumo("relaxed", "ばっちりだね。おす前に、いったん止まる。あやしいときは、おさずに、おうちの人に見せようね。"),
        macoro("happy", "うん！さっきのプレゼントのメッセージも、おさずに見せてくるね。"),
      ],
    ),
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "「プレゼントに当たりました。ここをおしてね」というメッセージが来ました。まず、どうしますか？",
      choices: [
        { id: "a", label: "おさずに大人に見せる" },
        { id: "b", label: "返事をしてたしかめる" },
        { id: "c", label: "受け取りボタンをおす" },
      ],
      correctChoiceId: "a",
      explanation: "リンクをおさずに、おうちの人に見せましょう。",
    },
    {
      id: "q2",
      prompt: "おうぼしていないのに「当たった」と来ました。正しいのはどれですか？",
      choices: [
        { id: "a", label: "あやしいと考える" },
        { id: "b", label: "本当だと思いこむ" },
        { id: "c", label: "すぐに受け取ろう" },
      ],
      correctChoiceId: "a",
      explanation: "おうぼしていないのに当たったというのは、へんです。あやしいメッセージの合図です。",
    },
    {
      id: "q3",
      prompt: "あやしいメッセージが「きょうじゅうに」といそがせるのは、なぜですか？",
      choices: [
        { id: "a", label: "考える時間をなくすため" },
        { id: "b", label: "次の予定を知らせるため" },
        { id: "c", label: "おうぼの日を教えるため" },
      ],
      correctChoiceId: "a",
      explanation: "あせらせて、考える時間をなくすためです。",
    },
    {
      id: "q4",
      prompt: "知っているお店の名前で、メッセージが来ました。正しいのはどれですか？",
      choices: [
        { id: "a", label: "にせもののこともある" },
        { id: "b", label: "名前が同じなら本物だ" },
        { id: "c", label: "名前があればあんしん" },
      ],
      correctChoiceId: "a",
      explanation: "知っているお店や会社の名前でも、にせもののことがあります。",
    },
    {
      id: "q5",
      prompt: "あやしいリンクをおしたとき、気をつけることはどれですか？",
      choices: [
        { id: "a", label: "にせもののページに行くことがある" },
        { id: "b", label: "いつでも本物のお店だけにつながる" },
        { id: "c", label: "おしただけでプレゼントがもらえる" },
      ],
      correctChoiceId: "a",
      explanation: "おすと、にせもののページに行くことがあります。",
    },
    {
      id: "q6",
      prompt: "あやしいメッセージが来たとき、送り主にどうしますか？",
      choices: [
        { id: "a", label: "返事をしない" },
        { id: "b", label: "いいえと返す" },
        { id: "c", label: "名前だけ返す" },
      ],
      correctChoiceId: "a",
      explanation: "あやしいメッセージには、返事をしないようにしましょう。",
    },
    {
      id: "q7",
      prompt: "あやしいリンクをおした先で、名前とすきな色を聞かれました。どうしますか？",
      choices: [
        { id: "a", label: "何も入れずにすぐとじる" },
        { id: "b", label: "すきな色だけ入れてみる" },
        { id: "c", label: "名前だけ入れて先に進む" },
      ],
      correctChoiceId: "a",
      explanation: "何も入れずにページをとじ、おうちの人に話しましょう。",
    },
    {
      id: "q8",
      prompt: "本当かどうか分からないメッセージが来たら、どうしますか？",
      choices: [
        { id: "a", label: "おうちの人に見せる" },
        { id: "b", label: "送り主に本当か聞く" },
        { id: "c", label: "友だちにおさせよう" },
      ],
      correctChoiceId: "a",
      explanation: "分からないときは、おうちの人に見せましょう。",
    },
    {
      id: "q9",
      prompt: "あやしいメッセージで、読んだ人をよろこばせる言葉はどれですか？",
      choices: [
        { id: "a", label: "「もらえますよ」" },
        { id: "b", label: "「お知らせです」" },
        { id: "c", label: "「またあしたね」" },
      ],
      correctChoiceId: "a",
      explanation: "「もらえる」とよろこばせて、リンクをおさせようとするのは、あやしい合図です。",
    },
    {
      id: "q10",
      prompt: "あやしいメッセージのリンクをおしてしまいました。まず、どうしますか？",
      choices: [
        { id: "a", label: "何も入れずページをとじる" },
        { id: "b", label: "送り主の名前を入れてみる" },
        { id: "c", label: "そのまま次の画面まで進む" },
      ],
      correctChoiceId: "a",
      explanation: "それ以上、何も入れないで、ページをとじましょう。",
    },
    {
      id: "q11",
      prompt: "リンクをおしてしまったことを、おうちの人に話すのはいつですか？",
      choices: [
        { id: "a", label: "すぐに話す" },
        { id: "b", label: "あした話す" },
        { id: "c", label: "だまってる" },
      ],
      correctChoiceId: "a",
      explanation: "すぐに、おうちの人に話しましょう。早く話すほど、守れることがふえます。",
    },
    {
      id: "q12",
      prompt: "リンクをおしてしまったら、どうしておうちの人に話すとよいのですか？",
      choices: [
        { id: "a", label: "守れることがふえるから" },
        { id: "b", label: "ページが消えていくから" },
        { id: "c", label: "入れたものが消えるから" },
      ],
      correctChoiceId: "a",
      explanation: "早く話すほど、おうちの人といっしょにできることがふえます。",
    },
    {
      id: "q13",
      prompt:
        "あやしいページに名前やパスワードを書いてしまいました。おうちの人が、どの情報を守ればいいか分かるのはどれですか？",
      choices: [
        { id: "a", label: "何を入れたか" },
        { id: "b", label: "いつ届いたか" },
        { id: "c", label: "送り主の名前" },
      ],
      correctChoiceId: "a",
      explanation: "何を入れたかを伝えると、おうちの人が守るためにできることを考えられます。",
    },
    {
      id: "q14",
      prompt: "ゲーム機が当たったという作り話で、おさせようとしていたのはどれですか？",
      choices: [
        { id: "a", label: "受け取りのリンク" },
        { id: "b", label: "返事を書くところ" },
        { id: "c", label: "送り主の名前の所" },
      ],
      correctChoiceId: "a",
      explanation: "あやしいメッセージは、リンクをおさせようとします。",
    },
    {
      id: "q15",
      prompt: "あやしいメッセージが来たとき、どうしますか？",
      choices: [
        { id: "a", label: "おさずにおうちの人に話す" },
        { id: "b", label: "少し待ってからおしてみる" },
        { id: "c", label: "名前をたしかめてからおす" },
      ],
      correctChoiceId: "a",
      explanation: "あやしいときは、おさずに、おうちの人に見せましょう。",
    },
  ],
};
