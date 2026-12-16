import type { Course } from "../../types.ts";

export const englishBossImpersonationCourse: Course = {
  id: "en-boss-impersonation",
  title: "Fake Requests From Your Boss or Coworkers",
  summary:
    "Learn how scammers pose as your CEO, a coworker, or your IT team to get you to send money, buy gift cards, or give up a password or code. Build the habit of checking through channels you already trust, use two-person approval for payment changes, and learn what to do if money has already been sent.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Fake Requests From Your Boss or Coworkers",
      subtitle: 'Watch for "urgent," "keep it secret," or "switch channels"',
      narration:
        "In this lesson, you will learn how scammers pretend to be your CEO, your boss, a coworker, or your company's I T team. They try to get you to send money, buy gift cards, or hand over access to your accounts. The FBI calls one version business email compromise, and it is one of the costliest kinds of online crime reported to the FBI. These scammers don't need to break into a computer system. They count on something good about us. We want to follow instructions from the top, and we want to help a coworker in trouble.",
    },
    {
      id: "why",
      kind: "points",
      heading: "Why people fall for it",
      points: [
        "It's hard to say no to your boss or the CEO",
        '"Urgent" leaves no time to check',
        '"Keep it secret" stops you from asking anyone',
        "A new channel skips the usual approvals and records",
      ],
      narration:
        "Why do people fall for this? First, it's hard to say no to your boss or the CEO. Second, when a message says it's urgent, people act without taking time to check. Third, when they're told to keep it secret, they can't ask anyone for advice. And fourth, when the conversation moves to a channel the company doesn't normally use, like a personal phone number, it skips the usual approvals and records. That makes it harder for anyone else to check or notice. Scammers combine all four.",
    },
    {
      id: "ceo-email",
      kind: "email",
      email: {
        fromName: "Robert Hayes (CEO, Example Corp)",
        fromAddress: "robert.hayes@examplecorp-office.example",
        subject: "URGENT: Are you at your desk?",
        body: [
          "I'm in back-to-back meetings and need a quick favor today.",
          "Please text me at (415) 555-0178 so we can talk privately.",
          "Keep this between us for now. I'll explain later.",
        ],
      },
      redFlags: [
        { target: "from", label: "The CEO's name, but not the company's real domain" },
        { target: "subject", label: '"Urgent" pushes you to act fast' },
        { target: "body", label: '"Keep this between us," and a move to texting' },
      ],
      narration:
        "Scammers often use the real name of a company's CEO or another executive. They ask you to switch to texting or a chat app, at a number you don't know. Look closely at the sender's address. In this example, the company's real domain is example corp dot example. The sender's domain is example corp dash office dot example. The name is the CEO's, but the domain is not the company's. The subject says urgent, to rush you. And the email asks you to keep it between the two of you, and to move to a channel the company doesn't normally use. Even a message from the CEO's real address could come from a hacked account. So check any unusual request in another way.",
    },
    {
      id: "ceo-chat",
      kind: "conversation",
      channel: "chat",
      contactName: "(415) 555-0178",
      contactDetail: '"Robert Hayes, CEO" (self-described)',
      messages: [
        { from: "them", text: "Thanks. Are you the one who handles vendor payments?" },
        { from: "me", text: "Yes, that's me." },
        { from: "them", text: "We need to prepay a new vendor today. I'll send wire details." },
        { from: "them", text: "I'm in meetings and can't take calls. Text me the receipt." },
      ],
      redFlags: [
        '"Today" rushes you',
        '"Can\'t take calls" blocks you from checking',
        "A payment that skips the usual approval",
      ],
      narration:
        "Once you text the number, the scammer checks who handles payments. Then comes the request. A new vendor must be prepaid today by wire transfer. A bank wire sends money electronically from one bank account to another. Wire transfers can be hard to reverse. The scammer claims to be in meetings and unable to take calls. This rushes you, blocks the easy way to check, and skips the usual approval steps. Another common version asks you to buy gift cards for clients or staff, and text photos of the codes on the back. Once someone has those codes, the money on the cards can be spent right away. Don't pay a vendor or buy gift cards based on a private text alone. Verify the request through a trusted company channel and follow the usual approval process.",
    },
    {
      id: "signals",
      kind: "points",
      heading: "Any of these signs is a reason to pause",
      points: [
        'Urgent: "today," "right now," "can\'t take calls"',
        'Secret: "confidential," "keep this between us"',
        "New channel: personal texts, new email, new number",
        "Then check with a contact you already know",
      ],
      narration:
        "Watch for urgency, secrecy, or a switch to a new channel. Any one is a reason to pause and check. Be especially careful when all three appear together. Then check with the person using a contact you already know, like the number in the company directory. Don't use the number or address in the message. And don't judge by whether the person sounds annoyed. Checking through the proper channel is the right thing to do, even if someone gets upset.",
    },
    {
      id: "deepfake",
      kind: "conversation",
      channel: "video",
      contactName: "Chief financial officer (self-described)",
      contactDetail: "Video meeting (fictional example)",
      messages: [
        { from: "them", text: "Sorry for the short notice. We need to move funds for a deal." },
        { from: "them", text: "Everyone in this meeting has already approved it." },
        { from: "me", text: "Understood. I'll send it to the account you gave me." },
        { from: "them", text: "Please don't discuss this meeting with anyone outside." },
      ],
      redFlags: [
        "Faces and voices can be faked with AI",
        "A crowded meeting makes doubt feel awkward",
        "The payment is decided only inside the meeting",
      ],
      narration:
        "What about a video meeting where you can see everyone's faces? In twenty twenty-four, Hong Kong authorities reported that an employee authorized transfers totaling about two hundred million Hong Kong dollars, roughly twenty-five million U S dollars. The employee had received an email that appeared to come from the company's chief financial officer. Police said the video conference was prerecorded using deepfake technology. Payment instructions continued in messages afterward. A deepfake is a fake video or voice made with artificial intelligence, or A I. And the more people there are in a meeting, the harder it feels to be the only one who doubts. Even when several familiar people seem to be in a meeting, verify the request separately.",
    },
    {
      id: "money-rules",
      kind: "points",
      heading: "Payments and changes go through set steps",
      points: [
        "A face or a voice doesn't prove who someone is",
        "Check with contacts or contracts you already have",
        "At work, get more than one approval, not one phone call",
        '"Skip the rules this once" is itself a warning sign',
      ],
      narration:
        "What matters is not whether you believe a face or a voice. What matters is checking through set steps. Before you send a payment or change where payments go, follow your company's rules. Check with a source you already have, separate from the message, like a contact on file or a signed contract. At work, don't let one phone call settle it. Get approval from more than one person. If someone says, we're in a hurry, so skip the rules this once, that request is itself a warning sign. The rules are there to protect you.",
    },
    {
      id: "helpdesk",
      kind: "conversation",
      channel: "phone",
      contactName: "IT help desk (self-described)",
      contactDetail: "Caller ID: No caller ID",
      messages: [
        { from: "them", text: "This is IT. We saw a suspicious sign-in on your account." },
        { from: "them", text: "You'll get a few approval prompts. Please tap Approve." },
        { from: "them", text: "Also, read me the six-digit code you just got." },
        { from: "me", text: "To be safe, I'll hang up and call the IT desk myself." },
      ],
      redFlags: [
        "Asks you to approve sign-in prompts you didn't start",
        "Tries to get your one-time code",
        "Wants you to trust a name, with nothing to back it up",
      ],
      narration:
        "Money isn't the only target. A caller says they're from I T, and that there was a suspicious sign-in on your account. They ask you to approve the prompts that appear on your phone, or to read them the code you just received. That code is a one-time code, a short number sent to prove it's really you signing in. Some attackers send prompt after prompt, until a tired person taps approve just to make them stop. This is called M F A fatigue. M F A stands for multi-factor authentication, the extra step after your password. The Cybersecurity and Infrastructure Security Agency, a United States government agency, recommends ways to defend against it.",
    },
    {
      id: "helpdesk-rules",
      kind: "points",
      heading: "Rules that protect your accounts",
      points: [
        "Unexpected sign-in prompt? Deny it and report it",
        "Never share a one-time code, even with IT",
        'A call "from IT"? Hang up and call the official number',
        "Called the official help desk? Follow its ID checks",
      ],
      narration:
        "Here are rules that protect your accounts. Never approve a sign-in prompt you didn't start. If you can deny it, deny it. Then report it to your I T team right away, because someone may already know your password. Never share a one-time code, even with someone who says they're from I T. Real I T staff won't ask for it, or for your password. If someone calls saying they're from I T, hang up, and call the official help desk number your company gave you. Attackers also call the help desk pretending to be employees, and ask for a password reset. When you call the official help desk yourself, follow your company's approved identity checks. Never give anyone your password or a sign-in code, or approve a sign-in you didn't start. If you already shared a password or sign-in code, or approved a prompt by mistake, contact your security team immediately using an official number. Tell them exactly what happened. Follow their instructions to secure the account, and use a trusted device for any password changes.",
    },
    {
      id: "hijacked-colleague",
      kind: "email",
      email: {
        fromName: "Emily Park (Sales, Example Corp)",
        fromAddress: "emily.park@examplecorp.example",
        subject: "Files from our meeting",
        body: [
          "Hi, here are the files from our meeting last week.",
          "To view them, sign in with your company account.",
        ],
        linkLabel: "Open the files",
        linkUrl: "https://docs-share-login.example/view",
      },
      redFlags: [
        { target: "from", label: "A coworker's real address. It may be hacked" },
        { target: "body", label: "An unusual way to share, asking you to sign in" },
        { target: "link", label: "The link isn't on a service your company uses" },
      ],
      narration:
        "Even a real sender's address isn't proof. If a coworker's account is taken over, scam emails can come from their real address. Attackers have used hacked employee accounts to send many emails to coworkers and business partners, leading them to fake sign-in pages. Since the sender is real, judge by what's inside. Is this an unusual way to share files? Does the link ask you to sign in? And does the link go to a domain your company actually uses? If something seems off, contact your coworker another way, like a phone call.",
    },
    {
      id: "split-approval",
      kind: "points",
      heading: "Two people check a change of bank account",
      points: [
        "A hacked vendor email can send a fake bank change",
        "A second person calls the vendor at a number on file",
        "Split who adds payees and who approves payments",
        "At home, call a known number before any account change",
      ],
      narration:
        "If a vendor's email account is hacked, a message saying our bank account has changed can come from the vendor's real address. A vendor is a company you buy from. At work, don't let one person handle a change like this alone. A different person from the one who got the request should call the vendor, at a number already on file. Also keep two jobs separate. One person adds or changes where payments go, and another approves the payments. If one person is fooled, the other can stop it. At home, too, never change where you send a payment based only on an email. Call a number you already know.",
    },
    {
      id: "approval-chat",
      kind: "conversation",
      channel: "chat",
      contactName: "Kevin (accounts payable, company chat)",
      contactDetail: "You: the person who approves payments",
      messages: [
        { from: "them", text: "A vendor emailed a new bank account. I called the number in it." },
        { from: "them", text: "The CEO wants it paid today. Can you just approve it?" },
        { from: "me", text: "Before I approve, I'll call the vendor at the number on file." },
      ],
      redFlags: [
        "The number checked came from the email itself",
        "The approver is asked to rely on someone else's check",
        "A boss's name is used to rush the approval",
      ],
      narration:
        "Even with two people, a scam can slip through. Suppose a coworker who has been fooled asks you to approve a change, and says they already checked. If the number they called came from the email itself, that's not a real check. And if the approver just relies on that check and clicks approve, two people did one person's check. As the approver, check for yourself, using the number already on file.",
    },
    {
      id: "approval-gaps",
      kind: "points",
      heading: "Close the gaps, and act if one is used",
      points: [
        "Separate adding payees from approving payments",
        "Name a backup approver before anyone goes on leave",
        "If one gets through, recheck other recent changes",
        "At home, ask someone you trust before big transfers",
      ],
      narration:
        "At work, split the permission to add payees and the permission to approve payments in your payment system too, not just on paper. Scammers sometimes strike when a manager or approver is away. So name a backup approver ahead of time. If a fake change gets through, call your bank and report it right away. Then recheck any other payment changes made around the same time, using the numbers on file. At home, before a large transfer, talk to someone you trust or to your bank. And consider asking your bank about lowering your online transfer limits.",
    },
    {
      id: "if-paid",
      kind: "flow",
      heading: "If money was sent",
      steps: [
        { label: "Stop payments and replies", detail: "Stop", tone: "danger" },
        { label: "Wire? Call the bank or wire service for a recall", detail: "Wire", tone: "danger" },
        { label: "Gift cards? Call the issuer. Keep cards and receipts", detail: "Gift cards", tone: "normal" },
        { label: "Alert your security team and report at ic3.gov", detail: "Report", tone: "normal" },
        { label: "Save emails and records. Warn the vendor directly", detail: "Review", tone: "safe" },
      ],
      narration:
        "If money was sent, stop further payments and stop replying to the scammer. Contact whoever handled the payment immediately. For a wire transfer, call the bank or wire transfer service and ask for a recall. For gift cards, contact the company that issued them. Ask whether it can freeze the balance and refund the money. Keep the cards and receipts. Alert your company's security team right away. Report the scam to the FBI's Internet Crime Complaint Center at I C three dot gov as quickly as possible. In some cases, the FBI may work with banks to try to freeze the money. If you used a personal account, contact your financial institution and report the scam at Report Fraud dot F T C dot gov too. Keep the emails, invoices, and payment records. Warn any affected vendor using a known contact. Recovery isn't guaranteed. Review how your team checks and approves payments.",
    },
    {
      id: "habits",
      kind: "points",
      heading: "Habits that protect you",
      points: [
        "Urgency, secrecy, or a new channel? Pause and check",
        "Check with a contact or source you already have",
        "At work, payments and changes need more than one person",
        "Deny unexpected prompts. Never share codes",
        "Something seems off? Tell your security team now",
      ],
      narration:
        "Here are the habits that protect you. Pause and check when a request is urgent, secret, or moves to an unfamiliar channel. Check with a contact or a source you already have. At work, follow your company's rules, and use more than one person for payments, changes to where payments go, and changes to account access. Deny sign-in prompts you didn't start, and never share your one-time codes. And if something seems off, tell your security team right away. Even a report that you were almost fooled helps protect everyone.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Don't trust a name. Check through set steps",
      narration:
        "Let's review. Whether it's the CEO, a coworker, or I T, don't trust a name alone. Faces and voices can be faked now. Check using contacts you already know, and the steps your company has set. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        'An email displaying the CEO\'s name says, "Text me at this number. I need a quick favor today. Keep this between us." What is the best response?',
      choices: [
        { id: "a", label: "Check with the CEO using a contact you know, and report it" },
        { id: "b", label: "Text the number right away, since the CEO is busy and needs help" },
        { id: "c", label: "Reply to the email and ask if it's really the CEO" },
        { id: "d", label: "Keep it quiet and wait to see what happens" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers use executives' real names to move you to a channel your company doesn't use. A reply goes to the scammer. Check another way and report it.",
    },
    {
      id: "q2",
      prompt: "Why might a scammer ask an employee to move a conversation to a personal messaging app?",
      choices: [
        { id: "a", label: "To get around normal company oversight" },
        { id: "b", label: "To create a better record for auditors" },
        { id: "c", label: "To make sure the finance team reviews it" },
        { id: "d", label: "To save the employee's work email storage" },
      ],
      correctChoiceId: "a",
      explanation: "A private conversation can bypass the records and oversight built into company systems.",
    },
    {
      id: "q3",
      prompt:
        "A supposed executive says, \"I'm in meetings all day and can't take calls.\" Why might a scammer say this?",
      choices: [
        { id: "a", label: "To discourage independent verification" },
        { id: "b", label: "To let the employee choose a payment deadline" },
        { id: "c", label: "To make the transaction easier to reverse" },
        { id: "d", label: "To provide a record of the meeting" },
      ],
      correctChoiceId: "a",
      explanation: "The excuse can discourage you from checking whether the request is genuine.",
    },
    {
      id: "q4",
      prompt:
        "In a video meeting with several executives, the chief financial officer asks for a secret transfer. The face and voice look and sound real. What is right?",
      choices: [
        { id: "a", label: "Faces and voices can be faked. Check through set steps" },
        { id: "b", label: "The face and voice match, so send it during the meeting" },
        { id: "c", label: "Everyone approved, so it's fine to send" },
        { id: "d", label: "Record the meeting, then send it" },
      ],
      correctChoiceId: "a",
      explanation:
        "In a reported case, an employee sent a large sum after a fake video meeting. A face or voice alone doesn't prove who someone is.",
    },
    {
      id: "q5",
      prompt: 'An email from a vendor says, "Our bank account has changed." What is the right way to check?',
      choices: [
        { id: "a", label: "Call the vendor using a number already on file" },
        { id: "b", label: "Call the phone number written in the email" },
        { id: "c", label: "Reply to the vendor and ask why it changed" },
        { id: "d", label: "Make the change, since the sender's name is your usual contact" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact details in a change request may lead to the scammer. Use the vendor's established contact information to verify the request independently.",
    },
    {
      id: "q6",
      prompt:
        'Someone who says they are your boss asks you to "skip the approval steps this once, since it\'s urgent." How should you see this?',
      choices: [
        { id: "a", label: "A request to bypass the rules is itself a warning sign" },
        { id: "b", label: "Your boss decided, so you can skip them just this once" },
        { id: "c", label: "Skipping is fine if you cut the amount in half" },
        { id: "d", label: "Skipping is fine if you get approval afterward" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers try to get you around checks and approvals. The steps protect you and your company, even when someone says it's urgent.",
    },
    {
      id: "q7",
      prompt:
        'A caller from "IT" says there was a suspicious sign-in, and asks you to read them the six-digit code you just got. What do you do?',
      choices: [
        { id: "a", label: "Don't share it. Hang up and call the official IT number" },
        { id: "b", label: "Read the code out loud, since IT is the one asking for it" },
        { id: "c", label: "Read only the first three digits, to be safe" },
        { id: "d", label: "Email the code instead of saying it" },
      ],
      correctChoiceId: "a",
      explanation:
        "A one-time code is the last key to signing in as you. Real IT staff won't ask for it. Call back through the official number.",
    },
    {
      id: "q8",
      prompt: "Your phone asks you to approve a sign-in you didn't start. What should you do?",
      choices: [
        { id: "a", label: "Deny the request and report it to IT right away" },
        { id: "b", label: "Approve it to see which account it opens" },
        { id: "c", label: "Ignore it until the next working day" },
        { id: "d", label: "Turn off security alerts so it won't interrupt you" },
      ],
      correctChoiceId: "a",
      explanation:
        "An unexpected approval request can mean someone already knows your password. Deny it and notify your IT team immediately.",
    },
    {
      id: "q9",
      prompt:
        "You called the official help desk number in your company directory to reset your password. They ask you to complete the company's identity checks. What should you do?",
      choices: [
        { id: "a", label: "Follow the approved process to prove who you are" },
        { id: "b", label: "Insist on easier steps, since these ones take far too long" },
        { id: "c", label: "Tell them your current password to speed it up" },
        { id: "d", label: "Use a coworker's account while you wait" },
      ],
      correctChoiceId: "a",
      explanation:
        "Identity checks help prevent someone else from taking over your account. Use the official help desk and follow your company's approved process.",
    },
    {
      id: "q10",
      prompt:
        'An email comes from a coworker\'s real address: "Here are the files. Sign in with your company account to view them." What is right?',
      choices: [
        { id: "a", label: "The account may be hacked. Call the coworker to check" },
        { id: "b", label: "The coworker's address is real, so sign in through the link" },
        { id: "c", label: "Reply to that email and ask if the account is real" },
        { id: "d", label: "Emails from inside the company are always safe" },
      ],
      correctChoiceId: "a",
      explanation:
        "A hacked account sends scams from a real address, and a reply may reach the attacker. Judge by what's inside, and check another way.",
    },
    {
      id: "q11",
      prompt:
        'An email signed by the CEO comes from "robert.hayes@examplecorp-office.example." The company\'s domain is examplecorp.example. What is true?',
      choices: [
        { id: "a", label: "It's a different domain, so it may not be from the CEO" },
        { id: "b", label: "The CEO's name is in it, so it's real" },
        { id: "c", label: "The company name is in it, so it's from a sister company" },
        { id: "d", label: "CEOs often use another domain, so it's fine" },
      ],
      correctChoiceId: "a",
      explanation:
        "Anyone can put any name before the @. Read the domain from the right. It isn't the company's real domain.",
    },
    {
      id: "q12",
      prompt: "An employee who normally approves payments is about to go on vacation. What should the company arrange?",
      choices: [
        { id: "a", label: "An authorized backup in advance" },
        { id: "b", label: "An exemption for every urgent invoice" },
        { id: "c", label: "A shared password for the whole department" },
        { id: "d", label: "A temporary change to personal text messages" },
      ],
      correctChoiceId: "a",
      explanation: "Planning for absences helps the company maintain its normal approval process.",
    },
    {
      id: "q13",
      prompt: "You almost fell for a fake request, but noticed before sending anything. What should you do?",
      choices: [
        { id: "a", label: "Keep the messages and report them to your security team" },
        { id: "b", label: "Forget it, since nothing was lost" },
        { id: "c", label: "Delete the messages, since it's embarrassing" },
        { id: "d", label: 'Reply "I know this is a scam" so that they stop sending them' },
      ],
      correctChoiceId: "a",
      explanation:
        "Coworkers may be getting the same messages. Stop replying, keep the evidence, and report it. A near miss is useful information.",
    },
    {
      id: "q14",
      prompt: "Which company rule best helps prevent payment fraud?",
      choices: [
        { id: "a", label: "Large payments and payee changes need two people's approval" },
        { id: "b", label: "Anyone may send a payment alone, as long as the CEO asks for it" },
        { id: "c", label: "Payment requests are taken only through personal chat apps" },
        { id: "d", label: "Urgent payments can be sent without approval" },
      ],
      correctChoiceId: "a",
      explanation:
        "Separate checks and approvals give another person a chance to catch a fraudulent payment before money leaves the company.",
    },
    {
      id: "q15",
      prompt: "Why might someone hesitate to question a request in a crowded video meeting?",
      choices: [
        { id: "a", label: "They may feel uncomfortable being the only person to object" },
        { id: "b", label: "Video software prevents anyone from disagreeing" },
        { id: "c", label: "Company rules always prohibit questions during meetings" },
        { id: "d", label: "Every participant automatically has payment authority" },
      ],
      correctChoiceId: "a",
      explanation: "People can feel pressure to go along when everyone else appears to agree.",
    },
    {
      id: "q16",
      prompt: 'What does the term "MFA fatigue" describe?',
      choices: [
        { id: "a", label: "Wearing someone down with repeated requests to sign in" },
        { id: "b", label: "Forgetting an old password after a vacation" },
        { id: "c", label: "Having too many people in a video meeting" },
        { id: "d", label: "Losing a phone while traveling" },
      ],
      correctChoiceId: "a",
      explanation: "Repeated sign-in requests can wear someone down until they accept one just to make them stop.",
    },
    {
      id: "q17",
      prompt:
        "A fake bank-account change slipped through last week. What else should the company review once the immediate incident is being handled?",
      choices: [
        { id: "a", label: "Other recent changes to payment instructions" },
        { id: "b", label: "Only the next change requested by that supplier" },
        { id: "c", label: "The wording of its vacation notices" },
        { id: "d", label: "Only payments made more than a year ago" },
      ],
      correctChoiceId: "a",
      explanation: "Other changes made around the same time may also have been fraudulent.",
    },
    {
      id: "q18",
      prompt:
        "You discover that a payment you sent through your company's bank went to a scammer. What should you do first?",
      choices: [
        { id: "a", label: "Call the bank now and ask it to recall the payment" },
        { id: "b", label: "Ask the vendor to explain the payment by email" },
        { id: "c", label: "Delete the bank records to avoid embarrassment" },
        { id: "d", label: "Wait a few days to see if the money comes back" },
      ],
      correctChoiceId: "a",
      explanation:
        "Speed matters. Ask the bank to try to recover the funds immediately. Keep the emails and payment records.",
    },
    {
      id: "q19",
      prompt: "Where should you file a complaint quickly after a business email scam?",
      choices: [
        { id: "a", label: "The FBI's Internet Crime Complaint Center at ic3.gov" },
        { id: "b", label: "The email address the scammer used" },
        { id: "c", label: "The phone number in the fake invoice" },
        { id: "d", label: "Nowhere, since no complaint can ever stop a wire transfer" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FBI's Internet Crime Complaint Center accepts reports at ic3.gov. Reporting quickly may help authorities coordinate efforts to freeze stolen funds. Recovery isn't guaranteed.",
    },
    {
      id: "q20",
      prompt:
        'A text from "your boss" asks you to buy gift cards for clients and send photos of the codes. What do you do?',
      choices: [
        { id: "a", label: "Don't buy them. Check with your boss using a known contact" },
        { id: "b", label: "Buy them, since your boss will pay you back later this week" },
        { id: "c", label: "Send the codes, but keep the cards" },
        { id: "d", label: "Buy only half as many, to be safe" },
      ],
      correctChoiceId: "a",
      explanation:
        "An unexpected request to buy gift cards and send photos of the codes is a common impersonation scam. Verify the request independently before buying anything.",
    },
    {
      id: "q21",
      prompt: "You already bought gift cards and sent the codes to a fake boss. What should you do?",
      choices: [
        { id: "a", label: "Contact the gift card company and keep the cards and receipts" },
        { id: "b", label: "Throw the cards away, since they're used" },
        { id: "c", label: "Buy more cards so the fake boss can return the first ones to you" },
        { id: "d", label: "Do nothing, since gift cards can't be traced" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact the company that issued the cards right away, and keep the cards and receipts. Report it to your security team and the FTC too.",
    },
  ],
};
