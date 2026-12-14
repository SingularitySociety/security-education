import { dialogueScene, kidsCourseId, macoro, marumo, type KidsCourse } from "../../kids.ts";

export const kidsElementaryStrangersCourse: KidsCourse = {
  id: kidsCourseId("elementary", "strangers"),
  grade: "elementary",
  topic: "strangers",
  title: "ネットで知り合った人と、どうつきあう？",
  summary:
    "ゲームやアプリで知り合った人とのやりとりから、ネットの向こうの人は本当はだれか分からないこと、名前や学校や写真を送らないこと、「ないしょね」「会おう」はキケンの合図であること、こまったらおうちの人に見せることを学びます。",
  scenes: [
    dialogueScene(
      {
        id: "intro",
        kind: "title",
        title: "ネットで知り合った人と、どうつきあう？",
        subtitle: "マルモ先生とマコロの、ネットの守り方",
      },
      [
        macoro("happy", "マルモ先生、ゲームで、新しい友だちができたんだ！"),
        marumo("happy", "それはうれしいね。いっしょに遊べるのは、ゲームの楽しいところだ。"),
        macoro("happy", "同い年で、すごくやさしいんだよ。"),
        marumo("neutral", "そうなんだね。でも、ネットで知り合った人と話すときには、知っておいてほしいことがあるんだ。"),
        marumo("relaxed", "きょうは、それをいっしょに見ていこう。"),
      ],
    ),
    dialogueScene(
      {
        id: "chat",
        kind: "conversation",
        channel: "chat",
        contactName: "ハルト（同い年と言っている）",
        contactDetail: "ゲームのチャット",
        messages: [
          { from: "them", text: "マコロって何年生？ どこの学校？" },
          { from: "me", text: "4年生だよ。学校は……" },
          { from: "them", text: "写真ある？ 顔見てみたいな" },
          { from: "them", text: "こっちのアプリで話そうよ。おうちの人にはないしょね" },
        ],
        redFlags: ["学校や学年を聞いてくる", "写真をほしがる", "べつのアプリにさそう", "「ないしょね」と言う"],
      },
      [
        marumo("neutral", "マコロと、その友だちのチャットを見てみよう。これは作り話だよ。"),
        macoro("happy", "何年生か聞かれたから、答えたんだ。学校も聞かれたよ。"),
        macoro("neutral", "それから、写真を見たいって。あと、べつのアプリで話そうって。"),
        marumo("surprised", "おうちの人には、ないしょね、とも書いてあるね。"),
        macoro("surprised", "あれ、なんだか、たくさん聞かれてる……。"),
        marumo("neutral", "うん。ここには、気をつけてほしい合図が、四つもあるんだ。"),
      ],
    ),
    dialogueScene(
      {
        id: "who",
        kind: "points",
        heading: "ネットの向こうの人は、本当はだれか分からない",
        points: [
          "名前も、年も、写真も、うそがつける",
          "「同い年」と言っていても、大人かもしれない",
          "やさしくしてくれる人が、よい人とはかぎらない",
          "会ったことのない人は、「知らない人」",
        ],
      },
      [
        marumo("neutral", "まず知っておいてほしいのは、ネットの向こうの人は、本当はだれか分からない、ということ。"),
        marumo("neutral", "名前も、年も、写真も、うそがつけるんだ。同い年と言っていても、大人かもしれない。"),
        macoro("sad", "でも、すごくやさしいんだよ？"),
        marumo("relaxed", "やさしくして、なかよくなってから、少しずつ聞き出そうとする人もいるんだ。"),
        marumo("neutral", "会ったことのない人は、どんなになかよくなっても、知らない人だと考えよう。"),
      ],
    ),
    dialogueScene(
      {
        id: "dont-send",
        kind: "points",
        heading: "教えない・送らないもの",
        points: [
          "本当の名前、学校、学年",
          "住所、電話番号、よく行く場所",
          "自分の写真や動画",
          "制服や、家のまわりや、窓の外が写った写真",
        ],
      },
      [
        marumo("angry", "ネットで知り合った人には、教えない、送らない、と決めておくものがあるよ。"),
        marumo("neutral", "本当の名前、学校、学年、住所、電話番号、よく行く場所。"),
        marumo(
          "neutral",
          "そして、自分の写真や動画。制服や、家のまわりが写った写真から、住んでいる場所が分かってしまうこともある。",
        ),
        macoro("surprised", "写真から、場所まで分かっちゃうの？"),
        marumo(
          "neutral",
          "そうなんだ。それに、一度送った写真は、もう取り消せない。どこに広がるか、分からなくなるんだ。",
        ),
        macoro("relaxed", "名前や学校、写真は送らない。おぼえておくね。"),
      ],
    ),
    dialogueScene(
      {
        id: "signals",
        kind: "points",
        heading: "キケンの合図",
        points: [
          "「おうちの人にはないしょね」",
          "「べつのアプリで話そう」",
          "「会おうよ」「むかえに行くよ」",
          "「プレゼントあげる」「アイテムあげる」",
        ],
      },
      [
        marumo("neutral", "次は、キケンの合図だよ。この言葉が出てきたら、すぐに手を止めよう。"),
        marumo("angry", "おうちの人にはないしょね。これは、いちばん気をつけてほしい合図だ。"),
        marumo(
          "neutral",
          "べつのアプリで話そう、も同じ。人の目がとどかない所へ、つれて行こうとしているのかもしれない。",
        ),
        marumo("neutral", "会おうよ、プレゼントやアイテムをあげる、という言葉にも、気をつけよう。"),
        macoro("sad", "ハルトくんのメッセージにも、ないしょねって、あった……。"),
        marumo("relaxed", "気づけたね。それが、いちばん大事なことなんだ。"),
      ],
    ),
    dialogueScene(
      {
        id: "what-to-do",
        kind: "flow",
        heading: "あれ？と思ったら",
        steps: [
          { label: "返事をやめる", detail: "とちゅうでも、だまってやめてよい", tone: "safe" },
          { label: "画面を、おうちの人に見せる", detail: "メッセージは消さないでおく", tone: "safe" },
          { label: "ブロックや通報は、おうちの人といっしょに", detail: "ゲームやアプリの機能を使う", tone: "safe" },
          { label: "ぜったいに、一人で会いに行かない", detail: "さそわれても、おうちの人に話す", tone: "danger" },
        ],
      },
      [
        macoro("neutral", "あれ、と思ったら、どうすればいいの？"),
        marumo("relaxed", "まず、返事をやめていいんだよ。とちゅうでも、だまってやめて、だいじょうぶ。"),
        marumo("neutral", "そして、その画面を、おうちの人に見せよう。メッセージは、消さないでおいてね。"),
        marumo("neutral", "ブロックや通報は、おうちの人といっしょにやろう。"),
        marumo("angry", "そして、会おうとさそわれても、ぜったいに、一人で会いに行かないこと。"),
        macoro("sad", "でも、おこられないかな……。"),
        marumo("happy", "話してくれたことを、おうちの人は、きっとよろこぶよ。わるいのは、きみじゃないからね。"),
      ],
    ),
    dialogueScene(
      {
        id: "summary",
        kind: "points",
        heading: "きょうのやくそく",
        points: [
          "会ったことのない人は、「知らない人」",
          "名前、学校、住所、写真は、教えない・送らない",
          "「ないしょね」「会おう」は、キケンの合図",
          "あれ？と思ったら、おうちの人に画面を見せる",
        ],
      },
      [
        marumo("happy", "きょうのやくそくを、たしかめよう。"),
        macoro("happy", "会ったことのない人は、知らない人。"),
        macoro("happy", "名前や学校、住所、写真は、教えない、送らない。"),
        macoro("happy", "ないしょね、会おう、はキケンの合図。あれ、と思ったら、おうちの人に画面を見せる！"),
        marumo("relaxed", "ばっちりだね。ゲームやネットは、ルールを守れば楽しい場所だよ。安心して、楽しく遊ぼう。"),
      ],
    ),
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "ゲームで知り合った人が「同い年だよ」と言っています。本当に同い年ですか？",
      choices: [
        { id: "a", label: "本当かどうかは、分からない" },
        { id: "b", label: "そう言っているので、本当" },
        { id: "c", label: "やさしいので、本当" },
      ],
      correctChoiceId: "a",
      explanation: "ネットでは、名前も年も写真も、うそがつけます。会ったことのない人は、知らない人だと考えましょう。",
    },
    {
      id: "q2",
      prompt: "ネットで知り合った人に「どこの学校？」と聞かれました。どうしますか？",
      choices: [
        { id: "a", label: "教えない" },
        { id: "b", label: "なかよしなので教える" },
        { id: "c", label: "学校の近くの駅だけ教える" },
      ],
      correctChoiceId: "a",
      explanation: "学校や、よく行く場所が分かると、会いに来ることができてしまいます。教えないでおきましょう。",
    },
    {
      id: "q3",
      prompt: "「顔が見たいな。写真を送って」と言われました。どうしますか？",
      choices: [
        { id: "a", label: "送らずに、おうちの人に話す" },
        { id: "b", label: "顔だけなら送る" },
        { id: "c", label: "友だちの写真を送る" },
      ],
      correctChoiceId: "a",
      explanation:
        "一度送った写真は取り消せず、どこに広がるか分かりません。写真から場所が分かることもあります。送らないで、おうちの人に話しましょう。",
    },
    {
      id: "q4",
      prompt: "キケンの合図は、どれですか？",
      choices: [
        { id: "a", label: "「おうちの人にはないしょね」" },
        { id: "b", label: "「今日も楽しかったね」" },
        { id: "c", label: "「また明日遊ぼう」" },
      ],
      correctChoiceId: "a",
      explanation:
        "「ないしょね」は、おうちの人に知られたくない、という合図です。言われたら、すぐにおうちの人に話しましょう。",
    },
    {
      id: "q5",
      prompt: "「べつのアプリで話そう」とさそわれました。どうしますか？",
      choices: [
        { id: "a", label: "行かないで、おうちの人に話す" },
        { id: "b", label: "さそわれたので、すぐにアプリを入れる" },
        { id: "c", label: "おうちの人にないしょで行く" },
      ],
      correctChoiceId: "a",
      explanation:
        "人の目がとどかない所へ、つれて行こうとしているのかもしれません。行かずに、おうちの人に話しましょう。",
    },
    {
      id: "q6",
      prompt: "あやしいメッセージが来ました。メッセージはどうしますか？",
      choices: [
        { id: "a", label: "消さないで、おうちの人に見せる" },
        { id: "b", label: "こわいので、すぐに全部消す" },
        { id: "c", label: "言い返す" },
      ],
      correctChoiceId: "a",
      explanation: "メッセージは、何があったかを伝える大事なものです。消さないで、おうちの人に見せましょう。",
    },
    {
      id: "q7",
      prompt: "ネットで知り合った人に「会おうよ」とさそわれました。どうしますか？",
      choices: [
        { id: "a", label: "一人で会いに行かず、おうちの人に話す" },
        { id: "b", label: "なかよしなので、一人で会いに行く" },
        { id: "c", label: "友だちと二人なら行く" },
      ],
      correctChoiceId: "a",
      explanation:
        "ネットの向こうの人が、本当はだれかは分かりません。ぜったいに会いに行かず、おうちの人に話しましょう。",
    },
    {
      id: "q8",
      prompt: "会ったことのない人は、どんなになかよくなっても、どう考えますか？",
      choices: [
        { id: "a", label: "知らない人" },
        { id: "b", label: "いちばんの友だち" },
        { id: "c", label: "家族と同じ" },
      ],
      correctChoiceId: "a",
      explanation: "ネットでは、名前も年もうそがつけます。会ったことのない人は、知らない人だと考えましょう。",
    },
    {
      id: "q9",
      prompt: "家のまわりや、窓の外が写った写真を送ると、何が分かってしまいますか？",
      choices: [
        { id: "a", label: "住んでいる場所" },
        { id: "b", label: "好きな食べ物" },
        { id: "c", label: "テストの点数" },
      ],
      correctChoiceId: "a",
      explanation: "写真のけしきから、住んでいる場所が分かってしまうことがあります。",
    },
    {
      id: "q10",
      prompt: "一度送った写真は、どうなりますか？",
      choices: [
        { id: "a", label: "取り消せず、どこに広がるか分からない" },
        { id: "b", label: "すぐに消える" },
        { id: "c", label: "送った相手しか、ぜったいに見ない" },
      ],
      correctChoiceId: "a",
      explanation: "一度送った写真は、もう取り消せません。どこに広がるか分からなくなります。",
    },
    {
      id: "q11",
      prompt: "「プレゼントあげる」「アイテムあげる」と言われました。どう考えますか？",
      choices: [
        { id: "a", label: "キケンの合図かもしれないので、おうちの人に話す" },
        { id: "b", label: "もらえるので、うれしい" },
        { id: "c", label: "お礼に、写真を送る" },
      ],
      correctChoiceId: "a",
      explanation: "知らない人がものをくれるのは、なかよくなって聞き出すための合図のことがあります。",
    },
    {
      id: "q12",
      prompt: "ブロックや通報は、だれとやりますか？",
      choices: [
        { id: "a", label: "おうちの人といっしょに" },
        { id: "b", label: "ネットで知り合った人と" },
        { id: "c", label: "一人でこっそり" },
      ],
      correctChoiceId: "a",
      explanation: "ブロックや通報は、おうちの人といっしょにやりましょう。",
    },
    {
      id: "q13",
      prompt: "おうちの人に話したら、おこられるかもしれない。どう考えますか？",
      choices: [
        { id: "a", label: "話してくれたことを、おうちの人はよろこぶ。わるいのは自分ではない" },
        { id: "b", label: "おこられるので、話さない" },
        { id: "c", label: "自分がわるいので、だまっている" },
      ],
      correctChoiceId: "a",
      explanation: "わるいのは、だまそうとする人です。話してくれたことを、おうちの人はきっとよろこびます。",
    },
    {
      id: "q14",
      prompt: "チャットのとちゅうで、あれ？と思いました。どうしますか？",
      choices: [
        { id: "a", label: "返事をやめてよい" },
        { id: "b", label: "さいごまで、返事をしないといけない" },
        { id: "c", label: "こわいので、言われたとおりにする" },
      ],
      correctChoiceId: "a",
      explanation: "とちゅうでも、だまって返事をやめてだいじょうぶです。そして、おうちの人に話しましょう。",
    },
    {
      id: "q15",
      prompt: "ネットで知り合った人に、教えてもよいものは、どれですか？",
      choices: [
        { id: "a", label: "好きなゲームの話" },
        { id: "b", label: "本当の名前と学校" },
        { id: "c", label: "住所と電話番号" },
      ],
      correctChoiceId: "a",
      explanation: "名前や学校、住所、電話番号は教えません。好きなゲームの話なら、だいじょうぶです。",
    },
  ],
};
