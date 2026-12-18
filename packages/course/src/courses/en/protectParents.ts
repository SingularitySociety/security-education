import type { Course } from "../../types.ts";

export const englishProtectParentsCourse: Course = {
  id: "en-protect-parents",
  title: "Helping Parents Avoid Scams From a Distance",
  summary:
    "See a fictional example of how a scam call reaches a parent who lives far away, and review several ways scammers reach older family members. Learn what to agree on as a family, such as hanging up and calling back and a family code word, how to set up phones and bank accounts, how to talk without blame, and what to do together if a parent has been scammed.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Helping Parents Avoid Scams From a Distance",
      subtitle: "Agree on a plan, and talk without blame",
      narration:
        "This lesson is for anyone who wants to help a parent or grandparent avoid scams, even when they live far away. You will learn three things. First, where scams come from, and how they reach your parents. Second, what to agree on as a family ahead of time, and how to talk about it. Third, what your family can do if a parent has been scammed. Other lessons cover how to spot each kind of scam in detail. Let's start with one family's story.",
    },
    {
      id: "story",
      kind: "conversation",
      channel: "phone",
      contactName: "(312) 555-0142",
      contactDetail: "A call to her father's home phone (fictional)",
      messages: [
        { from: "them", text: "Dad, it's me. I have a bad cold, so my voice sounds off." },
        { from: "them", text: "I lost my phone, so this is my new number." },
        { from: "them", text: "I need money today. Someone's coming to pick up the cash." },
        { from: "me", text: "I'm hanging up now. I'm not opening the door." },
      ],
      redFlags: [
        'No name, just "it\'s me." A cold explains the voice',
        '"New number" gets you to trust a number you don\'t know',
        "A sudden demand for cash and a courier on the way",
      ],
      narration:
        "This is one family's story. It is made up. Sarah is in her forties. Her father is in his seventies, and lives alone in another state. One afternoon, his home phone rang. The caller said, Dad, it's me, I have a bad cold, so my voice sounds off. She didn't say her name. He thought it was Sarah. Then the caller said she had lost her phone, and had a new number. She said she was in trouble, needed money today, and begged him not to tell anyone. Someone was already on the way to pick up the cash. This is a family emergency scam, where a scammer pretends to be a child or grandchild. Sarah's father remembered their plan. He hung up, kept the door shut, and called nine one one. Once he was safe, he called Sarah at the number he already had. She hadn't called him. He didn't hand over any money. A plan they made in advance protected him. In this lesson, you will see how to make a plan like that as a family.",
    },
    {
      id: "why-family",
      kind: "points",
      heading: "Why families need a plan",
      points: [
        "Scammers pose as family, police, agencies, or banks",
        "FBI, 2024: people 60+ reported nearly $4.9 billion lost",
        "FTC, 2024: lower loss-report rates, higher median losses",
        "Scammers play on worries about money, health, family",
        "They rush people into deciding alone",
      ],
      narration:
        "Scammers call, text, or email pretending to be family members, the police, a government agency, or a bank, and they trick people into sending money. In twenty twenty-four, people sixty and older reported losing nearly four point nine billion dollars to the FBI's Internet Crime Complaint Center. Looking at reports from twenty twenty-four, the FTC found that adults sixty and older reported losing money to fraud at a lower rate than younger adults. But among people who reported a loss, older adults reported a higher median loss. The median is the amount in the middle when the losses are lined up from smallest to largest. Scammers play on worries about money, health, and family, and they push people to decide alone. That's why having family to call right away is one of the best protections.",
    },
    {
      id: "entrances",
      kind: "points",
      heading: "How scams reach parents",
      points: [
        "Phone calls: a child, grandchild, police, agency, bank",
        'At the door: a "courier" comes to pick up cash or gold',
        "Texts, emails, social media messages, and online ads",
        "Fake computer pop-ups that say to call a number",
      ],
      narration:
        "Here are four ways scams can reach parents. First, phone calls to a home phone or cell phone, from someone posing as a child, a grandchild, the police, a government agency, or a bank. Second, visits to the door. The FBI has warned about scams where a courier comes to an older person's home to pick up cash or gold. Third, texts, emails, social media messages, and online ads. Examples include unpaid tolls, missed deliveries, and fake shopping offers. And fourth, fake security warnings that pop up on a computer and tell you to call a phone number. However it starts, in the end the scammer wants money, gift cards, bank or card details, passwords, or one-time codes. A one-time code is a short number sent to your phone to prove it's really you.",
    },
    {
      id: "never-do",
      kind: "points",
      heading: 'Share what the "real ones never do"',
      points: [
        "Your bank won't call to ask for your PIN or a code",
        "No agency sends a courier to keep your savings safe",
        "No agency wants gift cards or a crypto ATM payment",
        "A security pop-up telling you to call is a fake",
      ],
      narration:
        "Share a short list of things real organizations never do. Your bank won't call and ask for your PIN, your password, or a one-time code. Police and government agencies won't tell you to withdraw money or buy gold and give it to a courier for safekeeping. No government agency will ask you to pay with gift cards, or to put cash into a cryptocurrency ATM. Cryptocurrency is a form of digital money, and these machines look like regular ATMs. And a computer security warning that tells you to call a phone number is a fake. Real security pop-ups don't ask you to call.",
    },
    {
      id: "forwarded-sms",
      kind: "sms",
      sms: {
        sender: "Example Toll",
        text: "Example Toll: You have an unpaid toll of $6.99. Pay today to avoid late fees and legal action.",
        linkUrl: "https://example-toll.pay-notice.example/",
      },
      redFlags: [
        { target: "sender", label: "Anyone can fake the name a text shows" },
        { target: "text", label: '"Today" and "legal action" make you panic' },
        { target: "link", label: "A link that isn't the toll agency's own site" },
      ],
      narration:
        "Suppose your parent forwards you a text and asks, is this real? The message uses words like today and legal action to make them hurry. Start by saying, thanks for asking me. Tell them not to use the link. Ask whether they opened it, entered information, installed anything, or paid. If they only opened the page, close it and don't open anything that downloaded. Save a copy of the message and report it as spam. If they shared information, installed software, or paid, help them take the steps we'll cover later. Don't blame them. You want them to feel comfortable asking again.",
    },
    {
      id: "family-rules",
      kind: "flow",
      heading: "What to agree on as a family",
      steps: [
        { label: "Immediate danger? Call 911 first", detail: "Safety first", tone: "danger" },
        {
          label: "Otherwise, hang up without deciding about money",
          detail: "Even if it sounds like family",
          tone: "safe",
        },
        { label: "Call a number you already know", detail: "Not one the caller gives", tone: "safe" },
        { label: "Use a family code word only as a backup", detail: "Agreed on in person", tone: "safe" },
        { label: "Unsure? Call family or AARP at 877-908-3360", detail: "Free fraud guidance", tone: "safe" },
      ],
      narration:
        "Here's what to agree on as a family, step by step. If someone may be in immediate danger, call nine one one first. Otherwise, don't make money decisions during an unexpected call. Don't pay or hand anything over. Hang up. It's fine to say, I'll call you back, and end the call. Then call back a number already saved in your phone. Don't use a number the caller gives you. Agreeing on a family code word can also help, but only as a backup. Decide on it in person, and don't share it in texts or on social media. Tell your parents they can call you any time, even in the middle of the night. If someone has no family nearby, pick a trusted friend or neighbor to call. Finally, if you're unsure, call family or the free AARP Fraud Watch Network Helpline. Its number is on the screen.",
    },
    {
      id: "good-callback",
      kind: "conversation",
      channel: "phone",
      contactName: "Dad",
      contactDetail: "Her father calls back to check (fictional)",
      notesKind: "keyPoints",
      messages: [
        { from: "them", text: "Someone pretended to be you and sent a courier for cash." },
        { from: "me", text: "Dad, are you safe? Did you call 911?" },
        { from: "them", text: "Yes. I'm safe now. I didn't give them anything." },
        { from: "me", text: "Thanks for calling me, Dad. That wasn't me. Let's talk." },
      ],
      redFlags: [
        "Courier on the way? Keep the door shut and call 911",
        'Once safe, say "Thanks for calling me"',
        "Without blame, ask what was sent or shared",
        "Stopping it once builds confidence for next time",
      ],
      narration:
        "If a courier is on the way or anyone may be in immediate danger, tell your parent to call nine one one right away. Keep the door closed. Don't go outside, confront anyone, or hand anything over. If you're helping from another state and your parent can't call, use the published ten-digit number for police where your parent lives. Save that number ahead of time. Once everyone is safe, thank your parent for calling. Ask calmly whether they sent money or shared any information. Remind them that reaching out helped stop the scam.",
    },
    {
      id: "phone-settings",
      kind: "points",
      heading: "Set up the phone to help",
      points: [
        "Let unknown calls go to voicemail first",
        "Turn on the phone's call blocking or spam filter",
        "Ask the phone company about call-blocking tools",
        "Caller ID can be faked, so it never proves who it is",
        "The Do Not Call list cuts sales calls, not scammers",
      ],
      narration:
        "Phone settings can cut down on scam calls. Your parent can let unknown calls go to voicemail. If a message seems important, check it using a number they already know or find independently. Many phones have settings that block or silence unknown or spam calls. Phone companies also offer call-blocking tools, often for free, so ask your parent's phone company. A call-blocking app is another option. But these tools only help. Caller ID is the name or number that shows when someone calls, and scammers can fake it. So a name on the screen never proves who's calling. You can also add your parent's numbers to the National Do Not Call Registry at Do Not Call dot gov. It cuts down on sales calls from real companies, but scammers ignore it.",
    },
    {
      id: "money-settings",
      kind: "points",
      heading: "Set up the bank accounts to help",
      points: [
        "Review daily ATM and transfer limits together",
        "Turn on alerts for withdrawals and transfers",
        "Ask about naming a trusted contact on accounts",
        "Never follow phone instructions at an ATM or bank",
        "It's their money. Decide together, with their OK",
      ],
      narration:
        "You can also set up protection where money leaves the account. Together with your parent, check how much they can withdraw or transfer in a day. If it's more than they need, they can ask the bank to lower it. Account alerts send a text or email when money is withdrawn or transferred, so a problem is noticed sooner. Brokerage firms generally have to make a reasonable effort to ask customers for a trusted contact who is at least eighteen. Naming one is optional. Some banks and credit unions offer this too. The institution may contact that person if it suspects financial exploitation or can't reach the account owner. Being named a trusted contact doesn't give someone permission to make transactions. And make a simple rule. Never follow instructions from someone on the phone while at an ATM or a bank counter. Scammers often coach people on what to tell the bank teller. These settings are about your parent's own money. Respect their feelings, and decide together, with their agreement.",
    },
    {
      id: "how-to-talk",
      kind: "points",
      heading: "Talk without blame",
      points: [
        "Start from a news story, as a casual chat",
        'Say "anyone can be fooled," not "only fools fall for it"',
        'Ask "let\'s make a plan," not "I\'m worried about you"',
        "Keep the plan short, on paper, by the phone",
        "Stay in touch, so you notice changes",
      ],
      narration:
        "How you talk matters, too. Instead of suddenly saying, watch out for scams, start a casual chat from a news story or a local warning. It's easier to accept that way. Don't say people who fall for scams are foolish. Say anyone can be fooled. If parents feel treated as old or helpless, they'll be less likely to ask for help. Instead of saying, I'm worried about you, ask, can we make a plan together? Keep the plan short, write it on paper, and put it by the phone. And staying in regular touch is the best way to look out for each other.",
    },
    {
      id: "signs",
      kind: "points",
      heading: "Signs to notice on a visit or a call",
      points: [
        "Unfamiliar contracts, bills, or delivery notices",
        "Lots of the same products, or gift card receipts",
        "Home repairs no one remembers asking for",
        "Money worries, or withdrawals they can't explain",
        'Avoids talking about calls: "I was told not to tell"',
      ],
      narration:
        "When you visit, or talk on the phone, watch for signs. Look for unfamiliar contracts, bills, or delivery notices. Look for lots of the same products, or receipts for gift cards or wire transfers. Look for repairs to the roof or walls that no one remembers asking for. Notice if your parent seems short of money, or if bank statements show withdrawals they can't explain. And it's a sign if they suddenly avoid talking about phone calls, or say, I was told not to tell anyone. If you notice something, don't interrogate them. First, listen calmly.",
    },
    {
      id: "after",
      kind: "flow",
      itemsAtOnce: true,
      heading: "If a parent has been scammed",
      steps: [
        { label: "Danger or courier on the way? Call 911 first", detail: "Safety first", tone: "danger" },
        {
          label: "Stop paying. Call the bank or card issuer, and the app too",
          detail: "Whoever handled the payment",
          tone: "safe",
        },
        {
          label: "Call the wire or gift card company. Door sale? State AG",
          detail: "Wire or gift card",
          tone: "safe",
        },
        { label: "Crypto? Call the exchange or ATM operator", detail: "Cryptocurrency", tone: "safe" },
        { label: "Save proof. Police, ic3.gov, ReportFraud.ftc.gov", detail: "Report", tone: "safe" },
      ],
      narration:
        "If anyone may be in immediate danger, or a courier is on the way, have your parent call nine one one first. If you're far away and your parent can't call, use the published ten-digit police number where your parent lives. Otherwise, stop all further payments and contact whoever handled the payment immediately. Ask your parent calmly what was sent, when, and to whom. Call the bank, card issuer, payment app, wire transfer service, or gift card company involved. Ask whether the payment can be stopped or reversed. If a payment app used a linked bank account or card, contact the bank or card issuer too. Keep gift cards and receipts. For cryptocurrency, contact the exchange or the cryptocurrency ATM operator immediately. Ask about refund rights and deadlines. If card details were exposed, contact the issuer about blocking or replacing the card. Acting quickly can help, but recovery isn't guaranteed. Save call logs, messages, receipts, and packaging. Report the scam to local police, the FBI at I C three dot gov, and the FTC at Report Fraud dot F T C dot gov. Family members can help with reporting. For some door-to-door purchases of twenty-five dollars or more at home, the FTC's Cooling-Off Rule gives you until midnight of the third business day after the sale to cancel. Saturdays count. Sundays and federal holidays don't. Exceptions include certain emergency work and repairs you requested. Check the cancellation notice right away. Sign and date the cancellation form, or write a cancellation letter if you didn't receive a form. Mail it to the seller's cancellation address. Make sure it's postmarked by the deadline. At the post office, you can ask for a dated postmark. Keep a copy and proof of mailing. Even if the deadline has passed, ask your state attorney general's office about your options.",
    },
    {
      id: "aftercare",
      kind: "points",
      heading: "Keep looking out after a scam",
      points: [
        '"We can recover your money" for a fee? It\'s a scam',
        "Remote access app? Disconnect, then get help",
        "Shared a code? Call the provider. Change stolen passwords",
        "Shared a Social Security number? IdentityTheft.gov",
        "They may blame themselves. Help, and stay kind",
      ],
      narration:
        "Keep looking out for your parent after a scam. People who were scammed once often get another call, offering to recover their money for a fee. That is another scam. Tell your parent not to respond. Remote access software lets someone control a computer from somewhere else. If your parent followed a fake warning and installed it, first end the call, and stop following any instructions. Disconnect the device from the internet. If the scammer could see banking information, or your parent shared a password, a PIN, or a one-time sign-in code, use another trusted device to contact the bank or account provider immediately. Use an official number and explain exactly what happened. A one-time code can't be changed. Follow the provider's instructions to secure the account and replace any exposed PIN. From a trusted device, change exposed passwords everywhere they were used. Check for unauthorized transactions. Ask a trusted computer repair service to remove the remote access software and check the device. If they shared a Social Security number, visit Identity Theft dot gov together for steps to protect them. Your parent may be blaming themselves. Help with the paperwork, be kind, and review your family plan together.",
    },
    {
      id: "contacts",
      kind: "points",
      itemsAtOnce: true,
      heading: "Share these contacts with your parents",
      points: [
        "Immediate danger? Call 911 where help is needed",
        "Save the parent's local police number for remote help",
        "National Elder Fraud Hotline: 833-372-8311",
        "AARP Fraud Watch helpline: 877-908-3360",
        "Bank or card issuer: use the card or statement",
      ],
      narration:
        "Finally, write down these contacts, and keep them by the phone at your parent's home and at yours. If anyone is in danger, or a courier is coming to pick up money, call nine one one. If you're helping from far away, keep the published number for the police department where your parent lives. Your own nine one one call usually reaches emergency services near you. If your parent is sixty or older and has been scammed, the National Elder Fraud Hotline can help with reporting and next steps. It is run by the United States Department of Justice. For free advice, there is the AARP Fraud Watch Network Helpline. Their numbers are on the screen. To reach a bank or card company, use the number on the back of the card, on a statement, or on the official website. Never call a number that a caller or a message gives you.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Plan ahead, listen without blame, act together",
      narration:
        "Let's review. Scammers may pretend to be family members or government officials. If anyone may be in immediate danger, or a courier is coming to collect money, have your parent call nine one one first. If you're there, you can call. If you're far away and your parent can't call, use the published ten-digit police number where your parent lives. Otherwise, hang up without making any money decisions. Call back using a number you already know. Use phone and bank settings to add protection. Once everyone is safe, thank your parent for reaching out. If money was sent, stop further payments, contact whoever handled the payment immediately, and help your parent report the scam without blame. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        "In 2024, about how much did people 60 and older report losing to scams, to the FBI's Internet Crime Complaint Center?",
      choices: [
        { id: "a", label: "Nearly $4.9 billion" },
        { id: "b", label: "About $4.9 million" },
        { id: "c", label: "About $49,000" },
        { id: "d", label: "Almost nothing" },
      ],
      correctChoiceId: "a",
      explanation:
        "In 2024, people 60 and older reported nearly $4.9 billion in losses to the FBI's Internet Crime Complaint Center.",
    },
    {
      id: "q2",
      prompt: "A caller claims to be a government official investigating fraud. Which statement is correct?",
      choices: [
        { id: "a", label: "Officials won't send a courier to protect your savings" },
        { id: "b", label: "Officials may collect your gold if they give you a receipt" },
        { id: "c", label: "A courier with an official badge is safe to trust" },
        { id: "d", label: "You should hand over cash if the caller knows your address" },
      ],
      correctChoiceId: "a",
      explanation: "A caller who tells you to hand cash or gold to a courier for safekeeping is trying to scam you.",
    },
    {
      id: "q3",
      prompt:
        "A caller claiming to be from a government agency tells your parent to put cash into a cryptocurrency ATM. What is true?",
      choices: [
        { id: "a", label: "That's a scam. Real officials never ask for payment like this" },
        { id: "b", label: "It's safe if your parent stays on the phone with them while paying" },
        { id: "c", label: "It's fine if the amount is small" },
        { id: "d", label: "Your parent should go to the nearest ATM and pay right away" },
      ],
      correctChoiceId: "a",
      explanation: "Government agencies won't demand payment through a cryptocurrency ATM.",
    },
    {
      id: "q4",
      prompt:
        'Your parent forwards you a text about an unpaid toll with the message, "Is this real?" What should you say first?',
      choices: [
        { id: "a", label: '"Thanks for asking me." Then ask if they tapped or typed anything' },
        { id: "b", label: '"How could you almost fall for that?"' },
        { id: "c", label: '"It says today, so tap the link and check right now"' },
        { id: "d", label: '"Don\'t use your phone anymore"' },
      ],
      correctChoiceId: "a",
      explanation:
        "Thank them for checking. Ask what they did, save a copy of the message, and help them take the appropriate next steps.",
    },
    {
      id: "q5",
      prompt: "A caller who sounds like family asks for money. Which rule should your family agree on?",
      choices: [
        { id: "a", label: "Hang up, and call back a number already saved" },
        { id: "b", label: "Pay right away if the voice sounds like family" },
        { id: "c", label: "Call back the new number the caller gives you" },
        { id: "d", label: "Call back the number on caller ID to reach them" },
      ],
      correctChoiceId: "a",
      explanation:
        "Don't make money decisions on a call. Hang up, and call back a number you already know. Don't use a number the caller gives you.",
    },
    {
      id: "q6",
      prompt: "What is the right way to use a family code word?",
      choices: [
        { id: "a", label: "Agree on it in person, and use it only as a backup" },
        { id: "b", label: "If the caller knows it, send the money they ask for" },
        { id: "c", label: "Post it in the family group chat so no one forgets" },
        { id: "d", label: "Say it first on the call, so the caller can use it to confirm" },
      ],
      correctChoiceId: "a",
      explanation:
        "A family code word is an extra precaution. Agree on it privately and keep it out of messages and social media.",
    },
    {
      id: "q7",
      prompt:
        'Your father tells you, "Someone pretended to be you. A courier is on the way to collect cash." What is the best response?',
      choices: [
        { id: "a", label: "Tell him to keep the door shut and call 911 now" },
        { id: "b", label: "Scold him for almost being fooled, and hang up" },
        { id: "c", label: "Tell him to hand over a small amount and see what happens" },
        { id: "d", label: "Tell him to talk to the courier to see if it's real" },
      ],
      correctChoiceId: "a",
      explanation:
        "His immediate safety comes first. He should keep the door shut, call 911, and avoid meeting the courier or handing over money.",
    },
    {
      id: "q8",
      prompt:
        "Which phone habit helps your parent avoid talking to an unexpected caller before deciding whether to respond?",
      choices: [
        { id: "a", label: "Let unknown numbers go to voicemail first" },
        { id: "b", label: "Always answer unknown numbers right away" },
        { id: "c", label: "Turn off voicemail, since it's rude to callers" },
        { id: "d", label: "Hide caller ID on the phone's screen" },
      ],
      correctChoiceId: "a",
      explanation:
        "Voicemail gives your parent time to decide whether a message needs attention. A message alone doesn't establish who's calling.",
    },
    {
      id: "q9",
      prompt: "Your parent's phone shows their bank's name when a call comes in. What does this prove?",
      choices: [
        { id: "a", label: "Nothing. Caller ID can be faked" },
        { id: "b", label: "The bank is really calling" },
        { id: "c", label: "The call was checked by the phone company" },
        { id: "d", label: "It's safe to share a one-time code" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers can make someone else's name or number appear on caller ID. The display alone proves nothing.",
    },
    {
      id: "q10",
      prompt: "Your parent's number is on the National Do Not Call Registry. What is true?",
      choices: [
        { id: "a", label: "It cuts down sales calls, but scammers ignore it" },
        { id: "b", label: "It stops every scam call" },
        { id: "c", label: "It means every call they get is from a real company" },
        { id: "d", label: "It lets them skip call-blocking tools" },
      ],
      correctChoiceId: "a",
      explanation:
        "The registry reduces sales calls from real companies. Scammers ignore it, so other habits still matter.",
    },
    {
      id: "q11",
      prompt: "What is a trusted contact person on a parent's account?",
      choices: [
        { id: "a", label: "Someone the firm can reach if it suspects fraud" },
        { id: "b", label: "Someone who can withdraw money for your parent" },
        { id: "c", label: "A caller who knows your parent's account number" },
        { id: "d", label: "The bank employee who calls to ask for a PIN" },
      ],
      correctChoiceId: "a",
      explanation:
        "A trusted contact can help the institution reach the account owner or address suspected fraud. The designation alone gives no authority to move money.",
    },
    {
      id: "q12",
      prompt: "How should your family handle your parent's daily ATM and transfer limits?",
      choices: [
        { id: "a", label: "Review them together, and let your parent decide" },
        { id: "b", label: "Change them yourself without telling your parent" },
        { id: "c", label: "Don't check, since every bank sets the same limits" },
        { id: "d", label: "Share the PIN with the whole family instead" },
      ],
      correctChoiceId: "a",
      explanation:
        "It's your parent's own money. Check the limits together, and if they want them lower, your parent can ask the bank.",
    },
    {
      id: "q13",
      prompt:
        "A caller tells your parent to invent a reason for withdrawing cash and hide the real purpose from the bank teller. What does this mean?",
      choices: [
        { id: "a", label: "It's a sign of a scam. Stop, and hang up" },
        { id: "b", label: "The caller is helping, so your parent should follow it" },
        { id: "c", label: "It's normal for the bank to need a story" },
        { id: "d", label: "It's fine as long as the teller doesn't ask" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers often coach people on what to tell the bank. Never follow phone instructions at an ATM or a bank counter.",
    },
    {
      id: "q14",
      prompt: "Which is the best way to bring up scams with your parent?",
      choices: [
        { id: "a", label: '"Anyone can be fooled. Can we make a plan together?"' },
        { id: "b", label: '"Older people get fooled easily, so be careful"' },
        { id: "c", label: '"Only fools fall for this. Pull yourself together"' },
        { id: "d", label: '"Don\'t make any decisions on your own anymore"' },
      ],
      correctChoiceId: "a",
      explanation:
        "Treating parents as old or blaming them makes them less likely to ask for help. Say anyone can be fooled, and ask to make a plan together.",
    },
    {
      id: "q15",
      prompt: "On a visit, which is a sign that your parent may be caught up in a scam?",
      choices: [
        { id: "a", label: "Unfamiliar bills, and lots of the same products" },
        { id: "b", label: "Family photos on the wall" },
        { id: "c", label: "A fridge full of food" },
        { id: "d", label: "Plans for a trip with friends" },
      ],
      correctChoiceId: "a",
      explanation:
        "Unfamiliar contracts or bills, lots of the same products, gift card receipts, and unexplained repairs can all be signs.",
    },
    {
      id: "q16",
      prompt:
        "Your parent sent money to a scammer by bank transfer. Everyone is safe. What should the family do immediately?",
      choices: [
        { id: "a", label: "Help your parent call the bank and ask for a recall" },
        { id: "b", label: "Scold your parent first, and make them promise never again" },
        { id: "c", label: "Contact the scammer and ask for a refund" },
        { id: "d", label: "Keep quiet and wait for the bank to notice it" },
      ],
      correctChoiceId: "a",
      explanation:
        "The bank needs to hear about the transfer immediately. Help your parent explain what happened without blame, preserve the records, and report the scam.",
    },
    {
      id: "q17",
      prompt:
        "A door-to-door salesperson sold your parent a $500 vacuum cleaner at home yesterday. No earlier negotiations took place at a store. What is generally true?",
      choices: [
        { id: "a", label: "The FTC's Cooling-Off Rule generally gives 3 business days" },
        { id: "b", label: "A door-to-door purchase can never be canceled" },
        { id: "c", label: "Generally, only the seller's own phone line can help" },
        { id: "d", label: "Throwing away the contract cancels the whole purchase for good" },
      ],
      correctChoiceId: "a",
      explanation:
        "For this covered sale, you may cancel until midnight of the third business day after the sale. Saturday counts. Sundays and federal holidays don't. Make sure the cancellation notice is postmarked by the deadline and keep proof.",
    },
    {
      id: "q18",
      prompt:
        'After a scam, a stranger calls your parent: "Pay us an upfront fee and we\'ll recover your money." How should you see this?',
      choices: [
        { id: "a", label: "It's a second scam. Tell your parent not to respond" },
        { id: "b", label: "Pay the fee, since your parent getting money back is worth it" },
        { id: "c", label: "Trust them, since the police must have sent them after the scam" },
        { id: "d", label: "Give them only the bank account number" },
      ],
      correctChoiceId: "a",
      explanation:
        "People who were scammed once are often targeted again with offers to recover their money. Don't pay.",
    },
    {
      id: "q19",
      prompt:
        "Your parent followed a fake computer warning, called the number, and installed a remote access app. What should happen first?",
      choices: [
        { id: "a", label: "End the call, disconnect from the internet, and get help" },
        { id: "b", label: "Call the number in the warning again to remove the app" },
        { id: "c", label: "Keep using the computer and see what happens" },
        { id: "d", label: "Post a photo of the screen online to ask for advice" },
      ],
      correctChoiceId: "a",
      explanation:
        "Stop following the scammer's instructions, take the computer offline, and get trusted help to remove the software. Change passwords from a safe device.",
    },
    {
      id: "q20",
      prompt: "Your parent, who is 70, was scammed. Which free service can help with reporting and next steps?",
      choices: [
        { id: "a", label: "The National Elder Fraud Hotline" },
        { id: "b", label: "The number the scammer called from" },
        { id: "c", label: "A recovery company that contacted you first" },
        { id: "d", label: "The phone number in a pop-up warning" },
      ],
      correctChoiceId: "a",
      explanation:
        "The National Elder Fraud Hotline, run by the United States Department of Justice, helps people 60 and older report fraud. Its number is 833-372-8311.",
    },
    {
      id: "q21",
      prompt:
        "Your parent wants to keep the family's scam plan somewhere easy to find. What does the lesson recommend?",
      choices: [
        { id: "a", label: "Write a short copy and put it beside the phone" },
        { id: "b", label: "Keep it only in a rarely used email account" },
        { id: "c", label: "Make it several pages long and store it away" },
        { id: "d", label: "Rely entirely on memory" },
      ],
      correctChoiceId: "a",
      explanation: "A short written plan in an easy-to-reach place can help during a stressful call.",
    },
  ],
};
