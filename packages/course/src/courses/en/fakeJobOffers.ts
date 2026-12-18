import type { Course } from "../../types.ts";

export const englishFakeJobOffersCourse: Course = {
  id: "en-fake-job-offers",
  title: "Fake Job Offers and Fake Recruiters",
  summary:
    "Follow a fictional example of a recruiter text that ends with a stolen identity. Then learn how fake recruiters use chat-only interviews and quick job offers to collect your ID, your Social Security number, your bank details, or your money, and how they trick people into fake checks, reshipping packages, and moving money for criminals. You will also learn how to check a job offer, the signs that you may have been scammed, and what to do if you already shared information or sent money.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Is That Job Offer Real?",
      subtitle: "Fake job postings and fake recruiters",
      narration:
        "In this lesson, you will learn about fake job postings and fake recruiters. A recruiter is a person who finds and hires workers for a company. Scammers pretend to be recruiters, often using the name of a real company. They reach out by text, by email, by chat, or through job sites. Students, people changing jobs, and anyone looking for part-time work can be targets. They act like they are hiring you, but they want your personal information or your money. Some even get you to do jobs that help criminals. Here is what you will learn. How these offers reach you. How to check whether a job is real. Signs that you may have been scammed. And what to do if you already shared information or sent money. First, let's look at one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One night, a text arrives (a fictional example)",
      steps: [
        { label: "A text arrives", detail: '"I saw your résumé. Remote job, $40 an hour"', tone: "danger" },
        { label: 'A chat-only "interview"', detail: "A few questions in a chat app, then an offer", tone: "danger" },
        {
          label: "She sends her details",
          detail: "ID photos, Social Security number, debit card photo",
          tone: "danger",
        },
        {
          label: "She finds out later",
          detail: "A fee request, then a bill for a line she never opened",
          tone: "danger",
        },
      ],
      narration:
        "This is Emily's story. It is made up. Emily is a college senior who is looking for her first job. One night, a text arrives on her phone. It says, I'm a recruiter with a well-known design company. I saw your résumé. We have a remote job that pays forty dollars an hour. Emily is excited, and she replies. The recruiter says the interview will happen in a chat app. A chat app is an app for sending written messages back and forth. After a few questions, he says, congratulations, you're hired. Then he asks for photos of both sides of her driver's license, her Social Security number, and a photo of her debit card, to set up her pay. Emily sends them. The next day, he asks her to pay for training before she starts. A few weeks later, Emily gets a bill for a phone line she never opened. The recruiter was a fake. Let's go step by step and see where she could have caught it.",
    },
    {
      id: "entry",
      kind: "points",
      heading: "How they reach you, and what they want",
      points: [
        "Texts, emails, chat messages, and fake job postings",
        "They use a real company's name and logo",
        "Goal 1: your money, for training, equipment, or fees",
        "Goal 2: your ID, Social Security number, and bank details",
        "Goal 3: your help moving money or packages for criminals",
      ],
      narration:
        "Fake job offers can come as a text, an email, or a message in a chat app. Some are fake job postings on real job sites. The sender may use a real company's name and logo, and say they are a recruiter. The FTC, the Federal Trade Commission, warns about texts from recruiters who claim to work for companies you might know. They usually want one of three things. Your money, for training, equipment, or some other fee. Your personal information, like your ID, your Social Security number, and your bank details. Or your help moving money or packages for criminals.",
    },
    {
      id: "scout",
      kind: "email",
      email: {
        fromName: "Example Design Recruiting Team",
        fromAddress: "careers@example-design-careers.example",
        subject: "Next step: your interview (please reply today)",
        body: [
          "Thank you for your interest. You have been selected for an interview.",
          "Interviews are held by chat only. Please sign up through the link below today.",
          "Fully remote, $40 an hour, no experience needed. Only a few spots are left.",
        ],
        linkLabel: "Sign up for your chat interview",
        linkUrl: "https://example-design-careers.example/chat",
      },
      redFlags: [
        { target: "from", label: "Doesn't match example-design.example" },
        { target: "subject", label: 'Rushes you with "today"' },
        { target: "body", label: "High pay for little experience, and few spots left" },
        { target: "link", label: "The whole interview happens in a chat" },
      ],
      narration:
        "Here is an example. This email claims to be from the recruiting team at a made-up company, Example Design. It says you were selected for an interview, the interview is held by chat only, and you should sign up today. It offers forty dollars an hour, fully remote, with no experience needed, and only a few spots left. Look at the sender's address. The part after the at sign is called the email domain. Compare it with the company's official domain. Here, they're different. That deserves a closer look, but even a matching address doesn't prove who sent the message. A real company may use outside hiring tools, but an interview held only by chat, with high pay and a rush, is a warning sign. One sign alone doesn't prove it's fake. But when several show up together, don't open the link. Stop and check.",
    },
    {
      id: "domain",
      kind: "url",
      heading: "Find the company's careers page yourself",
      urls: [
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "example-design.example", isRegisteredDomain: true },
            { text: "/careers", isRegisteredDomain: false },
          ],
          verdict: "safe",
          note: "The official site you found on your own",
        },
        {
          parts: [
            { text: "https://", isRegisteredDomain: false },
            { text: "example-design-careers.example", isRegisteredDomain: true, isLookalike: true },
            { text: "/chat", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "Extra words added to the company's name",
        },
        {
          parts: [
            { text: "https://example-design.", isRegisteredDomain: false },
            { text: "jobs-apply.example", isRegisteredDomain: true },
            { text: "/offer", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The registered domain is jobs-apply.example",
        },
      ],
      narration:
        "A web address with the company's name in it is not always the company's. Don't use the link in the message. Find the official website yourself. Type in an address you already know, or search for the company and skip the ads at the top of the results. In these examples, read the domain from the right. The first address uses example dash design dot example. The second adds dash careers before dot example. In the third, the registered domain is jobs dash apply dot example. The last two don't use the company's stated official domain. A company might use another hiring service, so verify the site independently. Then, on the official site, look at the careers page. Check whether the same job is posted there. The FBI advises checking that a job you find on a job site is also posted on the company's own website.",
    },
    {
      id: "chat-offer",
      kind: "conversation",
      channel: "chat",
      contactName: "Mark, recruiter (claimed)",
      contactDetail: "Says he is from Example Design. Personal chat account",
      messages: [
        { from: "them", text: "That's all for the interview. Congratulations, you're hired!" },
        { from: "them", text: "For onboarding, send photos of both sides of your license." },
        { from: "them", text: "Also your Social Security number and a photo of your debit card." },
        { from: "me", text: "When will I get an offer letter with the pay and hours?" },
        { from: "them", text: "Later. Spots are filling fast, so please send them today." },
      ],
      redFlags: [
        "A job offer after a short chat, with no call or meeting",
        "Asks for your ID before any written offer",
        "Asks for a photo of your debit card for your pay",
      ],
      narration:
        "Here is the chat. After a few easy questions, the recruiter says you're hired. Then, for onboarding, he asks for photos of both sides of your driver's license, your Social Security number, and a photo of your debit card. Onboarding means the steps a new worker takes to get started. When you ask for an offer letter with the pay and hours, he dodges the question and tells you to hurry. The FBI warns that scammers pretend to be real companies, and keep using those names through the fake interview and hiring. A quick offer from a chat alone, and a request for your ID before any written offer. When signs like these show up together, don't send anything. Stop and check.",
    },
    {
      id: "real-process",
      kind: "points",
      heading: "How real hiring usually works",
      points: [
        "The job, pay, and location are explained first",
        "Payroll and tax forms come after you're hired",
        "Form I-9 comes after you accept the job offer",
        "Direct deposit never needs a card photo, PIN, or password",
        "A real employer won't make you pay to get the job",
      ],
      narration:
        "Real hiring usually happens in a different order. First, the company tells you about the job, the pay, and where you'll work. The FBI says legitimate companies ask for personal information and bank account information for payroll after they hire you. Payroll is how a company pays its workers. For a job that requires Form I nine, you complete your part after accepting the offer, no later than your first day of work for pay. A real employer may ask for your account and routing numbers to set up direct deposit, which sends your pay straight to your bank. But it doesn't need a photo of your debit card, your PIN, or your online banking password. A PIN is the secret number for your card. And the FTC says honest employers will never ask you to pay to get a job.",
    },
    {
      id: "fees",
      kind: "conversation",
      channel: "chat",
      contactName: "Mark, recruiter (claimed)",
      contactDetail: "After the job offer",
      messages: [
        { from: "them", text: "Before you start, please pay a $300 training fee." },
        { from: "them", text: "We'll refund it with your first paycheck." },
        { from: "them", text: "We're also mailing you a check for your work laptop." },
        { from: "them", text: "Deposit it, then send most of it to our vendor with this app." },
        { from: "me", text: "I don't think I should have to pay to get a job." },
      ],
      redFlags: [
        "Asks you to pay a fee before you start",
        'Promises to "refund it with your first paycheck"',
        "Sends a check and asks you to pass on part of it",
      ],
      narration:
        "After the offer, the fake recruiter may ask for money. He says to pay a training fee, and promises to refund it with your first paycheck. Or he mails you a check. He tells you to deposit it, then send most of the money to an equipment vendor, for a laptop. The FTC says honest employers will never ask you to pay to get a job. It also warns that a real employer won't send you a check and tell you to send part of the money somewhere else. The check is fake. Your bank may make some or all of the money available before it discovers the check is fake. That can take weeks. If you send money on, you could lose it and have to repay the bank. Seeing the deposit in your account doesn't mean the check is good. Don't pay, and don't send on money from a check. There is one more trick, called a task scam. A text offers easy online work, like rating products. An app shows your earnings growing, and may even pay you a small amount first, to win your trust. Then it tells you to deposit your own money, often in cryptocurrency, to unlock your earnings. Cryptocurrency is a form of digital money. The FTC says never pay anyone to get paid. Those earnings are fake.",
    },
    {
      id: "crime-jobs",
      kind: "flow",
      heading: "Fake jobs that get you to help criminals",
      steps: [
        { label: '"Open a bank account for us"', detail: "Then send them the card or the login", tone: "danger" },
        { label: '"Forward the money we send you"', detail: "Money comes in, and you send it on", tone: "danger" },
        { label: '"Reship packages from home"', detail: "Goods are often bought with stolen cards", tone: "danger" },
        {
          label: "You get caught up in a crime",
          detail: "Your bank may close your account",
          tone: "danger",
        },
      ],
      narration:
        "Some fake jobs get you to help criminals. They ask you to open a bank account for the business, and send them the card or the login. They pay money into your account, and ask you to send it on to someone else. Or they ask you to receive packages at home, then repackage them and ship them to a new address. Someone who moves money for others like this is called a money mule. Even if you're tricked, your bank may close your account, and you may have trouble opening another one. Knowingly helping criminals move stolen money can lead to criminal charges. The FTC warns against jobs that ask you to move company money through your personal account or receive packages at home and forward them to strangers. These are common scams. The goods are often bought with stolen credit cards. And people who shared personal information for one of these jobs may face identity theft too.",
    },
    {
      id: "verify-call",
      kind: "conversation",
      channel: "phone",
      contactName: "Example Design, main number",
      contactDetail: "A number you looked up on the official site",
      notesKind: "keyPoints",
      messages: [
        { from: "me", text: "A recruiter named Mark sent me a job offer. Is this real?" },
        { from: "them", text: "Let me check. We have no recruiter by that name." },
        { from: "them", text: "And we never make job offers through a personal chat account." },
      ],
      redFlags: [
        "Find the number on the official site, not in the message",
        "Verify the recruiter, the job, and how they contacted you",
        "Students can ask their school's career center for help",
      ],
      narration:
        "When in doubt, check with the company directly. Don't use the phone number in the message. Look up the company's main number on its official website yourself. Ask whether that recruiter works there, whether the job is open, and whether the company hires this way. Their answer is a strong clue. Until you can confirm it, don't send anything and don't pay anything. If you are a student, your school's career center can help you check. An American Job Center can also help you with your job search.",
    },
    {
      id: "check",
      kind: "points",
      heading: "Before you apply or reply, check these",
      points: [
        "Search the company name with words like scam or complaint",
        "Is the job missing from the company's careers page?",
        "Is everything happening by personal chat or free email?",
        "Do they want your ID or Social Security number too early?",
        "Do they ask you to pay, move money, or reship packages?",
      ],
      narration:
        "Here is what to check. The FTC suggests searching online for the company or the person's name, along with words like scam, review, or complaint. Finding no complaints doesn't guarantee that the offer is real. Is the job missing from the company's own careers page? Is everything happening through a personal chat account or a free email account? A personal email address may be unrelated to the company. Do they want your ID or your Social Security number before you have a real offer? Do they ask you to pay, to move money, or to reship packages? If you see a warning sign, pause and verify the offer independently before replying. You can also describe the offer to someone you trust.",
    },
    {
      id: "signs",
      kind: "points",
      heading: "Signs that you may have been scammed",
      points: [
        "The company says it has no such recruiter or job",
        "Bills or accounts in your name that you never opened",
        "Your bank account is suddenly frozen or closed",
        "After you pay, the recruiter stops answering",
      ],
      narration:
        "There are signs that you may have been scammed. You call the company's main number, and they say they have no such recruiter or job. You get a bill, or a notice about a phone line, a credit card, or a loan in your name that you never opened. Your bank account is suddenly frozen or closed. Or after you pay, the recruiter stops answering. If even one of these is true, don't ignore it. Act right away, using the steps that come next.",
    },
    {
      id: "after-id",
      kind: "code",
      heading: "Act on what you shared",
      language: "What you shared",
      lines: [
        { text: "- Photos of your ID", mark: "bad" },
        { text: "  -> Fraud alert or credit freeze. Watch for new accounts", mark: "good" },
        { text: "- Your Social Security number", mark: "bad" },
        { text: "  -> Get protection steps at IdentityTheft.gov", mark: "good" },
        { text: "- Bank account details or a photo of your card", mark: "bad" },
        { text: "  -> Call your bank right away", mark: "good" },
        { text: "- A password or one-time code", mark: "bad" },
        { text: "  -> Contact the provider. Secure the account now", mark: "good" },
      ],
      notes: ["Report it at ReportFraud.ftc.gov", "Save the messages. Don't delete them"],
      narration:
        "If you already shared information, act on each thing you shared. If you sent photos of your driver's license, contact the agency that issued it and ask what to do. Consider a fraud alert or a credit freeze. The three nationwide credit bureaus keep the credit reports that lenders check before opening an account in your name. An initial fraud alert is free and lasts one year. It requires creditors who check your report to take steps to verify your identity. Contact one of the three nationwide credit bureaus, and it must notify the other two. A credit freeze is also free. It restricts access to your credit report, making it harder to open new credit accounts in your name. Place a freeze separately with each of the three bureaus. Neither measure stops every kind of identity theft. Keep watching for bills or accounts you don't recognize. If you shared your Social Security number, go to Identity Theft dot gov for steps to protect yourself. If someone has misused your information, you can report the identity theft there and get a free personal recovery plan. If you shared bank account details or a photo of your card, call your bank right away. Use the number on the back of your card. If you shared a password or a one-time code, contact the company that runs the account immediately. A one-time code may already have been used. From a trusted device, change the password, sign out other devices, and check for changes or transactions you didn't authorize. If it's a bank account, call your bank right away. Report the scam at Report Fraud dot F T C dot gov. And save the messages. Don't delete them.",
    },
    {
      id: "after-steps",
      kind: "flow",
      itemsAtOnce: true,
      heading: "If you paid, deposited a check, or moved money",
      steps: [
        {
          label: "Immediate danger? Call 911 first",
          detail: "For other threats, contact local police",
          tone: "danger",
        },
        { label: "Stop", detail: "Don't pay, move money, or ship packages", tone: "danger" },
        { label: "Call your bank or payment provider now", detail: "Gift card company or money app too", tone: "safe" },
        { label: "Keep the evidence", detail: "Job post, messages, checks, cards, receipts", tone: "safe" },
        { label: "Report it", detail: "ReportFraud.ftc.gov, ic3.gov, state attorney general", tone: "safe" },
      ],
      narration:
        "If you or someone else may be in immediate danger, call nine one one first. For other threats, contact local police promptly. If you paid money, deposited a check, or moved money or packages for the job, stop following the recruiter's instructions. Stop talking to them. Don't pay anything more, don't send on any money, and don't ship any packages, even if they tell you to. If you moved money for someone, the FBI says to stop transferring funds and notify your bank or payment provider immediately. Even if you only deposited a suspicious check, call your bank right away. Don't spend or send any of the money from that check. If you sent money, contact the company you used to send it, like your bank, the payment app, the wire transfer company, or the gift card company. Tell them it was a scam, and ask if they can stop or reverse the payment. If you used a payment app linked to a bank account or card, contact the bank or card issuer too. You may not get your money back, but the sooner you act, the better your chances. Keep the job posting, messages, checks, gift cards, receipts, shipping labels, and tracking numbers. Don't delete the messages or throw away the records. If you received packages, stop forwarding them and ask law enforcement what to do next. Then report it to the FTC at Report Fraud dot F T C dot gov. You can also report it to the FBI's Internet Crime Complaint Center, at I C three dot gov, and to your state attorney general.",
    },
    {
      id: "tell-someone",
      kind: "points",
      itemsAtOnce: true,
      heading: "Don't handle it alone",
      points: [
        "Talk to family or someone you trust",
        "Students can go to their school's career center",
        "Used a work device or account? Tell your IT team",
        'Ignore "We can get your money back" offers',
      ],
      narration:
        "Don't handle it alone. Talk to your family or someone you trust. If you are a student, your school's career center can help too. If you used a work device or a work account, or typed in your company's information, tell your company's I T team. And watch out for a second scam. Someone may contact you and say, we can get your money back, or, we can delete the information you sent, for a fee. The FTC warns that scammers target people who already lost money, and ask for a fee upfront. Don't pay someone who contacts you unexpectedly and promises to recover your money or erase your information. Don't give them any more personal information.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Verify the offer. Protect your ID. Never pay to get hired.",
      narration:
        "Let's sum up. A real company's name on a message doesn't mean the offer is real. Check through the company's official website and its main number, which you look up yourself. Don't send your ID, your Social Security number, or card photos in a chat-only hiring process. Never pay to get a job. Don't deposit a check and send money on. Don't use your personal account to move money for a recruiter, or accept a job receiving and forwarding packages from home. If you already did, call your bank right away, and report it at Report Fraud dot F T C dot gov. Now, please go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "You get the email below from someone who says they are a recruiter. What is the best response?",
      sample: {
        kind: "email",
        email: {
          fromName: "Example Design Recruiting Team",
          fromAddress: "careers@example-design-careers.example",
          subject: "Next step: your interview (please reply today)",
          body: [
            "You have been selected for an interview.",
            "Interviews are held by chat only. Please sign up through the link below today.",
          ],
          linkLabel: "Sign up for your chat interview",
          linkUrl: "https://example-design-careers.example/chat",
        },
      },
      choices: [
        { id: "a", label: "Skip the link. Check with the company through contact details you look up yourself" },
        { id: "b", label: "It has the company's name in it, so sign up through the link" },
        { id: "c", label: "Reply and ask the sender for a phone number to verify the offer" },
        { id: "d", label: "Reply today just to hold your place, then decide later" },
      ],
      correctChoiceId: "a",
      explanation:
        "A company's name in an address doesn't make it the company's. Use the official website or main number that you find yourself, not the link or number in the message.",
    },
    {
      id: "q2",
      prompt: "The company's official domain is example-design.example. Which address uses the same registered domain?",
      choices: [
        { id: "a", label: "https://www.example-design.example/careers" },
        { id: "b", label: "https://example-design-careers.example/apply" },
        { id: "c", label: "https://example-design.example.jobs-apply.example/careers" },
        { id: "d", label: "https://www.example-design-hiring.example/careers" },
      ],
      correctChoiceId: "a",
      explanation:
        "Read the domain from the right. The registered domain in www.example-design.example is example-design.example. In example-design.example.jobs-apply.example, it is jobs-apply.example. Extra words before the final dot can also change the registered domain. Verify unfamiliar sites independently.",
    },
    {
      id: "q3",
      prompt: "Which of these is a warning sign that a job posting may be fake?",
      choices: [
        { id: "a", label: "It's on a job site, but not on the company's own careers page" },
        { id: "b", label: "The company's main number confirms the recruiter works there" },
        { id: "c", label: "It lists the pay, the hours, and where the job is" },
        { id: "d", label: "The interview is scheduled at a time that works for you" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FBI advises checking that a job you find on a job site is also posted on the company's own website. A job you can't find there is a reason to check further.",
    },
    {
      id: "q4",
      prompt:
        "After a brief chat interview, a recruiter asks for photos of both sides of your driver's license. You ask for a written offer. Which reply is the strongest warning sign?",
      choices: [
        { id: "a", label: '"We\'ll send the paperwork later. We need those pictures today."' },
        { id: "b", label: '"You can review the terms before deciding."' },
        { id: "c", label: '"The position is full-time and starts next month."' },
        { id: "d", label: '"Our human resources department can explain the benefits."' },
      ],
      correctChoiceId: "a",
      explanation:
        "A recruiter who avoids giving you the terms of employment and pressures you to provide sensitive documents may be trying to steal your information.",
    },
    {
      id: "q5",
      prompt: "When does a legitimate employer normally collect banking details to set up your pay?",
      choices: [
        { id: "a", label: "After hiring you, for payroll" },
        { id: "b", label: "Before the first interview, to see if you are a good fit" },
        { id: "c", label: "In their very first text" },
        { id: "d", label: "During a chat interview, before any offer is made" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FBI says legitimate companies ask for personal and bank account information for payroll after they hire you.",
    },
    {
      id: "q6",
      prompt:
        "You've independently verified your new employer. Which item should you still refuse to provide for direct deposit?",
      choices: [
        { id: "a", label: "Your online banking password" },
        { id: "b", label: "Your account number" },
        { id: "c", label: "Your bank's routing number" },
        { id: "d", label: "Your bank's name" },
      ],
      correctChoiceId: "a",
      explanation:
        "Direct deposit may require your account and routing numbers. An employer doesn't need your online banking password, your PIN, or a photo of your debit card to deposit your pay.",
    },
    {
      id: "q7",
      prompt:
        'After a job offer, the recruiter says, "Please pay a $300 training fee. We\'ll refund it with your first paycheck." What is true?',
      choices: [
        { id: "a", label: "Honest employers never ask you to pay to get a job" },
        { id: "b", label: "It's fine, because it will be refunded with your first paycheck" },
        { id: "c", label: "Training fees are a normal part of starting a new job" },
        { id: "d", label: "Pay it if the fee is smaller than one week of pay" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FTC says honest employers will never ask you to pay to get a job. Don't pay, and stop talking to them.",
    },
    {
      id: "q8",
      prompt:
        "An online recruiter you've never verified mails you a check and tells you to send most of it to a laptop vendor. Which statement is true?",
      choices: [
        { id: "a", label: "The check turns out to be fake, and you may owe your bank" },
        { id: "b", label: "Once the money shows in your account, the check is safe" },
        { id: "c", label: "The vendor is guaranteed to ship the laptop once you pay" },
        { id: "d", label: "Banks guarantee every check they let you deposit" },
      ],
      correctChoiceId: "a",
      explanation:
        "A bank may make funds available before it discovers a check is fake. That can take weeks. If you forwarded money, you may lose it and have to repay the bank.",
    },
    {
      id: "q9",
      prompt:
        "A recruiter you've never verified asks you to open a bank account in your own name and mail them the debit card. What should you do?",
      choices: [
        { id: "a", label: "Refuse to give someone else control of your finances" },
        { id: "b", label: "Do it, since the account is in your own name" },
        { id: "c", label: "Do it, but keep your PIN to yourself" },
        { id: "d", label: "Do it, as long as your pay also goes into the new account" },
      ],
      correctChoiceId: "a",
      explanation:
        "Never give a recruiter control of an account in your name. You could lose access to banking services or face legal trouble.",
    },
    {
      id: "q10",
      prompt:
        'Your "job" is to receive payments into your own account and send them on. You\'ve done it twice. What should you do now?',
      choices: [
        { id: "a", label: "Stop moving funds and notify your bank right away" },
        { id: "b", label: "Keep going, since it's your boss's instructions" },
        { id: "c", label: "Keep going, but only for small amounts from now on" },
        { id: "d", label: "Quietly close your account without telling anyone why" },
      ],
      correctChoiceId: "a",
      explanation:
        "You may be helping move stolen money. The FBI says to stop communicating with the person, stop transferring funds, keep your records, and notify law enforcement and your bank or payment provider.",
    },
    {
      id: "q11",
      prompt:
        "A remote job asks you to receive packages, repackage them, and ship them to a new address. What is true?",
      choices: [
        { id: "a", label: "This is a classic work-from-home reshipping scam" },
        { id: "b", label: "It's a real job if they promise to pay you by the package" },
        { id: "c", label: "It's safe, since you never open the boxes" },
        { id: "d", label: "It's a real job if the new address is in this country" },
      ],
      correctChoiceId: "a",
      explanation:
        "In this scam, the goods are often bought with stolen credit cards. People who shared their personal information may also face identity theft.",
    },
    {
      id: "q12",
      prompt: "You reached the company through its official main number. What should you ask?",
      choices: [
        { id: "a", label: "Whether the recruiter, job, and hiring method are genuine" },
        { id: "b", label: "Whether the sender's profile photo looks friendly" },
        { id: "c", label: "Whether you should send your password to the recruiter" },
        { id: "d", label: "Whether paying today guarantees the job" },
      ],
      correctChoiceId: "a",
      explanation:
        "Ask whether that recruiter works there, whether the job is open, and whether the company hires this way. Their answer is a strong clue.",
    },
    {
      id: "q13",
      prompt:
        "A text offers you easy online work rating products. The app shows growing earnings, then says you must deposit crypto to unlock them. What is true?",
      choices: [
        { id: "a", label: "Paying to get paid is a sure sign of a scam" },
        { id: "b", label: "The earnings are real, so the deposit is worth it" },
        { id: "c", label: "A first payout proves it's honest" },
        { id: "d", label: "A deposit in crypto keeps your money safer than a bank" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FTC says never pay anyone to get paid. The earnings in these apps are fake, and scammers may pay small amounts first to win your trust.",
    },
    {
      id: "q14",
      prompt: "You sent photos of your driver's license to a fake recruiter. What is a good next step?",
      choices: [
        { id: "a", label: "Place a fraud alert or a credit freeze, then watch for new accounts" },
        { id: "b", label: "Nothing. A photo of a license can't be misused" },
        { id: "c", label: "Ask the recruiter to delete the photos" },
        { id: "d", label: "Get a new license, and that fixes everything" },
      ],
      correctChoiceId: "a",
      explanation:
        "An initial fraud alert requires additional identity checks. A credit freeze restricts access to your credit report. Both are free. Contact the agency that issued your license, too, and watch for activity you don't recognize.",
    },
    {
      id: "q15",
      prompt:
        "Someone used your Social Security number to open an account without your permission. Where can you report the misuse and get a free personal recovery plan?",
      choices: [
        { id: "a", label: "IdentityTheft.gov" },
        { id: "b", label: "The recruiter's company website" },
        { id: "c", label: "ssn-recovery-center.example" },
        { id: "d", label: "A recovery service that contacts you first" },
      ],
      correctChoiceId: "a",
      explanation:
        "IdentityTheft.gov provides steps for exposed information and a free personal recovery plan for people who report identity theft.",
    },
    {
      id: "q16",
      prompt:
        "You deposited a check from an employer and sent part of it on with a payment app. Now you think it was a scam. What should you do first?",
      choices: [
        { id: "a", label: "Contact your bank and the payment app right away" },
        { id: "b", label: "Wait and see whether the check clears" },
        { id: "c", label: "Delete the messages so no one sees them" },
        { id: "d", label: "Use the payment app to send the rest, so the job is finished" },
      ],
      correctChoiceId: "a",
      explanation:
        "The sooner you contact your bank and the company you used to send money, the better your chances. Keep the messages and receipts, and report it at ReportFraud.ftc.gov.",
    },
    {
      id: "q17",
      prompt: "Which campus office specializes in helping students check job opportunities?",
      choices: [
        { id: "a", label: "The school's career center" },
        { id: "b", label: "The recruiter's help desk" },
        { id: "c", label: "No one. Handle it alone" },
        { id: "d", label: "The campus parking office" },
      ],
      correctChoiceId: "a",
      explanation:
        "A school's career center can help students check a job offer. Family and people they trust can help too.",
    },
    {
      id: "q18",
      prompt:
        'After losing money to a fake job, you get a message: "We can get your money back. Just pay a $200 fee first." What do you do?',
      choices: [
        { id: "a", label: "Ignore it. This sounds like another scam" },
        { id: "b", label: "Pay, since $200 is less than what you lost" },
        { id: "c", label: "Send them your ID so they can find your money" },
        { id: "d", label: "Trust them, since they already know the details of your case" },
      ],
      correctChoiceId: "a",
      explanation:
        "An unsolicited offer to recover lost money for an upfront fee is a common second scam. Don't pay or share information.",
    },
    {
      id: "q19",
      prompt:
        "You sent your ID and Social Security number to a recruiter. Which of these suggests that they may be misusing your information?",
      choices: [
        { id: "a", label: "A bill for a phone line you never opened" },
        { id: "b", label: "A job site emails you a list of new job postings" },
        { id: "c", label: "Your college sends an invitation to a local job fair" },
        { id: "d", label: "The company's careers page lists the same job" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers can use your ID and Social Security number to open accounts in your name. A bill or account you don't recognize is a sign to act right away.",
    },
    {
      id: "q20",
      prompt:
        "You lost money to a job scam that started online. Which website belongs to the FBI's Internet Crime Complaint Center?",
      choices: [
        { id: "a", label: "ic3.gov" },
        { id: "b", label: "ReportFraud.ftc.gov" },
        { id: "c", label: "Investor.gov" },
        { id: "d", label: "fbi-job-refunds.example" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FBI's Internet Crime Complaint Center is at ic3.gov. ReportFraud.ftc.gov is where you report scams to the FTC.",
    },
  ],
};
