import type { Course } from "../../types.ts";

export const englishRealtimePhishingCourse: Course = {
  id: "en-realtime-phishing",
  title: "QR Codes, Search Ads, and Fake Sites That Steal Your Codes",
  summary:
    "Follow a fictional example of how a QR code, a search ad, or a fake support number leads to a fake sign-in page. Learn how scammers use your password and one-time code on the real site at the same moment you type them, the habit of choosing your way in ahead of time, the signs that you may have been fooled, and how to secure your accounts and who to contact if you already typed something in.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Real-Time Phishing",
      subtitle: "How you're lured, why codes don't stop it, and what to do",
      narration:
        "In this lesson, you will learn about real-time phishing. Phishing is a scam where someone pretends to be a company you trust, to steal your passwords or your money. Real time means right away, at the same moment. Whatever you type into the fake site, your password and even your one-time code, the criminal uses on the real site right then. You will learn four things. Where the links to fake sites come from. Why a one-time code doesn't stop them. Where you can catch it. And what to do if you already typed something in. First, let's look at one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One day (a fictional example)",
      steps: [
        {
          label: 'An email from "her bank": "Scan this QR code"',
          detail: "Arrives on her home computer",
          tone: "danger",
        },
        { label: "She scans it with her phone", detail: "A sign-in page that looks like her bank's", tone: "danger" },
        {
          label: "She types her username and password",
          detail: "A code from her bank arrives right away",
          tone: "danger",
        },
        { label: 'She types the code too. "Please wait..."', detail: "The page stops there", tone: "danger" },
        { label: "Later, a transfer she never made", detail: "Money sent to a stranger's account", tone: "danger" },
      ],
      narration:
        "This is Nicole's story. It is made up. An email arrives on Nicole's home computer, in the name of the bank she uses. It says, your account has been restricted, scan the QR code below to fix it. A QR code is a square pattern your phone can scan. It can contain a web address that your phone offers to open. Nicole scans it with her phone. A sign-in page opens that looks just like her bank's. She types her username and password, and right away, a code from her bank arrives on her phone. Nicole types that code in too. The page says, please wait, and stops there. That evening, she finds that money was sent from her account to someone she doesn't know. She even typed in the code. So how did this happen? Let's go step by step.",
    },
    {
      id: "words",
      kind: "points",
      heading: "First, a few words",
      points: [
        "One-time code: a temporary code for a security check",
        "Two-step sign-in: a password plus a second check",
        "Online banking: moving your money over the internet",
        "Domain: a name used to reach a website",
      ],
      narration:
        "Before we go on, let's check a few words. A one-time code is a temporary code used to confirm a sign-in or another action. It may arrive by text or email, or come from an authentication app. It usually expires quickly. It's also called a verification code. Two-step sign-in means that besides your password, you prove who you are a second way, like with a one-time code. Online banking is a service that lets you move the money in your account over the internet. And a domain is a name used to reach a website. Checking it can help you spot a fake, but it can't prove who owns or operates the site.",
    },
    {
      id: "chain",
      kind: "flow",
      heading: "What you type is used on the spot",
      steps: [
        {
          label: "The way in: a QR code, a search ad, a phone call",
          detail: "Leads you to the fake page",
          tone: "danger",
        },
        { label: "A fake sign-in page", detail: "Looks just like the real one", tone: "danger" },
        {
          label: "You type a password. The criminal uses it on the real site",
          detail: "You also enter your username",
          tone: "danger",
        },
        { label: "The real site sends a code to your phone", detail: "To your phone", tone: "normal" },
        {
          label: "You type the code too. The criminal uses it right away",
          detail: "Used to sign in, send money, change settings",
          tone: "danger",
        },
      ],
      narration:
        "Here is how it works. The criminal stands between Nicole and her real bank. Like passing a message along, whatever they receive, they type into the real site right away. This is called relaying. The way in may be a QR code, an ad in search results, or someone on the phone. And it isn't only online banking. The same thing happens with shopping, email, and messaging accounts. The link opens a fake sign-in page that looks just like the real one. When you type your username and password, the criminal, waiting on the other side, uses them on the real site. Then the real site sends a one-time code to your phone. If you type that code into the fake page too, the criminal can sign in, send money, or change your settings right then. Most one-time codes stop working within minutes. But if they are used on the spot, that doesn't protect you.",
    },
    {
      id: "qr-mail",
      kind: "email",
      email: {
        fromName: "Example Bank Customer Service",
        fromAddress: "notice@example-bank-service.example",
        subject: "Notice: Your account has been restricted",
        body: [
          "We have temporarily restricted the use of your account.",
          "Scan the QR code below with your smartphone to remove the restriction.",
          "[QR code image]",
        ],
      },
      redFlags: [
        { target: "from", label: "The sender's domain differs from example-bank.example" },
        { target: "subject", label: '"Restricted" is meant to worry you' },
        { target: "body", label: "Has you scan a QR code with your phone, not a link" },
      ],
      narration:
        "Next is an example of an email with a QR code. It claims to be from a bank. In our example, the bank's official domain is example dash bank dot example. It says your account has been restricted, and tells you to scan the QR code to fix it. The sender's domain is made to look like the bank's name, but it isn't the bank's. Why use a QR code instead of a link? Email security filters that check links may miss a web address hidden in a picture. And when an email on your computer has you scan a code with your phone, the protections on your computer may not help.",
    },
    {
      id: "qr-places",
      kind: "points",
      heading: "QR codes show up in many places",
      points: [
        'Emails or letters: "Scan to unlock" or "Scan to reset"',
        "A notice about a package you weren't expecting",
        "A sticker put over the real code on a parking meter",
        "For parking, use the official app or payment machine",
      ],
      narration:
        "QR codes aren't only on screens. They can be on paper and on signs too. An email or a letter that says, scan to unlock, or scan to reset. A notice about a delivery for a package you weren't expecting. The FTC has also warned that scammers put their own QR code stickers over the real ones on parking meters. You can't tell where a QR code goes just by looking at it. So decide now that you won't sign in from a QR code someone sent you. A sticker can look genuine, and a fake page can show the right name and amount. For parking, use the official app, the payment machine, or a web address you already know. If you scan a code, check the address before opening it. Don't enter payment details if you're unsure.",
    },
    {
      id: "qr-preview",
      kind: "url",
      heading: "After you scan, look at the address before opening",
      urls: [
        {
          parts: [
            { text: "https://", isRegisteredDomain: false },
            { text: "example-bank-unlock.example", isRegisteredDomain: true, isLookalike: true },
            { text: "/qr", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "Extra words added to the bank's name",
        },
        {
          parts: [
            { text: "https://www.example-bank.", isRegisteredDomain: false },
            { text: "parking-pay.example", isRegisteredDomain: true },
            { text: "/pay", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The registered domain is parking-pay.example",
        },
      ],
      narration:
        "On many phones, when you scan a QR code with the camera, the web address shows before the page opens. Look at it before you open it. The first one adds an extra word to the bank's name. It is a look-alike domain. The second one starts with the bank's name. In this example, look at the end of the site name, before the next slash. The registered domain is parking dash pay dot example. Still, checking by eye has its limits. Even if the address looks right, don't sign in from a QR code. Use the bank's official app instead.",
    },
    {
      id: "search-ad",
      kind: "points",
      heading: "The top search result isn't always the real one",
      points: [
        "Search a company's name, and a fake ad may come first",
        'Links marked "Ad" or "Sponsored" can lead to fake sites',
        "Not just banks: shopping, delivery, utility companies",
        "Fake sign-in pages, fake warnings, fake support numbers",
        "Open sites you use often from a bookmark or the app",
      ],
      narration:
        "Another way in is search. A search ad is a paid ad that appears near the top of search results. The FBI has warned that criminals buy search ads that pretend to be real businesses, including banks. So when you search for a company's name, a fake ad may come first. It isn't only banks. It can happen with shopping sites, delivery companies, and gas and electric companies too. Not every ad is fake. But an ad alone doesn't tell you whether the site is real. A link marked Ad or Sponsored can lead to a fake sign-in page, a fake warning screen, or a fake support phone number. For sites you use often, open them from a bookmark you saved yourself, or from the official app. If you search every time you sign in, now is the time to change that habit.",
    },
    {
      id: "fake-support",
      kind: "conversation",
      channel: "phone",
      contactName: "Example Shop Support (from a search ad)",
      contactDetail: "(888) 555-0142. You called the number yourself",
      messages: [
        { from: "me", text: "I got a shipping notice for something I didn't order." },
        { from: "them", text: "I'll look into it. What's the phone number on your account?" },
        { from: "them", text: "Now please read me the 6-digit code we just texted you." },
        { from: "them", text: "It's to confirm your identity. Please read the next one too." },
      ],
      redFlags: [
        "A number from a search ad may not be the real company",
        "Asks you to read a one-time code out loud",
        "Asks for code after code",
      ],
      narration:
        "In this example, you call a number you found in a search yourself. You got a notice about something you didn't order, so you search for the store's customer support and call the number at the top. The person is polite. They ask for the phone number on your account, then say, please read me the code we just texted you. That code may let them sign in to your account or change your settings. Don't read anyone a sign-in or payment verification code, even if you placed the call yourself, or the caller says they are your bank. Hang up and contact the company independently. Find the support number in the company's official app, on its website that you opened from your own bookmark, or on the back of your card.",
    },
    {
      id: "relay-signs",
      kind: "points",
      heading: "Warning signs on a fake sign-in page",
      points: [
        "Your saved password doesn't fill in like it usually does",
        '"Please wait" stays on the screen a long time',
        "You're asked for one code after another",
        "The code's message names something you didn't do",
      ],
      narration:
        "When a fake page is relaying what you type, there may be small signs. Your saved password usually fills in by itself, but this time it doesn't. That may be because the domain is different from the one where you saved it. There are other reasons this can happen, so it doesn't prove anything by itself. But don't type the password in by hand. Open the site again from the official app or your bookmark. After you type, a please wait screen stays up for a long time. That may be the time the criminal is using the real site. You're asked for one code after another. Or the text with the code names something you didn't do, like sending money or adding a new device, instead of signing in. If you notice any one of these, stop typing and close the page. If a code mentions a transfer you didn't request, don't enter it. Call your bank immediately using the number on your card or in its official app.",
    },
    {
      id: "habits",
      kind: "flow",
      heading: "Choose how you'll sign in ahead of time",
      steps: [
        {
          label: "Sign in only from the official app or a bookmark",
          detail: "Not from QR codes, ads, or messages",
          tone: "safe",
        },
        {
          label: "Call the number on your card or in the app",
          detail: "Or on your statement or contract",
          tone: "safe",
        },
        {
          label: "Use a passkey if the service offers one",
          detail: "Harder to relay through a fake site",
          tone: "safe",
        },
        { label: "Turn on alerts for sign-ins and transfers", detail: "So you notice sooner", tone: "safe" },
      ],
      narration:
        "The best protection is to decide your way in ahead of time. Sign in only from the official app, or from a bookmark you saved yourself. Not from QR codes, ads, or messages. When you call, use the number on the back of your card, in the official app, or on your statement. If the service supports passkeys, use them. A passkey is tied to the service you set it up for, which helps protect you from look-alike sites. CISA, the federal cybersecurity agency, recommends sign-in methods that resist phishing, and passkeys are one of them. But nothing is perfect, so combine passkeys with the habit of choosing your way in. And turn on alerts for sign-ins and transfers, so you notice sooner if something happens.",
    },
    {
      id: "after-signs",
      kind: "points",
      itemsAtOnce: true,
      heading: "Signs you may have typed it into a fake site",
      points: [
        "A code arrives when you didn't try to sign in",
        "Alerts for sign-ins or transfers you didn't make",
        'A notice: "Your email or phone number was changed"',
        "Your usual password no longer works",
        "Charges or transfers you don't recognize",
      ],
      narration:
        "Later, you may notice signs that you were fooled. A one-time code arrives when you didn't try to sign in. You get an alert for a sign-in or a transfer you didn't make. A notice says the email address or phone number on your account was changed. Your usual password no longer works. Or your bank or card statement shows activity you don't recognize. A code you didn't ask for may mean someone is trying to sign in with your password. If even one of these applies, don't use any link in that notice. Check from the official app or your bookmark, and act right away, using the steps that follow.",
    },
    {
      id: "after-input",
      kind: "points",
      itemsAtOnce: true,
      heading: "If you entered information on a fake site",
      points: [
        "Money at risk? Call bank, card issuer, or payment provider",
        "Shared a code? Contact the account provider immediately",
        "Use a trusted device. Change compromised passwords",
        "Sign out everywhere. Check account settings",
        "At work, contact your security team immediately",
      ],
      narration:
        "If you entered information on a fake page, act immediately. If your bank account, card, or money is involved, contact your bank, card issuer, or payment provider immediately using trusted contact information. Report any unauthorized transactions and ask whether they can be stopped or reversed. If you shared a one-time code, contact the account provider immediately. You can't change a one-time code. From a trusted device, change the affected password and any others you reused. If your phone or computer seems to act strangely, use another device you trust. Sign out of all devices. Check your recovery information, sign-in settings, devices, and payment recipients. At work, contact your security team right away and follow their instructions.",
    },
    {
      id: "evidence",
      kind: "flow",
      itemsAtOnce: true,
      heading: "Keep records and report it",
      steps: [
        { label: "Save how it reached you", detail: "QR code photo, ad or fake site address, the email", tone: "safe" },
        { label: "Save times and numbers", detail: "Call history, the number, when you typed", tone: "safe" },
        {
          label: "Don't spread your secrets",
          detail: "Don't send pictures showing passwords or codes",
          tone: "danger",
        },
        {
          label: "Money lost? Contact your bank or payment provider first",
          detail: "Your bank, card issuer, or payment app",
          tone: "safe",
        },
        {
          label: "Report to local police, ic3.gov and ReportFraud.ftc.gov",
          detail: "The FBI, the FTC, the police",
          tone: "normal",
        },
      ],
      narration:
        "At the same time, keep records. Don't delete them. Take a photo of the QR code you scanned. Save the address of the ad or the fake site, the email, your call history and the number you called, and the time you typed things in. But don't send anyone pictures that show your passwords or codes. If you lost money, contact your bank or payment provider first. Then report it to the FBI at I C three dot gov, and contact your local police. You can also report the fake site or email to the FTC at Report Fraud dot F T C dot gov.",
    },
    {
      id: "second-trap",
      kind: "points",
      heading: "Where to get help, and the second trap",
      points: [
        "Find support numbers on your card or in the app",
        "Don't look up a help line through a search ad",
        "Beware of unsolicited offers to recover lost money",
        "Government agencies don't charge recovery fees",
      ],
      narration:
        "When you are upset, it's easy to pick a help line from a search ad too. Get phone numbers from your card, the official app, or your statement. After a scam, you may hear from someone who says they can get your money back. The FTC warns about unexpected offers to recover lost money in exchange for a fee or personal information. Government agencies don't charge you to help recover scam losses. Don't respond to the offer. Contact your bank or the agency independently.",
    },
    {
      id: "workplace",
      kind: "points",
      heading: "At work, and at home",
      points: [
        "Follow company rules for scanning work QR codes",
        "At work, report odd messages to your security team",
        "Entered information? Tell your security team now",
        "At home, talk to family or someone you trust",
      ],
      narration:
        "At work, follow your company's rules about QR codes and personal phones. Scanning an unexpected work email on your own phone can take you outside the company's protections. Report odd messages to your security team before you act on them. If you already typed something in, don't be embarrassed. Report it right away. The sooner you report, the more can be stopped. At home, talk to family or someone you trust. You don't have to deal with it alone.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Use your app or a bookmark. Never share codes. Act fast",
      narration:
        "Let's review. QR codes, search ads, and phone calls can lead to fake pages. Scammers may use what you type immediately. Open the official app yourself or use a bookmark you trust. Never tell anyone your sign-in or payment verification code, even if you made the call. Enter a code only through a trusted service, for an action you intended. If you entered information on a fake page, contact the affected provider immediately, secure your account, keep the evidence, and report it. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "What is true about scams that use QR codes or search ads to lead you to a fake site?",
      choices: [
        { id: "a", label: "What you type there may be used on the real site at once" },
        { id: "b", label: "Stolen details are always used months later" },
        { id: "c", label: "A site that sends one-time codes is never a target" },
        { id: "d", label: "It only happens on computers, never on phones" },
      ],
      correctChoiceId: "a",
      explanation:
        "In real-time phishing, the criminal uses what you type on the real site right away. Even your one-time code is used on the spot.",
    },
    {
      id: "q2",
      prompt: "What does two-step sign-in mean?",
      choices: [
        { id: "a", label: "A password plus a second check, like a one-time code" },
        { id: "b", label: "Typing the same password twice in a row" },
        { id: "c", label: "A sign-in that works on only two devices" },
        { id: "d", label: "Typing your username first, then your password" },
      ],
      correctChoiceId: "a",
      explanation: "Two-step sign-in means you prove who you are a second way, besides your password.",
    },
    {
      id: "q3",
      prompt: "You get this email. What do you do?",
      sample: {
        kind: "email",
        email: {
          fromName: "Example Bank Business Services",
          fromAddress: "notice@example-bank-service.example",
          subject: "Notice: Your account has been restricted",
          body: [
            "We have temporarily restricted the use of your account.",
            "Scan the QR code below with your smartphone to remove the restriction.",
            "[QR code image]",
          ],
        },
      },
      choices: [
        { id: "a", label: "Don't scan. Check in the bank's app or a bookmark" },
        { id: "b", label: "Scan it, and sign in if the address shows the bank's name in it" },
        { id: "c", label: "Reply to the email and ask if it's real" },
        { id: "d", label: "Forward it to a friend and ask them to scan it for you" },
      ],
      correctChoiceId: "a",
      explanation:
        "A QR code like this can lead to a fake sign-in page. Check from the official app or your own bookmark, outside the email.",
    },
    {
      id: "q4",
      prompt: "Why do scammers use QR codes in emails instead of links?",
      choices: [
        { id: "a", label: "Filters may miss them, and you can't see where they go" },
        { id: "b", label: "QR codes can't be faked, so people trust them more" },
        { id: "c", label: "Scanning one sends your password automatically" },
        { id: "d", label: "Only government agencies are allowed to make them" },
      ],
      correctChoiceId: "a",
      explanation:
        "Filters that check links in emails may miss an address hidden in a picture. And you can't tell where a QR code goes just by looking.",
    },
    {
      id: "q5",
      prompt: "Why can opening a suspicious work email's QR code on a personal phone create an additional risk?",
      choices: [
        { id: "a", label: "The company's security protections may not apply there" },
        { id: "b", label: "Personal devices automatically approve every transaction" },
        { id: "c", label: "Printed codes are safer than those shown on screens" },
        { id: "d", label: "Every scan permanently locks the employee's account" },
      ],
      correctChoiceId: "a",
      explanation: "A personal device may be outside workplace security controls. Follow company policy.",
    },
    {
      id: "q6",
      prompt: "A parking meter has a QR code sticker on it. What should you think?",
      choices: [
        { id: "a", label: "A fake sticker may cover it. Pay another way" },
        { id: "b", label: "It's on the meter, so it must be real" },
        { id: "c", label: "A big, sharp sticker means the QR code is real" },
        { id: "d", label: "Pay first, and only then check whether the code was real" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers can cover real parking codes with fake ones. Use the official parking app, the payment machine, or a known web address.",
    },
    {
      id: "q7",
      prompt: "Which registered domain appears in https://www.example-bank.parking-pay.example/pay?",
      choices: [
        { id: "a", label: "parking-pay.example" },
        { id: "b", label: "example-bank.example" },
        { id: "c", label: "example-bank.parking-pay.example" },
        { id: "d", label: "www.example-bank.example" },
      ],
      correctChoiceId: "a",
      explanation:
        "The bank's name appears in a subdomain. In this example, the registered domain is parking-pay.example.",
    },
    {
      id: "q8",
      prompt: 'A search result is marked "Sponsored." What does that label establish?',
      choices: [
        { id: "a", label: "Someone paid for the placement" },
        { id: "b", label: "The business has been verified by your bank" },
        { id: "c", label: "The destination is guaranteed to be safe" },
        { id: "d", label: "The government approved the website" },
      ],
      correctChoiceId: "a",
      explanation:
        "A sponsored result is an advertisement. Its position does not establish that the destination is genuine.",
    },
    {
      id: "q9",
      prompt:
        'You called "customer support" from a search result about an order you didn\'t place. They say, "Read me the 6-digit code we just texted you." What do you do?',
      choices: [
        { id: "a", label: "Don't read it. Hang up and call a number you found in the app" },
        { id: "b", label: "Read it out, since it's to confirm who you are" },
        { id: "c", label: "Read out only the first three digits on the call" },
        { id: "d", label: "Send them a photo of the text instead" },
      ],
      correctChoiceId: "a",
      explanation:
        "A number in a search ad may reach a scammer. Never read out a sign-in or payment code, even when you made the call.",
    },
    {
      id: "q10",
      prompt: "A sign-in page keeps asking you for one code after another. What should you do?",
      choices: [
        { id: "a", label: "Stop typing, close the page, and open the app yourself" },
        { id: "b", label: "Keep entering each new code until the page opens" },
        { id: "c", label: "Ask the bank to send codes more slowly next time" },
        { id: "d", label: "Type the codes faster so they don't expire first" },
      ],
      correctChoiceId: "a",
      explanation:
        "Repeated requests for codes are a warning sign. Stop entering information, close the page, and contact the account provider if you already entered a code.",
    },
    {
      id: "q11",
      prompt:
        "Your saved password unexpectedly fails to fill in. Which security risk should you consider before continuing?",
      choices: [
        { id: "a", label: "You may be on a fake site with another domain" },
        { id: "b", label: "The page is guaranteed to be genuine because it was updated" },
        { id: "c", label: "Your phone is broken. Restart it and try again" },
        { id: "d", label: "No autofill is a sign that the site is safe" },
      ],
      correctChoiceId: "a",
      explanation:
        "Saved passwords are tied to the domain where you saved them. There can be other reasons, but don't type it by hand. Open the site again from the app or a bookmark.",
    },
    {
      id: "q12",
      prompt:
        'While signing in, the text with your code says "Code to approve a transfer." You were only signing in. What do you do?',
      choices: [
        { id: "a", label: "Don't enter it. Call your bank at its official number" },
        { id: "b", label: "Codes are all the same, so enter it" },
        { id: "c", label: "Enter it, as long as the text doesn't show a dollar amount" },
        { id: "d", label: "Follow the page and ask for a new code" },
      ],
      correctChoiceId: "a",
      explanation:
        "If the message doesn't match what you're doing, a criminal may be doing something else behind the scenes. Don't enter it, and contact your bank.",
    },
    {
      id: "q13",
      prompt: "Which setting can help you notice suspicious account activity sooner?",
      choices: [
        { id: "a", label: "Notifications for new sign-ins and transfers" },
        { id: "b", label: "A brighter screen" },
        { id: "c", label: "Automatic deletion of old alerts" },
        { id: "d", label: "A longer display timeout" },
      ],
      correctChoiceId: "a",
      explanation: "Sign-in and transaction alerts can help you notice activity you didn't authorize.",
    },
    {
      id: "q14",
      prompt: "Which matches what the lesson said about passkeys?",
      choices: [
        { id: "a", label: "A passkey is tied to the service you set it up for" },
        { id: "b", label: "With passkeys, fake emails stop arriving" },
        { id: "c", label: "You use a passkey by telling it to someone on the phone" },
        { id: "d", label: "A passkey is the 6-digit number that's texted to you each time" },
      ],
      correctChoiceId: "a",
      explanation:
        "A passkey is tied to the service you set it up for, which helps protect you from look-alike sites. Combine it with the habit of choosing how you sign in.",
    },
    {
      id: "q15",
      prompt:
        "Your phone starts behaving strangely after you visit a fraudulent page. Where should you secure your account?",
      choices: [
        { id: "a", label: "On another device you trust" },
        { id: "b", label: "On the suspicious page you just visited" },
        { id: "c", label: "Through the contact link in the original message" },
        { id: "d", label: "Through a new advertisement offering emergency help" },
      ],
      correctChoiceId: "a",
      explanation: "Use a trusted device and reach the service independently.",
    },
    {
      id: "q16",
      prompt: "The password you typed into a fake site is also the one you use on other sites. What do you do?",
      choices: [
        { id: "a", label: "Replace it on every affected account" },
        { id: "b", label: "Change it only on the site you typed it for" },
        { id: "c", label: "Change the others only after you get an alert" },
        { id: "d", label: "Change just the last character of the password" },
      ],
      correctChoiceId: "a",
      explanation: "Criminals may try the same password on other sites. Change it everywhere you reused it.",
    },
    {
      id: "q17",
      prompt: "Which account details should you inspect after an incident?",
      choices: [
        { id: "a", label: "Whether your email, phone, devices, or payees were changed" },
        { id: "b", label: "Whether the wallpaper on your phone's lock screen was changed" },
        { id: "c", label: "Whether the fake site still opens" },
        { id: "d", label: "Whether the criminal sent you an apology" },
      ],
      correctChoiceId: "a",
      explanation:
        "If the criminal changed your contact details, devices, or payees, they may keep access or keep sending money. Check that nothing was changed.",
    },
    {
      id: "q18",
      prompt: "After typing into a fake site, what is good to keep as evidence?",
      choices: [
        { id: "a", label: "The QR code photo, the site address, the email, call times" },
        { id: "b", label: "Nothing at all. Delete the email and your browser history right away" },
        { id: "c", label: "A recording of you typing into the fake site again" },
        { id: "d", label: "More messages, from contacting the criminal again" },
      ],
      correctChoiceId: "a",
      explanation:
        "Records of how and when the scam reached you can help investigators. But don't send anyone pictures that show your passwords or codes.",
    },
    {
      id: "q19",
      prompt: "You lost money after typing into a fake bank site. Where can you report it to the FBI?",
      choices: [
        { id: "a", label: "At ic3.gov" },
        { id: "b", label: "At the local motor vehicle office" },
        { id: "c", label: "Through your phone's display settings" },
        { id: "d", label: "By replying to the email that had the QR code" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact your bank or payment provider immediately using a trusted number. Then report the crime to the FBI at ic3.gov and contact your local police.",
    },
    {
      id: "q20",
      prompt:
        "A stranger contacts you after a scam and offers to recover your money for an upfront fee. What do you do?",
      choices: [
        { id: "a", label: "Don't respond or pay. Call your own bank directly" },
        { id: "b", label: "Pay the fee so they can get your money back for you" },
        { id: "c", label: "Give them only your account number, to confirm that it's really you" },
        { id: "d", label: "Hear them out when they contact you, then decide" },
      ],
      correctChoiceId: "a",
      explanation:
        "Offers to recover lost money are often a second scam. Don't respond. Get help through official sources you can verify yourself.",
    },
    {
      id: "q21",
      prompt:
        "A one-time code from your bank arrives, but you didn't do anything. What does it mean, and what do you do?",
      choices: [
        { id: "a", label: "Someone may have your password. Check from the app" },
        { id: "b", label: "It's from the bank, so give it to whoever calls you" },
        { id: "c", label: "It proves your account is safe. Do nothing" },
        { id: "d", label: "Open the link in the text and type the code in" },
      ],
      correctChoiceId: "a",
      explanation:
        "An unexpected code may mean someone is trying to sign in with your password. Check your account through the official app and secure it immediately if you find anything suspicious.",
    },
  ],
};
