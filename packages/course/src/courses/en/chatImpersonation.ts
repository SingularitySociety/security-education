import type { Course } from "../../types.ts";

export const englishChatImpersonationCourse: Course = {
  id: "en-chat-impersonation",
  title: "When Someone You Know Has Been Hacked",
  summary:
    "See how scammers use a friend's, relative's, or coworker's name to send convincing messages through work chat, messaging apps, texts, and email. Learn how to check unusual requests independently and what to do if someone takes over your account or you send money.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "When Someone You Know Has Been Hacked",
      subtitle: "The name is real. The person typing may not be",
      narration:
        "In this lesson, you'll learn about messages that appear to come from someone you know well, like a coworker, a friend, or a family member. They may reach you by work chat, a messaging app, a text, or an email. The name and the profile picture look real. But the person typing may be someone who took over the account. Because these messages are so hard to spot, it is important to decide in advance how you will check. Let's start by looking at how a fake can look so real.",
    },
    {
      id: "three-faces",
      kind: "points",
      heading: "Three reasons a fake can look real",
      points: [
        "The real account was hacked, and someone else is using it",
        "A display name and photo can be copied onto a new account",
        "The sender address on an email can be faked",
        "What you see on the screen can't prove who it is",
      ],
      narration:
        "There are three reasons a fake message can look real. First, the real account may have been hacked. Someone else got in, and is now sending messages as your friend. Second, a display name and profile picture can be copied. Anyone can create a new account and give it your boss's name, or the name of your I T help desk, and use their photo. Third, the sender address on an email can be faked. So what you see on the screen, the name, the picture, and the address, can't prove who is really writing.",
    },
    {
      id: "friend-gift-cards",
      kind: "conversation",
      channel: "chat",
      contactName: "Megan Brooks (friend)",
      contactDetail: "Messaging app. A friend you have known for years",
      messages: [
        { from: "them", text: "Hey! Long time. Are you around right now?" },
        { from: "them", text: "I need a favor. Can you buy two gift cards for me?" },
        { from: "them", text: "Send photos of the backs, with the PINs. I'll pay you back." },
        { from: "them", text: "I can't take calls right now. Sorry!" },
      ],
      redFlags: [
        "A friend's real account can be hacked",
        "Asks for gift card numbers and PINs",
        "Says they can't take calls, so you can't check",
      ],
      narration:
        "First, a personal example. A message arrives from Megan, a friend you have known for years. She asks you to buy gift cards at a store, and send her photos of the backs of the cards. She says she will pay you back, and she can't take calls right now. Saying she can't take calls keeps you from checking with her by voice. The account is really Megan's. But someone else may be using it. A familiar account, with years of past messages, can make an unusual request seem believable. Once someone has the number and the PIN on the back of a gift card, they can use the money right away, without the card itself. The FTC warns that anyone who demands payment with a gift card is a scammer. A request to buy gift cards and send the numbers is a reason to stop, whoever it seems to come from.",
    },
    {
      id: "code-request",
      kind: "conversation",
      channel: "chat",
      contactName: "Jason Miller (friend)",
      contactDetail: "Messaging app. A friend you have known for years",
      messages: [
        { from: "them", text: "Sorry, I signed up for something with your number by mistake." },
        { from: "them", text: "You should get a 6-digit code by text in a second." },
        { from: "them", text: "Can you just send it to me here?" },
      ],
      redFlags: [
        "A friend's account, but maybe not your friend typing",
        "Asks for a code that was sent to your phone",
        "Your code can let them take over your account",
      ],
      narration:
        "Next is a request for a code. The message says, sorry, I used your phone number by mistake, please send me the code you just got. But the code was sent to your phone for a reason. The person may be signing in to your account, or setting up a new account in your name. If you share it, they may take over your account and send the same message to your friends, in your name. A one-time code is only for you. Never share it, no matter who asks, even someone who says they are from your bank.",
    },
    {
      id: "vote-link",
      kind: "conversation",
      channel: "chat",
      contactName: "Ashley Reed (friend)",
      contactDetail: "Social media direct message. A friend you know",
      messages: [
        { from: "them", text: "My friend's daughter is in an art contest. Can you vote for her?" },
        { from: "them", text: "Use this link, and sign in with your messaging app account." },
        { from: "me", text: "(The page asks for my phone number, password, and code)" },
      ],
      redFlags: [
        "A contest or a prize is used to get you to sign in",
        "A phone number, password, and code let them take over",
        "Your hacked account then asks your friends for money",
      ],
      narration:
        "Some of these scams don't start with money at all. A friend sends you a direct message on social media. Her friend's daughter is in an art contest. Can you vote for her? The link opens a page that looks like a sign-in page for your messaging app. It asks for your phone number, your password, and the code sent to your phone. If you type them in, your account can be taken over. Then your account sends messages to your friends, asking them for money. This is how account takeovers spread, from one friend to the next.",
    },
    {
      id: "coworker-chat",
      kind: "conversation",
      channel: "chat",
      contactName: "Kevin Tran (Sales)",
      contactDetail: "Company chat. A coworker on your team",
      messages: [
        { from: "them", text: "Hi, I need you to look at a document right away." },
        { from: "them", text: "Open it from this shared link. Sign in with your work account." },
        { from: "me", text: "It's not in our usual shared folder?" },
        { from: "them", text: "Just this once. It's urgent, so please hurry." },
      ],
      redFlags: [
        "A coworker's real account can be hacked",
        "Asks you to sign in to your work account somewhere new",
        '"Just this once" pressures you to skip normal checks',
      ],
      narration:
        "The same thing can happen in your company's work chat. Kevin, a coworker on your team, asks you to open a document from a shared link, and sign in with your work account. The account is real. But the file isn't in the usual shared folder, and he says, just this once. When someone takes over a work account, they can use the company chat to send coworkers to a fake sign-in page. The way to spot it is not the name. It is what you are being asked to do.",
    },
    {
      id: "external-helpdesk",
      kind: "conversation",
      channel: "chat",
      contactName: "IT Help Desk (Internal)",
      contactDetail: "Label: External. First chat with this account",
      messages: [
        { from: "them", text: "This is IT. We found a problem with your computer." },
        { from: "them", text: "We'll share your screen and fix it. Please install this app." },
        { from: "them", text: "It's affecting your work, so please do it right now." },
      ],
      redFlags: [
        'Says "Internal," but has an "External" label',
        "A first chat asks you to install a remote access app",
        '"Right now" takes away your time to check',
      ],
      narration:
        "Some work chat tools let people outside the company send you messages. Scammers use this. They name their account something like, I T Help Desk, Internal, and start a chat with you. Look closely, and you may see a label that says, External. Then they ask to share your screen, and to install an app that lets them control your computer from far away. If someone claims to be from inside your company, but the chat shows an External label, stop right there.",
    },
    {
      id: "from-spoof",
      kind: "email",
      email: {
        fromName: "Accounts Payable",
        fromAddress: "ap@example-corp.example",
        subject: "Important: Change to a vendor's bank account",
        body: [
          "Our vendor, Example Supply, has sent us new bank details.",
          "Please pay today's invoice to the new account below.",
          "This is urgent, so reply to this email to confirm.",
        ],
      },
      redFlags: [
        { target: "from", label: "Looks like your company's address, but it can be faked" },
        { target: "subject", label: "A bank account change is a classic target" },
        { target: "body", label: '"Reply to this email" limits how you check' },
      ],
      narration:
        "The sender address on an email doesn't prove who sent it either. This email seems to come from your own company's accounts payable team. A sender address can be forged, and email security checks don't catch every fake. A display name is even easier to fake. Anyone can type in any name they want. And even when the address is genuine, a real account may have been hacked. So you can't decide from the sender alone. If an email asks you to change where money goes, and to confirm by replying to it, that alone is a warning sign.",
    },
    {
      id: "flow",
      kind: "flow",
      heading: "When an odd request comes in",
      steps: [
        {
          label: "Don't answer right away",
          detail: "Never share codes. No money or sign-ins on the spot",
          tone: "danger",
        },
        {
          label: "Don't check through the same chat or email",
          detail: "Don't reply, or call a number in the message",
          tone: "danger",
        },
        {
          label: "Contact them another way you already know",
          detail: "A saved number, the company directory, in person",
          tone: "safe",
        },
        {
          label: "Check with family, your manager, finance, or the vendor",
          detail: "At work, your manager, finance, or the vendor",
          tone: "safe",
        },
        {
          label: "Warn the real person. At work, report to security",
          detail: "At work, report it to your security team",
          tone: "normal",
        },
      ],
      narration:
        "If even one part of a request seems unusual, stop and check. Don't answer right away. Never share a sign-in code. Don't send money, give out account details, or follow a sign-in link under pressure. Next, don't check through the same chat or email. If you ask, is this really you, the person who took over the account will just say yes. Don't call a phone number written in the message, either. Instead, contact the person another way you already know. Use the number saved in your phone, the company directory, or talk in person. When money or important information is involved, check with others too. At work, that could be your manager, the finance team, or the vendor's contact person. In your personal life, it could be family members. If something seems off, let the real person know, and at work, report it to your security team.",
    },
    {
      id: "callback",
      kind: "conversation",
      channel: "phone",
      notesKind: "keyPoints",
      contactName: "Kevin Tran (Sales)",
      contactDetail: "Mobile number from the company directory",
      messages: [
        { from: "me", text: "Kevin, did you just send me a document link in chat?" },
        { from: "them", text: "No, I didn't. I've been out of the office all day." },
        { from: "me", text: "Your account may be hacked. I didn't open it. I'll report it." },
        { from: "them", text: "Thanks. I'll call the security team right now too." },
      ],
      redFlags: [
        "Checked with a number from the directory, not the chat",
        "Once he said he didn't send it, she left the link alone",
        "Told both Kevin and the company's security team",
      ],
      narration:
        "Here is the right way to check on Kevin's message. Instead of asking in the chat, she calls the mobile number listed in the company directory. Kevin says he didn't send anything. His account has probably been taken over. So she doesn't open the link, and she reports it to the company's security team. Kevin also contacts them right away. Don't worry that calling to check is rude. It also helps protect the other person's account.",
    },
    {
      id: "personal",
      kind: "points",
      heading: "With family and friends, agree in advance",
      points: [
        "Possible immediate danger? Call 911 first",
        "Never share sign-in codes. Verify money requests separately",
        "Call them yourself at a number you already saved",
        "A voice can be faked. Use a family code word too",
        "Agree on the code word in person. Don't write it in chat",
      ],
      narration:
        "With family and friends, it helps to agree in advance. If someone may be in immediate danger, call nine one one first. Never share a sign-in code, even with someone you know. Otherwise, if someone asks for money, call them yourself at a number you already have saved. Voices can be copied with A I, so don't decide based on a voice alone. The FBI suggests that families create a secret word or phrase to check who is calling. Agree on it in person, and don't write it in a chat or a notes app. If an account is taken over, the old messages in it can be read too.",
    },
    {
      id: "admin",
      kind: "points",
      heading: "At work, limit accounts and what they can see",
      points: [
        "Disable unused access and follow record retention rules",
        "Add outside guests only to the channels they need",
        "Accept outside chats only from people you work with",
        "Require two-step sign-in. Limit administrator access",
      ],
      narration:
        "At work, the people who manage the chat tool have a big role too. Accounts of people who have left, outside guests who no longer need access, and connected apps no one uses, should be handled by the company's process. Disable access promptly. Preserve any records the company needs to keep, and remove accounts or apps only when company policy and retention requirements allow it. Accounts left behind are a way in for attackers. When you invite people from outside the company, add them only to the channels they need, not the whole workspace. Accept chats from outside only from the organizations you work with. And require a second step to sign in, and keep the number of administrators small.",
    },
    {
      id: "if-hijacked",
      kind: "flow",
      heading: "If your own account is taken over",
      steps: [
        {
          label: "At work, contact your security team immediately",
          detail: "Follow their instructions",
          tone: "danger",
        },
        {
          label: "Use a trusted device to change your password",
          detail: "And anywhere you reused it",
          tone: "danger",
        },
        {
          label: "Sign out everywhere. Check recovery settings",
          detail: "Recovery info, connected apps, forwarding rules",
          tone: "normal",
        },
        {
          label: "Locked out? Contact the account provider",
          detail: "Use its official help page, not a link in a message",
          tone: "normal",
        },
        {
          label: "Warn your contacts through another channel",
          detail: '"Don\'t act on requests from my account"',
          tone: "safe",
        },
      ],
      narration:
        "If your account may have been taken over, act right away. At work, contact your security team first and follow their instructions. For a personal account, use a trusted device and open the service yourself. Change your password, and change it anywhere else you used it. Sign out of all devices using the account's security settings. Turn on multi-factor authentication if it's available. Check your recovery email, phone number, sign-in methods, connected apps, and email forwarding rules. Save evidence of unauthorized changes and undo them. If you can't sign in, use the account provider's official recovery process. Don't use a link in a message you received. Warn your contacts through another channel.",
    },
    {
      id: "report",
      kind: "points",
      itemsAtOnce: true,
      heading: "If you shared information or sent money",
      points: [
        "Shared a password or code? Contact the account provider",
        "Sent gift card numbers? Call the gift card issuer",
        "Sent money? Call your bank, card issuer, or payment service",
        "Keep proof. ReportFraud.ftc.gov, ic3.gov and local police",
        "At work, contact your security team immediately",
      ],
      narration:
        "If you shared a password or a one-time code, contact the company that runs the affected account immediately. A one-time code can't be changed. Follow the account recovery steps we just covered. If money is involved, contact the bank, card issuer, or payment service you used right away. Ask whether they can stop or reverse the payment. Don't delete the messages. Take screenshots and keep your receipts. If you sent gift card numbers, contact the company that issued the gift card right away. Tell them the card was used in a scam, and ask whether they can freeze the money or give a refund. Keep the cards and the receipts. If you typed in a card number or bank details, call your bank or card issuer, using the number on the back of your card. Getting money back is often hard, but the sooner you call, the better. Then report it to the FTC at Report Fraud dot F T C dot gov, and to the FBI at I C three dot gov. You can also contact your local police. At work, tell your security team right away, even at night or on a weekend.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Don't answer right away. Check another way",
      narration:
        "Let's review. A name, a picture, or a sender address does not prove who someone is. If even one part of a request seems unusual, stop. Never share a sign-in code. Check with the person, and with others involved, through another channel you already know. At work, disable access no one needs, and limit what outside guests can see. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        "A friend you have known for years messages you: buy gift cards at a store and send photos of the backs. What should you do?",
      choices: [
        { id: "a", label: "Don't send anything. Call her at a number you already saved" },
        { id: "b", label: "Buy the cards, since you know her" },
        { id: "c", label: 'Ask in the same chat, "Is this really you?" and send if she says yes' },
        { id: "d", label: "Send the numbers if the total is small enough" },
      ],
      correctChoiceId: "a",
      explanation:
        "This is a common trick from a hacked account. Asking in the same chat doesn't help, because the person who took over the account will say yes. Check another way you already know.",
    },
    {
      id: "q2",
      prompt: "Someone gets the number and PIN from the back of your gift card. What is true?",
      choices: [
        { id: "a", label: "They can spend the money without the card itself" },
        { id: "b", label: "As long as you keep the card, they can't use the money" },
        { id: "c", label: "A photo of the numbers is safer than typing them out" },
        { id: "d", label: "It takes days before anyone can spend it, so there's no rush" },
      ],
      correctChoiceId: "a",
      explanation: "The number and PIN can be enough to spend the balance without possessing the physical card.",
    },
    {
      id: "q3",
      prompt:
        'A friend\'s account messages you: "I used your number by mistake. Send me the 6-digit code you just got." What is the right way to think about it?',
      choices: [
        { id: "a", label: "Never share it, even with a friend" },
        { id: "b", label: "Send it right away, since your friend is stuck" },
        { id: "c", label: "Sending only the first three digits is fine" },
        { id: "d", label: "Reading it out on a phone call is safe" },
      ],
      correctChoiceId: "a",
      explanation:
        "That code may be signing someone in to your account, or setting one up in your name. A one-time code is only for you.",
    },
    {
      id: "q4",
      prompt:
        'A coworker\'s real account in company chat says, "Just this once, open this shared link and sign in with your work account." What should you think?',
      choices: [
        { id: "a", label: "A real account can be hacked. Check another way before signing in" },
        { id: "b", label: "It's a real coworker account in company chat, so go ahead and sign in" },
        { id: "c", label: "Company chat can't be hacked, so there's no need to check" },
        { id: "d", label: "He's in a hurry, so sign in first and ask him later" },
      ],
      correctChoiceId: "a",
      explanation:
        "A hacked work account can send coworkers to a fake sign-in page. Judge by what you are asked to do, not by the name, and check another way.",
    },
    {
      id: "q5",
      prompt:
        'A first chat comes from "IT Help Desk (Internal)" with an External label. It asks you to install a remote access app. What do you do?',
      choices: [
        { id: "a", label: "Don't install it. Contact your company's usual support team" },
        { id: "b", label: "Install the app, since the name says it's internal" },
        { id: "c", label: "Share your screen only, since that part is always safe" },
        { id: "d", label: "Ask for their employee number first, and follow along if they give one" },
      ],
      correctChoiceId: "a",
      explanation:
        "An External label conflicts with the claim that this is your internal help desk. Contact your company's support team through its usual channel.",
    },
    {
      id: "q6",
      prompt: "What is true about display names and profile pictures in chat and email?",
      choices: [
        { id: "a", label: "Both can be copied, so they don't prove who it is" },
        { id: "b", label: "If the display name matches your boss, it's your boss" },
        { id: "c", label: "If the picture is a real photo of the person, it's from them" },
        { id: "d", label: "A familiar profile picture proves the account is genuine" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers can copy a name and a photo onto a new account. How it looks on screen is not proof of who it is.",
    },
    {
      id: "q7",
      prompt: "What is true about the sender address on an email?",
      choices: [
        { id: "a", label: "It can be faked, so it alone can't prove who sent it" },
        { id: "b", label: "An address on your company's domain always comes from inside" },
        { id: "c", label: "Senders have no way to change the address that shows" },
        { id: "d", label: "If the sender is right, the request in the email is right too" },
      ],
      correctChoiceId: "a",
      explanation:
        "A sender address can be forged. Even when the address is genuine, someone may have taken over the account.",
    },
    {
      id: "q8",
      prompt:
        "A supplier's payment instructions have unexpectedly changed. Who should confirm the change before payment?",
      choices: [
        { id: "a", label: "Your finance team and the supplier's established contact" },
        { id: "b", label: "Only the employee preparing the payment" },
        { id: "c", label: "Whoever answers the new phone number in the request" },
        { id: "d", label: "The first person at the supplier who replies to the message" },
      ],
      correctChoiceId: "a",
      explanation:
        "Confirm the change through established business contacts and follow your company's payment controls.",
    },
    {
      id: "q9",
      prompt: "Why might a scammer use an account that already has years of conversation history?",
      choices: [
        { id: "a", label: "Familiar conversations can make an unusual request seem believable" },
        { id: "b", label: "Older accounts cannot receive security alerts" },
        { id: "c", label: "Past conversations prevent the account holder from signing in" },
        { id: "d", label: "Messaging services guarantee the identity of longtime users" },
      ],
      correctChoiceId: "a",
      explanation:
        "A familiar account and its past conversations can make a new request seem trustworthy even when someone else is writing.",
    },
    {
      id: "q10",
      prompt:
        "Your coworker has confirmed that a link sent from his account is fraudulent. What should you do with the message?",
      choices: [
        { id: "a", label: "Leave the link alone, keep the chat, and report it" },
        { id: "b", label: "Open the link, since now you know he didn't send it" },
        { id: "c", label: 'Reply in the chat, "You\'re a fake," so they stop' },
        { id: "d", label: "Delete the chat so no one sees you nearly fell for it" },
      ],
      correctChoiceId: "a",
      explanation:
        "His account has probably been taken over. Don't open the link. Keep the record and report it to your security team, which also protects other coworkers.",
    },
    {
      id: "q11",
      prompt: "Your family wants a code word to check messages and calls. What is the right way to set it up?",
      choices: [
        { id: "a", label: "Agree on it in person, and don't write it in chats or notes" },
        { id: "b", label: "Decide on it in the family group chat, and leave it there for everyone" },
        { id: "c", label: "Save it in a notes app on your phone so you won't forget" },
        { id: "d", label: "Use a birthday or something anyone could look up" },
      ],
      correctChoiceId: "a",
      explanation:
        "If an account is taken over, old messages can be read too. Agree on the word in person, and keep it out of chats.",
    },
    {
      id: "q12",
      prompt: "Which is a good way to manage a company's work chat?",
      choices: [
        { id: "a", label: "Disable unused access and follow record retention rules" },
        { id: "b", label: "Keep former employees' sign-in access active indefinitely" },
        { id: "c", label: "Let anyone connect an outside app without review" },
        { id: "d", label: "Keep guest accounts active after the project ends" },
      ],
      correctChoiceId: "a",
      explanation:
        "Disable access that is no longer needed. Follow company policy and preserve records required for investigations or legal obligations.",
    },
    {
      id: "q13",
      prompt: "What is the best way to invite people from a partner company into your work chat?",
      choices: [
        { id: "a", label: "Add them only to the channels they need" },
        { id: "b", label: "Let them see every channel, just like employees" },
        { id: "c", label: "Share one employee's account with all of them" },
        { id: "d", label: "Let them invite anyone else they like into the chat" },
      ],
      correctChoiceId: "a",
      explanation: "Limiting guests to the channels they need can reduce the damage if an account is compromised.",
    },
    {
      id: "q14",
      prompt: "Your account may have been taken over. You changed your password. What else should you do?",
      choices: [
        { id: "a", label: "Sign out everywhere and check recovery and forwarding settings" },
        { id: "b", label: "Nothing more, since the password is changed" },
        { id: "c", label: "Leave the old account alone and open a new one" },
        { id: "d", label: "Wait until another suspicious message appears before doing anything else" },
      ],
      correctChoiceId: "a",
      explanation:
        "An attacker who is already signed in may stay even after a password change. Sign out of all devices, and check your recovery info, sign-in methods, connected apps, and forwarding rules.",
    },
    {
      id: "q15",
      prompt: "Your account was taken over. How should you tell your friends and business contacts?",
      choices: [
        { id: "a", label: 'Another way, like a call: "Don\'t act on requests from me"' },
        { id: "b", label: "Don't tell anyone, since it's embarrassing" },
        { id: "c", label: "Send a message to everyone only from the hacked account" },
        { id: "d", label: "Tell only the people who lose money, after it happens" },
      ],
      correctChoiceId: "a",
      explanation:
        "The hacked account may be watched or changed by the attacker. Tell people early, through another channel.",
    },
    {
      id: "q16",
      prompt:
        "You discover that gift card information you sent was used in a scam. Which organization should you contact first?",
      choices: [
        { id: "a", label: "The company that issued the gift card" },
        { id: "b", label: "The gift card store's social media page, with a public comment" },
        { id: "c", label: "The account that asked you for the cards" },
        { id: "d", label: "A recovery service from an online ad that charges a fee" },
      ],
      correctChoiceId: "a",
      explanation:
        "Call the gift card company quickly and ask whether they can freeze the money. Keep the messages, cards, and receipts, and report it at ReportFraud.ftc.gov.",
    },
    {
      id: "q17",
      prompt: "Which permission should be limited to the smallest practical group at work?",
      choices: [
        { id: "a", label: "The ability to administer the chat system" },
        { id: "b", label: "The ability to read company announcements" },
        { id: "c", label: "The ability to update a personal status" },
        { id: "d", label: "The ability to view one's own messages" },
      ],
      correctChoiceId: "a",
      explanation:
        "Administrator access gives people greater control over the system. Keep the number of administrators small.",
    },
    {
      id: "q18",
      prompt: "A fraudulent voting page captures someone's messaging account details. How can the scam spread?",
      choices: [
        { id: "a", label: "The compromised account can approach other people the victim knows" },
        { id: "b", label: "Every account that views the contest automatically loses money" },
        { id: "c", label: "All votes are converted into purchases" },
        { id: "d", label: "The contest organizer must reimburse the participants" },
      ],
      correctChoiceId: "a",
      explanation: "A compromised account can carry convincing requests to the victim's contacts.",
    },
  ],
};
