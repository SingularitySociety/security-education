import type { Course } from "../../types.ts";

export const englishInvestmentRomanceScamsCourse: Course = {
  id: "en-investment-romance-scams",
  title: "Investment and Romance Scams That Use Your Bank Account",
  summary:
    "See fictional examples of how investment and romance scams reach you through texts, social media, and dating apps. Learn how a victim can be talked into moving other people's money through their own bank account, the signs that someone wants to use your account, the clues that you may already be involved, the fake recovery offers that follow, and what to do first if you already sent money.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Investment and Romance Scams",
      subtitle: "How a victim is turned into a money mule",
      narration:
        "In this lesson, you will learn how someone you meet online can do more than take your money. They can also get you to move other people's money for them. A person who receives and moves money from scam victims, at someone else's direction, is called a money mule. Without knowing it, you can become a tool for criminals. You will learn three things. First, where these scams come from, and how they reach you. Second, the signs that someone wants to use your bank account, and the clues that you may already be involved. Third, what to do if you already sent money. First, let's look at one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One person's story (fictional)",
      steps: [
        { label: "A text from an unknown number", detail: "It looks like a wrong number", tone: "normal" },
        { label: "He kindly replies", detail: '"Maybe it was meant to be." They move to a chat app', tone: "danger" },
        {
          label: "Daily chats, then an investment tip",
          detail: "On the screen, his money seems to grow",
          tone: "danger",
        },
        {
          label: "He is asked to help with investing",
          detail: "Forward money that arrives in his account",
          tone: "danger",
        },
        {
          label: "He tells his sister and calls the bank",
          detail: "He stops before moving anyone's money",
          tone: "safe",
        },
      ],
      narration:
        "This is Tom's story. It is made up. One day, a text arrived on Tom's phone from a number he did not know. It said, hi Jason, are we still on for coffee tomorrow? It looked like a wrong-number text. Tom kindly replied, sorry, you have the wrong number. The sender wrote back, oh, so sorry, but maybe it was meant to be. Then she asked him to keep chatting on another messaging app. They chatted every day, and before long, she suggested an investment. Tom put money in, and on the investment app, his money seemed to grow. About three months later, she asked him for a favor with her investing. Money would arrive in his bank account, and she wanted him to send it on to another account. Tom felt something was wrong, and told his sister. Then he called his bank and reported it. He stopped before he moved anyone's money.",
    },
    {
      id: "routes",
      kind: "points",
      heading: "Where these scams come from",
      points: [
        'Text messages: a "wrong number" from a stranger',
        "Social media ads: investment ads with famous faces",
        "Social media messages: a friendly stranger writes to you",
        "Dating apps: you think you are looking for love",
        "They often move you to a separate messaging app",
      ],
      narration:
        "These scams often start in four ways. The first is a text message, just like Tom's. It looks like it was sent to the wrong number. The second is an ad on social media. Social media sites and apps let people share photos and messages and connect with others. The ad promotes an investment, and may show a famous person's photo. The third is a direct message on social media. In this case, it's a private message from a stranger. The fourth is a dating app, where people go to meet a partner. In many cases, they soon ask you to move to a separate messaging app.",
    },
    {
      id: "numbers",
      kind: "points",
      heading: "The numbers behind these scams",
      points: [
        "FBI, 2025: about $8.6 billion lost to investment fraud",
        "Romance and confidence scams: about $929 million",
        "Both went up from 2024, in reports and in losses",
        "Crypto investment scams alone: over $7 billion",
        "Age 60 and older: about $3.5 billion in investment fraud",
      ],
      narration:
        "Now, how big is the problem? According to the FBI's Internet Crime Complaint Center, people reported losing about eight point six billion dollars to investment fraud in twenty twenty-five. That was the largest loss of any kind of scheme in its report. Romance and confidence scams cost about nine hundred twenty-nine million dollars. Both the number of reports and the reported losses went up from twenty twenty-four. The FBI reported more than seven billion dollars in cryptocurrency investment losses alone. Cryptocurrency is a form of digital money. People sixty and older reported losing about three point five billion dollars to investment fraud. And these are only the losses that people reported.",
    },
    {
      id: "chain",
      kind: "flow",
      heading: "From victim to money mule",
      steps: [
        { label: "An ad or a message", detail: 'A "wrong number" text or a friendly message', tone: "danger" },
        { label: "Moved to a chat app", detail: "Daily chats build trust", tone: "danger" },
        { label: "Fake profits, more money", detail: "Numbers on a screen push you to pay more", tone: "danger" },
        {
          label: '"Help me with my investing"',
          detail: "Money comes into your account; you send it on",
          tone: "danger",
        },
        {
          label: "Account closed, legal trouble",
          detail: "The money may be stolen from other victims",
          tone: "danger",
        },
      ],
      narration:
        "Here is the whole pattern. It starts with an ad, or a message from a stranger. You move to a messaging app, and daily chats build trust. Then you are shown an investment app where your money seems to grow. The FBI says victims are shown fake profits to get them to invest more. Sometimes, after building your trust, they ask for a favor. Money will come into your account, and they want you to send it somewhere else. That money may have been stolen from other victims. Moving it can help criminals hide where it came from, and it makes you their money mule.",
    },
    {
      id: "wrong-number",
      kind: "sms",
      sms: {
        sender: "(202) 555-0123",
        text: "Hi Jason, are we still on for coffee at the Maple Street cafe tomorrow? I'll send the notes too.",
        linkUrl: "https://chat-invite.example/add",
      },
      redFlags: [
        { target: "sender", label: "An unknown number, and it seems meant for someone else" },
        { target: "text", label: 'A "sorry, wrong number" reply starts a conversation' },
        { target: "link", label: "Invites you to add them on another chat app" },
      ],
      narration:
        "Let's look again at a text like the one Tom got. A stranger seems to confirm a coffee meeting with someone else. If you kindly reply that they have the wrong number, they apologize, keep the conversation going, and invite you to another chat app. The FTC and the Commodity Futures Trading Commission both warn that these wrong number texts can lead to fake friendships and investment scams. The FTC also says that even one reply shows them your number works. The safest choice is not to reply, and not to tap the link.",
    },
    {
      id: "helper-request",
      kind: "conversation",
      channel: "chat",
      contactName: "Amy",
      contactDetail: "Met on a dating app three months ago",
      messages: [
        { from: "them", text: "I need a favor with my investing. Only you can help me." },
        { from: "them", text: "My partner will send money to your account. Please send it on." },
        { from: "me", text: "A stranger's money, through my account?" },
        { from: "them", text: "Keep ten percent. If the bank asks, say it's a personal gift." },
      ],
      redFlags: [
        "Someone you have never met asks to use your account",
        "Money from strangers goes in, then out to another account",
        "Offers you a cut and tells you what to say to the bank",
      ],
      narration:
        "Here is another example. Someone you met on a dating app three months ago asks for a favor with their investing. They say only you can help. A business partner will send money to your account, and you should send it on to an account they name. They tell you to keep ten percent as a thank-you, and to tell your bank it's a personal gift. The money coming into your account may have been stolen from other victims. If someone you have never met in person asks to move money through your account, say no right away, and talk to your family, your bank, or the police.",
    },
    {
      id: "mule-risk",
      kind: "points",
      heading: "What can happen to a money mule",
      points: [
        "Your bank may close your account",
        "You may be charged fees, and your account may be overdrawn",
        "You could get into legal trouble, even if you didn't know",
        "Knowingly helping criminals can lead to prison or fines",
        'They pressure you: "If you stop now, you lose money"',
      ],
      narration:
        "What can happen if you become a money mule? The FTC warns that you may be charged fees, and your account may be overdrawn or closed. Even if you didn't realize the money was stolen, you could face an investigation, financial losses, or other legal trouble. The transfers can be traced back to your account. Knowingly helping criminals move money can lead to criminal charges, fines, or prison. If you suspect you're involved, stop immediately and get help. And the scammer will pressure you to keep going, saying things like, if you stop now, you will lose money.",
    },
    {
      id: "account-rules",
      kind: "points",
      heading: "Don't lend, sell, or share your account",
      points: [
        "Don't give strangers access to your account or card",
        "Don't move money for someone you met online",
        "Don't open an account for an online contact to use",
        "Never share your online banking login",
      ],
      narration:
        "Don't lend or sell access to your bank account. Never move money for an online contact through your personal account. Don't give them your debit card, your PIN, or your online banking login. A PIN is the secret number for your card. The Department of Justice says that if someone you met online or over the phone asks you to send or receive money, that person is likely trying to recruit you as a money mule. Scammers may also ask you to open a new bank or crypto account in your own name, and then let them use it. The Commodity Futures Trading Commission warns that some people open accounts for these crime groups. Say no. Never share the user name or password for your online banking, which is how you use your bank account on the internet. The same goes even if the person says they love you, or says they are a teacher or an expert.",
    },
    {
      id: "hit-signs",
      kind: "points",
      heading: "Clues that you may already be involved",
      points: [
        "Money arrived from someone you don't know",
        "You sent that money to an account they told you to",
        "Your bank asked about a transfer, or froze your account",
        "They told you what to say if your bank asks questions",
      ],
      narration:
        "Here are clues that you may already be acting as a money mule. Watch for these while you are talking with someone you met online. Money arrived in your account from someone you don't know. You sent that money to an account the other person told you to use. Your bank asked you what a transfer was for, or suddenly froze your account. The person told you what to say if the bank asks questions. If even one of these is true, don't move any more money, and go on to the next steps.",
    },
    {
      id: "already-helped",
      kind: "points",
      itemsAtOnce: true,
      heading: "If you already moved money for them",
      points: [
        "Stop. Don't move or withdraw any more money",
        "Don't send what's left to the person giving directions",
        "Tell your bank right away what happened",
        "Report it promptly to the police and the FBI",
        "Keep the chats and transfer records. Don't delete them",
      ],
      narration:
        "If you already moved money for them, don't carry this alone. Stop. Don't move or withdraw any more of the money. The Department of Justice says that if you still have money from this, don't send it to the person giving directions. Tell your bank right away what happened, and ask whether you should change accounts. Report it promptly to your local police and to the FBI at I C three dot gov. Keep the original messages, transfer records, and account details. Don't delete or alter them. They can help investigators understand what happened. If you're concerned about your own legal responsibility, consider speaking with a lawyer promptly. You don't need to tell the scammer. If you do, they may tell you to stay quiet, or ask you for more.",
    },
    {
      id: "recovery-scam",
      kind: "email",
      email: {
        fromName: "Example Asset Recovery Group",
        fromAddress: "support@asset-recovery-help.example",
        subject: "Good news: Your lost investment funds can be recovered",
        body: [
          "Your name appears on a list of investment scam victims.",
          "Our team has already traced the account that took your money.",
          "Pay a retainer fee, and we will start the process to recover all of it.",
        ],
        linkLabel: "Start your free case review",
        linkUrl: "https://asset-recovery-help.example/apply",
      },
      redFlags: [
        { target: "from", label: "A company you never contacted" },
        { target: "subject", label: "Promises your money can be recovered" },
        { target: "body", label: "Wants a fee before doing anything" },
        { target: "link", label: "A free review is advertised alongside an upfront fee" },
      ],
      narration:
        "Scammers also go after people who already lost money. This is a fake recovery company. It says it already traced the account that took your money, and asks for a fee first. The FTC says these scammers may claim to be with a government agency, a consumer group, or a law firm. If someone contacts you unexpectedly and asks for money or financial information to recover your losses, treat it as a scam. Government agencies won't charge you to release a refund. The FBI warns of fake law firms that claim to be authorized partners of government agencies. They may know the exact amounts you lost, ask for payment in crypto or gift cards, and refuse to show a license or meet on video. The FBI's Internet Crime Complaint Center will never ask for payment to recover lost funds, and does not recover funds through social media or messaging apps. Don't pay anyone who contacts you out of the blue and offers to recover your money. Look up any agency's contact information yourself.",
    },
    {
      id: "after-money",
      kind: "flow",
      itemsAtOnce: true,
      heading: "If you sent money, act right away",
      steps: [
        {
          label: "In immediate danger? Call 911 first",
          detail: "Otherwise, stop contact. Don't send more money",
          tone: "danger",
        },
        {
          label: "Call whoever handled your payment now",
          detail: "Ask them to recall the wire or bank transfer",
          tone: "safe",
        },
        {
          label: "Crypto? Call the exchange or ATM operator",
          detail: "Or the crypto ATM operator you used",
          tone: "safe",
        },
        { label: "Report it", detail: "ic3.gov, ReportFraud.ftc.gov, and local police", tone: "safe" },
        { label: "AARP helpline: 877-908-3360", detail: "Free help if you're not sure what to do", tone: "safe" },
      ],
      narration:
        "If you sent money yourself, here is what to do. If you or someone else may be in immediate danger, call nine one one first. Otherwise, stop all contact with the scammer. Don't send any more money, and don't try to negotiate to get it back. Next, contact the company you used to send the money right away. If you sent a wire or a bank transfer, call your bank or wire transfer company. Tell them it was a scam and ask them to recall the transfer. If you paid with cryptocurrency, contact the exchange or crypto ATM operator immediately. An exchange is a company where you buy and sell cryptocurrency. Ask whether they can stop the transaction or refund your money. Cryptocurrency transfers usually can't be reversed, but some states have special refund rules and deadlines. Keep your receipt. Report the fraud promptly to the FBI at I C three dot gov, whatever the amount, with the full transaction details. A quick report may help the FBI and financial institutions freeze stolen funds. There's no guarantee you'll get your money back. Also report it to the FTC at Report Fraud dot F T C dot gov, and to your local police. If a fake investment platform was involved, you can also report it to the Securities and Exchange Commission or your state securities regulator. If you are not sure what to do, call the free AARP Fraud Watch Network Helpline. Its number is on the screen.",
    },
    {
      id: "evidence",
      kind: "points",
      heading: "What to keep",
      points: [
        "Their user name, profile page, and the whole chat",
        "The ad or message that started it all",
        "Transfer receipts, bank statements, receiving accounts",
        "Crypto transaction records and wallet addresses",
        "The name and web address of the investment site or app",
      ],
      narration:
        "Keep the records that will help when you talk to the police or your bank. Don't delete them. Their user name and profile page, and the whole chat. The ad or message that started it all. Transfer receipts, bank statements, and the accounts you sent money to. If you used cryptocurrency, the transaction records and the wallet addresses you sent it to. A wallet address is like an account number for cryptocurrency. And the name and web address of the investment site or app they had you use. Scammers may delete their accounts, so take screenshots early.",
    },
    {
      id: "family-call",
      kind: "conversation",
      channel: "phone",
      contactName: "Carol (sister)",
      contactDetail: "Telling family what happened",
      notesKind: "keyPoints",
      messages: [
        { from: "me", text: "Someone I met online wants to move money through my account..." },
        { from: "them", text: "That sounds like a scam that uses people's bank accounts." },
        { from: "me", text: "But she told me not to tell anyone." },
        { from: "them", text: "You can tell me. Let's call your bank and the police together." },
      ],
      redFlags: [
        'Even if told "tell no one," you can talk to family',
        "Speak up as soon as someone asks to use your account",
        "Don't decide alone. Contact the bank and police together",
      ],
      narration:
        "Scammers tell you not to tell anyone, to cut you off from help. But you can talk about it. As soon as someone asks to move money through your account, tell your family or someone you trust. Someone outside the situation can often see what is wrong. If a family member seems to be in this situation, don't blame them. Listen, and contact the bank and the police together. At work, if you shared your company's account or payment details, report it right away to the right contact at your company, too.",
    },
    {
      id: "signals",
      kind: "points",
      heading: "Stop when you see these signs",
      points: [
        "Someone you have never met starts talking about money",
        "You are asked to receive and send on a stranger's money",
        "You are offered a cut or a fee for doing it",
        "You are told what to say if your bank asks",
        'You are told, "Don\'t tell anyone"',
      ],
      narration:
        "Here are the signs to stop. Someone you have never met in person starts talking about investing or money. You are asked to receive a stranger's money in your account and send it on. You are offered a cut or a fee for doing it. You are told what to say if your bank asks questions. And you are told, don't tell anyone. If even one of these happens, stop and talk to someone. Before working with an investment professional, use the free search tool at Investor dot gov, the investor website of the Securities and Exchange Commission. A matching name alone isn't enough. Scammers impersonate registered professionals. Contact the firm using contact information you find independently.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Don't lend your account. Don't move money. Get help fast.",
      narration:
        "Let's review. Don't talk money with someone you have never met. Say no to moving other people's money through your account. Don't pay anyone who contacts you unexpectedly and promises to recover your money. If you already sent money, tell your bank and the police right away, and be honest. If you are not sure, call the AARP Fraud Watch Network Helpline. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        'You met someone on a dating app but never in person. They write, "My partner will send money to your account. Please send it on to this account, and keep ten percent." What is the best response?',
      choices: [
        { id: "a", label: "Say no, and tell family or your bank" },
        { id: "b", label: "Agree once, since you get to keep a cut" },
        { id: "c", label: "Help, but refuse the cut so you stay out of trouble" },
        { id: "d", label: "Agree only while the amounts stay small" },
      ],
      correctChoiceId: "a",
      explanation:
        "The money may have been stolen from other victims. Moving it could make you a money mule. Refuse, whatever the amount and whether or not you're offered a cut.",
    },
    {
      id: "q2",
      prompt:
        'An online love interest asks you to "help with investing" by receiving money in your bank account and sending it on. Which statement is true?',
      choices: [
        { id: "a", label: "You could get into legal trouble, even if you didn't know it was stolen" },
        { id: "b", label: "If you were tricked, nothing can happen to you" },
        { id: "c", label: "Money moved for a partner has nothing to do with crime" },
        { id: "d", label: "Doing it just once can't affect your account" },
      ],
      correctChoiceId: "a",
      explanation:
        "Even someone who was tricked can face financial losses or an investigation. Knowingly helping criminals move money can lead to criminal charges and serious penalties.",
    },
    {
      id: "q3",
      prompt: "What can happen to a bank account that was used to move scam money?",
      choices: [
        { id: "a", label: "It may be closed, and you may be charged fees" },
        { id: "b", label: "The bank automatically returns every dollar you sent" },
        { id: "c", label: "Changing the account name prevents the bank from closing it" },
        { id: "d", label: "The bank must leave it open if you received a fee" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FTC warns that a bank may close an account used to move stolen money. You may also face fees or an overdraft.",
    },
    {
      id: "q4",
      prompt: "You get the text below from a number you don't know. What is the safest response?",
      sample: {
        kind: "sms",
        sms: {
          sender: "(202) 555-0123",
          text: "Hi Jason, are we still on for coffee at the Maple Street cafe tomorrow? I'll send the notes too.",
          linkUrl: "https://chat-invite.example/add",
        },
      },
      choices: [
        { id: "a", label: "Don't reply, and don't tap the link in the message" },
        { id: "b", label: "Kindly let them know they have the wrong person" },
        { id: "c", label: "Tap the link and add them to see who it is" },
        { id: "d", label: "Text back your name so they know who they reached" },
      ],
      correctChoiceId: "a",
      explanation:
        "A wrong-number message that turns into a friendly chat and an invitation to another app is a common way into investment and romance scams. Even one reply shows them your number works.",
    },
    {
      id: "q5",
      prompt:
        'Someone you met online but have never met in person asks, "Can I borrow your debit card and PIN for a while?" What should you do?',
      choices: [
        { id: "a", label: "Refuse, and keep your card and PIN to yourself" },
        { id: "b", label: "It's fine to lend the card if you trust them" },
        { id: "c", label: "It's fine as long as you change the PIN later" },
        { id: "d", label: "It's fine to hand it over if you rarely use that account at all" },
      ],
      correctChoiceId: "a",
      explanation:
        "Never give an online contact your debit card or PIN. They could use your account to move stolen money.",
    },
    {
      id: "q6",
      prompt:
        "Someone you met online asks you to open a new bank or crypto account in your own name, and then let them use it. What should you do?",
      choices: [
        { id: "a", label: "Say no. Crime groups collect accounts" },
        { id: "b", label: "Agree, since the account will be in your own name" },
        { id: "c", label: "Agree, as long as they pay all of the account fees" },
        { id: "d", label: "Agree, then close it after a month or so" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers may ask people to open accounts and hand them over, and the Commodity Futures Trading Commission warns that some people open accounts for these crime groups. Don't open an account in your name for someone else to control.",
    },
    {
      id: "q7",
      prompt:
        "You already forwarded money for someone you met online. More money from strangers is still sitting in your account. What should you do?",
      choices: [
        { id: "a", label: "Leave it alone and tell your bank right away" },
        { id: "b", label: "Forward the rest as they asked, and then stop" },
        { id: "c", label: "Withdraw it in cash and keep it at home" },
        { id: "d", label: "Ask the person first whether you can quit" },
      ],
      correctChoiceId: "a",
      explanation:
        "Don't move or withdraw any more money, and don't send what's left to the person giving directions. Tell your bank right away, and report it to the police and the FBI.",
    },
    {
      id: "q8",
      prompt: "A scammer asks you to erase the conversation before you speak to your bank. Why might they want that?",
      choices: [
        { id: "a", label: "To remove evidence of the instructions they gave you" },
        { id: "b", label: "To make the bank refund you faster" },
        { id: "c", label: "To make the bank process deposits more quickly" },
        { id: "d", label: "To make the original transfers disappear" },
      ],
      correctChoiceId: "a",
      explanation:
        "Keep the original chats and transfer records. They can help investigators understand what happened. Don't delete or alter them.",
    },
    {
      id: "q9",
      prompt: "After losing money to an investment scam, you get the email below. What do you conclude?",
      sample: {
        kind: "email",
        email: {
          fromName: "Example Asset Recovery Group",
          fromAddress: "support@asset-recovery-help.example",
          subject: "Good news: Your lost investment funds can be recovered",
          body: [
            "Your name appears on a list of investment scam victims.",
            "Our team has already traced the account that took your money.",
            "Pay a retainer fee, and we will start the process to recover all of it.",
          ],
          linkLabel: "Start your free case review",
          linkUrl: "https://asset-recovery-help.example/apply",
        },
      },
      choices: [
        { id: "a", label: "Likely a second trick. Don't pay; report it" },
        { id: "b", label: "They found the account already, so it is worth paying" },
        { id: "c", label: "A review costs nothing, so typing in your case details is safe" },
        { id: "d", label: "Pay once they promise a full refund in writing" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers target people who already lost money. An unexpected offer to recover your losses for an upfront fee is a warning sign. Don't pay or share personal information.",
    },
    {
      id: "q10",
      prompt:
        "A law firm contacts you out of the blue. It says it is an authorized partner of a government agency and can recover your crypto, but it won't meet on video or show a license. What should you think?",
      choices: [
        { id: "a", label: "Treat it as fake, and look up agencies on your own" },
        { id: "b", label: "Hire them, because government partners are safe" },
        { id: "c", label: "Pay only a success fee, so there is no risk" },
        { id: "d", label: "Hire them if they already know exactly how much you lost" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FBI warns of fake law firms that claim to be authorized partners of government agencies, know the amounts you lost, and refuse to show a license or meet on video.",
    },
    {
      id: "q11",
      prompt:
        "Someone you met on social media got you to send money by bank transfer to an investment app. What should you do first?",
      choices: [
        { id: "a", label: "Cut off contact and call your bank right away" },
        { id: "b", label: "Pay the withdrawal fee and see if the money comes back" },
        { id: "c", label: "Negotiate with them until they promise to repay you" },
        { id: "d", label: "Wait a few weeks, and call your bank only if you can't withdraw" },
      ],
      correctChoiceId: "a",
      explanation:
        "Don't pay more or negotiate. Call your bank right away, ask them to recall the transfer, and report it at ic3.gov.",
    },
    {
      id: "q12",
      prompt: "After a bank transfer to a scammer, what can your bank promise?",
      choices: [
        { id: "a", label: "There is no guarantee of getting the money back" },
        { id: "b", label: "Your bank must always refund the full amount" },
        { id: "c", label: "All transfers can be canceled until the next statement" },
        { id: "d", label: "A police report guarantees repayment" },
      ],
      correctChoiceId: "a",
      explanation:
        "No one can promise that money sent to a scammer will come back. Be wary of anyone who says it will.",
    },
    {
      id: "q13",
      prompt:
        "You sent cryptocurrency to a scammer. Besides reporting it to the FBI and the FTC, who should you contact right away?",
      choices: [
        { id: "a", label: "The crypto exchange or the crypto ATM operator you used" },
        { id: "b", label: "The refund desk the scammer told you about" },
        { id: "c", label: "A victims' group you found on social media" },
        { id: "d", label: "A company that promises to trace and recover crypto" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact the exchange or ATM operator immediately. Ask about stopping the transaction, refund rights, and any reporting deadlines. Keep your receipt and report the scam.",
    },
    {
      id: "q14",
      prompt: "Which set of records helps most when you report a scam to the police or your bank?",
      choices: [
        { id: "a", label: "Their profile, chats, receipts, and site address" },
        { id: "b", label: "Your own photos and the introduction you sent them" },
        { id: "c", label: "The box and the warranty from your phone" },
        { id: "d", label: "Stories you found online about the same trick" },
      ],
      correctChoiceId: "a",
      explanation:
        "Their user name and profile, the chats, transfer receipts and statements, and the name and web address of the investment site or app all help with a report.",
    },
    {
      id: "q15",
      prompt:
        'Someone you met online asks you to move money through your account and says, "Don\'t tell anyone." What do you do?',
      choices: [
        { id: "a", label: "See it as a warning. Talk to family or police" },
        { id: "b", label: "Wait until they say it's OK, then tell your family" },
        { id: "c", label: "Keep your promise and decide on your own" },
        { id: "d", label: "Tell only the person who asked you to move the money" },
      ],
      correctChoiceId: "a",
      explanation:
        "Telling you to stay quiet cuts you off from help. Even if you were told not to, you can talk to family, someone you trust, your bank, or the police.",
    },
    {
      id: "q16",
      prompt: 'The person says, "If the bank asks, say it\'s a personal gift." How should you take this?',
      choices: [
        { id: "a", label: "It's a way around bank checks. Suspect a scam" },
        { id: "b", label: "It's kind advice to speed up the bank's process" },
        { id: "c", label: "Follow it, because the truth would stop the transfer" },
        { id: "d", label: "It's fine, since banks never ask about personal gifts" },
      ],
      correctChoiceId: "a",
      explanation:
        "Telling you what to say to your bank is a way to get you past its checks. It is one of the signs to stop and get help.",
    },
    {
      id: "q17",
      prompt:
        "In the FBI's Internet Crime Complaint Center report for 2025, which kind of scheme had the largest reported losses?",
      choices: [
        { id: "a", label: "Investment" },
        { id: "b", label: "Romance and confidence" },
        { id: "c", label: "Tech support" },
        { id: "d", label: "Government impersonation" },
      ],
      correctChoiceId: "a",
      explanation:
        "Investment fraud had the largest reported losses in 2025, about $8.6 billion. Romance and confidence scams cost about $929 million.",
    },
    {
      id: "q18",
      prompt:
        "At work, you gave your company's account details to a person who was talking to you about investing. Besides contacting the affected bank and the police, what should you do?",
      choices: [
        { id: "a", label: "Report it to the right contact at your company" },
        { id: "b", label: "It's personal, so keep it from your company" },
        { id: "c", label: "Ask the person not to use the company's account" },
        { id: "d", label: "Do nothing, since you only shared account details" },
      ],
      correctChoiceId: "a",
      explanation:
        "If you shared your company's account or payment details, report it right away to the right contact at your company, as well as to your bank and the police.",
    },
    {
      id: "q19",
      prompt:
        "While you're dealing with someone you met online, which event should make you suspect that your account is being misused?",
      choices: [
        { id: "a", label: "Your bank unexpectedly asks about a transfer and freezes access" },
        { id: "b", label: "Your employer deposits your regular paycheck" },
        { id: "c", label: "A store refunds a purchase you returned" },
        { id: "d", label: "A relative repays a loan you remember making" },
      ],
      correctChoiceId: "a",
      explanation:
        "An unexpected inquiry or freeze can be a warning sign, especially when an online contact has been directing financial activity. Find out what happened through your bank's official channels.",
    },
    {
      id: "q20",
      prompt: "How can you independently check an investment professional's registration?",
      choices: [
        { id: "a", label: "Use the free search tool at Investor.gov" },
        { id: "b", label: "Check the website the contact sent you" },
        { id: "c", label: "Read the reviews inside the trading app" },
        { id: "d", label: "Ask them for a screenshot of their recent profits" },
      ],
      correctChoiceId: "a",
      explanation:
        "Investor.gov has a free registration search. A matching name doesn't prove who contacted you. Verify the person's identity with the firm through independently obtained contact information.",
    },
  ],
};
