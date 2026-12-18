import type { Course } from "../../types.ts";

export const englishSupportDeskIdentityCourse: Course = {
  id: "en-support-desk-identity",
  title: "Who's Really Calling? Verifying Identity at the Help Desk",
  summary:
    "Follow a day at a fictional support desk. Learn how callers and chat users pose as a customer, a business partner, or an IT admin, how angry complaints push you to skip steps, how attachments are used to attack, and the basics of identity checks, calling back on a number on file, and keeping records.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Who's Really Calling?",
      subtitle: "A day with Maria at the support desk",
      narration:
        "This lesson is for people who answer phones, chats, or emails from customers, like help desk, customer support, and front desk staff. We'll follow Maria, who works at a support desk, through one day. Her story is made up. Along the way, we'll look at how to check that the person contacting you is really who they say they are.",
    },
    {
      id: "why",
      kind: "points",
      heading: "Identity checks protect your customers",
      points: [
        "Desks that change details or issue refunds are a way in",
        "An impostor can change contacts and lock the owner out",
        "Checks aren't about doubt. They protect the customer",
        "Use the same steps, whoever it is and whatever happens",
      ],
      narration:
        "A support desk that changes account details, issues replacements, or handles refunds is a doorway to customers' accounts and money. If someone poses as a customer and gets a change made, they can replace the contact details and lock the real customer out. Identity checks aren't about doubting people. They protect the customer's money and information. That's why everyone should follow the same verification process, even under pressure.",
    },
    {
      id: "sim-swap",
      kind: "points",
      heading: "A real example: phone number takeovers",
      points: [
        "Poses as the customer and says the phone was lost",
        "Gets the carrier to move the number to a new SIM card",
        "Can intercept banking codes and try to move money",
        "The FCC adopted stronger identity verification rules",
      ],
      narration:
        "Let's look at a scam that really happens. A criminal poses as a real person and tells a mobile carrier that their phone was lost. They convince a store employee or a support agent to move that person's phone number to a new SIM card, sometimes showing a fake I D. Now the criminal's phone gets the victim's calls and texts. That can include one-time banking codes, which the criminal may use to get into an account and move money. This is called SIM swapping. The Federal Communications Commission, or F C C, adopted rules to strengthen customer verification before wireless carriers transfer a number to a new SIM card or another carrier. Careful checks at the front line can help prevent this scam.",
    },
    {
      id: "call-owner",
      kind: "conversation",
      channel: "phone",
      contactName: "(312) 555-0142",
      contactDetail: "Caller says he's the account holder",
      messages: [
        { from: "them", text: "I lost my phone, and now I can't sign in." },
        { from: "them", text: "Change my phone number to the one I'm calling from. Right now." },
        { from: "me", text: "First, I need to verify your identity." },
        { from: "them", text: "I can tell you my name, birthday, and address. Isn't that enough?" },
      ],
      redFlags: [
        "Calling from a number that isn't on file",
        "Wants the contact details themselves changed, now",
        "Offers facts they know as proof of who they are",
      ],
      narration:
        "First thing in the morning, Maria gets a call from someone who says he's the account holder. He says he lost his phone and wants her to replace the number on the account with the one he's calling from, right now. He says he can tell her his name, birthday, and address, so that should be enough. But changing contact details is a serious step. It's often the first move in an account takeover.",
    },
    {
      id: "not-proof",
      kind: "points",
      heading: "Knowing the facts doesn't prove who someone is",
      points: [
        "Names, birthdays, and addresses leak or can be looked up",
        "Caller ID, display names and domains aren't proof",
        "Photos of ID cards can be stolen or forged",
        "Even a familiar voice can be imitated with AI",
        "If verification fails, stop and use approved recovery",
      ],
      narration:
        "Names, birthdays, and addresses can leak in data breaches, or be found online. Caller I D and email display names can be faked. Even the right email domain doesn't prove who's writing. A real account can be taken over. Photos of I D cards can be stolen or forged, and even a familiar voice can be imitated with A I. Don't rely on how real an image looks or how familiar a voice sounds. Use only the verification methods your company approves. Don't treat what someone knows, or what they show you, as proof. If you can't verify the person, stop. Follow your company's approved recovery or escalation process.",
    },
    {
      id: "steps",
      kind: "points",
      heading: "Follow the verification steps",
      points: [
        "Don't read out details on file. Let them answer",
        "Call back using a trusted contact already on file",
        "Lost or compromised contact? Use approved recovery",
        "Notify the customer through a trusted channel",
        "Record failed checks in the approved system",
      ],
      narration:
        "Here are the steps. Until the check is done, don't read out any details on file. Ask the person to provide the information your company's verification process calls for. If you read the details out, you hand the answers to an impostor. When you call back, use the number already on file, not the number the person gives you. If the phone is lost, or the number or email may be compromised, don't rely on it. Use your company's approved recovery process instead. For sensitive changes, follow your company's process for notifying the customer through trusted channels, including the original contact when appropriate. That way, the customer can spot a change they didn't request. Record failed checks in your company's approved system, too.",
    },
    {
      id: "refund-chat",
      kind: "conversation",
      channel: "chat",
      contactName: "Someone claiming to be a customer",
      contactDetail: "Support chat",
      messages: [
        { from: "them", text: "My order never came. Refund me right now." },
        { from: "them", text: "Send the refund to this account. It's in my relative's name." },
        { from: "me", text: "I'll check, and then help you through our usual process." },
        { from: "them", text: "I can't wait. Do it now, or I'll post your name online." },
      ],
      redFlags: ["Anger and threats steal your time to check", "Wants the refund sent to an account not on file"],
      narration:
        "Late in the morning, someone claiming to be a customer starts an angry support chat. The person says the order never came, demands a refund right now, and wants it sent to a different account, in a relative's name. They even say they'll post Maria's name online if she doesn't do it. Scammers use anger, threats, and supposed emergencies to rush you into a decision. You don't have to skip steps because someone is pushing hard.",
    },
    {
      id: "pressure",
      kind: "points",
      heading: "Under pressure, keep the same steps",
      points: [
        "Complaints, emergencies, refunds can all be used to rush",
        "Check new refund details against the file and rules",
        "Don't decide alone. Put it on hold and ask a lead",
        "Threats? In danger, call 911. Then save and report",
      ],
      narration:
        "Real customers get upset, too. Follow the same verification process for everyone. If someone asks to change where a refund or a delivery goes, check the destination against the details on file and follow your company's refund or delivery rules. If you're unsure, don't handle it alone. Put the request on hold, and ask your supervisor. If you run a small shop and handle the desk alone, don't decide on the spot. Say you'll check and get back to them. If a threat puts anyone in immediate danger, call nine one one first. Once it's safe, preserve the evidence and report the threat through your company's approved process.",
    },
    {
      id: "partner-call",
      kind: "conversation",
      channel: "phone",
      contactName: "(312) 555-0157",
      contactDetail: "Caller says he's from an IT vendor",
      messages: [
        { from: "them", text: "I'm from Example Systems support. We're looking into an outage." },
        { from: "them", text: "Can you read me the admin console username and password?" },
        { from: "me", text: "You're not our usual contact, are you?" },
        { from: "them", text: "They moved me onto your account. Hurry, or customer data will be lost." },
      ],
      redFlags: [
        "Asks for a password over the phone",
        'Says "your contact changed" to dodge checks',
        "Threatens data loss to make you hurry",
      ],
      narration:
        "In the afternoon, a call comes from someone who says he's with the company's outside I T vendor. He says he's looking into an outage, and asks Maria for the username and password of the admin console. When she points out that he isn't their usual contact, he says he was moved onto their account, and that customer data will be lost if she doesn't hurry. The FBI and the Cybersecurity and Infrastructure Security Agency have warned about attackers who call employees while posing as I T or help desk staff to get passwords and codes.",
    },
    {
      id: "callback",
      kind: "points",
      heading: "Hold, call back, and escalate",
      points: [
        "Never share passwords or one-time sign-in codes",
        "Call back at a number in the contract or directory",
        "Check a new bank account through a channel set in advance",
        "Not sure? Escalate to your supervisor or IT security",
      ],
      narration:
        "Follow the same rules when someone claims to be a business partner or an administrator. Never give anyone a password or a one-time sign-in code, whether by phone, chat, or email. Hang up, and call back yourself, using a number from the contract or the company directory. If a partner says their bank account has changed, check that too, through a separate channel you agreed on in advance, not the one the message came through. If you're unsure, escalate it to your supervisor or your I T security team. Asking someone to wait while you check isn't rude.",
    },
    {
      id: "inquiry-mail",
      kind: "email",
      email: {
        fromName: "Kevin Brooks (interested buyer)",
        fromAddress: "kbrooks@mail-sample.example",
        subject: "Re: Question about product specs",
        body: [
          "Thanks for your answer.",
          "I put a few more questions together in the attached file.",
          "It's password-protected, so I'll send the password in a separate email.",
        ],
      },
      redFlags: [
        { target: "body", label: "Earns your trust with an exchange first" },
        { target: "body", label: "An attachment you feel you have to open for work" },
      ],
      narration:
        "That evening, Maria gets a follow-up email from someone she helped yesterday. It says the follow-up questions are in an attached file. Some attackers first send a harmless question to get a conversation going with a support desk. Then they send a file that carries malicious software, calling it a document with more questions. Attackers know that answering customers is your job, and that you may feel you have to open the file.",
    },
    {
      id: "attachments",
      kind: "points",
      heading: "Handling attachments and links",
      points: [
        "One earlier exchange doesn't make an attachment safe",
        "Don't open unexpected attachments or links",
        "Report them to security through the approved process",
        "For routine inquiries, ask for questions in the message",
        "Already opened it? Stop, preserve it and report now",
      ],
      narration:
        "Not every attachment is harmful. But talking with someone once doesn't make their files safe. Don't open unexpected attachments or follow unexpected links. Report them to your security team through your company's approved process. For routine inquiries, you can ask customers to put their questions in the message itself. If you already opened it, stop what you're doing as soon as you notice. Don't delete anything yourself. Report it to your security team right away, and follow their instructions. Reporting quickly can help limit the damage.",
    },
    {
      id: "family-call",
      kind: "conversation",
      channel: "phone",
      contactName: "(312) 555-0163",
      contactDetail: "Caller says she's a customer's mother",
      messages: [
        { from: "them", text: "My daughter has an account with you, and I can't reach her." },
        { from: "them", text: "Could you give me the address and phone number she has on file?" },
        { from: "me", text: "I'm sorry, I can't even say whether someone is a customer." },
        { from: "them", text: "But I'm her mother! I'm worried sick. Please." },
      ],
      redFlags: [
        "Someone else asking for the customer's contact details",
        "Uses worry and sympathy to ask for an exception",
      ],
      narration:
        "The last call of the day is from someone who says she's a customer's mother. She can't reach her daughter, and asks for the address and phone number on file. It's natural to want to help. But details on file can't be given to anyone other than the customer. Your company may allow exceptions, such as an authorized representative. Complete the required checks first. Even if the caller really is family, the customer may not want them to know.",
    },
    {
      id: "what-to-say",
      kind: "points",
      heading: "What you can say, and what you can ask",
      points: [
        "Without an approved exception, don't confirm an account",
        "Follow policy on messages without confirming an account",
        "Never ask for passwords or one-time sign-in codes",
        "Tell customers to keep their sign-in codes private",
      ],
      narration:
        "Unless one of your company's exceptions applies, the basic rule is to tell others nothing, not even whether someone is a customer. If company policy allows, you can take a message without confirming whether the person has an account or promising to pass it on. Be careful about what you ask customers to share, too. Never ask customers to tell you their password or a one-time sign-in code, even to verify them. Remind them to keep those secrets private.",
    },
    {
      id: "record",
      kind: "points",
      itemsAtOnce: true,
      heading: "Keep records, and report right away",
      points: [
        "Immediate danger? Call 911 first",
        "Save evidence. Log and report suspicious contacts",
        "Shared secrets or made a change? Tell your lead and security",
        "SIM swap? Contact your carrier, bank and key accounts",
        "ReportFraud.ftc.gov and IdentityTheft.gov",
      ],
      narration:
        "If anyone is in immediate danger, call nine one one first. Preserve the original messages and records. In your company's approved system, log the time, the name given, the number and the request. Report it through the approved channel so authorized staff can spot repeat attempts. If you already shared a password or sign-in code, approved an unexpected sign-in, or made a change for an impostor, tell your supervisor and security team immediately. Follow their instructions to secure the account. Mistakes happen. Reporting quickly can help limit the damage and protect the customer. Remember this for your own phone, too. If it suddenly shows no service, it could be an outage or a fault, but it could also mean your number was taken over. If you suspect a SIM swap, contact your carrier immediately through its official website or a number you know is real. Use another phone if needed. If money was sent or taken, call your bank immediately. If other accounts may be affected, contact those providers right away, too. Check your financial accounts for transactions you don't recognize. Once you've regained control of your number, use a trusted device to change the passwords on affected accounts. Report the scam to the F T C at Report Fraud dot F T C dot gov. If someone is using your identity, go to Identity Theft dot gov.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Stop and verify through a trusted channel",
      narration:
        "Let's review. Even one warning sign is enough to stop and verify. Don't treat what someone knows, or the number they call from, as proof of who they are. When you're rushed, keep the same steps. Use a trusted contact already on file or in the contract. If that channel may be compromised, use the approved recovery process. Record what happened in the approved system, and report anything suspicious right away. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        "A caller says they're a customer: \"I lost my phone. Change my number to the one I'm calling from.\" What do you do?",
      choices: [
        { id: "a", label: "Follow company policy and stop if verification fails" },
        { id: "b", label: "Change it, since they sound upset and in a hurry" },
        { id: "c", label: "Change it now, and note the reason on the account later" },
        { id: "d", label: "Text a code to the new number and accept that as proof" },
      ],
      correctChoiceId: "a",
      explanation:
        "Changing contact details is often the first step in an account takeover. A code sent to a number the caller supplied doesn't verify anyone.",
    },
    {
      id: "q2",
      prompt: "Which is true about verifying a customer's identity?",
      choices: [
        { id: "a", label: "Personal facts may have leaked, so they aren't proof" },
        { id: "b", label: "Anyone who can give a name, birthday, and address is the customer" },
        { id: "c", label: "A caller ID that matches the account is enough" },
        { id: "d", label: "A polite caller who knows the details is the customer" },
      ],
      correctChoiceId: "a",
      explanation:
        "Names and birthdays leak in data breaches or are posted online, and caller ID can be faked. Check the way your company has set.",
    },
    {
      id: "q3",
      prompt: 'During the check, the caller asks, "What address do you have on file for me?" What do you do?',
      choices: [
        { id: "a", label: "Have them supply it if your procedure calls for it" },
        { id: "b", label: "Read the address out, to finish the check sooner" },
        { id: "c", label: "Give part of it and have them say the rest" },
        { id: "d", label: "Read it out, then ask whether it's correct" },
      ],
      correctChoiceId: "a",
      explanation:
        "Reading out details before the check is done hands the answers to an impostor. Giving part of it does the same.",
    },
    {
      id: "q4",
      prompt: 'Which describes the scam called "SIM swapping"?',
      choices: [
        { id: "a", label: "Posing as someone to move their number to a new SIM" },
        { id: "b", label: "Pulling the SIM from an old phone to steal its photos" },
        { id: "c", label: "Watching a phone's traffic over public Wi-Fi" },
        { id: "d", label: "Selling SIM cards loaded with malicious software" },
      ],
      correctChoiceId: "a",
      explanation:
        "The criminal receives texts sent to the victim's number, including one-time codes that may help them take over other accounts.",
    },
    {
      id: "q5",
      prompt: 'In chat: "Refund me right now, or I\'ll post your name online." What do you do?',
      choices: [
        { id: "a", label: "Keep the usual steps and ask a lead if unsure" },
        { id: "b", label: "Refund right away, so the threats stop" },
        { id: "c", label: "Close the chat and approve the refund later" },
        { id: "d", label: "Threaten them back, and refuse in strong words" },
      ],
      correctChoiceId: "a",
      explanation:
        "Don't let threats change the refund rules. Follow your company's process for handling abusive contacts, preserving evidence and reporting threats.",
    },
    {
      id: "q6",
      prompt:
        "A caller says he's from your IT vendor: \"We're fixing an outage. Read me the admin console username and password.\" What do you do?",
      choices: [
        { id: "a", label: "Refuse, end the call, and report it" },
        { id: "b", label: "Read them out now, since an outage is urgent" },
        { id: "c", label: "Email the password, and say the username aloud" },
        { id: "d", label: "Search the company name, and share them if it exists" },
      ],
      correctChoiceId: "a",
      explanation:
        "Never share a password, whoever asks and however they contact you. Even if the vendor is real, the caller may not be who he says.",
    },
    {
      id: "q7",
      prompt: "Where should you get a callback number when there's no sign the number itself is compromised?",
      choices: [
        { id: "a", label: "A trusted number already in your company records" },
        { id: "b", label: "The direct line the caller gave you during the call" },
        { id: "c", label: "The number shown in your call history" },
        { id: "d", label: "A number sent through their email signature" },
      ],
      correctChoiceId: "a",
      explanation:
        "A number the other person supplied just leads back to them. Use a trusted number you already had. If that number may be compromised, follow the approved recovery process.",
    },
    {
      id: "q8",
      prompt: 'A caller says they\'re one of your vendors: "Our bank account has changed." What do you do?',
      choices: [
        { id: "a", label: "Check through a separate channel agreed on earlier" },
        { id: "b", label: "Use the new account, since they know our orders" },
        { id: "c", label: "Ask the account holder's name, then change it" },
        { id: "d", label: "Take a second call from them as confirmation" },
      ],
      correctChoiceId: "a",
      explanation:
        "Don't accept a bank account change by phone or email alone. An email from the same person doesn't confirm it.",
    },
    {
      id: "q9",
      prompt: "Someone you answered yesterday sends an unexpected attachment with more questions. What do you do?",
      choices: [
        { id: "a", label: "Leave it unopened and report it to security" },
        { id: "b", label: "Open it because the sender replied to your email" },
        { id: "c", label: "Trust it if the sender provides a password" },
        { id: "d", label: "Send it to a personal account for inspection" },
      ],
      correctChoiceId: "a",
      explanation:
        "A previous exchange doesn't make an unexpected file safe. Report it through your company's approved process, even if you haven't opened it.",
    },
    {
      id: "q10",
      prompt: "You opened an attachment from an inquiry, then realized it looks suspicious. What do you do first?",
      choices: [
        { id: "a", label: "Stop, preserve the file and report it now" },
        { id: "b", label: "Keep working, since nothing seems to have happened" },
        { id: "c", label: "Delete the file and act like it never happened" },
        { id: "d", label: "Mention it in your end-of-day report" },
      ],
      correctChoiceId: "a",
      explanation:
        "Even after opening it, reporting quickly can limit the damage. Deleting things yourself can erase what the security team needs.",
    },
    {
      id: "q11",
      prompt:
        "A caller says she's a customer's mother: \"I can't reach my daughter. Give me her address and phone number.\" What do you do?",
      choices: [
        { id: "a", label: "Decline to confirm or share account information" },
        { id: "b", label: "Give both, since a parent is family" },
        { id: "c", label: "Give only the phone number and withhold the address" },
        { id: "d", label: "Confirm she's a customer, and suggest asking her" },
      ],
      correctChoiceId: "a",
      explanation:
        "Unless an approved exception applies and the required checks are complete, don't disclose account information or confirm that an account exists. Follow company policy on messages.",
    },
    {
      id: "q12",
      prompt: "Which should a support agent never ask a customer for?",
      choices: [
        { id: "a", label: "Their password or one-time sign-in code" },
        { id: "b", label: "A short description of the issue or request" },
        { id: "c", label: "A good time of day to call them back later" },
        { id: "d", label: "The order number for the purchase in question" },
      ],
      correctChoiceId: "a",
      explanation:
        "Customers should never tell you their passwords or one-time sign-in codes. Use your approved verification process.",
    },
    {
      id: "q13",
      prompt: "After a suspicious contact, what is best to record?",
      choices: [
        { id: "a", label: "The time, name given, number and request" },
        { id: "b", label: "The caller's tone, accent and apparent age" },
        { id: "c", label: "Your guess about who was behind the call" },
        { id: "d", label: "How rude they were, in your own words" },
      ],
      correctChoiceId: "a",
      explanation:
        "Keep the original evidence and record relevant details in the approved system so authorized staff can spot repeat attempts.",
    },
    {
      id: "q14",
      prompt: "After changing a customer's contact details, you suspect it was an impostor. What do you do?",
      choices: [
        { id: "a", label: "Tell your supervisor and security immediately" },
        { id: "b", label: "Say nothing, since it was your mistake, and wait" },
        { id: "c", label: "Call the new number and ask if it is really them" },
        { id: "d", label: "Tell security next shift, once you've calmed down" },
      ],
      correctChoiceId: "a",
      explanation:
        "Mistakes happen. The sooner you report it, the better the chance to undo it and warn the customer. The new number may belong to the impostor. Preserve the original records.",
    },
    {
      id: "q15",
      prompt:
        "You've verified a caller's identity, but they want a refund sent to someone else's account. What's your next step?",
      choices: [
        { id: "a", label: "Confirm whether the refund destination is allowed" },
        { id: "b", label: "Send it because the caller passed verification" },
        { id: "c", label: "Accept the destination if the caller insists" },
        { id: "d", label: "Send a small refund first to test the account" },
      ],
      correctChoiceId: "a",
      explanation:
        "Verifying someone's identity doesn't authorize every request. Apply your company's refund rules before sending money.",
    },
    {
      id: "q16",
      prompt: "A customer says their phone was stolen. Your usual identity check needs that phone. What should you do?",
      choices: [
        { id: "a", label: "Use the approved alternative recovery process" },
        { id: "b", label: "Accept a photo of their ID by personal email" },
        { id: "c", label: "Use a police report as proof of identity" },
        { id: "d", label: "Change the number before completing the check" },
      ],
      correctChoiceId: "a",
      explanation:
        "Losing access to a phone doesn't justify skipping verification. Follow the approved recovery or escalation process.",
    },
    {
      id: "q17",
      prompt: "Your phone suddenly loses service, and you suspect a SIM swap. What do you do?",
      choices: [
        { id: "a", label: "Contact your carrier immediately through official channels" },
        { id: "b", label: "Wait a few days, since it's probably bad reception" },
        { id: "c", label: "Immediately follow the link in a text about it" },
        { id: "d", label: "Call the first number that comes up in a search" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact your carrier immediately if you suspect a takeover. If money was sent or taken, call your bank immediately, too.",
    },
  ],
};
