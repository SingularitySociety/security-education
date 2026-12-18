import type { Course } from "../../types.ts";

export const englishFakePoliceCourse: Course = {
  id: "en-fake-police",
  title: "Fake Police and Government Agent Calls",
  summary:
    "See a fictional example of how a call from someone posing as the police, the FBI, Social Security, or another government agency reaches your phone. Follow how it moves to a video call, a fake warrant, and an order to keep quiet, and ends with a demand for money or personal information. Learn how to spot it, and what to do if you already sent money or shared information.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Fake Police and Government Agent Calls",
      subtitle: "Break the chain from a phone call to a money transfer",
      narration:
        "In this lesson, you will learn how scammers pretend to be the police or a government agency to steal your money and personal information. They may say they are a detective, a sheriff's deputy, an FBI agent, or someone from Social Security, the IRS, or the Federal Trade Commission, also called the FTC. The FTC calls these government impersonation scams. You will learn three things. First, how these scams reach you, and how they play out. Second, how to recognize an impersonator. Third, what to do when something feels wrong, and what to do if you already sent money or shared information. Let's start with one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One person's story (fictional)",
      steps: [
        { label: "A call to her cell phone", detail: "The caller says he is a federal agent", tone: "normal" },
        {
          label: '"Your bank account was used in a crime"',
          detail: "She gets scared and keeps listening",
          tone: "danger",
        },
        { label: "Moved to a video call", detail: "A man in uniform shows a badge and a warrant", tone: "danger" },
        {
          label: '"Tell no one. Move your savings"',
          detail: '"It\'s the only way to clear your name"',
          tone: "danger",
        },
        {
          label: "She hangs up and calls the police",
          detail: "Using a number she looked up herself",
          tone: "safe",
        },
      ],
      narration:
        "This is Jessica's story. It is made up. Jessica is in her thirties. One afternoon, her cell phone rang. The number looked like it came from a nearby city. The caller said he was a federal agent. But scammers can fake caller ID to show any name or number they want. Caller ID is the name or number that shows on your phone when someone calls. The caller said a bank account in her name had been used to launder money. Money laundering means hiding where money from a crime came from. Then he said he would explain everything on a video call, and asked her to switch to a messaging app. On the video call, a man in uniform held up a badge and an arrest warrant with her name on it. An arrest warrant is a court order that allows police to arrest someone. He told her not to tell anyone, and to move her savings to clear her name. Jessica was scared. But she hung up, looked up her local police department's non-emergency number herself, and called it. She learned that this is a common scam. This kind of scam can reach anyone with a phone.",
    },
    {
      id: "who",
      kind: "points",
      heading: "It's not only older adults who get these calls",
      points: [
        "Anyone with a phone can get these calls, at any age",
        "FTC, 2024: younger adults also reported fraud losses",
        "Older adults reported more very large impersonation losses",
        "They pose as police, courts, the FBI, IRS, or SSA",
      ],
      narration:
        "These scams are not just a problem for older people. In twenty twenty-four, Federal Trade Commission data showed that adults eighteen to fifty-nine were more likely than adults sixty and older to report losing money to fraud overall, after accounting for population size. In a separate analysis, the FTC found that older adults were much more likely to report losses of over a hundred thousand dollars to scammers impersonating businesses or government agencies. The scammers pretend to be people we are taught to trust, like the police, the courts, the FBI, the IRS, or the Social Security Administration. So whatever your age, expect that you could be a target.",
    },
    {
      id: "chain",
      kind: "flow",
      heading: "One way a fake government call can unfold",
      steps: [
        { label: "A sudden call", detail: "From the police or an agency, they say", tone: "danger" },
        { label: "Handed to someone else", detail: 'A "federal agent" or "supervisor"', tone: "danger" },
        { label: "Moved to a video call or chat", detail: "On a messaging app", tone: "danger" },
        { label: "Fake papers and secrecy", detail: 'A badge, a "warrant," and "tell no one"', tone: "danger" },
        {
          label: "A demand for money or information",
          detail: 'To "protect" your money or "clear" you',
          tone: "danger",
        },
      ],
      narration:
        "Here's one way this scam can play out. You get a call from someone who says they are with the police or a government agency. Partway through, they hand you to someone else, like a federal agent or a supervisor, to make the story seem more real. Next, they move you to a video call or chat on a messaging app. There, they show you a badge and a warrant, and tell you to keep everything secret. Finally, they ask for money or personal information. They may say it is to protect your money, or to clear your name. At any point, hang up and stop following their instructions. If you've already shared information or sent money, take the recovery steps we'll cover later.",
    },
    {
      id: "first-call",
      kind: "conversation",
      channel: "phone",
      contactName: "(213) 555-0117",
      contactDetail: "Caller ID: Police Dept",
      messages: [
        { from: "them", text: "This is Detective Ross. We arrested a fraud ring today." },
        { from: "them", text: "They named you. Your bank account was used to launder money." },
        { from: "me", text: "What? I don't know anything about that." },
        { from: "them", text: "I'll transfer you to the federal agent on your case. Hold on." },
      ],
      redFlags: [
        "Tells you over the phone that you are under investigation",
        'Says criminals "named you" in a crime you know nothing about',
        "Passes you to another person to seem more real",
      ],
      narration:
        "Here is an example of a first call. The caller says he is a detective. He says the police arrested a group of criminals, and they named you as one of them. He says an account in your name was used to launder money. When you say you know nothing about it, he says he will transfer you to the federal agent on your case. Each new person makes it feel more like a real investigation. The FBI has warned that scammers impersonate law enforcement and claim your identity was used in a crime. They often fake real phone numbers and names on caller ID. So the number on your screen does not prove anything. You can hang up right now.",
    },
    {
      id: "agency-call",
      kind: "conversation",
      channel: "phone",
      contactName: "Unknown caller",
      contactDetail: "A recording that claims to be Social Security",
      messages: [
        {
          from: "them",
          text: "Social Security Administration. Your number has been suspended.",
        },
        { from: "them", text: "Press 1 now to speak with an officer." },
        { from: "me", text: "(Presses 1)" },
        { from: "them", text: "Your number was used in crimes. I'll connect you to the police." },
      ],
      redFlags: [
        "A recording says your number is suspended",
        "Pushes you to press a key to reach an officer",
        "Passes you from an agency to the fake police",
      ],
      narration:
        "The first call does not always come from the police. It can be a recording that says it is from the Social Security Administration. It says your Social Security number has been suspended, and tells you to press one to speak with an officer. If you press it, a person says your number was used in crimes, and offers to connect you to the police. The FTC says the real Social Security Administration won't threaten you or suspend your Social Security number. A robocall is a call that plays a recorded message. If an unexpected recorded call claims your Social Security number is suspended, don't press any numbers. Hang up. You can report Social Security scams to the Social Security Inspector General at O I G dot S S A dot gov.",
    },
    {
      id: "video-call",
      kind: "conversation",
      channel: "video",
      contactName: '"Special Agent Cole" (self-described)',
      contactDetail: "Video call on a messaging app",
      messages: [
        { from: "them", text: "On a video call, you won't have to come to our office." },
        { from: "them", text: "To confirm who you are, hold your ID up to the camera." },
        { from: "them", text: "Now tell me where you work, your bank, and your account number." },
        { from: "them", text: "This case is sealed. Telling your family or bank will hurt you." },
      ],
      redFlags: [
        "Moves you to a video call on a messaging app",
        "Asks for your ID, employer, and bank account number",
        "Tells you to keep it secret, cutting you off from help",
        "Pressures you to act before you can ask for help",
      ],
      narration:
        "The caller says that on a video call, you won't have to come to the office, and asks you to switch to a messaging app. To confirm who you are, he asks you to hold your driver's license or other ID up to the camera. Then he asks where you work, which bank you use, and your account number. He says the case is sealed, and if you tell your family or your bank, it will hurt you. Some scammers keep you on the line for hours, so you have no chance to ask anyone. The FBI warns about impersonators who call or text, accuse you of a crime, and demand money or sensitive information. Don't give an unexpected caller your ID or banking details. Anything you share could be used for the next demand, or to steal your identity.",
    },
    {
      id: "fake-warrant",
      kind: "sms",
      sms: {
        sender: "Agent Cole (self-described)",
        text: "A warrant has been issued in your name. Enter your full name and date of birth on the case page to view it.",
        linkUrl: "https://federal-case-portal.example/warrant",
      },
      redFlags: [
        { target: "sender", label: "An unexpected text asks for identity details" },
        { target: "text", label: 'Asks you to "view your warrant" online' },
        { target: "link", label: "A fake page that puts your name on a fake warrant" },
      ],
      narration:
        "Sometimes they send a link to a fake website. You type in your name and date of birth, and a warrant with your name on it appears. Seeing your own name can make it feel real. But it is easy for a fake site to copy the name you type into a document on the screen. An unexpected message asking you to enter personal information to view an arrest warrant is a serious warning sign. Don't open the link or type anything. Find the agency's official website yourself and contact it directly.",
    },
    {
      id: "money",
      kind: "points",
      heading: "What they want in the end",
      points: [
        'Move your money to a "safe" account to "protect" it',
        "Step-by-step coaching on new accounts and transfers",
        "Cash to a courier, gold, or a cryptocurrency ATM",
        "A promise to return your money is part of the scam",
      ],
      narration:
        "In the end, they want your money. They say your money is not safe, and that you must move it to a safe account to protect it. The FTC warns that when people think they are fixing a problem rather than sending money to a stranger, they can lose everything they have. The caller may coach you step by step, to open a new account or send a bank transfer, and even tell you what to say if the bank teller asks questions. Some scammers tell you to withdraw cash and hand it to a courier, buy gold, or put cash into a cryptocurrency ATM. Cryptocurrency is a form of digital money. They may promise to return everything when the case is closed. Don't believe that promise. If you've already sent money, acting quickly may improve your chances of recovering it. We will cover the steps later in this lesson.",
    },
    {
      id: "real-agencies",
      kind: "points",
      heading: "How to recognize an impersonator",
      points: [
        "An arrest threat unless you pay is a warning sign",
        "A demand to move savings for safety is a warning sign",
        "A badge photo or video call doesn't prove identity",
        "The IRS never accepts gift cards as payment",
        "Verify unexpected demands through official channels",
      ],
      narration:
        "Here's how to recognize an impersonator. A real government agency won't tell you to move your savings to a safe account to protect them. Don't trust a caller who threatens to arrest you unless you pay immediately. A badge, an ID card, or a warrant shown on a screen doesn't prove who you're talking to. The IRS normally contacts you first by mail about taxes you owe. It never asks for or accepts gift cards as payment. Federal courts say most contact with prospective jurors is by mail. They won't require you to give sensitive information over the phone or by email. If you're worried that a notice or a case might be real, contact the agency or court promptly using information you find independently. Don't ignore a genuine notice or miss a deadline while you check.",
    },
    {
      id: "right-call",
      kind: "conversation",
      channel: "phone",
      contactName: "Police non-emergency line",
      contactDetail: "A number she looked up herself",
      notesKind: "keyPoints",
      messages: [
        { from: "me", text: "Someone posing as an FBI agent showed me a warrant on video." },
        { from: "them", text: "That sounds like a scam we hear about. Have you sent any money?" },
        { from: "me", text: "Not yet. But I gave him my bank account number." },
        { from: "them", text: "Don't answer him again. Call your bank now, then report it." },
      ],
      redFlags: [
        "Immediate danger? Call 911 first",
        "Call a number you look up, not one the caller gives",
        "It's okay to tell someone, even if told to keep quiet",
        "Be honest about anything you already shared",
      ],
      narration:
        "If you or someone else may be in immediate danger, call nine one one first. Otherwise, hang up or end the video call. Don't call a number the caller gives you. Look up the agency's official number yourself, or call your local police non-emergency line. It is okay to talk to someone even if the caller told you to keep it secret. And be honest about anything you already shared, like your account number, so they can help you protect yourself.",
    },
    {
      id: "prevent",
      kind: "points",
      heading: "Get ready before the call comes",
      points: [
        "Use your phone's settings to block unwanted numbers",
        "Ask your phone company about call-blocking tools",
        "Think about using a call-blocking app",
        "Family rule: Hang up on pay-or-be-arrested threats",
      ],
      narration:
        "You can also get ready before a call comes. The FTC says many cell phones have settings that let you block calls from specific numbers. Your phone company may also offer call-blocking tools, so check its website or call customer service. A call-blocking app is another good option. These tools won't stop every scam call, because scammers can fake caller ID. So talk with your family and friends ahead of time. Agree that if a caller threatens arrest unless you pay, or tells you to move money to protect it, you'll hang up and verify the situation independently. That way, even if a caller tells you to keep quiet, you'll know what to do.",
    },
    {
      id: "after-money",
      kind: "flow",
      itemsAtOnce: true,
      heading: "If you already sent money, act fast",
      steps: [
        {
          label: "Immediate danger? Call 911 first",
          detail: "Then stop contact. Don't send more money",
          tone: "danger",
        },
        {
          label: "Contact your payment provider",
          detail: "Your bank, wire service, app, or card issuer",
          tone: "safe",
        },
        {
          label: "Crypto ATM? Call the operator now",
          detail: "Contact the ATM operator or the exchange",
          tone: "safe",
        },
        { label: "Report it", detail: "Local police, ReportFraud.ftc.gov, ic3.gov", tone: "safe" },
        { label: "Save the evidence", detail: "Call logs, messages, receipts. Don't reply", tone: "safe" },
      ],
      narration:
        "If you already sent money, act fast. The sooner you act, the better your chances. If you or someone else may be in immediate danger, call nine one one first. Stop all contact with the scammer. Don't send any more money or hand over any valuables. If a courier is coming, don't meet or confront them. Contact local police immediately and tell them what's happening. Contact the company you used to pay immediately. For a bank transfer, call your bank or credit union and ask whether it can reverse the transfer. If you used a payment app or wire transfer service, contact that company immediately. If the app was linked to your bank account or card, contact your bank or card issuer too. If you used a credit or debit card, call the issuer and ask about disputing the charge. For a credit card billing error, ask immediately where to send a written dispute. To protect your rights, make sure it reaches the issuer within sixty days after the first statement showing the error was sent. If you used a gift card, contact the issuer, ask it to freeze and refund any remaining balance, and keep the card and receipt. Cryptocurrency transfers usually can't be reversed. Contact the exchange or ATM operator immediately anyway. Ask about a refund and any deadlines. Keep your receipt and report the fraud promptly. If you sent cash through the United States mail, contact the Postal Inspection Service immediately. If you used a delivery company, contact that company and ask whether it can stop delivery. Getting money back is often hard, and it may not all come back. Then file a report with your local police, and report it to the FTC at Report Fraud dot F T C dot gov, and to the FBI at I C three dot gov. Save your call logs, the account names they used, messages, and receipts. Don't delete them, and don't reply to the scammers.",
    },
    {
      id: "after-info",
      kind: "points",
      itemsAtOnce: true,
      heading: "If you shared personal information",
      points: [
        "Bank login or account number: tell your bank now",
        "Social Security number or ID: go to IdentityTheft.gov",
        '"We can get your money back" for a fee? Say no',
        "Not sure what to do? AARP helpline: 877-908-3360",
        "At work: report to your company's security team, too",
      ],
      narration:
        "Even if you didn't send money, act if you shared information. If you gave out your bank account number, your online banking password, or a one-time code, call your bank right away and tell them exactly what you shared. Use a trusted device to change the password, sign out other devices, and check for transactions or account changes you didn't authorize. Follow your bank's instructions about locking or replacing the account. If you gave out your Social Security number or showed your ID, visit Identity Theft dot gov for steps to protect yourself. If your identity has been misused, you can report it there and get a free recovery plan. If someone contacts you and offers to get your money back for a fee, say no. The FTC says government agencies will never ask for money to help you get a refund. If you are not sure what to do, you can call the free AARP Fraud Watch Network Helpline. Its number is on the screen. Don't handle it alone. Talk with your family or someone you trust. If you shared company account or business information, report it to your company's security team right away.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Hang up, look up the number, report fast",
      narration:
        "Let's review. A video call, a badge, or a warrant on a screen doesn't prove a caller is genuine. If someone demands secrecy, pressures you to pay to avoid arrest, or tells you to move your savings to protect them, hang up and verify the situation independently. If you already sent money, contact your bank or payment company right away, and report it. People of any age are targeted. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        "A caller says he is a detective. He says a fraud ring he arrested named you as a member. What is the best thing to do?",
      choices: [
        { id: "a", label: "Hang up and call the police yourself" },
        { id: "b", label: "Answer all his questions to prove you did nothing wrong" },
        { id: "c", label: "Call back the number he gives you to check his story" },
        { id: "d", label: "Ask to speak with his supervisor for more details" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers impersonate police and claim your identity was used in a crime. Caller ID can be faked. Hang up and call your local police non-emergency line at a number you look up yourself.",
    },
    {
      id: "q2",
      prompt:
        'During the call, the "detective" says, "I\'m transferring you to the federal agent on your case." How should you see this?',
      choices: [
        { id: "a", label: "It could be a tactic to make the story seem real" },
        { id: "b", label: "A federal agent joining proves the case is real" },
        { id: "c", label: "The police and the FBI work together, so obey them" },
        { id: "d", label: "Once you get the agent's name and badge number, you can trust him" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers may transfer you to an accomplice to make the investigation seem real. A name or a title proves nothing.",
    },
    {
      id: "q3",
      prompt:
        'A recorded call says, "Your Social Security number has been suspended. Press 1 to speak with an officer." What do you do?',
      choices: [
        { id: "a", label: "Don't press anything. Hang up" },
        { id: "b", label: "Press 1 and explain that you did nothing wrong" },
        { id: "c", label: "Give them your Social Security number so they can lift the suspension" },
        { id: "d", label: "Call back the number on caller ID to ask what happened" },
      ],
      correctChoiceId: "a",
      explanation:
        "Social Security won't suspend your Social Security number. Don't press a key in response to this unexpected recorded threat. Hang up.",
    },
    {
      id: "q4",
      prompt: "On a video call, a man in uniform holds up a badge and an FBI ID card. What does this prove?",
      choices: [
        { id: "a", label: "Nothing. Anything shown on a screen can be faked" },
        { id: "b", label: "He is a real agent, since the ID card has his photo" },
        { id: "c", label: "He is real if the badge number matches his name" },
        { id: "d", label: "He is real, because he is wearing a uniform" },
      ],
      correctChoiceId: "a",
      explanation:
        "A badge, ID card, or uniform shown on a screen can be faked. It doesn't establish the caller's identity.",
    },
    {
      id: "q5",
      prompt:
        "During an unexpected video call about a supposed crime, the caller asks you to hold your driver's license up to the camera. What do you do?",
      choices: [
        { id: "a", label: "Refuse to show it, and hang up right away" },
        { id: "b", label: "Cover your photo and hold up the rest of it" },
        { id: "c", label: "Hold up a different ID card instead" },
        { id: "d", label: "Hold it up after the agent shows you his badge first" },
      ],
      correctChoiceId: "a",
      explanation:
        "Don't show your ID to an unexpected caller claiming to investigate you. They could misuse the information. Hang up and verify the caller independently.",
    },
    {
      id: "q6",
      prompt:
        "A caller says you missed jury duty in federal court, and asks for your Social Security number to clear it up. What is true?",
      choices: [
        { id: "a", label: "Federal courts don't require sensitive information by phone" },
        { id: "b", label: "Giving your number by phone is the normal way to clear it up" },
        { id: "c", label: "You must give it, or you will be arrested the same day" },
        { id: "d", label: "Federal courts usually call jurors before sending any mail" },
      ],
      correctChoiceId: "a",
      explanation:
        "Federal courts say they do not require anyone to give sensitive information in a phone call or email, and most contact with jurors is by mail. Don't share it. Contact the court's clerk at a number you look up yourself.",
    },
    {
      id: "q7",
      prompt: "You get this text message from someone claiming to be an agent. What should you do?",
      sample: {
        kind: "sms",
        sms: {
          sender: "Agent Cole (self-described)",
          text: "A warrant has been issued in your name. Enter your full name and date of birth on the case page to view it.",
          linkUrl: "https://federal-case-portal.example/warrant",
        },
      },
      choices: [
        { id: "a", label: "Don't open it. Check with the agency yourself" },
        { id: "b", label: "Enter your name, since a real warrant would show it" },
        { id: "c", label: "Enter only your date of birth, which is safe to share" },
        { id: "d", label: "Fill it in, then ask the police" },
      ],
      correctChoiceId: "a",
      explanation:
        "A fake site can put the name you enter on a fake warrant. Don't follow the link. Look up the agency independently and contact it directly.",
    },
    {
      id: "q8",
      prompt:
        'The caller says, "This case is sealed. If you tell your family or your bank, it will hurt you." What does this mean?',
      choices: [
        { id: "a", label: "It's a trick to keep you from getting help" },
        { id: "b", label: "It's the normal rule in a real police investigation" },
        { id: "c", label: "It means the caller has already verified your innocence" },
        { id: "d", label: "It proves the caller is a real officer" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers demand secrecy so no one can warn you. Even if you are told to keep quiet, it is okay to talk to your family, your bank, or the police.",
    },
    {
      id: "q9",
      prompt:
        'The caller says, "To protect your savings, move them into a safe government account. You\'ll get it all back." What do you do?',
      choices: [
        { id: "a", label: "Don't send it. Hang up and call your bank yourself" },
        { id: "b", label: "Move it, since they promise to give it all back" },
        { id: "c", label: "Move only part of your savings, to be safe" },
        { id: "d", label: "Withdraw it as cash and hand it to the courier they send" },
      ],
      correctChoiceId: "a",
      explanation:
        "No real agency will tell you to move your savings to protect them. The promise to return your money is part of the scam. If you've already paid, act quickly.",
    },
    {
      id: "q10",
      prompt:
        "The caller walks you through opening a new bank account, and tells you what to say if the teller asks questions. What should you think?",
      choices: [
        { id: "a", label: "He is coaching you to send money. Hang up and get help" },
        { id: "b", label: "He is a helpful agent, so follow each step" },
        { id: "c", label: "Opening a new account is harmless as long as you send no money" },
        { id: "d", label: "Tell the teller the story he gave you" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers coach people step by step to open accounts and send transfers, and even script what to tell the bank. A real agency won't do this.",
    },
    {
      id: "q11",
      prompt: "Which statement about the people targeted by impersonation scams is true?",
      choices: [
        { id: "a", label: "Anyone can be targeted, and severe financial harm can occur at any age" },
        { id: "b", label: "Only older adults are targeted, so younger people are safe" },
        { id: "c", label: "People who don't have a home phone are never targeted" },
        { id: "d", label: "Only people with a lot of money in the bank are targeted" },
      ],
      correctChoiceId: "a",
      explanation:
        "People of any age can be targeted. In 2024, adults 60 and older were three times as likely as younger adults to report losing over $100,000 to business or government impersonators, after adjusting for population size.",
    },
    {
      id: "q12",
      prompt:
        "A caller claiming to be a government official says officers will arrest you in an hour unless you send money now. What does this suggest?",
      choices: [
        { id: "a", label: "This is a classic impersonation tactic" },
        { id: "b", label: "The caller has proved that a court authorized the demand" },
        { id: "c", label: "The deadline makes the request legitimate" },
        { id: "d", label: "Paying immediately is the safest way to clear your name" },
      ],
      correctChoiceId: "a",
      explanation:
        "A caller who threatens immediate arrest unless you pay is using a classic impersonation tactic. Hang up and verify the situation through an official number you find yourself.",
    },
    {
      id: "q13",
      prompt:
        'A caller from "the IRS" says you owe back taxes and must pay today with gift cards or at a crypto ATM. What is true?',
      choices: [
        { id: "a", label: "The IRS never asks for or accepts gift cards as payment" },
        { id: "b", label: "Paying at a crypto ATM is fine if you keep the receipt" },
        { id: "c", label: "The IRS accepts gift cards when a payment is urgent" },
        { id: "d", label: "Pay today, then call the IRS to ask for a refund" },
      ],
      correctChoiceId: "a",
      explanation:
        "The IRS never asks for or accepts gift cards as payment. A caller who demands gift cards or directs you to a crypto ATM is impersonating the IRS.",
    },
    {
      id: "q14",
      prompt: "Generally, how does the IRS first contact you about taxes you owe?",
      choices: [
        { id: "a", label: "A letter or notice in the mail" },
        { id: "b", label: "A message through a personal chat account" },
        { id: "c", label: "A text message with a link to pay" },
        { id: "d", label: "A direct message on social media" },
      ],
      correctChoiceId: "a",
      explanation:
        "The IRS normally contacts you first by mail about taxes you owe. You can check your account or find official contact information at IRS.gov.",
    },
    {
      id: "q15",
      prompt: "Which step helps cut down on scam calls before they reach you?",
      choices: [
        { id: "a", label: "Turn on your phone's call blocking tools" },
        { id: "b", label: "Answer every call so you never miss an agency" },
        { id: "c", label: "Call back unknown numbers to find out who they are" },
        { id: "d", label: "Turn off voicemail so callers must talk to you live" },
      ],
      correctChoiceId: "a",
      explanation:
        "Phone settings, your phone company's tools, and call-blocking apps can stop some scam calls. They can't stop every one, because caller ID can be faked.",
    },
    {
      id: "q16",
      prompt: "You realize you sent money by bank transfer to a fake agent. What should you do first?",
      choices: [
        { id: "a", label: "Call your bank now and request a reversal" },
        { id: "b", label: "Call the fake agent and ask for your money back" },
        { id: "c", label: "Wait a few days to see if your bank sends it back" },
        { id: "d", label: 'Send one more transfer to "unlock" your refund' },
      ],
      correctChoiceId: "a",
      explanation:
        "The sooner you act, the better your chances. Stop all contact, call your bank or credit union to ask for a reversal, then report it to the police, the FTC, and the FBI.",
    },
    {
      id: "q17",
      prompt: "You paid a fake agent at a cryptocurrency ATM. What should you do?",
      choices: [
        { id: "a", label: "Contact the ATM operator immediately and ask about a refund" },
        { id: "b", label: "Wait a month. The ATM operator will always reverse it" },
        { id: "c", label: "Nothing. Cryptocurrency has the same protections as a credit card" },
        { id: "d", label: "Send more cryptocurrency so the agent can return your first payment" },
      ],
      correctChoiceId: "a",
      explanation:
        "Cryptocurrency transfers usually can't be reversed, but refund rules vary by state. Contact the operator immediately, keep your receipt, and report the fraud promptly.",
    },
    {
      id: "q18",
      prompt: "After a fake government agent scam, what should you keep?",
      choices: [
        { id: "a", label: "Call logs, messages, and receipts" },
        { id: "b", label: "Nothing. Delete it all and block them" },
        { id: "c", label: "Only the amount you sent" },
        { id: "d", label: "Only what the caller said you could keep" },
      ],
      correctChoiceId: "a",
      explanation:
        "Records of the calls, messages, and payments help when you report to your bank, the police, the FTC, or the FBI. Don't delete them, and don't reply to the scammers.",
    },
    {
      id: "q19",
      prompt: "You didn't send money, but you told the caller your online banking password. What should you do?",
      choices: [
        { id: "a", label: "Call your bank immediately and secure the account" },
        { id: "b", label: "Nothing, since no money left your bank" },
        { id: "c", label: "Ask the caller to forget your password" },
        { id: "d", label: "Wait a month to see if anything happens" },
      ],
      correctChoiceId: "a",
      explanation:
        "Call your bank immediately and explain what you shared. From a trusted device, change the password, sign out other devices, and check for unauthorized activity.",
    },
    {
      id: "q20",
      prompt: "After the scam, someone offers to get your money back for an upfront fee. What do you do?",
      choices: [
        { id: "a", label: "Say no, and report the offer to the FTC" },
        { id: "b", label: "Pay the fee, since getting your money back is worth it" },
        { id: "c", label: "Pay half the fee now and half when the money arrives" },
        { id: "d", label: "Send them a copy of your ID so they can get started" },
      ],
      correctChoiceId: "a",
      explanation:
        "An unexpected offer to recover your money for an upfront fee is a common follow-up scam. Don't pay. Report the offer to the FTC.",
    },
    {
      id: "q21",
      prompt:
        "You mailed cash to someone pretending to be a federal agent. The package is still in transit through the United States mail. Who should you contact immediately to try to stop delivery?",
      choices: [
        { id: "a", label: "The Postal Inspection Service" },
        { id: "b", label: "The person who gave you the mailing address" },
        { id: "c", label: "Your credit card issuer" },
        { id: "d", label: "The website that sold you the envelope" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact the Postal Inspection Service immediately and ask whether the shipment can be intercepted. If you used a private delivery company, contact that company directly.",
    },
    {
      id: "q22",
      prompt:
        "Someone has used your Social Security number to open a fraudulent account. Where can you get a personal recovery plan?",
      choices: [
        { id: "a", label: "IdentityTheft.gov, the FTC's identity theft website" },
        { id: "b", label: "The phone number the fake agent gave you" },
        { id: "c", label: 'A "recovery" company that contacted you first' },
        { id: "d", label: "Nowhere. A Social Security number can't be misused" },
      ],
      correctChoiceId: "a",
      explanation:
        "IdentityTheft.gov explains what to do when personal information is exposed and provides a personal recovery plan when you report identity theft.",
    },
  ],
};
