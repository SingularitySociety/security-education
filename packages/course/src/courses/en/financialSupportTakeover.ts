import type { Course } from "../../types.ts";

export const englishFinancialSupportTakeoverCourse: Course = {
  id: "en-financial-support-takeover",
  title: "Account Takeovers by Fake Bank and Brokerage Support",
  summary:
    "Follow a fictional example of how fake support from a bank, brokerage, or card company reaches you by text, phone call, email, or search ad. Learn how fake sites and requests for your one-time code lead to an account takeover, the signs to watch for, how to protect yourself, and what to stop, change, and keep if you already typed something in.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Fake Bank Support Takeovers",
      subtitle: "How it reaches you, how to spot it, how to protect yourself",
      narration:
        "In this lesson, you will learn about scams where criminals pretend to be support staff from a bank, a brokerage, or a card company. A brokerage is a company where you buy and sell investments, like stocks. The criminal tells you there was fraud on your account, to make you worried. Then, through a fake website or a phone call, they get your password and your one-time code. They use these to get into your account and move your money. Because they pretend to be the very people who protect you, it's easy to be fooled. You will learn four things. How these messages reach you. How to tell they're fake. How to protect yourself every day. And what to do if you already typed something in. Let's start with one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "A text one night (a fictional example)",
      steps: [
        { label: 'A late-night text: "Fraud alert. Verify today"', detail: "In his bank's name", tone: "danger" },
        { label: "He taps the link. It looks like his bank", detail: "A copy of the real page", tone: "danger" },
        { label: "He types his username and password", detail: "Just as it asks", tone: "danger" },
        {
          label: "A code arrives from his real bank. He types it in",
          detail: "From the real bank, typed into the fake page",
          tone: "danger",
        },
        {
          label: "Next morning: locked out, money sent away",
          detail: "Password changed, money gone",
          tone: "danger",
        },
      ],
      narration:
        "This is Mark's story. It is made up. Mark uses online banking. Online banking lets you use your bank from your phone or computer. One night, a text message arrives on Mark's phone, in his bank's name. It says, we detected unusual activity on your account. Verify your identity today. Mark is worried, and taps the link. A page that looks just like his bank's opens. He types his username and password, as it asks. Then a code arrives on his phone. It's a one-time code, a number used once to confirm a sign-in. And it really did come from his bank. Mark types that code into the page too. The next morning, he can't sign in to his bank's app. His password has been changed. His money was sent to an account he doesn't know. That page was fake. So why did a code come from his real bank? Let's go step by step.",
    },
    {
      id: "words",
      kind: "points",
      heading: "First, a few words",
      points: [
        "One-time code: a temporary code to confirm it's you",
        "Domain: a name used to reach a website",
        "Phishing: fake messages or sites that trick you",
        "Remote access: someone controls your device from afar",
      ],
      narration:
        "Before we go on, let's check a few words. A one-time code is a short code used when you sign in or send money. It works only once, and only for a short time. It's also called a verification code. Depending on your bank, it may arrive by text, or show up in an app. A domain is a name used to reach a website. Checking it can help you spot a fake, but it can't prove who owns or runs the site. Phishing is when someone uses a fake message or website to trick you into sharing sensitive information or taking an unsafe action. Remote access means someone controls your phone or computer from somewhere else. Some remote access apps let another person see your screen and control your device.",
    },
    {
      id: "chain",
      kind: "flow",
      heading: "How a takeover usually goes",
      steps: [
        { label: "A fraud alert by text, email, or call", detail: "Meant to worry you", tone: "danger" },
        { label: "A fake site, or fake support staff", detail: "The fake help desk", tone: "danger" },
        { label: "You type or say your password and code", detail: "Username, password, code", tone: "danger" },
        { label: "They change your password and contacts", detail: "Password, contacts, payees", tone: "danger" },
        { label: "They move money: transfers, trades, crypto", detail: "Transfers and trades", tone: "danger" },
      ],
      narration:
        "Let's look at the whole picture. First, a message arrives by text, email, or phone call. It says there was fraud on your account. If you respond in a hurry, you reach a fake website, or a fake support person. There, you type in or say your username, password, and one-time code. The criminal uses them to sign in to the real service. They change your password and contact details, to lock you out. And then they move your money somewhere else.",
    },
    {
      id: "sms",
      kind: "sms",
      sms: {
        sender: "(415) 555-0164",
        text: "Example Bank: We detected unusual activity and have temporarily restricted your account. Verify your identity today to restore access.",
        linkUrl: "https://example-bank.secure-check.example/login",
      },
      redFlags: [
        { target: "sender", label: "A familiar-looking number doesn't prove who sent it" },
        { target: "text", label: '"Restricted" and "today" rush you' },
        { target: "link", label: "The registered domain is secure-check.example" },
      ],
      narration:
        "Here is a made-up example of a text like this. It says unusual activity was found, so your account has been restricted, and asks you to verify your identity today, using the link. A familiar-looking number or a bank's name in the message doesn't prove it came from your bank. Now look at the web address. The bank's name is only at the start. The registered domain on the right, secure dash check dot example, is a different one. Don't sign in from a link in a message like this, and don't type a one-time code into a page it opens. Open your bank's official app yourself, or call the number on the back of your card.",
    },
    {
      id: "phone",
      kind: "conversation",
      channel: "phone",
      contactName: "Example Bank Security (self-described)",
      contactDetail: "A call about suspected fraud",
      messages: [
        { from: "them", text: "Someone has requested a large transfer overseas from your account." },
        { from: "them", text: "To stop it, we need to verify you. Read me the code we just sent." },
        { from: "me", text: "Um, the code is..." },
        { from: "them", text: "Please hurry. The transfer is about to go through." },
      ],
      redFlags: [
        'Pretends to protect you: "to stop the transfer"',
        "Asks you to read out a code that just arrived",
        '"Hurry" takes away your time to think',
      ],
      narration:
        "It can also come as a phone call from someone who says they're from your bank's security team. They say a suspicious transfer was requested, and that to stop it, they need to verify you. Please read me the code we just sent. In fact, at that moment, the criminal is trying to sign in to your account, or approve a transfer. The real service sent you that code, and the criminal wants you to read it to them. A one-time code is how the service checks that it's really you. Whatever reason you're given, and whoever asks, never tell anyone your code.",
    },
    {
      id: "realtime",
      kind: "flow",
      heading: "Even your code can be stolen on the spot",
      steps: [
        { label: "You type your password into a fake site", detail: "Username and password", tone: "danger" },
        { label: "The criminal signs in to the real site at once", detail: "Uses it right away", tone: "danger" },
        { label: "The real site sends a code to your phone", detail: "To your phone", tone: "normal" },
        { label: 'The fake page asks: "Enter your code"', detail: "Asks for the code", tone: "danger" },
        { label: "The criminal uses the code right away", detail: "Sign-ins and transfers go through", tone: "danger" },
      ],
      narration:
        "The same thing happens on a fake website. This is what happened to Mark. When you type in your username and password, the criminal immediately tries them on the real site. So the real service sends a one-time code to your phone. The fake site then shows a page that says, enter your code. Whatever code you type, the criminal uses on the spot. This is called real-time phishing. Real time means right away. A code that comes from the real service doesn't prove the page you're on is safe.",
    },
    {
      id: "url",
      kind: "url",
      heading: "Don't sign in from a search or an ad",
      urls: [
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "example-bank.example", isRegisteredDomain: true },
            { text: "/login", isRegisteredDomain: false },
          ],
          verdict: "safe",
          note: "The official domain, saved as a bookmark",
        },
        {
          parts: [
            { text: "https://", isRegisteredDomain: false },
            { text: "example-bank-login.example", isRegisteredDomain: true, isLookalike: true },
            { text: "/", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "A similar name from a search ad: a different domain",
        },
      ],
      narration:
        "Messages aren't the only way in. When you search for your bank's name, a fake site may appear among the ads in the results. Its name may look similar, but it's a different domain. Some people also search for a support phone number and end up calling a fake help line. Sign in from a bookmark of the official site, or from the official app. A bookmark saves a website's address in your browser, so you can open it again. When you call, use the number on the back of your card, on your statement, or in the official app.",
    },
    {
      id: "business",
      kind: "points",
      heading: "Calls that target business accounts",
      points: [
        "A caller posing as the bank asks for a work email",
        "A fake email then leads to a fake bank sign-in",
        'Some say "install this update" to get remote access',
        "Check by calling your bank contact at a known number",
        "Go offline. Call bank from another phone. Alert security",
      ],
      narration:
        "Some criminals go after company accounts. A caller says they're from the company's bank, and asks for an email address, saying it's needed for online banking paperwork. Then they send a fake email to that address, steal the sign-in details on a fake site, and send money out. Some callers say your computer needs an update, and get you to install remote access software. At work, check by calling your bank contact yourself, at a number you already know. Never install remote access software because an unexpected caller asks you to. If you already did, stop using that device for banking, and disconnect it from the internet. From another trusted phone, call your bank immediately using the number on your card or statement. At work, alert your security team. Don't use the affected device for banking again until it's been checked and secured.",
    },
    {
      id: "damage",
      kind: "points",
      heading: "What happens after a takeover",
      points: [
        "Your password or email may change, locking you out",
        "Unknown payees may appear, and money may be sent",
        "In a brokerage account, they may sell and trade",
        "Crypto? Contact the exchange or ATM operator now",
      ],
      narration:
        "So what happens after a takeover? Criminals may change your password or email address and lock you out. They may add unfamiliar payees and send money to them. In a brokerage account, criminals may sell your investments, or use your money to make trades. And money may be moved into cryptocurrency. Cryptocurrency is a form of digital money. Transfers can be very hard to reverse. If you used a cryptocurrency exchange or a crypto ATM, contact that company immediately and save the transaction details.",
    },
    {
      id: "signs",
      kind: "points",
      heading: "Signs of a fake contact, and of a takeover",
      points: [
        '"Fraud," "restricted," "today": words that rush you',
        "Asks you to verify through a message link or number",
        "Asks for a code, password, or PIN",
        "Asks you to install a remote access app",
        "Odd alerts, sudden lockout, or alerts that stopped",
      ],
      narration:
        "Let's sum up the signs. First, signs of a fake contact. It rushes you with words like fraud, restricted, or today. It asks you to verify through a link or a phone number in the message. It asks for a one-time code, a password, or a PIN. It asks you to install a remote access app. If even one of these fits, stop and check through the official app or a number you already trust. Next, signs that someone may already be in your account. You get alerts for sign-ins or transfers you didn't make. You suddenly can't sign in. Or the alerts you usually get stop coming. If this happens, check right away, the way we'll see next. But the alert itself could also be fake, so don't use its link.",
    },
    {
      id: "right-call",
      kind: "conversation",
      channel: "phone",
      contactName: "Example Bank",
      contactDetail: "You called the number on your card",
      notesKind: "keyPoints",
      messages: [
        { from: "me", text: "I got a message saying there was fraud on my account. Is that true?" },
        { from: "them", text: "Let me check. Please don't tell me your password or sign-in code." },
        { from: "me", text: "Actually, I typed my password into a page from a text link." },
        { from: "them", text: "We'll secure your account now and help you reset your password." },
      ],
      redFlags: [
        "Don't respond to the message or call itself",
        "Find the number on your card, statement, or the app",
        "Say what kind of information you shared",
      ],
      narration:
        "When a message or call like this comes, don't take any steps through it. Hang up, or close the message without using the link. Then open your bank's official app yourself, or call the number on the back of your card or on your statement. If you shared information, sent money, or had money taken, call right away. Explain what happened so they can help secure your account. Tell them what information was exposed, without repeating any password or code.",
    },
    {
      id: "prevent",
      kind: "points",
      heading: "Everyday habits that protect you",
      points: [
        "Sign in only from a bookmark or the official app",
        "Turn on alerts for sign-ins, transfers, and payees",
        "Use a passkey if your bank offers one",
        "Use a different password for each service",
        "Check your balance and activity now and then",
      ],
      narration:
        "Here are everyday habits that protect you. Sign in only from a bookmark or the official app. Turn on alerts for sign-ins, transfers, and changes to where money can be sent. If your bank or brokerage offers passkeys, set one up. A passkey is tied to the real site, so it's much harder for a fake site to collect. CISA, the federal cybersecurity agency, recommends sign-in methods that resist phishing, and passkeys are one of them. Use a different password for each service, and check your balance and account activity now and then.",
    },
    {
      id: "check",
      kind: "code",
      heading: "Look for signs of a takeover",
      language: "Example online banking settings",
      lines: [
        { text: "Email on file" },
        { text: "  mark@mail.example → help-desk@mail.example  changed yesterday", mark: "bad" },
        { text: "Transaction alerts" },
        { text: "  On → Off  changed yesterday", mark: "bad" },
        { text: "Saved payees" },
        { text: "  Example Utility Co (your usual bill)" },
        { text: "  An unknown person's account  added yesterday", mark: "bad" },
        { text: "Sign-in history" },
        { text: "  Your phone  in use now" },
        { text: "  An unknown computer  yesterday 11:12 PM", mark: "bad" },
      ],
      notes: [
        "Was your email or phone number changed?",
        "Were alerts turned off without your permission?",
        "Any payees or transfer accounts you don't know?",
        "Any sign-ins from devices you don't know?",
      ],
      narration:
        "If you entered information on a fake site, call your bank or brokerage right away. Then, from a device you trust, review your settings with their help. In this example, yesterday, the email on the account was changed to one Mark doesn't know, transaction alerts were turned off, and an unknown account was added as a payee. The sign-in history shows a computer he doesn't recognize. Criminals often change contact details and alerts first, so you won't notice. Report any unfamiliar changes. Save screenshots if you can do so without delaying the call.",
    },
    {
      id: "after",
      kind: "flow",
      itemsAtOnce: true,
      heading: "Shared data or lost money? In danger, call 911 first",
      steps: [
        {
          label: "Call bank or broker now at a known number. Wire? ic3.gov now",
          detail: "Ask them to secure the account",
          tone: "safe",
        },
        { label: "Card details exposed or misused? Call the issuer now", detail: "Card issuer", tone: "safe" },
        { label: "On a trusted device, change passwords and settings", detail: "Follow the bank's lead", tone: "safe" },
        {
          label: "Report to ic3.gov, ReportFraud.ftc.gov, police",
          detail: "The FBI, the FTC, the police",
          tone: "safe",
        },
        { label: "Save texts, links, numbers, times, and statements", detail: "Keep the evidence", tone: "safe" },
      ],
      narration:
        "If you're in immediate danger, call nine one one first. Otherwise, act right away. If you shared information, sent money, or had money taken, every minute counts. Call your bank or brokerage immediately at a trusted number. Explain what happened and ask them to secure your account. Tell them what information was exposed, without repeating any password or code. Report any payment you were tricked into making, as well as any transaction you didn't authorize. Ask whether it can be stopped or reversed. Recovery isn't guaranteed. For a fraudulent wire transfer, also report it immediately to the FBI at I C three dot gov. If your card details were exposed or your card was used, call your card issuer immediately too. Next, from a device you trust, change your password as your bank instructs, and change it on any other service where you used it. Review your contact details, alerts, payees, and signed-in devices, following your bank's guidance. Report other internet scams to the FBI at I C three dot gov too. You can also report the scam to the FTC at Report Fraud dot F T C dot gov. If money was taken, you can also report it to your local police. Keep the messages, the web addresses, the phone numbers, the times, and your statements. Don't delete them.",
    },
    {
      id: "contacts",
      kind: "points",
      itemsAtOnce: true,
      heading: "Where to get help, including someone you trust",
      points: [
        "Immediate danger? Call 911 first. Otherwise call your bank",
        "Broker or card issuer. Police, ic3.gov, ReportFraud.ftc.gov",
        "New accounts in your name? IdentityTheft.gov",
        "Bank or card complaint? consumerfinance.gov/complaint",
        "Work: tell security and the bank. Ignore recovery offers",
      ],
      narration:
        "Here's where to get help. If you're in immediate danger, call nine one one first. Otherwise, contact your bank, brokerage, or card issuer right away, at a number you trust. Report the scam to the FBI at I C three dot gov, and to the FTC at Report Fraud dot F T C dot gov. You can also report it to your local police. If someone opens accounts or uses your identity, go to Identity Theft dot gov for a recovery plan. For a complaint about a consumer banking or credit card problem, visit consumer finance dot gov slash complaint. Your financial institution can help secure your account. If the official app lets you lock your card, use that option too. At work, tell your security team and the company's bank right away. You don't have to deal with it alone. Talk to family or someone you trust. And after a scam, if someone contacts you saying they can get your money back, don't respond.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Don't act on the message. Never share codes. Act fast",
      narration:
        "Let's review. If you get a fraud alert, don't take any steps through its link or phone number. Check for yourself, in the official app or by calling the number on your card. Never tell anyone your one-time code or password, even someone who says they're from your bank. If you shared information, sent money, or had money taken, call the bank, brokerage, or card issuer involved right away. Ask whether the transaction can be stopped. From a device you trust, change your password, review your settings, and report the scam. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "You get this text message. What is the best response?",
      sample: {
        kind: "sms",
        sms: {
          sender: "(415) 555-0164",
          text: "Example Bank: We detected unusual activity and have temporarily restricted your account. Verify your identity today to restore access.",
          linkUrl: "https://example-bank.secure-check.example/login",
        },
      },
      choices: [
        { id: "a", label: "Skip the link, and open the bank's app yourself" },
        { id: "b", label: "Sign in from the link today, as it says" },
        { id: "c", label: "Reply to the text and ask if it's real" },
        { id: "d", label: "Open the link, and sign in if the page looks exactly like the bank's" },
      ],
      correctChoiceId: "a",
      explanation:
        "A rushed message with a link to a different domain is a warning sign. Check in the official app or website, opened yourself.",
    },
    {
      id: "q2",
      prompt: "Which is the registered domain in https://example-bank.account-review.example/login?",
      choices: [
        { id: "a", label: "account-review.example" },
        { id: "b", label: "example-bank" },
        { id: "c", label: "example-bank.account-review.example" },
        { id: "d", label: "/login" },
      ],
      correctChoiceId: "a",
      explanation:
        "In this example, read the host name from the right. The registered domain is account-review.example, even though the bank's name comes first.",
    },
    {
      id: "q3",
      prompt:
        "A caller says they're from your bank's security team: \"To stop a suspicious transfer, read me the code we just sent.\" What do you do?",
      choices: [
        { id: "a", label: "Hang up and verify through a trusted channel" },
        { id: "b", label: "Read it, since it will stop the transfer" },
        { id: "c", label: "Read half of the code and see what happens" },
        { id: "d", label: "Ask for their name and department, then read the code to them" },
      ],
      correctChoiceId: "a",
      explanation:
        "The code is what the criminal needs to sign in or send money. Never share it. Hang up and contact your bank through a channel you already trust.",
    },
    {
      id: "q4",
      prompt:
        "You typed your username and password into a fake site. Then a code arrives from your real bank. What is true?",
      choices: [
        { id: "a", label: "Someone may be signing in. Don't type it" },
        { id: "b", label: "A real code proves the site was real" },
        { id: "c", label: "If you don't type the code, there's no need to change your password" },
        { id: "d", label: "Codes work only once, so typing it is harmless" },
      ],
      correctChoiceId: "a",
      explanation:
        "In real-time phishing, the criminal uses your details on the real site right away, then asks for the code on the fake page.",
    },
    {
      id: "q5",
      prompt:
        "A caller claiming to be from your bank told you to install a remote access app. You did. What should you do next?",
      choices: [
        { id: "a", label: "Disconnect the device. Call from another trusted phone" },
        { id: "b", label: "Call the caller back for help using the app" },
        { id: "c", label: "Keep the app, and check your balance online" },
        { id: "d", label: "Nothing, since your bank told you to install it" },
      ],
      correctChoiceId: "a",
      explanation:
        "Someone may be controlling your device to steal sign-in details or send money. Disconnect it from the internet and call your bank immediately from another trusted phone. Use a different trusted device until the affected one is secure.",
    },
    {
      id: "q6",
      prompt: "You want to call your bank's support. Where should you get the number?",
      choices: [
        { id: "a", label: "Your card, statement, or the official app" },
        { id: "b", label: "The text message that just arrived" },
        { id: "c", label: "The first result when you search for your bank's support number" },
        { id: "d", label: "The callback number the caller gave you" },
      ],
      correctChoiceId: "a",
      explanation:
        "Numbers in messages, from callers, or from search results can lead to a fake help line. Use the number on your card, statement, or in the official app.",
    },
    {
      id: "q7",
      prompt: "Where might a temporary verification number appear?",
      choices: [
        { id: "a", label: "In a text message or an authentication app" },
        { id: "b", label: "Only on a printed monthly statement mailed to your home" },
        { id: "c", label: "On the front of every debit card" },
        { id: "d", label: "In a public directory listing every customer's name" },
      ],
      correctChoiceId: "a",
      explanation: "Delivery depends on the service. Temporary verification numbers must be kept private.",
    },
    {
      id: "q8",
      prompt: "An unexpected caller wants software installed on a work computer. Who should help assess the request?",
      choices: [
        { id: "a", label: "Your organization's security team" },
        { id: "b", label: "A technician recommended by the caller" },
        { id: "c", label: "Anyone who answers the callback number provided" },
        { id: "d", label: "A stranger offering free installation online" },
      ],
      correctChoiceId: "a",
      explanation: "Follow your workplace's approved process for software and security incidents.",
    },
    {
      id: "q9",
      prompt: "A scammer posing as a business banker asks for your work email. How could they use it?",
      choices: [
        { id: "a", label: "To send a fake email that steals sign-in details" },
        { id: "b", label: "To send you official notices from the bank" },
        { id: "c", label: "To count how many transactions the company makes" },
        { id: "d", label: "None, since an email address alone is harmless" },
      ],
      correctChoiceId: "a",
      explanation:
        "Criminals send a fake email to the address they get, steal the online banking sign-in on a fake site, and then send money out.",
    },
    {
      id: "q10",
      prompt: "What do criminals often do after taking over a bank account?",
      choices: [
        { id: "a", label: "Add unknown payees and send money" },
        { id: "b", label: "Turn on alerts to keep you informed" },
        { id: "c", label: "Only look at your balance, nothing more" },
        { id: "d", label: "Send money only to payees you set up" },
      ],
      correctChoiceId: "a",
      explanation: "An unfamiliar payee can be used to move money out of the account.",
    },
    {
      id: "q11",
      prompt: "Which unauthorized action could an intruder take in a brokerage account?",
      choices: [
        { id: "a", label: "Your investments are sold, or trades are made" },
        { id: "b", label: "The account owner's name changes on its own" },
        { id: "c", label: "The brokerage sends you a refund of your fees" },
        { id: "d", label: "Prices go up, so you come out ahead in the end" },
      ],
      correctChoiceId: "a",
      explanation:
        "Criminals who get into a brokerage account may sell your investments or use your money to make trades.",
    },
    {
      id: "q12",
      prompt: "Which step best protects you from fake sign-in sites?",
      choices: [
        { id: "a", label: "A passkey, if your bank offers one" },
        { id: "b", label: "One password for every site, so it's easy to remember" },
        { id: "c", label: "Turning off alerts because they're noisy" },
        { id: "d", label: "Opening links only in polite text messages" },
      ],
      correctChoiceId: "a",
      explanation:
        "A passkey is tied to the real site, so it's much harder for a fake site to collect. CISA recommends sign-in methods that resist phishing.",
    },
    {
      id: "q13",
      prompt: "Why turn on alerts for sign-ins, transfers, and changes to payees?",
      choices: [
        { id: "a", label: "You notice actions you didn't take sooner" },
        { id: "b", label: "Fake text messages stop arriving" },
        { id: "c", label: "You no longer need a password" },
        { id: "d", label: "Any money you lose is refunded automatically" },
      ],
      correctChoiceId: "a",
      explanation: "The sooner you notice something you didn't do, the sooner you can call your bank to stop it.",
    },
    {
      id: "q14",
      prompt: "You realize you typed your bank password into a fake site. What should you do first?",
      choices: [
        { id: "a", label: "Call a trusted number. Explain what was exposed" },
        { id: "b", label: "Post on the fake site asking it to cancel" },
        { id: "c", label: "Wait and see if anything happens" },
        { id: "d", label: "Delete the text and forget about it" },
      ],
      correctChoiceId: "a",
      explanation:
        "Every minute counts. Call your bank first to secure the account, then change your password, review your settings, and report it. Never repeat the password or code.",
    },
    {
      id: "q15",
      prompt: "The password you typed into a fake site is one you also use for other services. What do you do?",
      choices: [
        { id: "a", label: "Change it everywhere, each to a different one" },
        { id: "b", label: "Change only the bank password" },
        { id: "c", label: "Change the others only after something bad happens" },
        { id: "d", label: "Set every service to one new password they all share" },
      ],
      correctChoiceId: "a",
      explanation:
        "Criminals try stolen passwords on other services. Change each one that used it, and give each a different password.",
    },
    {
      id: "q16",
      prompt:
        "Your bank settings show that yesterday, your email was changed to one you don't know and alerts were turned off. What is right?",
      choices: [
        { id: "a", label: "Call immediately. Save evidence without delaying the call" },
        { id: "b", label: "An update changed it, so ignore it" },
        { id: "c", label: "Turn the alerts back on. Nothing else is needed" },
        { id: "d", label: "Email the new address to ask why" },
      ],
      correctChoiceId: "a",
      explanation:
        "Criminals often change contact details and alerts first so you won't notice. Call immediately and preserve evidence.",
    },
    {
      id: "q17",
      prompt: 'After you lost money, someone contacts you: "Pay a fee, and we\'ll recover your money." What do you do?',
      choices: [
        { id: "a", label: "Ignore the offer. Contact your bank independently" },
        { id: "b", label: "Pay the fee, since you'll surely get all the money back" },
        { id: "c", label: "Pay part of the fee and see what happens" },
        { id: "d", label: "Give them your account number so they can send the refund" },
      ],
      correctChoiceId: "a",
      explanation:
        "Offers to recover your money are often a second scam. Don't respond. Contact your bank, the FBI, or the FTC yourself.",
    },
    {
      id: "q18",
      prompt: "You discover an unauthorized transfer from a business account at work. What should you do?",
      choices: [
        { id: "a", label: "Alert security and the financial institution immediately" },
        { id: "b", label: "Quietly change the password, and tell no one" },
        { id: "c", label: "Bring it up at next week's meeting" },
        { id: "d", label: "Reset the computer as if it never happened" },
      ],
      correctChoiceId: "a",
      explanation:
        "Report it immediately so the bank and security team can try to stop transfers. Preserve the records.",
    },
    {
      id: "q19",
      prompt: "Which record would best document a suspicious call?",
      choices: [
        { id: "a", label: "The time, displayed number, and what was requested" },
        { id: "b", label: "Only the caller's claimed job title and their first name" },
        { id: "c", label: "A public post containing your login details" },
        { id: "d", label: "A list of the passwords you plan to reuse on other sites" },
      ],
      correctChoiceId: "a",
      explanation: "Preserve relevant call details and messages for the financial institution and investigators.",
    },
  ],
};
