import type { Course } from "../../types.ts";

export const englishFakeBillingCourse: Course = {
  id: "en-fake-billing",
  title: "Fake Bills, Pop-Up Charges, and Prize Notices",
  summary:
    "Follow a fictional example of a past-due text that ends with gift cards. Then learn to spot bills and renewal charges you never agreed to, pop-up screens that say you have been charged, fake debt and legal notices, and prize notices that ask for a fee. You will also learn what to do right away if you already paid, and how to avoid a second scam that promises to get your money back.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Fake Bills and Prize Notices",
      subtitle: "How do you spot a fake bill? What if you paid?",
      narration:
        "In this lesson, you will learn about scams that try to make you pay. A fake bill asks you to pay money you don't owe. We will look at three tricks. The first is a fake bill. It says you owe money for something you never used, or that a plan you never bought just renewed. The second is a screen that pops up while you browse and says you signed up or will be charged. The third is a notice that says you won a prize, but you must pay a fee to collect it. Here is what you will learn. How these notices reach you. What they push you to do. How to tell a fake from the real thing. And if you already paid, who to contact to try to stop it. Three things matter most. Don't call them. Don't pay. And if you are worried, ask for help. This can help you protect your family too. First, let's look at one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One day, a text arrives (a fictional example)",
      steps: [
        { label: "A text arrives", detail: '"Your account is past due. Call us today"', tone: "danger" },
        { label: "She calls the number", detail: '"Pay today and we\'ll stop the legal action"', tone: "danger" },
        { label: "She goes to a store", detail: "Buys gift cards and reads out the numbers", tone: "danger" },
        { label: "She is told to pay again", detail: '"That card didn\'t work. Buy more"', tone: "danger" },
      ],
      narration:
        "This is Susan's story. It is made up. One morning, a text arrives on Susan's phone. It says her account with a video streaming service is past due. Past due means a bill that should already have been paid. It says, if you don't call us today, this goes to court. Susan has never used that service. But the word court scares her, so she calls the number in the text. The man on the phone says, pay today, and we'll stop the legal action. Then he tells her to go to a store, buy gift cards, and read him the numbers and PINs on the back. Gift cards are cards sold in stores that hold a set amount of money. With the card number and PIN, a scammer may be able to spend the money without having the card. Right after Susan reads the numbers, the man says, that card didn't work, buy more. This was a fake bill scam. Scammers pretend to be many kinds of companies, like streaming services, phone companies, online stores, and antivirus makers. The same kind of notice can come by email, by mail, or as a screen on your phone or computer. Let's go step by step and see where she could have caught it.",
    },
    {
      id: "three-pretexts",
      kind: "points",
      heading: "Three excuses to make you pay",
      points: [
        'Fake bill: a "past due" charge for something you never used',
        'Pop-up: a screen says "You signed up. You will be charged"',
        'Prize: "You won!" but you must pay a fee to collect it',
        "In the end, they want gift cards, wire transfers, or crypto",
      ],
      narration:
        "There are three main excuses. The first is a fake bill. It says you owe money for a service you never used, or that a plan you never bought just renewed. The second is a screen that pops up while you browse. It says you signed up for something and will be charged. The third is a notice that you won a prize or were picked for a grant, but you must pay a fee to get it. The way in is different each time. They often ask for payment in ways that make it hard to get your money back. That means gift cards, wire transfers, cryptocurrency, or payment apps.",
    },
    {
      id: "renewal-email",
      kind: "email",
      email: {
        fromName: "Billing Department",
        fromAddress: "billing@account-renewal-center.example",
        subject: "Invoice #48213: Your Example Antivirus plan renewed for $399.99",
        body: [
          "Thank you for renewing your Example Antivirus Total Care plan for 3 years.",
          "$399.99 will be charged to your account today.",
          "If you did not approve this charge, call us within 24 hours to cancel and get a refund.",
          "Billing support: (202) 555-0137",
        ],
      },
      redFlags: [
        { target: "from", label: "Not the address of any company you do business with" },
        { target: "subject", label: "A big charge for a plan you don't remember buying" },
        { target: "body", label: "Rushes you to call the number in the email" },
      ],
      narration:
        "Here is a fake bill. It says your antivirus plan renewed, and you will be charged three hundred ninety-nine dollars and ninety-nine cents. If you did not approve it, call within twenty-four hours. These notices also come by text, by mail, or as a recorded phone call. Some use the name of a real company. Look at the sender. It is not an address you know for any company you do business with. The whole goal is to get you to call the number. The FTC warns that on the phone, the caller may ask to connect to your computer to process a refund. Then they claim they sent you too much money, and ask you to pay it back. If you see a charge you don't recognize, don't call the number in the notice. Check your bank or card statement, or contact the company using a number you already know is real. If you don't see the charge, it may not have appeared yet. Check your current account activity and contact the company independently if you're still unsure.",
    },
    {
      id: "popup-screen",
      kind: "code",
      heading: 'A pop-up that says "You signed up"',
      language: "text",
      lines: [
        { text: "Thank you! Your Premium Membership is now active." },
        { text: "Member ID: A-20817" },
        { text: "Your device: Computer / IP 203.0.113.24 / near your city", mark: "bad" },
        { text: "$499.99 will be charged in 24 hours", mark: "bad" },
        { text: "Signed up by mistake? Call (202) 555-0137 to cancel", mark: "bad" },
      ],
      notes: [
        "An IP address alone usually won't identify you",
        "A pop-up alone doesn't mean you owe money",
        "A call gives scammers a chance to collect your details",
      ],
      narration:
        "Next is a screen that pops up while you browse. It can happen in your web browser, the program you use to look at websites, on a phone or a computer. You tap a play button, or a button that asks if you are over eighteen. Then a screen says, thank you, your membership is active, and you will be charged a large amount. The screen shows your device and your IP address. Your device is your phone or your computer. An I P address is a number used to send information over the internet. A website can usually see the public address your connection uses. It may use that address to guess your general location, but the guess can be wrong. This information alone usually doesn't reveal your name, home address, or phone number. The scammers show you this to make you feel that they know who you are. And a page that pops up on its own does not mean you owe anything. If you didn't order anything or agree to a price, there is nothing to cancel.",
    },
    {
      id: "popup-actions",
      kind: "points",
      heading: "If a screen like this pops up",
      points: [
        "Don't pay, and don't call the number on the screen",
        "Don't type in your email, phone number, or card number",
        "Can't close it? Disconnect from the internet and get help",
        "On a work device, contact your help desk right away",
      ],
      narration:
        "If a screen like this pops up, don't pay, and don't call the number on it. It may say, signed up by mistake, call us. If you call, they may learn your phone number or persuade you to give them your name, email address, or payment details. They may keep contacting you. Don't type anything into the screen. Close the browser or app. If it won't close, disconnect from the internet. Turn off Wi-Fi or unplug the network cable. On a work device, contact your help desk right away and follow their instructions. On a personal device, ask someone you trust for help. If you restart the browser, don't reopen the pages from last time.",
    },
    {
      id: "debt-notice",
      kind: "points",
      heading: "Fake debt and legal notices",
      points: [
        '"Final notice before legal action. Call today to settle"',
        "The sender uses an official name, like a court or agency",
        "Collectors generally must explain the debt and your rights",
        "Don't call their number. Look up the lender or court",
        "Court papers? Verify them and respond by the deadline",
      ],
      narration:
        "Some fake bills say you owe an old debt, and threaten to take you to court. A debt is money you owe. The notice may say, final notice before legal action, call today to settle. The sender may use a name that sounds like a court, a government agency, or a law office. Scammers may even know a few things about you, like your name or part of an account number. Here is what you should know. Under federal law, debt collectors generally have to tell you about the debt and your rights. They may give you this information during their first contact with you. Otherwise, they generally have to send it within five days. It includes the amount they say you owe, who they say you owe it to, and how to dispute it. To dispute a debt means to challenge it. Check the dispute deadline. You generally have thirty days after receiving this information to dispute the debt in writing. If you do, the collector generally has to pause collection of the disputed amount until it provides verification. Get help promptly if you need it. A debt collector cannot legally threaten to have you arrested simply because you haven't paid an ordinary consumer debt. Don't call the number in a suspicious notice. If it names a lender, find that lender's contact information yourself and check the debt. If you can't identify the lender or collector, get help from a consumer protection agency or a legal aid office. If you need help with a debt collector, the Consumer Financial Protection Bureau has information at consumer finance dot gov. One more thing. If you receive papers about a lawsuit, act promptly, even if you don't recognize the debt. Look up the court's number yourself and call to check. Even if the court has no record yet, your deadline may already be running. Get legal help promptly if you're unsure, and respond by the deadline. A phone call alone may not count as a response. Ignoring a real lawsuit can lead to a judgment against you.",
    },
    {
      id: "call-gift-cards",
      kind: "conversation",
      channel: "phone",
      contactName: "(202) 555-0137",
      contactDetail: "She called the number in the text",
      messages: [
        { from: "them", text: "Pay today, or this goes to court. Pay now to close the case." },
        { from: "them", text: "Go to a store, buy gift cards, and read me the numbers and PINs." },
        { from: "them", text: "If the cashier asks, just say they're gifts for your family." },
        { from: "me", text: "...Okay." },
      ],
      redFlags: [
        'Uses "court" and "today" so you have no time to think',
        "Tells you to buy gift cards and read out the numbers",
        "Tells you what to say if the cashier asks",
      ],
      narration:
        "What happens if you call the number? They rush you. They say they'll take you to court unless you pay today. Then they tell you to go to a store, buy gift cards, and read the card numbers and PINs over the phone, or send a photo of them. They may even tell you what to say if the cashier asks questions, like, say they are gifts for your family. That is to stop the cashier from warning you that it is a scam. The FTC says no real business or government agency will ever tell you to buy a gift card to pay them. Anyone who demands to be paid with gift cards is a scammer.",
    },
    {
      id: "numbers-are-money",
      kind: "points",
      heading: "Gift card codes can be spent like cash",
      points: [
        "The card number and PIN can let someone spend the money",
        "Don't read out the codes or send photos of them",
        '"That card didn\'t work. Buy more" is a trick to take more',
        "After you pay once, new callers may come asking for more",
      ],
      narration:
        "Why gift cards? A PIN is a short secret code. With the gift card number and PIN, a scammer may be able to spend the money without the physical card. Reading out the codes or sending a photo can give away the money. Scammers often spend it within minutes, and it is very hard to get back. Then they say, that card didn't work, or, we will refund you later, buy more. These are tricks to take more money. After you pay once, other callers may contact you, pretending to be a different company or a government office, and ask for even more. With wire transfers, cryptocurrency, and payment apps, getting your money back can also be difficult.",
    },
    {
      id: "prize-email",
      kind: "email",
      email: {
        fromName: "National Prize Center",
        fromAddress: "awards@national-prize-center.example",
        subject: "Congratulations! You have won $2,500,000",
        body: [
          "You have been selected as our grand prize winner.",
          "To release your prize, pay a $250 processing fee today.",
          "We accept payment by gift card or wire transfer only.",
        ],
        linkLabel: "Claim your prize",
        linkUrl: "https://national-prize-center.example/claim",
      },
      redFlags: [
        { target: "from", label: "An official-sounding name you have never heard of" },
        { target: "subject", label: "A prize from a contest you don't remember entering" },
        { target: "body", label: "You must pay first to get your prize" },
        { target: "link", label: "A link you can't confirm is official" },
      ],
      narration:
        "The third excuse is a prize. A notice says you were picked as a winner, and you can get a large amount of money. Some say you were picked for a government grant. The sender may use a name that sounds official. But to get the money, you must first pay a processing fee. A prize from a contest you don't remember entering is a warning sign. The FTC says real sweepstakes are free to enter, and winners are chosen by chance. If you have to pay to get your prize, it's a scam. Government agencies don't ask you to pay a fee to get a grant either.",
    },
    {
      id: "prize-flow",
      kind: "flow",
      heading: "How prize scams usually go",
      steps: [
        { label: "A prize or grant notice", detail: "You can get a large amount of money", tone: "danger" },
        { label: "A small fee first", detail: '"Just this one fee," so you pay', tone: "danger" },
        { label: "More and more fees", detail: "Taxes, customs, insurance, and more", tone: "danger" },
        { label: "Pressure to keep going", detail: '"Stop now and you lose what you paid"', tone: "danger" },
        { label: "No money ever comes", detail: "Then they stop answering", tone: "danger" },
      ],
      narration:
        "Here is how it usually goes. First, they ask for a small fee, like a processing fee, that seems easy to pay. Once you pay, they ask for more, with new names each time. Taxes. Customs fees. Insurance. Then they say, if you stop now, you lose everything you have paid. That makes it hard to stop. But no matter how much you pay, the prize never comes. It is important to see that something is wrong while the amount is still small, and stop.",
    },
    {
      id: "spot",
      kind: "points",
      heading: "Four rules to spot these scams",
      points: [
        "A bill you don't recognize? Don't call, reply, or pay",
        "Don't use the number or link in the notice. Look it up",
        "An unexpected prize with a fee to collect it is a scam",
        "Anyone who demands gift cards is a scammer",
      ],
      narration:
        "Here are four rules to spot these scams. One, if you get a bill you don't recognize, don't call, don't reply, and don't pay. Two, don't use the phone number or link in the notice. If it is a service you really use, check through its official app, your statement, or a number you look up yourself. Three, be suspicious of an unexpected prize. Never pay a fee to someone who contacts you to release your winnings. Four, anyone who demands payment with gift cards is a scammer. If a family member suddenly wants to buy a lot of gift cards, ask them what they are for, and whether someone told them to buy them.",
    },
    {
      id: "after-paying",
      kind: "flow",
      itemsAtOnce: true,
      heading: "If you already paid, act fast",
      steps: [
        { label: "Stop paying", detail: "Stop talking to them. Don't pay again", tone: "danger" },
        {
          label: "Call whoever moved the money",
          detail: "Gift card company, bank, card issuer, or wire firm",
          tone: "safe",
        },
        { label: "Keep the evidence", detail: "Cards, receipts, messages, and call logs", tone: "safe" },
        { label: "Report it", detail: "ReportFraud.ftc.gov and ic3.gov for online scams", tone: "safe" },
        { label: "Tell local police", detail: "A report can help with your bank or card", tone: "safe" },
      ],
      narration:
        "If you already paid, first stop paying, and stop talking to them. Even if they say they will refund you, don't pay again. Next, right away, contact whoever moved the money for you. If you paid with gift cards, call the company that issued the card. Tell them the card was used in a scam, and ask if they can freeze the money and refund it. If the money hasn't been spent yet, they may be able to stop it. If you paid with a credit card or debit card, call the number on the back of your card and dispute the charge. To dispute means to ask your bank or card company to reverse it. For a credit card billing error, ask your card issuer where to send a written dispute. To protect your rights, make sure it reaches the issuer within sixty days after the first statement showing the error was sent. If you sent a bank transfer, call your bank. For a wire transfer or a payment app, contact that company too. You may not get your money back, but the sooner you act, the better your chances. Keep the gift cards, the receipts, the messages, and a record of the calls. Don't throw them away. Then report it to the FTC at Report Fraud dot F T C dot gov. If the scam happened online, you can also report it to the FBI's Internet Crime Complaint Center, at I C three dot gov. You can also file a report with your local police.",
    },
    {
      id: "second-harm",
      kind: "points",
      heading: "Watch for a second scam and get support",
      points: [
        'Watch out for "We can get your money back" offers',
        "Don't pay upfront for an unexpected recovery offer",
        "Use official reporting channels, such as ReportFraud.ftc.gov",
        "Don't feel ashamed. Talk to family or someone you trust",
        "At work, report fake bills to your IT or finance team",
      ],
      narration:
        "After you pay, there is one more trap. Someone contacts you and says, we can get your money back. They may say they are a lawyer, a recovery company, or a government agency. Then they ask for a fee first. The FTC warns that scammers may contact you after a loss and demand an upfront fee to recover your money. Don't pay them or give them personal information. Government agencies don't charge you to issue a refund. Use official reporting channels, such as Report Fraud dot F T C dot gov. And don't feel ashamed. Talk to your family or someone you trust. At work, fake bills also arrive at company email addresses. Some look like invoices for things the company never ordered. Don't pay them or call them. Report them to your IT or finance team.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Don't call. Don't pay first. Never share gift card numbers.",
      narration:
        "Let's sum up. These fake bills reach you in many ways, by text, email, mail, or a screen that pops up while you browse. If you get a bill you don't recognize, don't call and don't pay. A screen that pops up on its own does not mean you owe anything. Never pay a fee to get a prize. Never give gift card numbers or PINs to someone demanding payment. If you already paid, contact the gift card company, your bank, or your card company right away, and report it at Report Fraud dot F T C dot gov. Now, please go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "You get the email below. You don't remember buying this plan. What is the best response?",
      sample: {
        kind: "email",
        email: {
          fromName: "Renewal Services",
          fromAddress: "support@renewal-services.example",
          subject: "Your Example Antivirus plan renewed for $289.00",
          body: [
            "Your plan has been renewed, and $289.00 will be charged today.",
            "To cancel and get a refund, call within 24 hours: (202) 555-0151",
          ],
        },
      },
      choices: [
        { id: "a", label: "Avoid that number. Check current account activity independently" },
        { id: "b", label: "Call the number right away so the charge is canceled in time" },
        { id: "c", label: "Reply to the email and ask what the charge is for" },
        { id: "d", label: "Let them connect to your computer so they can process the refund for you" },
      ],
      correctChoiceId: "a",
      explanation:
        "The number in the email may lead straight to the scammer. Check your current account activity or contact the company through a number you already know is real. A charge may take time to appear, so a missing charge alone doesn't settle the question.",
    },
    {
      id: "q2",
      prompt:
        'You tap a play button, and a screen says, "Your membership is active. $499.99 will be charged." What is true?',
      choices: [
        { id: "a", label: "A page that pops up on its own doesn't mean you owe anything" },
        { id: "b", label: "Now that the screen says it, you have to pay the whole amount it shows" },
        { id: "c", label: 'Call the "signed up by mistake" number to cancel it' },
        { id: "d", label: "Pay quickly, because paying early gets a discount" },
      ],
      correctChoiceId: "a",
      explanation:
        "The screen alone doesn't establish that you ordered anything. Don't call the number or enter personal information. Close the browser.",
    },
    {
      id: "q3",
      prompt: "A pop-up charge screen shows your device type, your IP address, and your city. What is true?",
      choices: [
        { id: "a", label: "These details alone usually don't identify you personally" },
        { id: "b", label: "They know who you are now, so paying is the only way out" },
        { id: "c", label: "Showing your IP address proves that the site must be a real one" },
        { id: "d", label: "Knowing your device type lets them see all of your files" },
      ],
      correctChoiceId: "a",
      explanation:
        "Websites can often estimate a general location from the public IP address they see. The estimate may be wrong. Scammers display it to make you think they know who you are.",
    },
    {
      id: "q4",
      prompt:
        'A letter claiming to collect a loan from Example Credit Union says, "Final notice before legal action. Call today to settle." You don\'t recognize the debt. What should you do?',
      choices: [
        { id: "a", label: "Find the lender's contact details yourself and ask them" },
        { id: "b", label: "Call the number in the letter today, before it goes to court" },
        { id: "c", label: "It has an official-sounding name, so do what it says" },
        { id: "d", label: "Pay it first, and ask questions after it is settled" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers use official-sounding names. Look up the credit union's contact details yourself and ask whether the debt is real.",
    },
    {
      id: "q5",
      prompt: "Which statement about a real debt collector is true?",
      choices: [
        { id: "a", label: "They generally must explain the debt and how to dispute it" },
        { id: "b", label: "They can refuse to explain your rights until you make a payment" },
        { id: "c", label: "They can have you arrested if you don't pay the full amount today" },
        { id: "d", label: "They never have to tell you who the debt is owed to, or how much" },
      ],
      correctChoiceId: "a",
      explanation:
        "Under federal law, debt collectors generally must provide information about the debt and your rights during their first contact or send it within five days. The information can be given orally during that first contact. A debt collector cannot legally threaten to have you arrested simply because you haven't paid an ordinary consumer debt.",
    },
    {
      id: "q6",
      prompt:
        "You get papers that look like real court papers about a lawsuit over a debt you don't recognize. What do you do?",
      choices: [
        { id: "a", label: "Verify the case independently and respond by the deadline" },
        { id: "b", label: "Throw them away, since you don't recognize the debt at all anyway" },
        { id: "c", label: "Call the number printed on the papers to settle it" },
        { id: "d", label: "Pay the amount listed so the lawsuit goes away" },
      ],
      correctChoiceId: "a",
      explanation:
        "Look up the court's number yourself and call to check. Even if the court has no record yet, your deadline may already be running. Get legal help promptly if you're unsure, and respond by the deadline. Calling the court alone may not be enough. Otherwise, the court could rule against you.",
    },
    {
      id: "q7",
      prompt: "A caller demands that you buy gift cards to settle an unpaid bill. What should you conclude?",
      choices: [
        { id: "a", label: "The payment demand is a clear sign of a scam" },
        { id: "b", label: "An order number makes the payment legitimate" },
        { id: "c", label: "A familiar company name confirms the caller's identity" },
        { id: "d", label: "Small payments are safe if the caller sends a receipt" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FTC says no real business or government agency will ever tell you to buy a gift card to pay them.",
    },
    {
      id: "q8",
      prompt: "What can happen if you give a caller a gift card number and PIN?",
      choices: [
        { id: "a", label: "They may spend the money without having the card" },
        { id: "b", label: "Nothing, unless they also get the physical card" },
        { id: "c", label: "The store will refund you if you ask within a day" },
        { id: "d", label: "Sharing the codes automatically cancels the balance" },
      ],
      correctChoiceId: "a",
      explanation:
        "The card number and PIN may let a scammer use the money without the card. They may spend it within minutes.",
    },
    {
      id: "q9",
      prompt:
        'The caller says, "If the cashier asks, just say the gift cards are for your family." Why do they say this?',
      choices: [
        { id: "a", label: "To stop the cashier from warning you it's a scam" },
        { id: "b", label: "To help you get through the cashier's line faster" },
        { id: "c", label: "Because the law says you can't tell a cashier why" },
        { id: "d", label: "So the store can send you a refund later on" },
      ],
      correctChoiceId: "a",
      explanation:
        "Cashiers may ask questions when someone buys a lot of gift cards. Telling you what to say ahead of time is a sign of a scam.",
    },
    {
      id: "q10",
      prompt:
        "After you read out gift card numbers, the caller says the first card failed and you must buy another. What is the likely reason?",
      choices: [
        { id: "a", label: "They are trying to get more money from you" },
        { id: "b", label: "A second purchase is required to activate the first card" },
        { id: "c", label: "The store automatically refunds the first purchase when you buy another" },
        { id: "d", label: "A new card is needed to confirm your identity" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers may claim that a card failed or promise a later refund to persuade you to buy more. Stop sending money.",
    },
    {
      id: "q11",
      prompt: "You get the email below. Which statement is correct?",
      sample: {
        kind: "email",
        email: {
          fromName: "National Winners Office",
          fromAddress: "notice@winners-office.example",
          subject: "You have won $1,000,000",
          body: ["You have been chosen as a winner.", "To receive your prize, pay a $150 fee today."],
          linkLabel: "Pay the fee",
          linkUrl: "https://winners-office.example/pay",
        },
      },
      choices: [
        { id: "a", label: "A demand for payment to release winnings is a scam" },
        { id: "b", label: "The fee is far less than the prize, so pay it" },
        { id: "c", label: "The official-sounding name means it is real" },
        { id: "d", label: "Open the link just to see if you really won" },
      ],
      correctChoiceId: "a",
      explanation:
        "Real sweepstakes are free, and winners are chosen by chance. A demand for a fee to release your winnings is a scam.",
    },
    {
      id: "q12",
      prompt:
        "You paid a fee to collect a prize. Then they asked for taxes, and then customs fees. Which statement is correct?",
      choices: [
        { id: "a", label: "Typical scam pattern. Stop paying; report it" },
        { id: "b", label: "You are almost there, so pay just one more time" },
        { id: "c", label: "Keep paying, or you will lose everything you already paid" },
        { id: "d", label: "Taxes are official, so you must pay them to the sender" },
      ],
      correctChoiceId: "a",
      explanation:
        "No matter how much you pay, the prize never comes. Paying more to win back what you lost only makes the loss bigger.",
    },
    {
      id: "q13",
      prompt: "You were fooled by a fake bill and paid with gift cards. What should you do first?",
      choices: [
        { id: "a", label: "Call the card issuer immediately and report the scam" },
        { id: "b", label: "Call the scammer back and ask for your money" },
        { id: "c", label: "Throw away the cards and receipts out of shame" },
        { id: "d", label: "Wait and see if more bills arrive" },
      ],
      correctChoiceId: "a",
      explanation:
        "If the money hasn't been spent yet, the company may be able to freeze it. Keep the cards and receipts, then report it at ReportFraud.ftc.gov.",
    },
    {
      id: "q14",
      prompt: "You paid a fake bill with your credit card. What is the best next step?",
      choices: [
        { id: "a", label: "Call the number on the back of your card and dispute the charge" },
        { id: "b", label: "Ask the person who sent the bill to reverse the charge" },
        { id: "c", label: "Pay your card bill as usual and try to forget about it" },
        { id: "d", label: "Use the link in the bill to cancel your card online" },
      ],
      correctChoiceId: "a",
      explanation:
        "Call your card issuer promptly and ask how to dispute the charge. For a credit card billing error, make sure your written dispute reaches the issuer at the designated address within sixty days after the first statement showing the error was sent.",
    },
    {
      id: "q15",
      prompt:
        'After you lose money to a scam, a stranger calls out of the blue and says, "Send us $500 today, and we\'ll recover your money." What should you do?',
      choices: [
        { id: "a", label: "Refuse the unexpected offer. Don't pay an upfront fee" },
        { id: "b", label: "Pay the fee, as long as they promise to get all of the money back" },
        { id: "c", label: "Pay the fee, as long as it is less than the amount you lost" },
        { id: "d", label: "Trust them, since they already know the details of your case" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers target people who have already lost money. An unexpected offer to recover your money for an upfront fee is a warning sign. Don't pay or share personal information.",
    },
    {
      id: "q16",
      prompt:
        "You lost money through the internet. Which website belongs to the FBI's Internet Crime Complaint Center?",
      choices: [
        { id: "a", label: "ic3.gov" },
        { id: "b", label: "ReportFraud.ftc.gov" },
        { id: "c", label: "consumerfinance.gov" },
        { id: "d", label: "fbi-refund-center.example" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FBI's Internet Crime Complaint Center is at ic3.gov. ReportFraud.ftc.gov is where you report to the FTC, and consumerfinance.gov is the Consumer Financial Protection Bureau.",
    },
  ],
};
