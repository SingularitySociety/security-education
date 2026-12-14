import type { Course } from "../../types.ts";

export const englishSmishingCourse: Course = {
  id: "en-smishing",
  title: "Text Message Scams (Smishing)",
  summary:
    "Follow a fictional example of how a text message leads to a fake website or a fake app. Then learn the common tricks: missed delivery notices, unpaid tolls and bills, fake tax refunds, prizes, wrong-number chats, and requests for one-time codes. You will also learn the signs that you may have been scammed, what to do if you installed a fake app, and how to spot swapped QR codes and fake refund requests.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Smishing: Scam Texts",
      subtitle: "How do they arrive? How do you spot them? What if you tapped?",
      narration:
        "In this lesson, you will learn about scams that come by text message. This is called smishing. A text message only needs your phone number to reach you. It shows up in the messages app on your phone. The word smishing joins SMS, which means text message, with phishing. Phishing is a scam where someone pretends to be a real company to steal your passwords or your money. Here is what you will learn. How fake texts reach you. How to tell a fake from the real thing. Tricks that pretend to be the IRS, and what to watch for with QR codes. Signs that you may have been scammed. And what to do if you tapped a link or installed an app. First, let's look at one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One day, a text arrives (a fictional example)",
      steps: [
        { label: "A text arrives", detail: '"We tried to deliver your package"', tone: "danger" },
        { label: "She taps the link", detail: "A page that looks like the courier's site", tone: "danger" },
        { label: "She does what it says", detail: "Enters her card, then installs an app", tone: "danger" },
        { label: "She finds out later", detail: "Strange charges. Friends get the same text", tone: "danger" },
      ],
      narration:
        "This is Jessica's story. It is made up. One evening, a text pops up on Jessica's phone. It says, we tried to deliver your package, but no one was home. Below that is a line of blue text. This is called a link. When you tap it, another web page opens. Jessica had just ordered something online, so she tapped the link. The page that opened looked just like the delivery company's site, but it was fake. It asked for a small redelivery fee, so she typed in her card number. Then it told her to install an app, and she did. A few days later, charges she did not make showed up on her card. Then a friend told her, I got a weird text from you. That first text was a fake. It only pretended to come from a delivery company. Let's go step by step and see where she could have caught it.",
    },
    {
      id: "why",
      kind: "points",
      heading: "Why scam texts are hard to spot",
      points: [
        "With only phone numbers, scammers can text huge crowds",
        "Texts are short, and you can't see much about the link",
        "Fake texts land in the same inbox as real alerts",
      ],
      narration:
        "Why are fake texts so hard to spot? With just a list of phone numbers, scammers can text huge numbers of people at once. The messages are short, so you can't see much about where a link really goes. And fake texts land right next to real alerts. That makes them hard to tell apart.",
    },
    {
      id: "example",
      kind: "sms",
      sms: {
        sender: "(202) 555-0187",
        text: "Example Courier: We tried to deliver your package, but no one was home. Please schedule a new delivery at the link below.",
        linkUrl: "https://example-courier-redelivery.example/r?id=8812",
      },
      redFlags: [
        { target: "sender", label: "Sent from a number you don't know" },
        { target: "text", label: "A missed delivery you didn't expect" },
        { target: "link", label: "A link that is not the official domain" },
      ],
      narration:
        "Now let's look at a different fake text, a missed delivery notice. This kind is very common. First, it comes from a number you don't know. Scammers can fake the number or the sender name, so you can't judge by the number alone. Next, it is about a package you don't remember ordering. But even if you are expecting one, like Jessica, the text can still be fake. Last, look at the link's web address. The main part of it is called the domain. Here, the address is under a domain that is not the delivery company's known one. Compare it with the address you already know, from the official app or your bookmark. If you open the link, you see a site that looks real. It asks for your username, your password, or your card number.",
    },
    {
      id: "pretexts",
      kind: "points",
      heading: "Common excuses scammers use",
      points: [
        "A missed delivery, an unpaid toll, or an overdue bill",
        "A fraud alert from your bank or card",
        "A prize, a gift card, or expiring reward points",
        'A "wrong number" text that starts a chat',
        "A request for a texted code, or to install an app",
      ],
      narration:
        "Scammers use many excuses. A missed delivery. An unpaid toll or bill. A fraud alert from your bank. A prize, a gift card, or reward points about to expire. Some start with a wrong number text to get you chatting. Some ask for a code that was texted to you. And some try to get you to install an app, so they can misuse your phone and your information.",
    },
    {
      id: "damage",
      kind: "points",
      heading: "If you type in your info or install the app",
      points: [
        "Your username, password, and card number can be stolen",
        "Charges can be added to your phone bill",
        "A fake app can steal your data and send scam texts",
      ],
      narration:
        "If you open the link and type in your details, your username, password, and card number can be stolen. Scammers may also add charges to your phone bill. Some phone companies let you pay for things that way, and it is called carrier billing. Apps also have permissions. A permission is a setting that lets an app use parts of your phone. If you give a fake app wide permissions, it can steal your information. It can even send the same scam text from your phone to other people.",
    },
    {
      id: "signs",
      kind: "points",
      heading: "Signs that you may have been scammed",
      points: [
        "Charges you don't recognize on your phone bill or card",
        "Sent texts in your messages app that you didn't write",
        'A friend says, "I got a weird text from you"',
        "An app on your phone that you don't remember installing",
        "Your usual password no longer works",
      ],
      narration:
        "There are signs that you may have been scammed. There are charges you don't recognize on your phone bill or your card. There are sent texts in your messages app that you didn't write. A friend says, I got a weird text from you. There is an app on your phone that you don't remember installing. Your usual password no longer works. If even one of these is true, don't ignore it. Act right away, using the steps that come next.",
    },
    {
      id: "habits",
      kind: "points",
      heading: "Habits that protect you",
      points: [
        "Don't tap links in texts. Use the official app or a bookmark",
        "Get apps only from the official app store or your company",
        "Forward scam texts to 7726 (SPAM) or tap Report Junk",
        "Entered info? Change passwords. Call your bank and carrier",
        "Installed an app? Stop using the phone and get help fast",
      ],
      narration:
        "Here is how to protect yourself. As a rule, don't tap links in texts. Check things in the official app, or with a bookmark. A bookmark is a page you save in your web browser so you can open it later. Even if you are expecting a package, check the tracking number on the official site yourself. Get apps only from the official app store, or from a place your company tells you to use. Keep your phone and apps up to date. Report scam texts. You can forward them to seven seven two six, which spells SPAM. Many phones also have a Report Junk button. Don't reply to the text. If you typed in your details, change your passwords right away. Call your bank and your phone company. If it was a work phone or work information, tell your company's help desk too. If you installed an app, stop using it and call your phone company right away. On a work phone, tell your IT team too.",
    },
    {
      id: "after-fake-app",
      kind: "flow",
      heading: "If you installed a fake app",
      steps: [
        { label: "Stop", detail: "Airplane mode on, and make sure Wi-Fi is off", tone: "danger" },
        {
          label: "Call",
          detail: "Use another phone to call your carrier, or your IT team",
          tone: "safe",
        },
        { label: "Save", detail: "Photograph the screen with another device, or write it down", tone: "safe" },
        { label: "Change", detail: "Ask before deleting or resetting. New passwords elsewhere", tone: "safe" },
      ],
      narration:
        "Tricks that get you to install a fake app mostly target Android phones. But on an iPhone too, you can still type your details into a fake page. If you did install an app, take these steps in order. First, stop. Turn on airplane mode, and make sure Wi-Fi is off too. Your phone may keep Wi-Fi on in airplane mode, because it remembers your settings. This stops your phone from sending scam texts to other people. Next, call. For a personal phone, use another phone, like a family member's, and call your phone company. Ask if there are charges or sent texts you didn't make. If you typed in your card number, call your bank too. Use the number on the back of your card. For a work phone, don't try to fix it yourself. Tell your company's help desk right away. Third, save. A reset erases everything on the phone, including any screenshots you took on it. So before a reset, use another device to take photos of the screen, or write down the text, the app name, and the date and time. On a work phone, follow your IT team's instructions. Last, change. Ask your phone company whether to delete the app or fully reset the phone, which is safer. Then use a different, safe device to change your passwords to long, strong ones. If you lost money, report it at ReportFraud.ftc.gov. If you gave away personal details like your Social Security number, go to identity theft dot gov for a recovery plan. After that, check your phone bill and card statements closely for the next few weeks.",
    },
    {
      id: "fake-gov-app",
      kind: "sms",
      sms: {
        sender: "(202) 555-0128",
        text: "Tax Refund Center: Your tax refund of $1,284.50 is on hold. Install our secure app below to claim it today.",
        linkUrl: "https://tax-refund-center.example/app",
      },
      redFlags: [
        { target: "sender", label: "Sounds official, but from an odd number" },
        { target: "text", label: "Says you need an app to get a refund" },
        { target: "link", label: "Not an official government domain" },
      ],
      narration:
        "Some scam texts pretend to come from the government, like the IRS. They say your tax refund is on hold. Then the link asks you to install a special app. Many of these try to get a harmful app onto Android phones. The IRS says it does not start contact by text about a bill or a refund. It also says it does not send texts with links asking you to confirm your personal details. If a text like this says it is from the IRS, it is fake.",
    },
    {
      id: "gov-app-source",
      kind: "points",
      heading: "Where to get a government app",
      points: [
        "Never from a link in a text or an ad",
        "Go to the agency's site yourself, then to the app store",
        "Check the maker and app name match the official site",
        "Installed one? Stop, call, save, change",
      ],
      narration:
        "If you want to use a government app, don't use a link in a text or an ad. Type in the agency's official website yourself, and follow its directions to the official app store. In the store, check that the maker and the app name match what the official site says. If a link tells you to install an app file directly, don't do it. If you already installed one, use the same steps as before. Stop, call, save, and change. If it was a work phone, tell your company's help desk too.",
    },
    {
      id: "qr-swap-refund",
      kind: "points",
      heading: 'Swapped QR codes and fake "refund" requests',
      points: [
        "A fake sticker over a real QR code sends your payment away",
        "Pay in the official app or at the machine, not by sticker",
        '"We\'ll refund you by app" turns out to be you sending money',
        "You never send money to get a refund. Stop and get help",
      ],
      narration:
        "You also need to watch out for QR codes. A QR code is a square pattern. When you scan it with your phone's camera, it opens a web page or a payment screen. The FTC has warned that scammers stick their own QR codes on top of real ones, for example on parking pay stations. Scanning the fake code takes you to a fake site that steals your money or your details. Checking the name and the amount on the page is not enough, because fake pages copy them. So don't scan QR stickers on parking meters or signs. Pay through the official app or the machine itself, or type in the web address you already know. If you do scan a code, check the web address before you enter anything. If you run a business, check the QR codes at your counter from time to time. There is another trick too. Someone says, the item you ordered is out of stock, so we will refund you through a payment app. They send you a QR code or a link and tell you which numbers to type in. When you follow along, you are actually sending them money. You never need to send money yourself to get a refund. If someone says this, it is a scam. Stop right away. If you already sent money, save screenshots of the chat. Contact the payment app through its official app or website, and tell your bank. Then report it at ReportFraud.ftc.gov. When in doubt, stop and ask someone you trust.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Don't tap links in texts. Check through the official way in.",
      narration:
        "Let's sum up. Fake texts arrive on your phone just like real alerts. As a rule, don't tap links in texts. Check things through the official app or website instead. Get government apps only by following the agency's official website. Never share a texted code. You never need to send money to get a refund. If you installed an app, remember these four steps. Stop, call, save, and change. Now, please go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "You get the text below. Which statement is correct?",
      sample: {
        kind: "sms",
        sms: {
          sender: "(202) 555-0142",
          text: "Sample Power: Your electric bill is past due. Pay today or your power will be shut off tonight.",
          linkUrl: "https://sample-power-billpay.example/",
        },
      },
      choices: [
        { id: "a", label: "Your power will be cut off tonight, so pay right away using the link" },
        {
          id: "b",
          label: "A rush to act, an unknown number, and an unofficial link: it is very likely a scam",
        },
        { id: "c", label: "It shows the company's name, so it must be real" },
        { id: "d", label: "Texts go to your phone number, so they are safe" },
      ],
      correctChoiceId: "b",
      explanation:
        "Anyone can type a company's name. Pressure to act fast, an unknown number, and a link that isn't official are classic signs of a scam text.",
    },
    {
      id: "q2",
      prompt: "You are expecting a package, and you get a missed delivery text. What is the safest way to check?",
      choices: [
        { id: "a", label: "Schedule a new delivery using the link in the text" },
        {
          id: "b",
          label: "Check the tracking number in the courier's official app, or on its site you open yourself",
        },
        { id: "c", label: "Reply to the text and ask" },
        { id: "d", label: "Call the number that sent the text" },
      ],
      correctChoiceId: "b",
      explanation:
        "Scammers count on you expecting a package. Don't use the link or number in the text. Check through an official way in that you open yourself.",
    },
    {
      id: "q3",
      prompt: 'A page you opened from a text says, "For your security, please install this app." What do you do?',
      choices: [
        { id: "a", label: "Install it as told" },
        {
          id: "b",
          label: "Close it without installing. Get apps only from the official store or your company",
        },
        { id: "c", label: "Install it once, and delete it if it seems odd" },
        { id: "d", label: "Forward it to a friend and ask what they think" },
      ],
      correctChoiceId: "b",
      explanation:
        "If you give a fake app permissions, it can steal your information or send scam texts from your number. If you already installed it, stop using it and call your phone company right away. On a work phone, tell the person in charge too. Acting fast can stop the damage.",
    },
    {
      id: "q4",
      prompt: "You typed your card number into a fake site. What should you do first?",
      choices: [
        {
          id: "a",
          label: "Call the number on the back of your card to freeze it. If it's a work card, tell your company",
        },
        { id: "b", label: "Wait until the bill comes" },
        { id: "c", label: "Restart your phone" },
        { id: "d", label: "Delete the text" },
      ],
      correctChoiceId: "a",
      explanation:
        "The longer you wait, the more the card can be misused. Calling your card company comes first. If it was a work card or a work phone, report it to your company's help desk too.",
    },
    {
      id: "q5",
      prompt: "Which statement about the harm from scam texts is NOT true?",
      choices: [
        { id: "a", label: "Your username and password can be stolen" },
        { id: "b", label: "Charges can be added to your phone bill" },
        { id: "c", label: "A fake app can send scam texts from your phone" },
        { id: "d", label: "Just receiving a scam text always infects your phone" },
      ],
      correctChoiceId: "d",
      explanation:
        "In most cases, the harm comes from typing your details on the linked page or installing an app. Just getting the text does not always infect your phone. If you opened the link, close it without doing anything. On a work phone, report it to your company's help desk too.",
    },
    {
      id: "q6",
      prompt:
        'This text shows the sender as "Sample Bank" and appears in the same thread as the bank\'s real alerts. What is the right call?',
      sample: {
        kind: "sms",
        sms: {
          sender: "Sample Bank",
          text: "Sample Bank: We detected suspicious activity on your account. Verify your identity now to avoid a hold.",
          linkUrl: "https://sample-bank.security-check.example/",
        },
      },
      choices: [
        { id: "a", label: "It is in the same thread as real alerts, so it is real" },
        {
          id: "b",
          label: "Sender names can be faked, and the link is not on the bank's known domain. Use the bank's app",
        },
        { id: "c", label: 'It says "now," so open the link first to see what\'s going on' },
        { id: "d", label: 'The link has "sample-bank" in it, so it is safe' },
      ],
      correctChoiceId: "b",
      explanation:
        "The sender name on a text can be faked, and a fake can even show up next to real messages. Read the link's domain from the right. It is under security-check.example, not an address you know for the bank. Compare it with the address you already know, or just open the bank's official app.",
    },
    {
      id: "q7",
      prompt:
        "You tapped a link in a text by mistake, but you closed it without typing or installing anything. What do you do?",
      choices: [
        { id: "a", label: "Leave it closed and don't open it again. On a work phone, tell the help desk" },
        { id: "b", label: 'On that page, enter your phone number to "unsubscribe"' },
        { id: "c", label: "Reset your phone right away" },
        { id: "d", label: "Ask a family member to open the link to see if it's safe" },
      ],
      correctChoiceId: "a",
      explanation:
        "If you didn't type or install anything, the risk is low, but not zero. Don't open it again. On a work phone, reporting it helps your company watch for the same text. Typing in more information only makes things worse.",
    },
    {
      id: "q8",
      prompt:
        'A friend says, "I got a weird text from your number." You don\'t remember sending it. Based on this course, what could be the cause?',
      choices: [
        { id: "a", label: "Your phone has a weak signal" },
        { id: "b", label: "A fake app you installed earlier is sending texts from your phone" },
        { id: "c", label: "Your phone number is too old" },
        { id: "d", label: "Your friend's phone settings are wrong" },
      ],
      correctChoiceId: "b",
      explanation:
        "If a fake app has permission to send texts, it can send scam texts from your number. The sender may also have been faked, so call your phone company right away. On a work phone, tell the person in charge too.",
    },
    {
      id: "q9",
      prompt: "You get the text below. What is the best response?",
      sample: {
        kind: "sms",
        sms: {
          sender: "(202) 555-0163",
          text: "Congrats! You've won a $750 gift card. To claim it, just pay a small $4.95 processing fee.",
          linkUrl: "https://prize-claim-now.example/get",
        },
      },
      choices: [
        { id: "a", label: "The fee is small, so pay it and claim the prize" },
        { id: "b", label: "It is very likely a scam, so ignore it without opening the link" },
        { id: "c", label: "Open the link just to check how much the fee is" },
        { id: "d", label: "Reply and ask if you can get it without the fee" },
      ],
      correctChoiceId: "b",
      explanation:
        "A prize you never entered for, or one you must pay to claim, is a strong sign of a scam. If you want to check, use an official way in, not the link. Replying tells the scammer that your number is active.",
    },
    {
      id: "q10",
      prompt: 'A text says, "For details, call us at this number." What do you do?',
      choices: [
        { id: "a", label: "The number is in the text, so it is official. Call it" },
        {
          id: "b",
          label: "If you call, use a number you looked up yourself, like on the official site or a bill",
        },
        { id: "c", label: "If the area code is in the US, it is safe to call" },
        { id: "d", label: "Hide your caller ID, then it is safe to call" },
      ],
      correctChoiceId: "b",
      explanation:
        "A number in a text may connect you right to the scammer. Just like with links, use contact details you looked up yourself from an official source.",
    },
    {
      id: "q11",
      prompt:
        'A text using a family member\'s name says, "I broke my phone, this is my new number. I need you to buy gift cards fast and send me the codes." What do you do?',
      choices: [
        { id: "a", label: "They're in trouble, so buy the gift cards right away" },
        { id: "b", label: "Check with them another way, like calling the number you already know" },
        { id: "c", label: 'Text back, "Is this really you?" and buy them if they say yes' },
        { id: "d", label: "If the amount is small, buy them without checking" },
      ],
      correctChoiceId: "b",
      explanation:
        "Scammers pose as family members or bosses to get you to buy gift cards. If you ask in the same text thread, the scammer will just say yes. Always check another way.",
    },
    {
      id: "q12",
      prompt: "What is a good everyday habit to protect your phone from scam texts?",
      choices: [
        { id: "a", label: "Keep your phone and apps updated, and skip apps from unknown makers" },
        { id: "b", label: "Turn off the screen lock so you can use your phone faster" },
        { id: "c", label: "Always reply to texts from unknown numbers" },
        { id: "d", label: "Give every app every permission" },
      ],
      correctChoiceId: "a",
      explanation:
        "Updates fix known weak spots that scammers use. If you don't allow installs from outside the official store, fake app tricks are much easier to block. Even in the official store, check who made the app and what it asks to do.",
    },
    {
      id: "q13",
      prompt: "What is a good way to guard against fraud charges added to your phone bill?",
      choices: [
        {
          id: "a",
          label: "Ask your carrier to block or limit third-party charges, and check each bill",
        },
        { id: "b", label: "Use your birthday as your account PIN" },
        { id: "c", label: "Share the codes you get by text with your family" },
        { id: "d", label: "Don't look at your monthly phone bill" },
      ],
      correctChoiceId: "a",
      explanation:
        "Blocking or limiting these charges keeps the damage small if something goes wrong. Checking your bill each month helps you spot fraud early.",
    },
    {
      id: "q14",
      prompt:
        'Say the courier "Example Courier" uses the official domain example-courier.example. Which web address is under that domain?',
      choices: [
        { id: "a", label: "https://example-courier.example.redelivery-check.example/" },
        { id: "b", label: "https://www.example-courier.example/tracking" },
        { id: "c", label: "https://example-courier-tracking.example/" },
        { id: "d", label: "https://www.example-courier-example.example/" },
      ],
      correctChoiceId: "b",
      explanation:
        "Read a domain from the right. Only www.example-courier.example is under the official domain. The address example-courier.example.redelivery-check.example is under redelivery-check.example. The other two are different domains with look-alike names. A sender name or From address can be faked, so compare the link with the address you already know.",
    },
    {
      id: "q15",
      prompt: 'A text contains a short link like "https://s.example/a1b2". Which statement is correct?',
      choices: [
        { id: "a", label: "Only official companies can make short links, so it is safe" },
        { id: "b", label: "You can't see where it really goes. Don't open it; check the official way" },
        { id: "c", label: "It is so short that there is no room for a virus" },
        { id: "d", label: "Opening it is the only way to find out, so just open it" },
      ],
      correctChoiceId: "b",
      explanation:
        "Anyone can make a short link, and it hides where it really goes. Don't open a link when you can't tell where it leads. Check in the official app, or on the official site you open yourself.",
    },
    {
      id: "q16",
      prompt: "You realize an app you installed from a text link is fake. What do you do first?",
      choices: [
        { id: "a", label: "Turn on airplane mode, and make sure Wi-Fi is off too" },
        { id: "b", label: "Open the app to see what it can do" },
        { id: "c", label: "Keep using it for now to see what happens" },
        { id: "d", label: "Reply to the text and ask to cancel" },
      ],
      correctChoiceId: "a",
      explanation:
        "First, cut off the connection. Your phone may keep Wi-Fi on in airplane mode, so check that it is off. This stops your phone from sending scam texts and stops your information from being sent out.",
    },
    {
      id: "q17",
      prompt: "You decide to reset a phone that has a fake app on it. What should you do before the reset?",
      choices: [
        { id: "a", label: "Use another device to photograph the text, app name, and time, or write them down" },
        { id: "b", label: "Install the fake app again" },
        { id: "c", label: "Delete all the texts you got" },
        { id: "d", label: "Install the same app on a family member's phone to test it" },
      ],
      correctChoiceId: "a",
      explanation:
        "A reset erases everything on the phone, including screenshots you took on it. Save the clues somewhere else first, so you can use them when you get help or file a report. At work, follow your IT team's instructions.",
    },
    {
      id: "q18",
      prompt: "You installed a fake app from a text on your work phone. What is the right response?",
      choices: [
        { id: "a", label: "Reset it yourself and keep quiet so you don't get in trouble" },
        {
          id: "b",
          label: "Airplane mode on, make sure Wi-Fi is off, don't fix it yourself, and tell your help desk now",
        },
        { id: "c", label: "Just delete the app. No need to report it" },
        { id: "d", label: "Forward the text to a coworker to see if it happens to them too" },
      ],
      correctChoiceId: "b",
      explanation:
        "On a work phone, turn on airplane mode and make sure Wi-Fi is off. Don't try to fix it yourself. Report it to your help desk right away. The sooner you tell them, the easier it is to stop the damage across the company.",
    },
    {
      id: "q19",
      prompt: "You get the text below. What is the right response?",
      sample: {
        kind: "sms",
        sms: {
          sender: "(202) 555-0175",
          text: "Tax Refund Center: You have a pending refund. To receive it, install the secure refund app below.",
          linkUrl: "https://refund-claim-portal.example/app",
        },
      },
      choices: [
        { id: "a", label: "You'll get money back, so install the app from the link" },
        {
          id: "b",
          label: "The IRS doesn't start contact by text about refunds. Don't open the link or install the app",
        },
        { id: "c", label: "Install the app, but only enter your name and bank account number" },
        { id: "d", label: "Reply to the text and ask if it is real" },
      ],
      correctChoiceId: "b",
      explanation:
        "The IRS says it does not start contact by text about a bill or a refund. It also says it does not text you links asking you to confirm personal details.",
    },
    {
      id: "q20",
      prompt: "You want to use an app made by a government agency. What is the safe way to install it?",
      choices: [
        { id: "a", label: "Use the link in a text you received" },
        { id: "b", label: "Use the ad at the top of the search results" },
        {
          id: "c",
          label: "Open the agency's official site yourself, follow it to the app store, and check the maker",
        },
        { id: "d", label: "Install an app file you got from a link directly onto your phone" },
      ],
      correctChoiceId: "c",
      explanation:
        "The way in is the official site you open yourself, plus the official app store. In the store, check that the maker and the app name match what the official site says.",
    },
    {
      id: "q21",
      prompt:
        "About an item you bought online, you get a message: \"It's out of stock, so we'll refund you through a payment app. Scan this QR code and enter the numbers we give you.\" What do you do?",
      choices: [
        { id: "a", label: "It's for your refund, so enter the numbers as told" },
        {
          id: "b",
          label: "You never send money to get a refund. Suspect a scam and stop",
        },
        { id: "c", label: "If the numbers are small, enter them as told" },
        { id: "d", label: "Scan the QR code first, then decide if it is real" },
      ],
      correctChoiceId: "b",
      explanation:
        "People who followed these steps found they had sent money instead. If you already sent money, contact the payment app through its official app or site, call your bank, and report it at ReportFraud.ftc.gov.",
    },
    {
      id: "q22",
      prompt: "Which of these is the clearest sign that a scam text may have fooled you?",
      choices: [
        { id: "a", label: 'A friend says, "I got a weird text from you"' },
        { id: "b", label: "Your carrier's official app shows your usual monthly bill" },
        { id: "c", label: "A package you ordered arrived on time" },
        { id: "d", label: "Your phone updated to a new system version" },
      ],
      correctChoiceId: "a",
      explanation:
        "A fake app can send scam texts from your phone to other people. Turn on airplane mode, make sure Wi-Fi is off, and use another phone to call your phone company.",
    },
    {
      id: "q23",
      prompt: "Which statement best describes carrier billing?",
      choices: [
        { id: "a", label: "Paying for purchases by adding them to your phone bill" },
        { id: "b", label: "Asking a courier to deliver a package again" },
        { id: "c", label: "Sending texts for free" },
        { id: "d", label: "Getting a tax refund" },
      ],
      correctChoiceId: "a",
      explanation:
        "Carrier billing adds purchases to your phone bill. If you type your details into a fake site, scammers may use it to make charges.",
    },
    {
      id: "q24",
      prompt: "You get the text below. What should you do?",
      sample: {
        kind: "sms",
        sms: {
          sender: "(202) 555-0194",
          text: "State Toll Services: You have an unpaid toll of $6.99. Pay by today to avoid a $50 late fee.",
          linkUrl: "https://toll-payment-notice.example/pay",
        },
      },
      choices: [
        { id: "a", label: "It's a small amount, so pay it through the link to be safe" },
        {
          id: "b",
          label: "Don't tap the link. Check your toll account on the site or app you use",
        },
        { id: "c", label: "Reply STOP so they take you off the list" },
        { id: "d", label: "Open the link just to see if your plate number is listed" },
      ],
      correctChoiceId: "b",
      explanation:
        "Fake unpaid toll texts are very common. A small amount and a threat of a big late fee are meant to rush you. Check your account the way you normally do, then forward the text to 7726 and delete it.",
    },
    {
      id: "q25",
      prompt:
        'A text says, "We sent a code to your phone by mistake. Please send it back to us." Right after, you get a sign-in code. What do you do?',
      choices: [
        { id: "a", label: "Send the code back, since they say it was a mistake" },
        {
          id: "b",
          label: "Never share it. Someone may be trying to get into your account",
        },
        { id: "c", label: "Send it, as long as they know your name" },
        { id: "d", label: "Send only the first half of the code" },
      ],
      correctChoiceId: "b",
      explanation:
        "A one-time code is the key to your account. Real companies never ask you to send it to anyone. If you get codes you didn't ask for, change that account's password.",
    },
    {
      id: "q26",
      prompt:
        'A stranger texts, "Hi Amanda, are we still on for dinner?" You reply that it\'s the wrong number, and they keep chatting in a friendly way. What is the best response?',
      choices: [
        { id: "a", label: "Keep chatting. They seem nice, and it costs nothing" },
        {
          id: "b",
          label: "Stop replying and block the number. It may lead to a money scam",
        },
        { id: "c", label: "Share your social media so they can see you are real" },
        { id: "d", label: "Listen to their investment tips, but don't send much money" },
      ],
      correctChoiceId: "b",
      explanation:
        "A wrong number text is a common way to start a chat. After weeks of friendly talk, the scammer often brings up an investment or asks for money. Don't keep chatting. Block and report the number.",
    },
  ],
};
