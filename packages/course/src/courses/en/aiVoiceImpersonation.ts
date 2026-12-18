import type { Course } from "../../types.ts";

export const englishAiVoiceImpersonationCourse: Course = {
  id: "en-ai-voice-impersonation",
  title: "AI Voice and Face Impersonation",
  summary:
    "See fictional examples of scammers who use AI to copy the voice or face of a family member, a boss, or a famous person. Learn how these scams reach you by phone, message, and video call, why a familiar voice or face is not proof, and how to check for yourself with an independent callback and a family code word. You will also learn what to do first if you already sent money.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "AI Voice and Face Impersonation",
      subtitle: "A voice, a face, or a number is not proof",
      narration:
        "In this lesson, you will learn how scammers use AI to copy the voice or face of someone you know. Artificial intelligence, often called A I, is technology that can help computers perform tasks such as creating speech, pictures, and videos. Scammers use it to pretend to be your family, your boss, or a famous person. You will learn three things. First, how these scams reach you, by phone, by message, and by video call. Second, why a voice or face that seems just right still does not prove who it is. Third, how to check another way, how a family code word helps, and what to do if you already sent money. Let's start with one person's story.",
    },
    {
      id: "family-call",
      kind: "conversation",
      channel: "phone",
      contactName: "Tyler",
      contactDetail: "Shows the name saved in her contacts",
      messages: [
        { from: "them", text: "Grandma, it's me. I was in a car accident, and I'm in jail." },
        { from: "them", text: "I need bail money today. Please don't tell Mom and Dad." },
        { from: "them", text: "My lawyer will explain. I'm putting him on now." },
        { from: "me", text: "Oh, Tyler! Are you hurt?" },
      ],
      redFlags: [
        "A voice that sounds just like him can be faked",
        "Caller ID can show a saved name, and still be fake",
        'Rushes you with "today" and says "don\'t tell"',
        'Hands the call to a "lawyer" or "officer"',
      ],
      narration:
        "This is Margaret's story. It is made up. Margaret is in her seventies. One evening, her phone rings. The screen shows the name of her grandson, Tyler, just as it is saved in her contacts. She answers, and it sounds exactly like Tyler. He says he was in a car accident, and he is in jail. He needs bail money today. He begs her not to tell his mom and dad. Then he hands the phone to a man who says he is Tyler's lawyer. The voice that sounded like Tyler may have been made with AI. Here is something to know. Caller ID can be faked. Caller ID is the name or number that shows on your phone when someone calls. Scammers can sometimes make a call appear to come from a number you recognize. Then your phone may show the name you saved for that number. So the voice, the number, and the name on the screen are not proof of who is calling. These scams reach you by phone, but also by text and chat messages, and by video calls at work.",
    },
    {
      id: "how",
      kind: "points",
      heading: "Voices and faces can be faked",
      points: [
        "AI can copy a voice from a short clip posted online",
        "Fake video can be used in live video calls",
        "Odd details can be a clue, but you may not see any",
        "Finding nothing odd does not prove it is real",
      ],
      narration:
        "How is this possible? The FBI warns that criminals use AI to make short audio clips of a loved one's voice. Then they pretend to be a relative in trouble and ask for money right away. The Federal Trade Commission, or FTC, says a scammer only needs a short clip of your family member's voice. They can get it from videos posted online. The FBI also warns that criminals use fake video in live video chats, pretending to be company leaders or the police. Sometimes you can spot clues, like a strange face, odd teeth or eyes, or lips that don't match the words. But you may not notice anything at all. Finding nothing odd does not prove the call is real.",
    },
    {
      id: "kidnapping-call",
      kind: "conversation",
      channel: "phone",
      contactName: "(520) 555-0148",
      contactDetail: "Unknown number",
      messages: [
        { from: "them", text: "Mom, help me! Please!" },
        { from: "them", text: "We have your daughter. Do exactly what I say, or she gets hurt." },
        { from: "them", text: "Don't hang up, and don't call the police." },
        { from: "them", text: "Wire five thousand dollars right now, and stay on the line." },
      ],
      redFlags: [
        "A crying voice that sounds like your child",
        "Keeps you on the line so you can't check",
        '"No police" and a demand for money right now',
      ],
      narration:
        "Next is the fake kidnapping call. The FBI calls this a virtual kidnapping. You hear a voice that sounds like your child, crying for help. Then a man says he has your child, and threatens to hurt her. He tells you not to hang up, and not to call the police. He demands money right away, often by wire transfer. In this fictional example, the child has not been kidnapped. During a real call, you may not know yet whether your loved one is safe. The crying voice may have been created with A I, or it may be a recording of someone else. The caller wants you too scared to check.",
    },
    {
      id: "kidnapping-action",
      kind: "points",
      heading: "If a caller says they have your loved one",
      points: [
        "Possible immediate danger? Call 911 right away",
        "Try to reach your loved one independently",
        "Don't give out family details or send money",
        "Report the demand to police, even if it seems fake",
      ],
      narration:
        "Try to stay calm. If you think someone may be in immediate danger, call nine one one right away. Use another phone or ask someone nearby to call if you can. The FBI says that in most cases, the best thing to do is hang up. Try to reach your loved one directly by phone or text. If you keep talking to the caller, don't give out names or details about your family. Scammers use what you say to make the story fit. Don't send money or meet anyone to deliver it, whether they ask for a wire transfer, cryptocurrency, or cash. Cryptocurrency is a form of digital money. Payments made with it are usually difficult to reverse. Contact local police or the FBI right away, even if you suspect the kidnapping story is a scam.",
    },
    {
      id: "signals",
      kind: "points",
      heading: "When these show up together, stop",
      points: [
        'Rush: "today," "right now"',
        'Secrecy: "don\'t tell anyone," "don\'t tell Mom"',
        'A new way to reach them: "I have a new number"',
        "Payment by gift card, wire, crypto, or cash pickup",
      ],
      narration:
        "No matter how real a voice or face seems, scammers often follow a pattern. They rush you. They tell you to keep it secret, so you won't check the story with anyone who could expose it. They move you to a new number or a new account. They may say, I lost my phone, this is my new number. And they ask for money in a way that is hard to get back. Gift cards, a wire transfer, cryptocurrency, or cash. Sometimes they even send someone to your home to pick up the cash. When these show up together, do not try to judge the voice or face. Stop, and check another way.",
    },
    {
      id: "callback-flow",
      kind: "flow",
      heading: "When someone asks for money, do this",
      steps: [
        { label: "Money comes up", detail: "Don't decide on the call, even if the voice is right", tone: "danger" },
        { label: "Hang up", detail: "It's okay to say \"I'll call you back\"", tone: "normal" },
        {
          label: "Call a number you already know",
          detail: "Use your saved contact, not the recent-calls list",
          tone: "safe",
        },
        { label: "Can't reach them?", detail: "Check with other family or their friends", tone: "safe" },
        { label: "Still concerned?", detail: "Call local police. For immediate danger, call 911", tone: "safe" },
      ],
      narration:
        "If someone may be in immediate danger, call nine one one right away. Otherwise, when a call turns to money, follow these steps. First, don't decide during the call. Hang up. It's okay to say, I'll call you back. Next, call the person yourself. Open your contacts and call the number you already know is theirs. Don't use the recent-calls list or a new number supplied by the caller. If you can't reach them, check with other family members or their friends. If you're still concerned, call your local police non-emergency line.",
    },
    {
      id: "code-word",
      kind: "points",
      heading: "Pick a family code word",
      points: [
        "Pick a word no one could guess from social media",
        "Agree on it in person, not by text or email",
        "Don't say it or hint at it. Ask the caller to say it",
        "No answer? Hang up and call a number you know",
        "Money involved? Call back even if the word is right",
      ],
      narration:
        "One of the easiest ways to protect your family is a code word, sometimes called a safe word. The FBI suggests that families create a secret word or phrase to check who is calling. Don't use something people could guess from social media, like a pet's name or your hometown. Agree on it in person, not by text or email. On the phone, don't say it first, and don't give hints. Ask the caller to say it. If they can't, or they dodge the question, hang up and call a number you already know. A code word helps, but someone could reveal it by mistake or be tricked into sharing it. Whenever someone asks for money or sensitive information, hang up and call back independently, even if they know the code word.",
    },
    {
      id: "boss-video",
      kind: "conversation",
      channel: "video",
      contactName: '"David, CEO" (claimed identity)',
      contactDetail: "Video meeting from a link in an email",
      messages: [
        { from: "them", text: "Thanks for joining. We're closing a private deal today." },
        { from: "them", text: "Please wire $48,000 to the new vendor account I'll email you." },
        { from: "me", text: "Sure. Should I get the usual second approval first?" },
        { from: "them", text: "No time for that. Keep this quiet until the deal is announced." },
      ],
      redFlags: [
        "A familiar face and voice can be made with AI",
        "A payment to a new account, set up in a meeting",
        "Skips the usual approval and asks for secrecy",
      ],
      narration:
        "The same thing happens at work. You get an email inviting you to a video meeting. On the screen is your company's CEO. The face and the voice look and sound just right. He says the company is closing a private deal, and asks you to wire money to a new account today. He tells you to skip the usual approval, and keep it quiet. The FBI warns that criminals use fake video of company leaders in live video calls. It has also warned that scammers use virtual meeting platforms, and fake audio of a boss, to ask employees to send money. AI-generated audio or video that makes a real person appear to say or do something they didn't is often called a deepfake. A familiar face is not enough to send money to a new account.",
    },
    {
      id: "work-rules",
      kind: "points",
      heading: "At work, follow the payment approval process",
      points: [
        "Check payment requests through a second, known channel",
        "Use a phone number you already have, not one in the request",
        "Have two people approve payments and bank changes",
        "Don't skip steps, even when the boss says hurry",
        "Something feels off? Tell your security team",
      ],
      narration:
        "At work, follow your company's payment approval process. Don't rely on one person's judgment. Check every payment request, or change to bank account details, through a second channel you already know. For example, call the person at the number in your company directory, not a number in the email or the meeting. The FBI advises checking any change in account numbers or payment steps this way. Have two people approve payments and bank changes, so one person who is fooled cannot send the money alone. Since faces and voices can be faked, a video call is not enough to approve a payment either. Don't skip steps, even when the boss says hurry. If something feels off, tell your security team or finance manager. If you run a small business, the idea is the same. Call back at a number you already know.",
    },
    {
      id: "celebrity-video",
      kind: "points",
      heading: "Fake celebrity videos selling investments",
      points: [
        "A famous face says an investment is a sure thing",
        "Promises big, fast, or guaranteed returns",
        "Ads and posts send you to an app or a chat group",
        "A video of a famous person is not proof",
      ],
      narration:
        "Scammers also use AI to make fake videos of famous people. You may see one in an ad or a social media post. A well-known business leader or movie star seems to say they are getting rich from a new investment, often cryptocurrency. The FBI warns that criminals use AI videos as fake ads for investment scams. The video promises big, fast, or guaranteed profits, and sends you to an app or a chat group. Promises of guaranteed high returns are a warning sign. And a video of a famous person does not prove they said it. Don't invest based on a video, a post, or an ad.",
    },
    {
      id: "not-only-money",
      kind: "points",
      heading: "They want more than money",
      points: [
        "One-time codes texted to your phone",
        "Passwords for your bank or email",
        "Phone numbers of family or coworkers",
        "Don't open links or install apps they send",
      ],
      narration:
        "These callers want more than money. They may ask for the one-time code texted to your phone. That is the short code that works only once, to log in or approve something. They may ask for passwords, or the phone numbers of your family or coworkers. The FBI warns that criminals have used AI-generated audio to impersonate people and gain access to bank accounts. Never give out a code or password, even to someone who sounds like your family or your boss. Don't open a link they send after a call or voice message, and don't install any app they name. Before you share anyone's contact details, check who is asking.",
    },
    {
      id: "less-material",
      kind: "points",
      heading: "Give scammers less to work with",
      points: [
        "Limit who can see videos with your voice and face",
        "Set social media so only people you know see it",
        "Don't post travel plans or family details publicly",
        "Even then, always check another way",
      ],
      narration:
        "You can also give scammers less to work with. The FBI suggests limiting the photos, videos, and voice recordings of you that anyone can see online. Make your social media accounts private, and only accept followers you know. Travel plans, family names, and where you work or go to school can make a scammer's story sound true. Of course, some people need to appear in public videos or recordings for work, and some things are already online. So even if you post less, always check another way.",
    },
    {
      id: "after",
      kind: "flow",
      itemsAtOnce: true,
      heading: "If you already sent money",
      steps: [
        {
          label: "Contact your bank or payment provider now",
          detail: "Bank, wire service, gift card or crypto company",
          tone: "danger",
        },
        { label: "Stop all contact", detail: "Don't reply, and don't pay anything more", tone: "safe" },
        { label: "Save the evidence", detail: "Call logs, messages, voice clips, receipts", tone: "safe" },
        {
          label: "Shared a password or code?",
          detail: "Contact the account provider and secure the account",
          tone: "safe",
        },
        {
          label: "AARP helpline: 877-908-3360",
          detail: "Report to the FTC, FBI, or police and get help",
          tone: "safe",
        },
      ],
      narration:
        "If you already sent money, act fast. If someone is threatening you or your family right now, call nine one one immediately. For other threats, contact local police promptly. Then contact the company you used to pay. That could be your bank, the wire transfer company, the gift card company, or the cryptocurrency platform. Tell them it was a scam, and ask if they can stop or reverse the payment. Getting money back is often hard, but the sooner you call, the better your chances. Next, stop all contact with the scammer. Don't reply, and don't pay anything more, even if they promise to return your money. Save the evidence. Keep your call logs, messages, voice clips, receipts, and gift cards. If you shared a password or a one-time code, contact the company that runs the affected account immediately. Use a trusted device to change your password, sign out of your account on other devices, and check for changes or transactions you didn't make. If a bank or card account is involved, call the number on the back of your card right away. Then report it to the FTC at Report Fraud dot F T C dot gov, and to the FBI at I C three dot gov. At work, tell your security team and your bank right away. If you are not sure what to do, you can call the free AARP Fraud Watch Network Helpline. Its number is on the screen.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Hang up and check for yourself",
      narration:
        "Let's review. AI can copy voices and faces. Caller ID can be faked too. When money or personal information comes up, hang up, and call a number you already know. Agree on a family code word. At work, check payment requests through a second channel, and have two people approve. If you already sent money, contact your bank or payment company right away, and report it. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        "A voice that sounds like your grandson asks for bail money and begs you not to tell his parents. Why is the request for secrecy a warning sign?",
      choices: [
        { id: "a", label: "It discourages checking with other people who could spot a lie" },
        { id: "b", label: "Family members are legally required to discuss bail in private" },
        { id: "c", label: "A private conversation automatically protects your money" },
        { id: "d", label: "Real lawyers always forbid relatives from speaking to one another" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers ask for secrecy to keep you from checking the story with someone who could expose it. A familiar voice can be copied.",
    },
    {
      id: "q2",
      prompt: "A call shows the name of a family member, just as it is saved in your contacts. What is true?",
      choices: [
        { id: "a", label: "Caller ID can be faked, so the name proves nothing" },
        { id: "b", label: "Your saved name appears on the screen, so it must really be them" },
        { id: "c", label: "It means someone has definitely broken into your phone" },
        { id: "d", label: "It proves the caller is physically near your family member" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers can fake caller ID to show a number you know, and your phone may then show the name you saved. If money comes up, hang up and call a number you already have.",
    },
    {
      id: "q3",
      prompt:
        "On a video call, you see a relative's face and hear their voice. You don't notice anything odd. What is the right way to think about it?",
      choices: [
        { id: "a", label: "Seeing nothing odd does not prove the call is real" },
        { id: "b", label: "If nothing looks odd, the call is real" },
        { id: "c", label: "A face and a voice that match each other can't both be fake" },
        { id: "d", label: "If you watch long enough, you'll always spot a fake" },
      ],
      correctChoiceId: "a",
      explanation:
        "Odd details can be a clue, but you may not notice any. Don't depend on spotting a fake. Check another way.",
    },
    {
      id: "q4",
      prompt:
        'You hear your daughter crying, then a man says, "We have her. Wire money now, and don\'t hang up." What should you do?',
      choices: [
        { id: "a", label: "Call 911 if danger is possible. Check on her independently" },
        { id: "b", label: "Wire the money first, then check on her" },
        { id: "c", label: "Stay on the line and tell him her full name and school" },
        { id: "d", label: "Keep the demand secret and avoid contacting the police" },
      ],
      correctChoiceId: "a",
      explanation:
        "This could be a virtual kidnapping scam. If someone may be in immediate danger, call 911 right away. Try to reach your daughter independently. Don't give out family details or send money. Report the demand to law enforcement even if it appears to be a scam.",
    },
    {
      id: "q5",
      prompt: "Which way of choosing a family code word is best?",
      choices: [
        { id: "a", label: "Something no one could guess, agreed on in person" },
        { id: "b", label: "Your pet's name, so that everyone in the family can remember it" },
        { id: "c", label: "A word you post in the family group chat so no one forgets" },
        { id: "d", label: "A word with a hint on your social media profile, just in case" },
      ],
      correctChoiceId: "a",
      explanation:
        "A good code word can't be guessed from social media or public information, and isn't written down in a message. Agree on it face to face.",
    },
    {
      id: "q6",
      prompt: "Someone calls claiming to be family. How should you use your code word?",
      choices: [
        { id: "a", label: "Let the caller say it first. Give no hints" },
        { id: "b", label: "Say the word, and ask if they agree" },
        { id: "c", label: "Give them the first letter of the word as a hint, then ask" },
        { id: "d", label: "Skip the word, and judge by how their voice sounds" },
      ],
      correctChoiceId: "a",
      explanation:
        "If you say it or hint at it, you hand the word to the scammer. Ask the caller to say it. If they can't, hang up and call a number you know. If money or sensitive information is involved, call back independently even if the word is right.",
    },
    {
      id: "q7",
      prompt: "After hanging up on a suspicious caller, where should you get the number to check their story?",
      choices: [
        { id: "a", label: "Your own contacts, saved before this call came in" },
        { id: "b", label: "The recent-calls list, without checking the number" },
        { id: "c", label: "A new number the caller told you to use" },
        { id: "d", label: "A phone number in an online advertisement" },
      ],
      correctChoiceId: "a",
      explanation:
        "Use contact information you trusted before the suspicious call. Caller ID can be faked, and a new number supplied by the caller could lead to the scammer.",
    },
    {
      id: "q8",
      prompt: "Someone claims your grandson urgently needs money, and you can't reach him. What should you do?",
      choices: [
        { id: "a", label: "Check with relatives or friends. Call police if still unsure" },
        { id: "b", label: "He didn't answer, so it must be real. Send the money" },
        { id: "c", label: "Call the first caller back for more details" },
        { id: "d", label: "Keep trying the original caller until the story sounds convincing" },
      ],
      correctChoiceId: "a",
      explanation:
        "Don't send money. Check with other family members or friends. If someone may be in immediate danger, call 911. Otherwise, contact local police on their non-emergency line if you remain concerned.",
    },
    {
      id: "q9",
      prompt: "Which mix of signs should make you stop and check?",
      choices: [
        { id: "a", label: "A rush, secrecy, a new number, and gift cards or wire" },
        { id: "b", label: "A short call on a weekday afternoon to your home phone line" },
        { id: "c", label: "A polite caller who gives their full name and job title" },
        { id: "d", label: "A cheerful voice that chats about family news and the weather" },
      ],
      correctChoiceId: "a",
      explanation:
        "Rushing takes away your time to think, secrecy keeps you from asking for help, a new number moves you away from the real person, and gift cards or wire make money hard to get back. When these come together, stop and check.",
    },
    {
      id: "q10",
      prompt:
        "Your CEO appears on a video call and asks you to wire money today to a new vendor account, and to skip the usual approval. What do you do?",
      choices: [
        { id: "a", label: "Verify independently before sending anything" },
        { id: "b", label: "It's the CEO's face and voice, so send it" },
        { id: "c", label: "Reply to the meeting email to ask if it's real" },
        { id: "d", label: "Send it now, and check after the deal closes" },
      ],
      correctChoiceId: "a",
      explanation:
        "Faces and voices can be faked. Never approve a payment based only on a video call or email. Check using a number you already have, like one in the company directory, and don't skip the approval steps.",
    },
    {
      id: "q11",
      prompt: "Which company rule does the most to stop deepfake payment scams?",
      choices: [
        { id: "a", label: "Two people must approve payments and bank changes" },
        { id: "b", label: "Payments a boss asks for on video need no approval" },
        { id: "c", label: "Urgent payments can be sent by one person alone" },
        { id: "d", label: "A call in the boss's voice counts as approval" },
      ],
      correctChoiceId: "a",
      explanation:
        "If one person can send money alone, the scam works as soon as that one person is fooled. Check payment requests through a second known channel, and have two people approve.",
    },
    {
      id: "q12",
      prompt:
        'A voice that sounds like your boss says, "Read me the code that was just texted to your phone." What do you do?',
      choices: [
        { id: "a", label: "Don't share it. Hang up and check another way" },
        { id: "b", label: "Read it out, since it's your boss's voice" },
        { id: "c", label: "Read out only half the code, just to be on the safe side" },
        { id: "d", label: "Don't say it out loud on the phone, but text it to them instead" },
      ],
      correctChoiceId: "a",
      explanation:
        "A one-time code is a key to your accounts. Never give it out, even to someone who sounds like family or your boss. Check another way, and at work, tell your security team.",
    },
    {
      id: "q13",
      prompt:
        "A video shows a famous business leader promising you'll double your money in a month with a new crypto investment. What is true?",
      choices: [
        { id: "a", label: "The video could be fake. Guaranteed high returns are a warning sign" },
        { id: "b", label: "A famous person said it on video, so the investment must be safe" },
        { id: "c", label: "If the ad runs on a big, popular website, someone has checked it" },
        { id: "d", label: "Put in just a little money first, to see whether it really pays off" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers use AI to make fake videos of famous people for investment ads. Promises of big, fast, or guaranteed profits are a warning sign. Don't invest based on a video or an ad.",
    },
    {
      id: "q14",
      prompt: "What can you do to give scammers less material to copy your voice and face?",
      choices: [
        { id: "a", label: "Restrict access to videos and keep social media private" },
        { id: "b", label: "Post your travel plans and family names often" },
        { id: "c", label: "Once you post less, you no longer need to check" },
        { id: "d", label: "Let anyone follow your social media accounts" },
      ],
      correctChoiceId: "a",
      explanation:
        "Videos, voice clips, travel plans, and family details online can all help a scammer. Posting less helps, but you still need to check another way every time.",
    },
    {
      id: "q15",
      prompt: "You realize you wired money to a scammer who copied a relative's voice. What should you do first?",
      choices: [
        { id: "a", label: "Call your bank or the transfer service right away" },
        { id: "b", label: "Ask the scammer to please send it back" },
        { id: "c", label: "Delete the messages, and wait a few weeks to see what happens" },
        { id: "d", label: "Pay the fee the scammer asks for, so you can get a refund" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact the company you used to pay as soon as you can, and ask if they can stop or reverse it. Then report it to the FTC at ReportFraud.ftc.gov and the FBI at ic3.gov.",
    },
    {
      id: "q16",
      prompt: "After a scam like this, what should you keep?",
      choices: [
        { id: "a", label: "Call logs, messages, voice clips, and receipts" },
        { id: "b", label: "Nothing. Delete it all, since it won't help anyway" },
        { id: "c", label: "Only a note of the amount you sent" },
        { id: "d", label: "Only what the scammer said you may keep" },
      ],
      correctChoiceId: "a",
      explanation:
        "Records of the calls, messages, and payments are important evidence when you report to your bank, the police, the FTC, or the FBI. Don't delete them.",
    },
  ],
};
