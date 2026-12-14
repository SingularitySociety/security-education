import type { Course } from "../../types.ts";

export const englishPhoneScamsCourse: Course = {
  id: "en-phone-scams",
  title: "Phone and Pop-Up Scams",
  summary:
    "See fictional examples of calls from fake police, banks, and tech support, and of sudden warning screens on your computer. Learn how they reach you, how to spot them, how to protect yourself, the signs you may have been scammed, and what to do first if you let someone control your computer.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Phone and Pop-Up Scams",
      subtitle: "Spot callers posing as police, banks, or tech support",
      narration:
        "In this lesson, you will learn how scammers use phone calls and computer screens to steal money and information. This helps at home and at work. The scammers pretend to be the police, your bank, or a computer support team. You will learn three things. First, where these calls and screens come from, and how they reach you. Second, the clues that tell you they are not real. Third, how to hang up and check for yourself, and what to do right away if you were fooled. Scammers go after people, and they also go after company money and company computers. Let's start with one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One person's story (fictional)",
      steps: [
        { label: "Browsing on her home computer", detail: "She was looking up a recipe", tone: "normal" },
        { label: 'Loud alarm and "Virus detected"', detail: '"Call this number now"', tone: "danger" },
        {
          label: "She almost calls the number",
          detail: "A call leads to remote access and payment demands",
          tone: "danger",
        },
        { label: "She stops and asks her son", detail: "She does not call the number on the screen", tone: "safe" },
        { label: "She closes the browser", detail: "The warning is gone. She never calls", tone: "safe" },
      ],
      narration:
        "This is Linda's story. It is made up. One evening, Linda was looking up a recipe on her home computer. Suddenly, a loud alarm went off, and a warning filled the screen. It said, virus detected, call this number now. It looked like it came from Microsoft. A virus is a harmful program that attacks computers and phones. Linda reached for the phone to call the number. But she stopped and asked her son first. Her son showed her how to close the browser, and the warning went away. A browser is the program you use to look at websites. The warning was a fake screen shown by the website she was on. A warning that shows a phone number and pushes you to call right away is a classic scam. If you call, they may have you install a program that lets them control your computer from far away, and then ask you for money.",
    },
    {
      id: "routes",
      kind: "points",
      heading: "Where these scams come from",
      points: [
        "Cell or home phone: a stranger posing as police",
        'Work phone and email: a "bank" call, then an email',
        'Web browser: a "virus detected" warning screen',
        "Text message: posing as your brokerage",
      ],
      narration:
        "These scams reach you in four main ways. The first is a phone call. Someone calls your cell or home phone and says they are with the police or the sheriff's office. The second is your work phone and email. A caller says they are from the bank, and then an email arrives. The third is a warning screen in your web browser, just like Linda saw. The fourth is a text message to your phone. It claims to come from your brokerage. A brokerage is the company where you buy and sell stocks. Let's look at each one.",
    },
    {
      id: "why",
      kind: "points",
      heading: "Why people fall for it",
      points: [
        "They claim authority: police, bank, or tech support",
        "They scare you: arrest, frozen account, lost files",
        "They keep you on the line with no time to think",
        "They move you to video chat or remote access",
      ],
      narration:
        "All these scams follow the same pattern. First, they claim to be someone you trust, like the police, your bank, or tech support. Next, they scare you. You will be arrested. Your account will be frozen. Your files will be lost. Then they keep you on the phone and give you no time to think. Finally, they move you somewhere they control, like a video call on a messaging app, or remote access software. Remote access software lets someone else run your computer from far away. Just knowing this pattern helps you catch a scam.",
    },
    {
      id: "fake-police-call",
      kind: "conversation",
      channel: "phone",
      contactName: "(202) 555-0110",
      contactDetail: "Caller ID: Sheriff's Office",
      messages: [
        { from: "them", text: "This is Deputy Miller with the County Sheriff's Office." },
        { from: "them", text: "You missed jury duty, and there is a warrant for your arrest." },
        { from: "me", text: "What? I never got a summons..." },
        {
          from: "them",
          text: "If you want to avoid arrest, work with me. I'll video call you and show you my badge.",
        },
      ],
      redFlags: [
        "Caller ID shows a police name, which can be faked",
        "Threats of a warrant and arrest",
        "Moves you to a video call on a messaging app",
      ],
      narration:
        "First, the fake police scam. One day, you get a call. Your caller ID says sheriff's office, and the number looks local. But scammers can fake caller ID to show any name or number they want. The caller says you missed jury duty, and a judge signed a warrant for your arrest. Some say your Social Security number was used in a crime. Then they say they will show you their badge on a video call, and ask you to switch to a messaging app.",
    },
    {
      id: "fake-police-video",
      kind: "conversation",
      channel: "video",
      contactName: '"Deputy Miller" (self-described)',
      contactDetail: "Video call on a messaging app",
      messages: [
        { from: "them", text: "Here is my badge." },
        { from: "them", text: "And this is the warrant with your name on it. Look at the screen." },
        { from: "them", text: "This is a sealed case. Don't tell your family, and don't tell your bank." },
        { from: "them", text: "Pay your bond at a Bitcoin ATM today, and stay on the line with me." },
      ],
      redFlags: [
        "Police don't call to demand a bond to stop an arrest",
        "A badge or warrant on screen is easy to fake",
        '"Tell no one" cuts you off from help',
        "Demands payment by Bitcoin ATM or gift cards",
      ],
      narration:
        "On the video call, a person in uniform holds up a badge and a warrant. But anything on a screen can be faked. Next, they tell you to keep it secret, even from your family and your bank. They may even tell you what to say if a bank teller asks questions. That way, no one can warn you. Finally, they tell you to pay a fine or a bond right away. They want gift cards, a wire transfer, Zelle, or cash at a cryptocurrency ATM. Cryptocurrency is digital money, like Bitcoin, that is almost impossible to get back. Real police do not call to threaten arrest and demand payment to avoid it.",
    },
    {
      id: "real-police",
      kind: "points",
      heading: "Real police don't do this",
      points: [
        "No calls or texts demanding payment to avoid arrest",
        "A badge, uniform, or caller ID on screen proves nothing",
        "No gift cards, crypto, wire, or Zelle to avoid arrest",
        "Hang up and call a number you look up yourself",
      ],
      narration:
        "Remember this. Real police and courts do not call to demand money to stop an arrest. A badge, a uniform, or a warrant shown on a screen cannot prove who someone is. They never ask you to pay with gift cards, cryptocurrency, a wire transfer, or Zelle to avoid arrest. Scammers often fake the caller ID of a real police department. So the name or number on your screen does not prove anything. If something feels wrong, hang up. Then look up the non-emergency number for your local police or the court yourself, and call it. If you are in danger right now, call 911.",
    },
    {
      id: "bank-call",
      kind: "conversation",
      channel: "phone",
      contactName: "(312) 555-0123",
      contactDetail: "Call claiming to be Sample Bank (recording, then an agent)",
      messages: [
        { from: "them", text: "This is Sample Bank. Your business online banking security key must be renewed." },
        { from: "them", text: "I'll email you the steps. What email address should I use?" },
        { from: "me", text: "Is our shared accounting address okay?" },
        { from: "them", text: "Yes. When it arrives, stay on the line and follow the link." },
      ],
      redFlags: [
        "A call from an unknown number claiming to be the bank",
        "Asks for an email address over the phone",
        "Keeps you on the line while you use an email link",
      ],
      narration:
        "Next is a scam that goes after company money. A call comes in to your office from someone who says they are with the bank. It may start with a recording, and then a person comes on. They say your online banking needs an update. Online banking is how you use your bank account on the internet. They ask for your email address. Then they keep you on the phone while you click the link in the email they send. Using a call and an email together gives you no time to check.",
    },
    {
      id: "bank-email",
      kind: "email",
      email: {
        fromName: "Sample Bank Business Services",
        fromAddress: "info@sample-bank-business.example",
        subject: "Action required: Renew your online banking security key",
        body: [
          "As discussed on the phone, here are the steps to renew your security key.",
          "If you do not renew today, wire transfers and other payments will be suspended.",
        ],
        linkLabel: "Renew now",
        linkUrl: "https://sample-bank-business.example/renew",
      },
      redFlags: [
        { target: "from", label: "Has the bank's name, but not the domain on your contract" },
        { target: "body", label: 'Rushes you: "today" or payments stop' },
        { target: "link", label: "The link asks for your online banking login" },
      ],
      narration:
        "Here is an example of the email that arrives after the call. The domain is the part of an email address after the at sign. But the From address you see can be faked, so it does not prove who sent the email. This sender's domain includes the bank's name, but it is not the domain you already know for the bank. Check the real domain somewhere other than the email, like the bank's official website, your contract, or your company's records. To be sure, call the bank at a number you look up yourself. The message rushes you. It says payments will stop if you do not renew today. The link goes to a fake site that asks for your online banking user name and password, and also your one-time passcode. That is the short code that works only once. With those, the scammers send money out of the company's account. An email that comes right after a phone call can look very real, so be extra careful.",
    },
    {
      id: "remote-tool",
      kind: "points",
      heading: "They may also ask for remote access",
      points: [
        '"To verify your account," they ask you to install an app',
        "It lets them see and control your computer and banking",
        "Never install remote access software because a caller asks",
        "Call the bank back using a number you look up yourself",
      ],
      narration:
        "A caller or email from the bank may also ask you to install remote access software, just to verify your account. Once it is installed, they can see your screen and files, and control your computer. They can steal your login details and send money out of your account. Never install remote access software because someone asked you to over the phone. To check if the bank really contacted you, call the number on the back of your card or on the bank's official website. Use a number you looked up yourself.",
    },
    {
      id: "support-warning",
      kind: "points",
      heading: 'A sudden "virus detected" warning',
      points: [
        "A loud alarm and a full-screen warning",
        '"Call Microsoft Support at this number now"',
        "It looks like you can't close it",
        "The warning itself doesn't prove you have a virus",
      ],
      narration:
        "Next, the tech support scam. You are browsing the internet when a loud alarm goes off. A screen pops up saying your computer has a virus. It may show a Microsoft or Apple logo, and say call this number now. It seems like you cannot close it. But most of these warnings are fakes shown by a website. The screen alone does not prove anything is wrong. Its only goal is to make you panic and call.",
    },
    {
      id: "support-call",
      kind: "conversation",
      channel: "phone",
      contactName: "Number shown on the screen",
      contactDetail: "Someone claiming to be a support center",
      messages: [
        { from: "them", text: "This is the support center. Your computer is infected with a virus." },
        { from: "them", text: "If we don't act now, you could lose all your files." },
        { from: "me", text: "What should I do?" },
        { from: "them", text: "We'll remove it. Install the app I name, then read me the code on screen." },
      ],
      redFlags: [
        "Makes you call a number shown on the screen",
        "Scares you with lost files",
        "Has you install remote access software",
      ],
      narration:
        "If you call the number, someone says they are from the support center. They scare you by saying you will lose your files. To remove the virus, they say, you must install remote access software. Then they can look through your computer. They may charge you for a fake support plan, or ask you to pay with gift cards. On a work computer, customer information could leak, or the computer could be misused.",
    },
    {
      id: "support-action",
      kind: "points",
      heading: "If a warning screen appears",
      points: [
        "Do not call the number on the screen",
        "Close the browser. If you can't, go offline",
        "On a work computer, tell IT right away",
        "Even if you installed an app, quick steps limit harm",
      ],
      narration:
        "If a warning screen appears, do not call the number on it. Closing the browser often makes it go away. If it will not close, or you cannot use your computer, disconnect it from the internet. Do not keep trying things on your own. On a work computer, contact your company's computer help desk and follow their directions. Next, let's look at signs that you may already have been scammed, and what to do, step by step.",
    },
    {
      id: "hit-signs",
      kind: "points",
      heading: "Signs you may have been scammed",
      points: [
        "A caller had you install an app",
        "The mouse pointer or text moved on its own",
        "You bought gift cards and read the numbers to a caller",
        "You got alerts about payments or logins you didn't make",
      ],
      narration:
        "If any of these happened, a scam may be under way. You installed an app because a caller told you to. The mouse pointer or text on your screen moved when you were not touching it. You bought gift cards and read the card numbers to someone on the phone. Your bank or card company sent alerts about payments or logins you did not make. But the alert email itself could be fake. Don't click its links. Check in your usual app, or call a number you looked up yourself. If any of these apply, don't blame yourself. Take the steps that follow.",
    },
    {
      id: "after-remote-stop",
      kind: "flow",
      heading: "If you allowed remote access: stop and tell",
      steps: [
        { label: "Hang up", detail: "Stop following the caller's directions", tone: "danger" },
        { label: "Go offline", detail: "Turn off Wi-Fi or unplug the network cable", tone: "safe" },
        {
          label: "Tell someone",
          detail: "At work: IT. At home: your bank, card company, police",
          tone: "safe",
        },
      ],
      narration:
        "One, hang up the phone, and stop following their directions. Two, disconnect from the internet. Turn off Wi-Fi, or unplug the network cable. This makes it easier to cut off the remote access. Three, tell someone. At work, report it right away using your company's process. Turning the computer off or deleting the app can erase clues, so wait for your help desk to tell you what to do. At home, if you paid by card or gift card, call your card company or the gift card company right away, and ask if they can stop the payment. If money left your bank account, call your bank using the number on the back of your card. Then report it to the police and to the FTC, or the FBI's Internet Crime Complaint Center.",
    },
    {
      id: "after-remote-fix",
      kind: "flow",
      heading: "If you allowed remote access: save, change, restore",
      steps: [
        { label: "Save", detail: "Warning screen, caller's number, app name, receipts", tone: "safe" },
        { label: "Change", detail: "Change passwords that may have been seen, on another device", tone: "safe" },
        { label: "Restore", detail: "Remove the app and run a security scan", tone: "safe" },
        { label: "AARP helpline: 877-908-3360", detail: "Free help if you are not sure what to do", tone: "safe" },
      ],
      narration:
        "First, save the evidence. Take photos or notes of the warning screen, the caller's number, the app's name, and your receipts. They will help when you report it. Next, change your passwords. Any password that may have been seen during remote access should be changed from a different device. Also check for charges you did not make. If you gave out personal information, like your Social Security number, the FTC's identity theft website can give you a recovery plan. Then restore your computer. At home, remove the app you installed, and run a security scan, or ask a trusted repair shop for help. If you are not sure what to do, call the free AARP Fraud Watch Network Helpline. Its number is on the screen. The sooner you act, the less harm the scammers can do.",
    },
    {
      id: "securities-sms",
      kind: "sms",
      sms: {
        sender: "Sample Brokerage",
        text: "Sample Brokerage: We detected unusual activity and limited trading on your account. Please verify your identity.",
        linkUrl: "https://sample-brokerage.login-check.example/",
      },
      redFlags: [
        { target: "sender", label: "The sender name can be faked" },
        { target: "text", label: 'Scares you: "trading is limited"' },
        { target: "link", label: "The link is under login-check.example, not your brokerage" },
      ],
      narration:
        "Last, the brokerage account takeover. An email or text that looks like it is from your brokerage leads you to a fake login page, and steals your user name and password. Once they are in your account, the scammers can sell your stocks without asking you, and use the money in ways you never agreed to. Financial regulators warn about this too. The sender name can be faked. And if you read the link's domain from the right, you will see it is not the address you know from your bookmark or the official app. To be sure, call the brokerage at a number you look up yourself.",
    },
    {
      id: "securities-defense",
      kind: "points",
      heading: "Protect your brokerage and bank accounts",
      points: [
        "Don't log in from links in emails or texts",
        "Use a bookmark or the official app",
        "Turn on multi-factor authentication everywhere",
        "Switch to a passkey if you can",
        "Check your account activity now and then",
      ],
      narration:
        "To protect your brokerage and online bank accounts, never log in from a link in an email or text. Use a bookmark or the official app. Turn on multi-factor authentication for logging in, and for trades and withdrawals too. Multi-factor authentication means a second check, besides your password, to prove it is you. If you can use a passkey, switch to it. A passkey lets you log in with your fingerprint or face on your phone, instead of a password. With a passkey, there is far less risk of typing your password into a fake site. And check your account activity from time to time, so you can spot anything you did not do.",
    },
    {
      id: "three-moves",
      kind: "points",
      heading: "Three moves that work against any scam",
      points: [
        "Hang up or close the screen",
        "Check using a number or website you look up yourself",
        "Don't handle it alone. Ask for help right away",
      ],
      narration:
        "Three moves work against every one of these scams. One, hang up the phone, or close the screen. Getting out of the scammer's rush matters most. Two, check using a number or official website you look up yourself. Never use the number or link they give you. Three, don't handle it alone. Ask for help right away. When someone tells you not to tell anyone, that is the surest sign of a scam. For work, talk to your company's help desk or security team. For a call from police, call your local non-emergency line yourself.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Hang up, check for yourself, ask for help",
      narration:
        "Let's review. Even if they say they are the police, your bank, or tech support, hang up and check with a number you look up yourself. Never install remote access software for a caller. If you already did, go offline and tell someone right away. And don't handle it alone. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        'Your caller ID says "Sheriff\'s Office." The caller says you missed jury duty and there is a warrant for your arrest. What is the best thing to do?',
      choices: [
        { id: "a", label: "It's the police, so do what the caller says" },
        { id: "b", label: "Hang up and call your local police non-emergency line, which you look up yourself" },
        { id: "c", label: "Give your bank account number to prove you are honest" },
        { id: "d", label: "Call back the number the caller gives you to check" },
      ],
      correctChoiceId: "b",
      explanation:
        "Scammers often fake the caller ID of real police departments, so the name on your screen proves nothing. Hang up and call a number you look up yourself. If you are in danger right now, call 911.",
    },
    {
      id: "q2",
      prompt:
        "A caller claiming to be a deputy says there is a warrant for your arrest, and offers to show you his badge on a video call. What should you do?",
      choices: [
        { id: "a", label: "A badge and uniform on video prove the caller is real" },
        { id: "b", label: "If caller ID shows the sheriff, it must be real" },
        { id: "c", label: "Hang up and call the sheriff at a number you look up yourself" },
        { id: "d", label: "It's fine to go along as long as you record it" },
      ],
      correctChoiceId: "c",
      explanation:
        "A badge, a uniform, or caller ID on a screen cannot prove who someone is, because all of them are easy to fake. Hang up and call the agency at a number you look up yourself, not one the caller gives you.",
    },
    {
      id: "q3",
      prompt:
        'A caller claiming to be with the police says, "Don\'t tell your family or your bank about this." What does this mean?',
      choices: [
        { id: "a", label: "It's a classic scam trick to keep you from asking for help" },
        { id: "b", label: "It's a proper order to protect a police case" },
        { id: "c", label: "It proves the caller is a real officer" },
        { id: "d", label: "It's a kind way to keep your family out of trouble" },
      ],
      correctChoiceId: "a",
      explanation:
        'Scammers tell you to keep quiet so that no one can warn you it\'s a scam. When someone says "tell no one," that is exactly when to ask for help.',
    },
    {
      id: "q4",
      prompt:
        'The caller says, "Pay your bond at a Bitcoin ATM or with gift cards today, and the warrant goes away." What do you do?',
      choices: [
        { id: "a", label: "Pay it, since they say you'll get the money back" },
        { id: "b", label: "Pay with Bitcoin, since cryptocurrency is safe" },
        { id: "c", label: "Pay just a small amount to be safe" },
        { id: "d", label: "Don't pay. Hang up and call the police yourself" },
      ],
      correctChoiceId: "d",
      explanation:
        "A caller who demands that you pay by phone, gift card, cryptocurrency, wire transfer, or Zelle to avoid arrest is a scammer. Real court payments are made through official channels you look up yourself. If you are being pushed to pay right now, ask someone you trust for help.",
    },
    {
      id: "q5",
      prompt:
        'Someone claiming to be from your company\'s bank calls and says, "Your online banking needs an update. What email address should I send the steps to?" What is the best response?',
      choices: [
        { id: "a", label: "Give the shared accounting address and follow the email" },
        { id: "b", label: "Don't answer. Call the bank back at a number you look up" },
        { id: "c", label: "Ask for their name and department, then give the address" },
        { id: "d", label: "Stay on the line and use the link in the email" },
      ],
      correctChoiceId: "b",
      explanation:
        "This scam gets your email address over the phone, then sends a link to a fake site. To check if the bank really called, call back at a number you look up yourself.",
    },
    {
      id: "q6",
      prompt:
        "After a call from someone claiming to be your bank, this email arrives. Your contract says the bank's domain is sample-bank.example. What is the right way to think about it?",
      sample: {
        kind: "email",
        email: {
          fromName: "Sample Bank Business Services",
          fromAddress: "info@sample-bank-business.example",
          subject: "Action required: Renew your online banking security key",
          body: [
            "As discussed on the phone, here are the renewal steps.",
            "If you do not renew today, payments will be suspended.",
          ],
          linkLabel: "Renew now",
          linkUrl: "https://sample-bank-business.example/renew",
        },
      },
      choices: [
        { id: "a", label: "It matches the phone call, so it's real" },
        { id: "b", label: "The bank's name is in the domain, so it's real" },
        { id: "c", label: "Don't use the link. Check through the official website" },
        { id: "d", label: 'It says "today," so renew first and check later' },
      ],
      correctChoiceId: "c",
      explanation:
        "A call followed by an email makes the email seem real. The From address can be faked, and a domain with the bank's name in it is not always the bank's. Compare it with the domain you already know, such as from your contract or the official website, and call the bank at a number you look up yourself.",
    },
    {
      id: "q7",
      prompt:
        'A caller from "the bank" asks you to install remote access software on your work computer "to verify your account." What do you do?',
      choices: [
        { id: "a", label: "Don't install it. Hang up and talk to your IT team" },
        { id: "b", label: "It's the bank asking, so install it" },
        { id: "c", label: "Install it, let them work, then delete it right after" },
        { id: "d", label: "Have them install it on a coworker's computer instead" },
      ],
      correctChoiceId: "a",
      explanation:
        "Remote access software lets someone see and control your computer, which can lead to stolen money. Never install it because a caller asked. Hang up and talk to your IT team.",
    },
    {
      id: "q8",
      prompt:
        'While browsing, an alarm goes off and the screen says, "Virus detected. Call Microsoft Support at this number now." What do you do?',
      choices: [
        { id: "a", label: "Call the number and follow the directions" },
        { id: "b", label: "Download the cleanup tool the screen offers" },
        { id: "c", label: "Don't call. Close the browser. On a work computer, tell IT" },
        { id: "d", label: "Ask a coworker to open the same page to check" },
      ],
      correctChoiceId: "c",
      explanation:
        "These warnings are usually fakes meant to make you call. The screen alone does not prove you have a virus. Don't call the number. Close the browser, and on a work computer, report it too.",
    },
    {
      id: "q9",
      prompt:
        "On your work computer, a fake warning screen won't close, and the computer seems frozen. What should you do?",
      choices: [
        { id: "a", label: "Call the number on the screen, since it won't close" },
        { id: "b", label: "Stop trying things yourself. Contact IT and follow their lead" },
        { id: "c", label: "Press the keys the screen tells you and enter the unlock code" },
        { id: "d", label: "Ignore the warning and keep working" },
      ],
      correctChoiceId: "b",
      explanation:
        "If it won't close, don't keep trying things on your own. Follow your IT team's directions. Restarting may clear it, but not always. Never call the number or follow the screen's directions.",
    },
    {
      id: "q10",
      prompt:
        "On your work computer, you installed remote access software for someone claiming to be tech support. What should you do first?",
      choices: [
        { id: "a", label: "Let them finish and see what happens" },
        { id: "b", label: "It's embarrassing, so tell no one and wait" },
        { id: "c", label: "Turn off the computer and delete the app on your own" },
        { id: "d", label: "Go offline and report it to IT right away, using company steps" },
      ],
      correctChoiceId: "d",
      explanation:
        "While they have remote access, they can see and control your computer. Disconnect from the network and report it right away. Turning the computer off or deleting the app on your own can erase clues IT needs.",
    },
    {
      id: "q11",
      prompt: "You get a text that seems to be from your brokerage. What is the best response?",
      sample: {
        kind: "sms",
        sms: {
          sender: "Sample Brokerage",
          text: "Sample Brokerage: We detected unusual activity and limited trading on your account. Please verify your identity.",
          linkUrl: "https://sample-brokerage.login-check.example/",
        },
      },
      choices: [
        { id: "a", label: "You don't want trading limited, so log in from the link" },
        { id: "b", label: "The sender name is your brokerage, so it's real" },
        { id: "c", label: "Don't use the link. Log in from a bookmark or the official app" },
        { id: "d", label: "Reply to the text and ask if it's real" },
      ],
      correctChoiceId: "c",
      explanation:
        "The sender name in a text can be faked. Read the link's domain from the right, and you will see it is under login-check.example, not the address you know for your brokerage. Log in only from a bookmark or the official app, or call a number you look up yourself.",
    },
    {
      id: "q12",
      prompt: "Which setting does the most to stop someone from taking over your brokerage account?",
      choices: [
        { id: "a", label: "Multi-factor authentication for logins, trades, and withdrawals" },
        { id: "b", label: "A short, simple password that's easy to remember" },
        { id: "c", label: "The same password you use for other sites" },
        { id: "d", label: "Turning off login and trade alert emails" },
      ],
      correctChoiceId: "a",
      explanation:
        "Even if your password is stolen, multi-factor authentication makes it much harder to misuse your account. If you can switch to a passkey, you also greatly cut the risk of typing your password into a fake site.",
    },
    {
      id: "q13",
      prompt: "What is the right way to check whether a caller or message is real?",
      choices: [
        { id: "a", label: "Call the callback number they give you" },
        { id: "b", label: "Call back the number on your caller ID" },
        { id: "c", label: "Decide based on how polite they sound" },
        { id: "d", label: "Call a number you found yourself, like on the back of your card" },
      ],
      correctChoiceId: "d",
      explanation:
        "A number the caller gives you may lead straight to the scammers, and caller ID can be faked. Use a number you found yourself, such as on the official website, your statement, or the back of your card.",
    },
    {
      id: "q14",
      prompt: "What do phone and pop-up scammers often do?",
      choices: [
        { id: "a", label: "Give you plenty of time and urge you to ask others" },
        { id: "b", label: "Tell you to call back at the number on the official site" },
        { id: "c", label: "Move you to a messaging app or remote access, where they control things" },
        { id: "d", label: "Never mention money and send you to a branch office" },
      ],
      correctChoiceId: "c",
      explanation:
        "Scammers claim authority, scare you, rush you, and move you somewhere they control, like a messaging app or remote access. Urging you to ask others or use official contacts is the opposite of what scammers do.",
    },
    {
      id: "q15",
      prompt: "You are worried about a call from someone claiming to be the police. Where should you turn for help?",
      choices: [
        { id: "a", label: 'The "department" number the caller gave you' },
        { id: "b", label: "Your local police non-emergency line, which you look up yourself" },
        { id: "c", label: 'A "scam help" account you found on social media' },
        { id: "d", label: "The messaging app account the caller sent you" },
      ],
      correctChoiceId: "b",
      explanation:
        "Find where to get help on your own, too. Look up your local police non-emergency number yourself. You can also call the AARP Fraud Watch Network Helpline at 877-908-3360. In an emergency, call 911.",
    },
    {
      id: "q16",
      prompt:
        "A fake warning screen appeared on your work computer, and you quickly closed it. You did not call. What should you do now?",
      choices: [
        { id: "a", label: "It's closed, so tell no one and get back to work" },
        { id: "b", label: "Call the number that was on the screen, just to check" },
        { id: "c", label: "Ask for a new computer, just in case" },
        { id: "d", label: "Tell IT which website showed the warning" },
      ],
      correctChoiceId: "d",
      explanation:
        "Even with no harm done, your report can keep coworkers from being fooled by the same site or ad. Calling the number to check would only help the scammers.",
    },
    {
      id: "q17",
      prompt:
        "You realize you let someone claiming to be tech support control your home computer. What do you do first?",
      choices: [
        { id: "a", label: "Ask them to delete the app they had you install" },
        { id: "b", label: "Hang up and go offline, for example by turning off Wi-Fi" },
        { id: "c", label: "Watch the screen until they finish" },
        { id: "d", label: "Stay on the phone and change your passwords on that computer" },
      ],
      correctChoiceId: "b",
      explanation:
        "First hang up, then disconnect from the internet to cut off the remote access. Asking them for anything just keeps them in control.",
    },
    {
      id: "q18",
      prompt: "How should you change passwords that may have been seen during remote access?",
      choices: [
        { id: "a", label: "Right away, on the computer they controlled" },
        { id: "b", label: "Tell the caller your new password so they can change it" },
        { id: "c", label: "From another device, like your phone, on the official site" },
        { id: "d", label: "Wait to see if anything bad happens first" },
      ],
      correctChoiceId: "c",
      explanation:
        "The computer they controlled may still not be safe. Change your passwords from another device, using the official website or app.",
    },
    {
      id: "q19",
      prompt: "After allowing remote access, what should you save before removing the app?",
      choices: [
        { id: "a", label: "The warning screen, caller's number, app name, and receipts" },
        { id: "b", label: "A new refund link the caller just sent you" },
        { id: "c", label: "A photo of your saved password list to show for help" },
        { id: "d", label: "Nothing. Delete everything, then ask for help" },
      ],
      correctChoiceId: "a",
      explanation:
        "The warning screen, the number, the app name, and your receipts help when you report to the police, the FTC at ReportFraud.ftc.gov, or the FBI at ic3.gov. Save them as photos or notes before you clean up.",
    },
    {
      id: "q20",
      prompt:
        'On your home computer, a loud alarm sounds and the screen says, "Virus detected. Call this number now." What do you do?',
      choices: [
        { id: "a", label: "Stay calm. Don't call the number. Close the browser" },
        { id: "b", label: "Call the number and have them remove the virus" },
        { id: "c", label: "Install the app the screen names so they can check" },
        { id: "d", label: "It's on the screen, so you must have a virus. Pay to fix it" },
      ],
      correctChoiceId: "a",
      explanation:
        "This kind of warning is usually a fake screen shown by the website you were on. It is not proof of a virus. Don't call the number. Just close the browser.",
    },
    {
      id: "q21",
      prompt:
        'After a call from "tech support," the mouse pointer moves on your screen while you are not touching it. What could be happening?',
      choices: [
        { id: "a", label: "Your computer is just old. Don't worry about it" },
        { id: "b", label: "Someone may be controlling it with remote access software" },
        { id: "c", label: "Support is fixing it for you, so just wait" },
        { id: "d", label: "It means the virus is gone, so enter your password" },
      ],
      correctChoiceId: "b",
      explanation:
        "A screen that moves on its own is a sign someone is controlling it from far away. Hang up, disconnect from the internet, and ask for help.",
    },
  ],
};
