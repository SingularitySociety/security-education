import { dialogueScene, kidsCourseId, macoro, marumo, type KidsCourse } from "../../kids.ts";

export const kidsElementaryMoneyCourse: KidsCourse = {
  id: kidsCourseId("elementary", "money"),
  grade: "elementary",
  topic: "money",
  title: "「無料」のゲーム、本当？",
  summary:
    "無料のゲームでアイテムがほしくなった場面から、はじめるのは無料でもアイテムやガチャでお金がかかること、小さな金がくがつみかさなること、買う前におうちの人に聞くこと、「無料でアイテムをあげる」というさそいをうたがうこと、まちがえて買ったらすぐに話すことを学びます。",
  scenes: [
    dialogueScene(
      {
        id: "intro",
        kind: "title",
        title: "「無料」のゲーム、本当？",
        subtitle: "マルモ先生とマコロの、ネットの守り方",
      },
      [
        macoro("happy", "マルモ先生、このゲーム、無料なんだよ！ずっと遊べるんだ。"),
        macoro("neutral", "でも、強いキャラクターは、ガチャで出すんだって。ちょっとだけ、買ってもいいよね。"),
        marumo("neutral", "楽しいゲームを見つけたんだね。買う前に、無料のゲームのしくみを、いっしょに見てみよう。"),
      ],
    ),
    dialogueScene(
      {
        id: "how",
        kind: "points",
        heading: "無料のゲームの、しくみ",
        points: [
          "はじめるのは、無料",
          "アイテムやガチャで、お金がかかることがある",
          "「いまだけ」「あと1回」で、ついほしくなる",
          "小さな金がくでも、何回も買うと大きくなる",
        ],
      },
      [
        marumo("neutral", "無料のゲームは、はじめるのは無料。でも、アイテムやガチャで、お金がかかることがあるんだ。"),
        marumo(
          "neutral",
          "いまだけ、とか、あと1回、と出ると、ついほしくなるように作られていることもある。",
          "いまだけ、とか、あといっかい、と出ると、ついほしくなるように作られていることもある。",
        ),
        macoro("neutral", "1回なら、そんなに高くないよ。", "いっかいなら、そんなに高くないよ。"),
        marumo("neutral", "そうだね。でも、小さな金がくでも、何回も買うと、とても大きな金がくになるんだ。"),
        macoro("surprised", "100円でも、10回買ったら、1000円だ！", "ひゃくえんでも、じゅっかい買ったら、せんえんだ！"),
        marumo(
          "neutral",
          "そうだね。1回のねだんだけじゃなくて、ぜんぶでいくらか、考えよう。",
          "そうだね。いっかいのねだんだけじゃなくて、ぜんぶでいくらか、考えよう。",
        ),
      ],
    ),
    dialogueScene(
      {
        id: "before-buy",
        kind: "points",
        heading: "お金をつかう前に",
        points: [
          "買う前に、おうちの人に聞く",
          "おうちの人のカードやパスワードを、だまって使わない",
          "ガチャは、ほしいものが出るとはかぎらない",
        ],
      },
      [
        marumo("relaxed", "だから、ゲームでお金をつかう前には、かならず、おうちの人に聞こう。"),
        marumo("neutral", "おうちの人のカードやパスワードを、だまって使ってはいけないよ。"),
        macoro(
          "neutral",
          "ガチャなら、1回で強いキャラクターが出るかもしれないよ。",
          "ガチャなら、いっかいで強いキャラクターが出るかもしれないよ。",
        ),
        marumo(
          "neutral",
          "ガチャは、ほしいものが出るとはかぎらないんだ。出るまで、と思うと、たくさんお金をつかってしまうこともある。",
        ),
      ],
    ),
    dialogueScene(
      {
        id: "free-offer",
        kind: "conversation",
        channel: "chat",
        contactName: "知らない人",
        contactDetail: "ゲームのチャット（作り話）",
        messages: [
          { from: "them", text: "ガチャのアイテム、無料であげるよ" },
          { from: "them", text: "このサイトに、ゲームのIDとパスワードを入れてね" },
          { from: "them", text: "いまから10分だけ！急いで" },
        ],
        redFlags: ["「無料であげる」と言う", "IDやパスワードを聞く", "いそがせる"],
      },
      [
        macoro("surprised", "あっ、ゲームのチャットに、無料でアイテムをあげるって来たよ！"),
        marumo(
          "neutral",
          "これは作り話だけど、よくある手口なんだ。IDとパスワードを入れさせて、アカウントをとってしまうんだ。",
          "これは作り話だけど、よくある手口なんだ。アイディーとパスワードを入れさせて、アカウントをとってしまうんだ。",
        ),
        marumo(
          "neutral",
          "無料であげる、と言う。IDやパスワードを聞く。いそがせる。どれも、あやしい合図だよ。",
          "無料であげる、と言う。アイディーやパスワードを聞く。いそがせる。どれも、あやしい合図だよ。",
        ),
        macoro("surprised", "このチャット、ぜんぶあてはまってる！"),
        marumo("relaxed", "ゲームのパスワードは、だれにも教えない。こまったら、おうちの人に見せてね。"),
      ],
    ),
    dialogueScene(
      {
        id: "trouble",
        kind: "flow",
        heading: "まちがえて買ってしまったら",
        steps: [
          { label: "すぐに話す", detail: "かくさない", tone: "safe" },
          { label: "買った記録を見る", detail: "買ったものの記録を見る", tone: "safe" },
          { label: "おうちの人と相談する", detail: "おうちの人が相談できる", tone: "safe" },
        ],
      },
      [
        macoro("sad", "もし、まちがえて買っちゃったら、おこられるかな……。"),
        marumo("relaxed", "おこられるかもって、心配になるよね。でも、すぐに話すと、いっしょに考えてもらえるよ。"),
        marumo("neutral", "何を買ったのか、いっしょに記録を見てもらおう。"),
        marumo("relaxed", "早く話すと、おうちの人が、買ったところに相談できるよ。"),
      ],
    ),
    dialogueScene(
      {
        id: "summary",
        kind: "points",
        heading: "きょうのやくそく",
        points: [
          "無料のゲームでも、お金がかかることがある",
          "買う前に、おうちの人に聞く",
          "おうちの人のカードやパスワードを、だまって使わない",
          "「無料であげる」は、うたがう",
          "まちがえて買ったら、すぐに話す",
        ],
      },
      [
        marumo("happy", "きょうのやくそくを、たしかめよう。"),
        macoro("happy", "無料のゲームでも、お金がかかることがある。買う前に、おうちの人に聞く。"),
        macoro("happy", "おうちの人のカードやパスワードを、だまって使わない。無料であげる、は、うたがう。"),
        macoro("happy", "まちがえて買ったら、すぐに話す！"),
        marumo("relaxed", "ばっちりだね。お金のことは、おうちの人といっしょに決めて、楽しく遊ぼう。"),
      ],
    ),
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "「無料」のゲームについて、正しいのはどれですか？",
      choices: [
        { id: "a", label: "お金がかかることもある" },
        { id: "b", label: "ずっと、お金はかからない" },
        { id: "c", label: "はじめるときに、お金がかかる" },
      ],
      correctChoiceId: "a",
      explanation: "はじめるのは無料でも、アイテムやガチャでお金がかかることがあります。",
    },
    {
      id: "q2",
      prompt: "ゲームに「いまだけ」「あと1回」と出ました。正しいのはどれですか？",
      choices: [
        { id: "a", label: "ついほしくなることがある" },
        { id: "b", label: "いま買わないと、二度と遊べない" },
        { id: "c", label: "かならず、とくをする" },
      ],
      correctChoiceId: "a",
      explanation: "「いまだけ」「あと1回」は、ついほしくなるように作られていることもあります。",
    },
    {
      id: "q3",
      prompt: "1回は高くないアイテムを、何回も買うと、どうなりますか？",
      choices: [
        { id: "a", label: "大きな金がくになる" },
        { id: "b", label: "金がくは、ふえない" },
        { id: "c", label: "あとで、ぜんぶ返ってくる" },
      ],
      correctChoiceId: "a",
      explanation: "小さな金がくでも、何回も買うと、とても大きな金がくになります。",
    },
    {
      id: "q4",
      prompt: "ゲームでお金をつかう前に、どうしますか？",
      choices: [
        { id: "a", label: "おうちの人に聞く" },
        { id: "b", label: "友だちに聞く" },
        { id: "c", label: "だれにも聞かずに買う" },
      ],
      correctChoiceId: "a",
      explanation: "ゲームでお金をつかう前には、かならず、おうちの人に聞きましょう。",
    },
    {
      id: "q5",
      prompt: "おうちの人のカードやパスワードについて、正しいのはどれですか？",
      choices: [
        { id: "a", label: "だまって使わない" },
        { id: "b", label: "少しなら、だまって使ってよい" },
        { id: "c", label: "友だちに教えてもよい" },
      ],
      correctChoiceId: "a",
      explanation: "おうちの人のカードやパスワードを、だまって使ってはいけません。",
    },
    {
      id: "q6",
      prompt: "ガチャについて、正しいのはどれですか？",
      choices: [
        { id: "a", label: "ほしいものが出るとはかぎらない" },
        { id: "b", label: "1回で、かならずほしいものが出る" },
        { id: "c", label: "お金をつかえば、かならず出る" },
      ],
      correctChoiceId: "a",
      explanation:
        "ガチャは、ほしいものが出るとはかぎりません。出るまで、と思うと、たくさんお金をつかってしまうこともあります。",
    },
    {
      id: "q7",
      prompt: "ゲームのチャットで「アイテムを無料であげる」と来ました。どうしますか？",
      choices: [
        { id: "a", label: "おうちの人に見せる" },
        { id: "b", label: "すぐに、もらいに行く" },
        { id: "c", label: "友だちにも教える" },
      ],
      correctChoiceId: "a",
      explanation: "「無料であげる」は、よくある手口です。うたがって、おうちの人に見せましょう。",
    },
    {
      id: "q8",
      prompt: "「無料であげるから、IDとパスワードを入れて」と言われたら、どうなることがありますか？",
      choices: [
        { id: "a", label: "アカウントをとられる" },
        { id: "b", label: "アイテムが、かならずもらえる" },
        { id: "c", label: "ゲームが強くなる" },
      ],
      correctChoiceId: "a",
      explanation: "IDとパスワードを入れさせて、アカウントをとってしまう手口です。",
    },
    {
      id: "q9",
      prompt: "あやしい合図は、どれですか？",
      choices: [
        { id: "a", label: "IDやパスワードを聞く" },
        { id: "b", label: "ゲームのルールを教えてくれる" },
        { id: "c", label: "「楽しいね」と言う" },
      ],
      correctChoiceId: "a",
      explanation: "IDやパスワードを聞くのは、あやしい合図です。",
    },
    {
      id: "q10",
      prompt: "「いまから10分だけ！急いで」と言われました。正しいのはどれですか？",
      choices: [
        { id: "a", label: "いそがせるのはあやしい" },
        { id: "b", label: "急がないと、そんをする" },
        { id: "c", label: "すぐに決めるのが、正しい" },
      ],
      correctChoiceId: "a",
      explanation: "いそがせるのは、あやしい合図です。あわてずに、おうちの人に見せましょう。",
    },
    {
      id: "q11",
      prompt: "ゲームのパスワードは、だれに教えてよいですか？",
      choices: [
        { id: "a", label: "だれにも教えない" },
        { id: "b", label: "なかのいい友だちになら教える" },
        { id: "c", label: "アイテムをくれる人に教える" },
      ],
      correctChoiceId: "a",
      explanation: "ゲームのパスワードは、だれにも教えないようにしましょう。",
    },
    {
      id: "q12",
      prompt: "まちがえて、ゲームで買い物をしてしまいました。どうしますか？",
      choices: [
        { id: "a", label: "すぐに、おうちの人に話す" },
        { id: "b", label: "おこられないように、かくす" },
        { id: "c", label: "もう一度買って、ごまかす" },
      ],
      correctChoiceId: "a",
      explanation: "まちがえて買ったら、すぐに、おうちの人に話しましょう。かくさないことが、いちばん大事です。",
    },
    {
      id: "q13",
      prompt: "まちがえて買ったことを、早く話すとよいのはなぜですか？",
      choices: [
        { id: "a", label: "買ったところに相談できるから" },
        { id: "b", label: "早く話しても、何もかわらないから" },
        { id: "c", label: "話すと、ゲームができなくなるから" },
      ],
      correctChoiceId: "a",
      explanation: "早く話すと、おうちの人が、買ったものを確かめたり、買ったところに相談したりできます。",
    },
    {
      id: "q14",
      prompt: "まちがえて買ったとき、おうちの人といっしょに見るとよいものはどれですか？",
      choices: [
        { id: "a", label: "買ったものの記録" },
        { id: "b", label: "ゲームのランキング" },
        { id: "c", label: "友だちのアイテム" },
      ],
      correctChoiceId: "a",
      explanation: "何を買ったのか、いっしょに記録を見てもらいましょう。",
    },
    {
      id: "q15",
      prompt: "ゲームのお金のことは、どうするとよいですか？",
      choices: [
        { id: "a", label: "家の人と決める" },
        { id: "b", label: "自分だけで決める" },
        { id: "c", label: "友だちと同じにする" },
      ],
      correctChoiceId: "a",
      explanation: "お金のことは、おうちの人といっしょに決めて、楽しく遊びましょう。",
    },
  ],
};
