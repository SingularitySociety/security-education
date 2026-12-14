import { dialogueScene, kidsCourseId, macoro, marumo, type KidsCourse } from "../../kids.ts";

export const kidsElementaryPasswordsCourse: KidsCourse = {
  id: kidsCourseId("elementary", "passwords"),
  grade: "elementary",
  topic: "passwords",
  title: "パスワードは、ネットのおうちのカギ",
  summary:
    "マルモ先生といっしょに、パスワードの守り方を三つ学びます。だれにも教えないこと、当てられにくい長いパスワードにすること、「パスワードを教えて」と言われたら、入れる前におうちの人に聞くことです。",
  scenes: [
    dialogueScene(
      {
        id: "intro",
        kind: "title",
        title: "パスワードは、ネットのおうちのカギ",
        subtitle: "マルモ先生とマコロの、ネットの守り方",
      },
      [
        macoro("happy", "マルモ先生、きょうは何を学ぶの？"),
        marumo("happy", "きょうは、パスワードのお話だよ。"),
        macoro("surprised", "パスワードって、ゲームに入るときに入れる、ひみつの言葉？"),
        marumo("neutral", "そう。パスワードは、ネットの中の、おうちのカギみたいなものなんだ。"),
        marumo("neutral", "もし、カギをほかの人にわたしたら、どうなるかな？"),
        macoro("sad", "かってに、おうちに入られちゃう……！"),
        marumo("relaxed", "そのとおり。きょうは、カギを守る三つのやくそくを、いっしょにおぼえよう。"),
      ],
    ),
    dialogueScene(
      {
        id: "story",
        kind: "flow",
        heading: "マコロに起きたこと（作り話）",
        steps: [
          {
            label: "なかよしの友だちに、パスワードを教えた",
            detail: "「ちょっとだけ、かわりに遊んでいい？」",
            tone: "normal",
          },
          { label: "友だちが、べつの子にも話した", detail: "パスワードが、知らない人にまで広がった", tone: "danger" },
          { label: "ある日、ゲームに入れなくなった", detail: "だれかがパスワードを変えていた", tone: "danger" },
          { label: "集めたアイテムが、なくなっていた", detail: "とりもどすのは、とてもたいへん", tone: "danger" },
        ],
      },
      [
        marumo("neutral", "まずは、マコロに起きたことを、見てみよう。これは作り話だよ。"),
        macoro("happy", "なかよしの友だちに、ちょっとだけ遊ばせてって言われて、パスワードを教えたんだ。"),
        macoro("sad", "そうしたら、その友だちが、べつの子にも話しちゃって。"),
        macoro("surprised", "ある日、ゲームに入れなくなったの。だれかが、パスワードを変えていたんだ。"),
        macoro("sad", "集めたアイテムも、ぜんぶなくなってた……。"),
        marumo("relaxed", "それは、かなしかったね。でも、マコロのせいだけじゃないよ。"),
        marumo("neutral", "一度、人に教えたパスワードは、どこまで広がるか、わからなくなるんだ。"),
      ],
    ),
    dialogueScene(
      {
        id: "rule-secret",
        kind: "points",
        heading: "やくそく1　パスワードは、だれにも教えない",
        points: [
          "なかよしの友だちにも、教えない",
          "「ゲームの運営です」と言う人にも、教えない",
          "知っていてよいのは、おうちの人だけ",
          "紙に書いたら、おうちの人と、しまう場所を決める",
        ],
      },
      [
        marumo("angry", "やくそくの一つ目。パスワードは、だれにも教えない。"),
        macoro("surprised", "なかよしの友だちでも、だめなの？"),
        marumo("neutral", "うん。友だちがわるい子じゃなくても、そこから広がってしまうことがあるからね。"),
        marumo(
          "neutral",
          "「ゲームの運営です」と名のる人に聞かれても、教えちゃだめ。本当の運営は、パスワードを聞かないよ。",
        ),
        macoro("neutral", "じゃあ、だれなら知っていていいの？"),
        marumo("happy", "おうちの人だよ。こまったときに、助けてもらえるからね。"),
      ],
    ),
    dialogueScene(
      {
        id: "rule-long",
        kind: "points",
        heading: "やくそく2　長くて、当てられにくいパスワード",
        points: [
          "1234や、名前や、たんじょう日は、すぐに当てられる",
          "言葉をいくつかつなげて、長くする",
          "ゲームごとに、べつのパスワードにする",
          "決めるときは、おうちの人といっしょに",
        ],
      },
      [
        marumo("neutral", "やくそくの二つ目。パスワードは、長くて、当てられにくいものにしよう。"),
        macoro("happy", "ぼくのパスワード、おぼえやすいように、いち、に、さん、よん、なんだ！"),
        marumo("surprised", "それは、いちばん当てられやすいパスワードの一つなんだよ。"),
        marumo("neutral", "名前や、たんじょう日も、ほかの人が知っているから、当てられてしまうんだ。"),
        marumo("relaxed", "いくつかの言葉をつなげて、長くすると、当てるのがとてもむずかしくなるよ。"),
        marumo("neutral", "それから、ゲームごとに、べつのパスワードにしよう。一つがばれても、ほかは守れるからね。"),
        macoro("relaxed", "おうちの人といっしょに、決めてみるね。"),
      ],
    ),
    dialogueScene(
      {
        id: "rule-ask",
        kind: "conversation",
        channel: "chat",
        contactName: "むりょうアイテムくばり",
        contactDetail: "ゲームのチャット",
        messages: [
          { from: "them", text: "おめでとう！ レアアイテムをむりょうであげるよ" },
          { from: "them", text: "受け取るには、IDとパスワードを送ってね" },
          { from: "them", text: "今日だけだから、急いで！" },
        ],
        redFlags: ["「むりょうであげる」", "パスワードを聞いてくる", "「今日だけ」「急いで」"],
      },
      [
        marumo("neutral", "やくそくの三つ目。ゲームのチャットに、こんなメッセージが来たら、どうする？"),
        macoro("happy", "レアアイテムが、むりょうでもらえるの？ やったー！"),
        marumo("angry", "ちょっと待って。パスワードを送ってね、と書いてあるよ。"),
        macoro("surprised", "あっ、ほんとだ……。"),
        marumo("neutral", "「むりょうであげる」「今日だけ」「急いで」は、パスワードをぬすむ人が、よく使う言葉なんだ。"),
        marumo("neutral", "パスワードを入れて、と言われたら、入れる前に、おうちの人に見せて聞こう。"),
        macoro("relaxed", "あわてないで、おうちの人に聞く。おぼえた！"),
      ],
    ),
    dialogueScene(
      {
        id: "summary",
        kind: "points",
        heading: "きょうのやくそく",
        points: [
          "パスワードは、だれにも教えない",
          "長くて、当てられにくいパスワードにする",
          "「パスワードを入れて」と言われたら、入れる前におうちの人に聞く",
          "こまったら、すぐにおうちの人や先生に話す",
        ],
      },
      [
        marumo("happy", "きょうのやくそくを、もう一度たしかめよう。"),
        macoro("happy", "一つ目、パスワードは、だれにも教えない！"),
        macoro("happy", "二つ目、長くて、当てられにくいパスワードにする！"),
        macoro("happy", "三つ目、パスワードを入れてと言われたら、おうちの人に聞く！"),
        marumo(
          "relaxed",
          "ばっちりだね。もし、まちがえて教えてしまっても、かくさないで、すぐにおうちの人や先生に話してね。",
        ),
        marumo("happy", "早く話せば、パスワードを変えて、守ることができるよ。"),
      ],
    ),
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "なかよしの友だちに「パスワードを教えて」と言われました。どうしますか？",
      choices: [
        { id: "a", label: "友だちでも、教えない" },
        { id: "b", label: "なかよしなので、教える" },
        { id: "c", label: "半分だけ教える" },
      ],
      correctChoiceId: "a",
      explanation:
        "友だちがわるい子でなくても、そこからパスワードが広がることがあります。だれにも教えないのがやくそくです。",
    },
    {
      id: "q2",
      prompt: "パスワードを知っていてよいのは、だれですか？",
      choices: [
        { id: "a", label: "おうちの人" },
        { id: "b", label: "クラスのみんな" },
        { id: "c", label: "ゲームで知り合った人" },
      ],
      correctChoiceId: "a",
      explanation: "おうちの人なら、こまったときに助けてもらえます。それ以外の人には教えません。",
    },
    {
      id: "q3",
      prompt: "当てられにくいパスワードは、どれですか？",
      choices: [
        { id: "a", label: "いくつかの言葉をつなげた、長いパスワード" },
        { id: "b", label: "1234" },
        { id: "c", label: "自分の名前とたんじょう日" },
      ],
      correctChoiceId: "a",
      explanation:
        "1234や、名前、たんじょう日は、すぐに当てられます。言葉をつなげて長くすると、当てるのがむずかしくなります。",
    },
    {
      id: "q4",
      prompt: "ゲームのチャットに「むりょうでアイテムをあげる。パスワードを送ってね」と来ました。どうしますか？",
      choices: [
        { id: "a", label: "パスワードは送らず、おうちの人に見せる" },
        { id: "b", label: "アイテムがほしいので、すぐに送る" },
        { id: "c", label: "友だちのパスワードを送る" },
      ],
      correctChoiceId: "a",
      explanation:
        "「むりょうであげる」と言ってパスワードを聞くのは、ぬすむ人がよく使う手です。入れる前に、おうちの人に聞きましょう。",
    },
    {
      id: "q5",
      prompt: "「ゲームの運営です。パスワードを教えてください」と言われました。本当ですか？",
      choices: [
        { id: "a", label: "本当の運営は、パスワードを聞かないので、あやしい" },
        { id: "b", label: "運営なら、教えてもだいじょうぶ" },
        { id: "c", label: "運営と書いてあれば、本物" },
      ],
      correctChoiceId: "a",
      explanation: "本当の運営は、パスワードを聞きません。運営と名のっていても、教えてはいけません。",
    },
    {
      id: "q6",
      prompt: "ゲームが二つあります。パスワードはどうしますか？",
      choices: [
        { id: "a", label: "ゲームごとに、べつのパスワードにする" },
        { id: "b", label: "おぼえやすいので、同じにする" },
        { id: "c", label: "どちらも、1234にする" },
      ],
      correctChoiceId: "a",
      explanation:
        "同じパスワードだと、一つがばれたときに、もう一つにも入られてしまいます。べつべつにしておけば、ほかは守れます。",
    },
    {
      id: "q7",
      prompt: "まちがえて、パスワードを人に教えてしまいました。どうしますか？",
      choices: [
        { id: "a", label: "すぐに、おうちの人や先生に話す" },
        { id: "b", label: "おこられそうなので、だまっている" },
        { id: "c", label: "何もしないで、ようすを見る" },
      ],
      correctChoiceId: "a",
      explanation: "早く話せば、パスワードを変えて守ることができます。かくさないで、すぐに話しましょう。",
    },
    {
      id: "q8",
      prompt: "パスワードは、ネットの中の何に、にていますか？",
      choices: [
        { id: "a", label: "おうちのカギ" },
        { id: "b", label: "おうちのまど" },
        { id: "c", label: "おうちのポスト" },
      ],
      correctChoiceId: "a",
      explanation: "パスワードは、ネットの中のおうちのカギです。わたすと、かってに入られてしまいます。",
    },
    {
      id: "q9",
      prompt: "一度、人に教えたパスワードは、どうなりますか？",
      choices: [
        { id: "a", label: "どこまで広がるか、わからなくなる" },
        { id: "b", label: "教えた人しか、ぜったいに知らない" },
        { id: "c", label: "一日たつと、使えなくなる" },
      ],
      correctChoiceId: "a",
      explanation: "友だちがわるい子でなくても、そこからべつの人に広がることがあります。",
    },
    {
      id: "q10",
      prompt: "パスワードを紙に書いたときは、どうしますか？",
      choices: [
        { id: "a", label: "おうちの人と、しまう場所を決める" },
        { id: "b", label: "ランドセルに入れて、学校に持っていく" },
        { id: "c", label: "つくえの上にはっておく" },
      ],
      correctChoiceId: "a",
      explanation: "紙に書いたら、ほかの人に見られない場所に、おうちの人としまいましょう。",
    },
    {
      id: "q11",
      prompt: "パスワードを決めるときは、だれといっしょに決めますか？",
      choices: [
        { id: "a", label: "おうちの人" },
        { id: "b", label: "ゲームで知り合った人" },
        { id: "c", label: "クラスのみんな" },
      ],
      correctChoiceId: "a",
      explanation: "パスワードは、おうちの人といっしょに決めると安心です。",
    },
    {
      id: "q12",
      prompt: "「今日だけ」「急いで」とメッセージに書いてあります。どう考えますか？",
      choices: [
        { id: "a", label: "あわてさせる、あやしいメッセージかもしれない" },
        { id: "b", label: "急がないと、そんをする" },
        { id: "c", label: "今日だけなので、すぐに送る" },
      ],
      correctChoiceId: "a",
      explanation: "あわてさせて考える時間をなくすのは、パスワードをぬすむ人がよく使う手です。",
    },
    {
      id: "q13",
      prompt: "パスワードに、自分のたんじょう日を使うのは、よいですか？",
      choices: [
        { id: "a", label: "よくない。ほかの人も知っているので当てられる" },
        { id: "b", label: "よい。おぼえやすいから" },
        { id: "c", label: "よい。だれにも分からないから" },
      ],
      correctChoiceId: "a",
      explanation: "たんじょう日や名前は、ほかの人も知っているので、当てられてしまいます。",
    },
    {
      id: "q14",
      prompt: "パスワードをぬすまれると、どんなことが起きますか？",
      choices: [
        { id: "a", label: "ゲームに入れなくなり、アイテムがなくなることがある" },
        { id: "b", label: "何も起きない" },
        { id: "c", label: "ゲームが、もっと強くなる" },
      ],
      correctChoiceId: "a",
      explanation: "ぬすんだ人がパスワードを変えると、自分のゲームに入れなくなることがあります。",
    },
    {
      id: "q15",
      prompt: "こまったことが起きたとき、早く話すとよいのは、なぜですか？",
      choices: [
        { id: "a", label: "早く話せば、パスワードを変えて守れるから" },
        { id: "b", label: "話すと、ゲームがもらえるから" },
        { id: "c", label: "早く話す必要はない" },
      ],
      correctChoiceId: "a",
      explanation: "早く話すほど、パスワードを変えるなどして、守れることがふえます。",
    },
  ],
};
