import type { Course } from "../../types.ts";

export const englishPhishingCourse: Course = {
  id: "en-phishing",
  title: "Email Scams That Lead to Fake Websites (Phishing)",
  summary:
    "Follow a fictional example of how a fake email leads to a fake sign-in page. Then learn how to find the domain in a web address, how to spot look-alike domains and faked senders, and the habits that keep you safe. You will also learn the signs that you may have been fooled, and what to do if you opened a link or an attachment, or typed in a password or a card number.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Phishing by Email",
      subtitle: "How does it arrive? How do you spot it? What if you clicked?",
      narration:
        "In this lesson, you will learn about phishing by email. Phishing is a scam where someone pretends to be a bank, a company, or even your boss, to steal your passwords or your money. Here is what you will learn. How fake emails reach you. How to tell a fake from the real thing. Habits that keep you safe. And what to do if you opened something or typed something in. First, let's look at one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One day, an email arrives (a fictional example)",
      steps: [
        { label: "An email arrives", detail: 'From "his bank": "Your account is suspended"', tone: "danger" },
        {
          label: "He clicks the link in a hurry",
          detail: "A sign-in page that looks just like the bank's",
          tone: "danger",
        },
        {
          label: "He types his username and password",
          detail: 'The page just says "Checking..." and stops',
          tone: "danger",
        },
        { label: "The next day, an alert", detail: "A sign-in from a strange place. He is locked out", tone: "danger" },
      ],
      narration:
        "This is Michael's story. It is made up. Michael checks his email on his home computer. An email appears to come from his bank. The subject says, your account has been suspended. It says that if he does not act today, he will lose access. In a hurry, Michael clicks the blue text in the email. This is called a link. When you click it, another web page opens. The page that opens looks just like his bank's sign-in page. Michael types in his username and his password. But the page just says, checking, and never moves on. The next day, his bank sends an alert about a sign-in from a place he has never been. His usual password no longer works. That email was a fake. It only pretended to come from his bank. Emails like this reach the email app on your phone too. Let's go step by step and see where he could have caught it.",
    },
    {
      id: "why",
      kind: "points",
      heading: "Why phishing is so dangerous",
      points: [
        "It is one of the most common ways online attacks begin",
        "It often targets people's judgment, not machines",
        "A stolen email account can open your other accounts",
      ],
      narration:
        "Phishing is one of the most common ways that online attacks begin. It often goes after people's judgment, not the weak spots in machines. Your email account matters most of all, and here is why. Many sites send a password reset link to your email address. If someone takes over your email, they may be able to reset passwords for other accounts too.",
    },
    {
      id: "words",
      kind: "points",
      heading: "First, a few words to know",
      points: [
        "Sender: who the email is from. Anyone can set the name",
        "URL: a web address shown in your browser's address bar",
        "Domain: the name of a site in a web address",
        'In an email address, the part after "@" is the domain',
      ],
      narration:
        "Before we look at an example, let's learn a few words. The sender is the person or organization an email appears to come from. Scammers can choose a misleading display name. Check the email address too, but remember that even the address can be faked. A web address is also called a U R L. You can find it in your browser's address bar. Part of that address is called the domain. A domain is a name used to reach a site. It can help you spot a fake, but it cannot prove who runs the site. In an email address, the part after the at sign is also the domain. Fake emails and fake sites often use a domain that is different from the real one. That makes the domain a good clue.",
    },
    {
      id: "example",
      kind: "email",
      email: {
        fromName: "Example Bank",
        fromAddress: "support@example-bank.account-verify.example",
        subject: "IMPORTANT: Your account has been suspended",
        body: [
          "We detected a suspicious sign-in, so we have suspended your account.",
          "If you do not verify your identity within 24 hours, your account will be closed for good.",
        ],
        linkLabel: "Verify my identity now",
        linkUrl: "https://example-bank.account-verify.example/login",
      },
      redFlags: [
        { target: "from", label: "The sender's domain is not the official one" },
        { target: "body", label: '"Within 24 hours" and "closed for good" rush and scare you' },
        { target: "link", label: "It wants you to sign in through a link in the email" },
      ],
      narration:
        "Now let's look at a real-looking example. The subject says, your account has been suspended. First, look closely at the sender's email address. It has the bank's name in it, but the domain is not the bank's official one. Next, it says within twenty-four hours, and closed for good. It is trying to rush you and scare you. And it wants you to sign in through a link in the email. The words you see on a link can say one thing, while the link really goes somewhere else. If even one of these signs fits, stop and think. If several fit, it is very likely phishing.",
    },
    {
      id: "domain",
      kind: "url",
      heading: "Read the domain from the right",
      urls: [
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "example-bank.example", isRegisteredDomain: true },
            { text: "/login", isRegisteredDomain: false },
          ],
          verdict: "safe",
          note: "The official domain",
        },
        {
          parts: [
            { text: "https://example-bank.", isRegisteredDomain: false },
            { text: "account-verify.example", isRegisteredDomain: true },
            { text: "/login", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The registered domain is account-verify.example",
        },
      ],
      narration:
        "A domain can help you spot a fake link. In these examples, read the domain from the right. The first address uses the bank's official domain. The second starts with the bank's name, but its registered domain is different. A registered domain is the main name someone has registered for a site. Look for an exact match with the official domain. Even a match doesn't prove the page is safe. Use the bank's official app or a bookmark you trust.",
    },
    {
      id: "first-slash",
      kind: "url",
      heading: "Find the domain before the path",
      urls: [
        {
          parts: [
            { text: "https://", isRegisteredDomain: false },
            { text: "xq7-mart.example", isRegisteredDomain: true },
            { text: "/example-bank.example/login", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The domain is xq7-mart.example",
        },
        {
          parts: [
            { text: "https://example-bank.example@", isRegisteredDomain: false },
            { text: "acct-check.example", isRegisteredDomain: true },
            { text: "/login", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: 'Here, the domain after "@" is acct-check.example',
        },
      ],
      narration:
        "A scammer can put a company's name almost anywhere in a web address. In these examples, start after the two slashes near the beginning. Stop at the next slash, question mark, or number sign, or at the end of the address. In the first example, the bank's name comes after the slash, so it is not part of the domain. In the second, the bank's name comes before an at sign. In this part of the address, the website's name comes after the at sign. Both addresses lead somewhere other than the bank's official site. If an address is confusing, don't use the link.",
    },
    {
      id: "lookalike",
      kind: "url",
      heading: "Don't be fooled by look-alike letters",
      urls: [
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "example-bank.example", isRegisteredDomain: true },
          ],
          verdict: "safe",
          note: "The official domain",
        },
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "exa", isRegisteredDomain: true },
            { text: "rn", isRegisteredDomain: true, isLookalike: true },
            { text: "ple-bank.example", isRegisteredDomain: true },
          ],
          verdict: "fake",
          note: '"r" and "n" side by side, not "m"',
        },
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "examp", isRegisteredDomain: true },
            { text: "1", isRegisteredDomain: true, isLookalike: true },
            { text: "e-bank.example", isRegisteredDomain: true },
          ],
          verdict: "fake",
          note: 'The number "1", not a lowercase "l"',
        },
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "ex", isRegisteredDomain: true },
            { text: "а", isRegisteredDomain: true, isLookalike: true },
            { text: "mple-bank.example", isRegisteredDomain: true },
          ],
          verdict: "fake",
          note: 'A Cyrillic "a". May appear as xn--exmple-bank-zij.example',
        },
      ],
      narration:
        "But even when you read from the right, you can still be fooled. Some domains use letters that look alike. In the second address, the letter m has been replaced by two letters, r and n. In the third, the lowercase letter l has been replaced by the number one. There are many more pairs like these, such as the number zero and the letter O, or the capital letter I, as in India, and the lowercase letter L. The fourth address looks almost exactly the same. But it uses a Cyrillic letter that looks like the English letter A. Cyrillic is another alphabet, used for Russian and some other languages. In some browsers, the part of the domain containing that letter may appear in a special form beginning with the letters X and N, followed by two hyphens. Legitimate international domain names can use this form too.",
    },
    {
      id: "limits",
      kind: "points",
      heading: "Your eyes can only do so much",
      points: [
        "The same tricks are used in sender email addresses",
        "Extra hyphens or words, or a new ending like .net",
        "Better than spotting fakes: don't use links in emails",
        "Use a bookmark or the official app. Watch for no autofill",
        "A padlock does not prove a site is real",
      ],
      narration:
        "The same tricks show up in sender email addresses too. Scammers also add hyphens, or words like login or support. Or they change the ending, for example from dot com to dot net. Honestly, it is not realistic to catch every one of these by eye, every time. What matters most is not using links in emails at all. A bookmark is a page you save in your web browser so you can open it later. If you open a site from a bookmark you saved from the official site, or from the official app, you greatly lower the risk of landing on a fake domain. A password manager is a tool that remembers your passwords and fills them in for you. Many password managers will not fill in your password on a domain that is different from the one you saved. So if your usual autofill does not show up, that can be a sign of a fake site. But don't decide from that alone. Open the official app or use a trusted bookmark to check. If your browser shows a padlock, it means the connection uses encryption. It does not prove who runs the site. A scam website can use encryption too.",
    },
    {
      id: "hijacked-sender",
      kind: "email",
      email: {
        fromName: "Example Card",
        fromAddress: "dave.r@example-isp.example",
        subject: "IMPORTANT: Examp1e Card account limited",
        body: [
          "Dear Susan,",
          "We noticed possible fraud on your card, so we have limited your account.",
          "Please follow the link below to restore access.",
        ],
        linkLabel: "Restore my account",
        linkUrl: "https://example-card.gz4-haixing.example/",
      },
      redFlags: [
        { target: "from", label: "A personal email address instead of the card company's" },
        { target: "subject", label: '"Examp1e" uses the number 1, not the letter l' },
        { target: "body", label: "Your real name and good English don't prove it's real" },
        { target: "link", label: "The registered domain is gz4-haixing.example" },
      ],
      narration:
        "Next is an email that claims to be from a card company. Look closely at the subject. In the word example, the letter l has been swapped for the number one. Scammers sometimes swap in look-alike characters like this. The sender is not the card company at all. Sometimes a real person's email account is taken over, and the scam is sent from their real address. That is not a fake domain, so the sender alone won't give it away. The email uses your real name, and the English reads well. Some phishing emails do include your name, so that is not proof that it is real. Don't open the link. Check in the card company's official app, or call the number on the back of your card. If an email like this comes from someone you know, tell them another way, for example by phone. At work, report it to your help desk. And if the email service you use says it had a break-in, change your password through the provider's official app or website.",
    },
    {
      id: "variants",
      kind: "points",
      heading: "Other email tricks",
      points: [
        'A fake boss or vendor says, "We changed our bank account"',
        "An attachment posing as an invoice can install malware",
        "Search ads and QR codes can lead you to fake sites",
      ],
      narration:
        "There are other email tricks too. At work, watch out for business email compromise. Here, a scammer pretends to be your boss or a vendor, and asks you to send a payment to a new bank account. If a scammer takes over a real email account, they may know about past meetings or earlier conversations. Some emails try to get you to open an attachment. An attachment is a file sent along with an email. If you open a file that pretends to be an invoice or meeting notes, it may install malware. Malware is harmful software. You can also be led to fake sites by ads at the top of search results. A result marked sponsored is an ad that someone paid for. The FBI has warned that scammers buy search ads that look like real companies. And some emails contain a QR code. A QR code is a square pattern you scan with your phone's camera. It is hard to see where a QR code goes before you scan it, so scammers use them to hide fake sites.",
    },
    {
      id: "habits",
      kind: "points",
      heading: "Five habits that protect you",
      points: [
        "When an email rushes you, pause first",
        "Sign in through the official app or a bookmark",
        "Confirm payment changes by a phone number you know",
        "Use multi-factor authentication or a passkey",
        "Report anything odd fast, even after you clicked",
      ],
      narration:
        "Here are five habits that protect you. First, pause when an email pressures you to act quickly. Second, don't sign in through links in emails. Use the official app or a bookmark. Third, if someone asks you to send money or change where a payment goes, confirm it by calling a phone number you already have on file. Fourth, protect your email and other important accounts. Multi-factor authentication means proving who you are in two or more different ways. For example, you might use a password and a code sent to your phone. If the service offers a passkey, consider using it. A passkey can let you sign in without typing a password, and it protects you against fake sign-in pages. A scammer can also trick you into entering a security code on a fake website. Never share a sign-in code with anyone who contacts you, even if they say they are from support. If your phone asks you to approve a sign-in you didn't start, deny it. Then open the official app or website yourself, change your password, and check your account activity. Finally, if something seems wrong, report it right away, even if you already clicked. At work, tell your help desk. At home, many email apps have a report phishing button. You can also forward a phishing email to report phishing, written as one word, at A P W G dot org. And you can report it to the FTC at Report Fraud dot F T C dot gov. Acting quickly can limit the damage.",
    },
    {
      id: "signs",
      kind: "points",
      heading: "Signs that you may have been fooled",
      points: [
        "An alert about a sign-in from a new place or device",
        "A notice that your password or email was changed",
        "Your usual password no longer works",
        "Charges or transfers you don't recognize",
        "Sent emails you didn't write, or friends get odd emails",
      ],
      narration:
        "There are signs that you may have been fooled. An alert about a sign-in from a place or device you don't know. A notice that your password or your sign-in email address was changed. Your usual password no longer works. Charges on your card, or transfers from your bank account, that you don't recognize. Emails in your sent folder that you didn't write. Or a friend says, I got a weird email from you. If even one of these is true, don't ignore it. Act right away, using the steps that come next. But remember, the alert email itself can also be fake. Don't use the links in it. Check through the official app or a bookmark.",
    },
    {
      id: "after-open",
      kind: "points",
      itemsAtOnce: true,
      heading: "If you opened it, what did you do?",
      points: [
        "Only opened a link? Close it and check for downloads",
        "At work, don't delete it. Tell your help desk",
        "Suspect malware? Disconnect from the network",
        "At work, don't delete files or restart. Call the help desk",
        "Typed a password or card number? Follow the next steps",
      ],
      narration:
        "So what if you opened a link or an attachment in an email? First, think about what you did. If you only opened a link, close the page. If anything downloaded unexpectedly, don't open it. If you think harmful software may have been downloaded, run a security scan or ask for help. At home, report the email as phishing. If you entered information, opened a suspicious attachment, or lost money, save a copy of the message for your records before deleting it. At work, don't delete the email. Report it to your help desk, using your company's process. If you opened a suspicious attachment or downloaded file, or think your computer may be infected, disconnect it from the network. Unplug the network cable, or turn off Wi-Fi. At work, don't delete files or restart the computer. Tell your help desk right away, and follow what they say. On a personal computer, stop using it for banking, shopping, or signing in. Use a different, trusted device to get help from your security software provider or a repair service you trust. Follow their instructions to update your security software and run a scan. Never call a number that pops up on your screen. If you typed in a password or a card number, act right away, using the steps that come next.",
    },
    {
      id: "after-input",
      kind: "flow",
      itemsAtOnce: true,
      heading: "If you typed something in, do this in order",
      steps: [
        { label: "1. Stop", detail: "Call your bank or card company at a number you trust", tone: "safe" },
        { label: "2. Change", detail: "Change passwords and settings from a trusted device", tone: "safe" },
        { label: "3. Report", detail: "Report to the company, ReportFraud.ftc.gov, and ic3.gov", tone: "safe" },
        { label: "4. Save", detail: "Email, link, and time. Never share photos of passwords", tone: "normal" },
        { label: "5. Watch", detail: "Watch for unusual sign-ins, charges, and transfers", tone: "normal" },
      ],
      narration:
        "At work, tell your help desk first, and follow what they say. At home, take these steps in order. First, stop. If you typed in a card number, call your card issuer and ask them to block the card. Use the number on the back of your card, not one from the email. For a bank account, call your bank the same way. Second, change. From a different, trusted device, open the official app or use a trusted bookmark and change your password. Change it on every other site where you used the same password. Also, sign out of your account on other devices, and check the email address and phone number on your account. If your email account was affected, check its forwarding settings right away. Remove any rules you didn't create. Third, report. Tell the company through its official contact page. Report the scam to the FTC at Report Fraud dot F T C dot gov. You can also report online scams to the FBI's Internet Crime Complaint Center, at I C three dot gov, even if you didn't lose money. If you gave away personal details like your Social Security number, go to identity theft dot gov for a recovery plan. Fourth, save. Keep the email, the link's web address, and the time you typed things in. Don't share pictures that show your password. Last, watch. Keep checking your account activity and statements for unusual sign-ins, charges, or transfers.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Sender's domain, rushed wording, sign-in by link",
      narration:
        "Let's sum up. Fake emails arrive on your computer and your phone, pretending to be real. Watch for three things. The sender's domain, wording that rushes you, and a request to sign in through a link. When in doubt, use the official app or a trusted bookmark. If you opened something or typed something in, don't be embarrassed. Stop it quickly, and report it. Now, please go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "You get the email below. What is the best response?",
      sample: {
        kind: "email",
        email: {
          fromName: "Example Store",
          fromAddress: "info@examplestore-billing.example",
          subject: "Please confirm your payment method",
          body: [
            "The credit card on your account has expired.",
            "If you don't update it today, your order will be canceled.",
          ],
          linkLabel: "Update payment info",
          linkUrl: "https://examplestore-billing.example/update",
        },
      },
      choices: [
        { id: "a", label: "Sign in through the official app or a bookmark instead" },
        { id: "b", label: "Update your card through the link so the order isn't canceled" },
        { id: "c", label: "Reply to the email and ask whether it is real" },
        { id: "d", label: "Forward it to a coworker who isn't on the help desk to check" },
      ],
      correctChoiceId: "a",
      explanation:
        'Saying "today" and asking you to type things in through a link is a classic trick. A reply may go to the scammer, and forwarding spreads the risk. Check for yourself through the official way in.',
    },
    {
      id: "q2",
      prompt: "Which web address uses the registered domain example-bank.example?",
      choices: [
        { id: "a", label: "https://www.example-bank.example/login" },
        { id: "b", label: "https://example-bank.example.login-check.example/" },
        { id: "c", label: "https://example-bank-login.example/login" },
        { id: "d", label: "https://login-example-bank.example/account" },
      ],
      correctChoiceId: "a",
      explanation:
        "Read each domain from the right. In www.example-bank.example, the registered domain is example-bank.example. In example-bank.example.login-check.example, it is login-check.example. The other two addresses add words to the bank's registered name.",
    },
    {
      id: "q3",
      prompt:
        'An email from your CEO says, "Wire money to this new account right away. I\'ll explain later." What should you do?',
      choices: [
        { id: "a", label: "Check with the CEO another way, like a phone number on file" },
        { id: "b", label: "It's an order from the CEO, so send the money right away as asked" },
        { id: "c", label: "Reply to that email and ask if it is real" },
        { id: "d", label: "Pretend you never saw it and do nothing" },
      ],
      correctChoiceId: "a",
      explanation:
        "This is a classic business email compromise. A reply may go straight to the scammer. Always check another way, and if it seems odd, report it to the right team at work.",
    },
    {
      id: "q4",
      prompt: "You entered your personal email password on a page you now realize was fake. What should you do first?",
      choices: [
        { id: "a", label: "Use a trusted device to change it through the official site" },
        { id: "b", label: "It's embarrassing, so wait a few days and see what happens" },
        { id: "c", label: "Reply to the email and ask the sender to reset your password" },
        { id: "d", label: "Change only the password for your home Wi-Fi network" },
      ],
      correctChoiceId: "a",
      explanation:
        "Acting quickly can limit the damage. Use a trusted device to change your password through the official site, check which devices are signed in, and contact the company if needed. Change it anywhere you reused it too. There is no need to blame yourself.",
    },
    {
      id: "q5",
      prompt: "To guard against phishing, which setting matters most on your email account?",
      choices: [
        { id: "a", label: "Multi-factor authentication" },
        { id: "b", label: "Forwarding all your mail somewhere else" },
        { id: "c", label: "Auto-replies to every junk email you get" },
        { id: "d", label: "A short password that is easy to remember" },
      ],
      correctChoiceId: "a",
      explanation:
        "Even if your password is stolen, multi-factor authentication makes it harder for someone to sign in. Email is the key to your other accounts, so it matters most there. Codes can be tricked out of you, so choose a passkey if you can.",
    },
    {
      id: "q6",
      prompt: "Example Bank's official domain is example-bank.example. What is true about the sender of this email?",
      sample: {
        kind: "email",
        email: {
          fromName: "Example Bank",
          fromAddress: "security@example-bank-alert.example",
          subject: "IMPORTANT: Unusual sign-in detected",
          body: ["Someone signed in to your account from an unusual location.", "Please verify your identity below."],
          linkLabel: "Verify my identity",
          linkUrl: "https://example-bank-alert.example/verify",
        },
      },
      choices: [
        { id: "a", label: "The address uses a different domain from the bank's" },
        { id: "b", label: 'The name shown is "Example Bank," so it is real' },
        { id: "c", label: 'The subject says "IMPORTANT," so you should act now' },
        { id: "d", label: "The domain contains the bank's name, so it must be a bank partner" },
      ],
      correctChoiceId: "a",
      explanation:
        "The displayed sender name can be misleading. The email address uses example-bank-alert.example, which differs from the official domain given in the question. Verify the message independently.",
    },
    {
      id: "q7",
      prompt: "An email displays a familiar web address as a link. What can you tell from the displayed words alone?",
      choices: [
        { id: "a", label: "The actual destination may be different" },
        { id: "b", label: "It will open the official site" },
        { id: "c", label: "Your email app has checked the site it opens" },
        { id: "d", label: "The email must come from that company" },
      ],
      correctChoiceId: "a",
      explanation:
        "A link can show one address in its words and go somewhere else. Copying the look of a real site is easy, so open the site yourself through the official app or a bookmark.",
    },
    {
      id: "q8",
      prompt:
        'An email says, "You need to reset your multi-factor authentication. Scan the attached QR code with your phone." What do you do?',
      choices: [
        { id: "a", label: "Don't scan it. Check your account through the official app" },
        { id: "b", label: "Scan it, since a phone can't do anything to your work computer" },
        { id: "c", label: "The QR code looks sharp and clear, so it must be real" },
        { id: "d", label: "Ask a coworker to scan it too, and compare what you see" },
      ],
      correctChoiceId: "a",
      explanation:
        "It is hard to see where a QR code leads, so scammers use them to send people to fake sites. Stop before you scan.",
    },
    {
      id: "q9",
      prompt: 'A search result for your bank is marked "Sponsored." What does that label mean?',
      choices: [
        { id: "a", label: "Someone paid for placement. Scammers can buy ads too" },
        { id: "b", label: "The bank has confirmed that it is the bank's official site" },
        { id: "c", label: "The search engine has checked the site and found no scams" },
        { id: "d", label: "It is the result that most people choose for that search" },
      ],
      correctChoiceId: "a",
      explanation:
        "Sponsored means someone paid to put the result there. The FBI has warned that scammers buy search ads that look like real companies to send people to fake sites. Open sites you use often from a bookmark or the official app.",
    },
    {
      id: "q10",
      prompt:
        "An email asking for new payment details accurately describes last week's meeting. Why might it still be a scam?",
      choices: [
        { id: "a", label: "Someone may have taken over a real email account" },
        { id: "b", label: "A real meeting can never be mentioned in a business email" },
        { id: "c", label: "A payment request is fake whenever it arrives by email" },
        { id: "d", label: "Only a company's finance team can send an email about a meeting" },
      ],
      correctChoiceId: "a",
      explanation:
        "If a scammer takes over a real email account, they may know about past meetings and earlier conversations. Details like these don't prove the request is real. Confirm payment changes by calling a number you already have.",
    },
    {
      id: "q11",
      prompt: "You see a padlock next to a web address. What does it tell you?",
      choices: [
        { id: "a", label: "The connection is encrypted, but the site could be fake" },
        { id: "b", label: "The site really belongs to the company it claims to be" },
        { id: "c", label: "The government has checked the site" },
        { id: "d", label: "The site has no viruses or scams" },
      ],
      correctChoiceId: "a",
      explanation:
        "A padlock indicates an encrypted connection. It doesn't prove that the site belongs to the company you expect. Fake sites can use encryption too.",
    },
    {
      id: "q12",
      prompt: "How can a password manager help you notice a fake site?",
      choices: [
        { id: "a", label: "It may refuse to autofill on unfamiliar domains" },
        { id: "b", label: "It deletes suspicious emails for you" },
        { id: "c", label: "Its long passwords can't be misused, even if someone steals them" },
        { id: "d", label: "It removes viruses from your computer" },
      ],
      correctChoiceId: "a",
      explanation:
        "People miss look-alike domains, but many password managers won't fill in a password when the domain is different. If your usual autofill doesn't show up, that is a warning sign. It can also fail to show for other reasons, so check through the official way in.",
    },
    {
      id: "q13",
      prompt:
        "You receive a suspicious email at work and haven't opened the link. What should you do to help protect your coworkers?",
      choices: [
        { id: "a", label: "Report it through the company's approved process" },
        { id: "b", label: "You're safe, so just delete it and move on" },
        { id: "c", label: 'Reply to the sender, "I know this is a scam"' },
        { id: "d", label: "Forward the email to everyone you know, to warn them about it" },
      ],
      correctChoiceId: "a",
      explanation:
        "Others at work may have gotten the same email. One report helps the whole team respond. Deleting it quietly doesn't warn anyone, and replying or forwarding it can make things worse.",
    },
    {
      id: "q14",
      prompt:
        'A caller says they are from support and asks, "To confirm it\'s you, please read me the six-digit code we just sent." What do you do?',
      choices: [
        { id: "a", label: "Keep it private. Hang up. Contact official support yourself" },
        { id: "b", label: "They say they're support, so read them the code" },
        { id: "c", label: "Read them only half of the code" },
        { id: "d", label: "Don't read it out loud, but it's fine to type it into an email to them" },
      ],
      correctChoiceId: "a",
      explanation:
        "A sign-in code is a secret that only you should type in. If you share it, someone else can sign in as you or change your password. Don't give it to a caller. Contact the official support yourself.",
    },
    {
      id: "q15",
      prompt: "Your company uses example-corp.example for email. Which warning signs appear in this message?",
      sample: {
        kind: "email",
        email: {
          fromName: "IT Administrator",
          fromAddress: "admin@mailbox-quota.example",
          subject: "Your mailbox is full",
          body: [
            "Your mailbox has reached its limit. In 24 hours, you will stop getting new email.",
            "Sign in at the link below to request more space.",
          ],
          linkLabel: "Add more space",
          linkUrl: "https://mailbox-quota.example/login",
        },
      },
      choices: [
        { id: "a", label: "An outside domain, time pressure, a link to log in" },
        { id: "b", label: "Subject in English, a short message, a blue link" },
        { id: "c", label: "Sent on a weekday, polite wording, no signature" },
        { id: "d", label: "Nothing here looks suspicious" },
      ],
      correctChoiceId: "a",
      explanation:
        "It claims to be your IT team, but the domain is from outside the company. Setting a deadline to rush you and asking you to sign in are classic ways to steal passwords.",
    },
    {
      id: "q16",
      prompt:
        'You opened a link in an email, and the address bar shows a domain starting with "xn--". In the email it looked like a familiar company name. What is true?',
      choices: [
        { id: "a", label: "It may use look-alike letters from another alphabet. Type nothing" },
        { id: "b", label: "It's a sign of a safe, encrypted connection, so go ahead" },
        { id: "c", label: "It's a browser glitch. Reload the page and it will be fixed" },
        { id: "d", label: "The company just uses a server overseas, so it's fine" },
      ],
      correctChoiceId: "a",
      explanation:
        'Some letters in other alphabets look exactly like English ones. A domain with them may show up in the browser starting with "xn--". That alone does not prove it is a scam, but don\'t use the link. Open the site through the official way in.',
    },
    {
      id: "q17",
      prompt: "Which warning sign appears in the displayed email address?",
      sample: {
        kind: "email",
        email: {
          fromName: "Example Bank Customer Support",
          fromAddress: "support@exarnple-bank.example",
          subject: "Please confirm your account details",
          body: [
            "Because of a system update, we are asking customers to confirm their details.",
            "Please sign in below.",
          ],
          linkLabel: "Sign in to confirm",
          linkUrl: "https://www.exarnple-bank.example/login",
        },
      },
      choices: [
        { id: "a", label: 'The domain uses the letters "r" and "n" to imitate "m"' },
        { id: "b", label: "The domain uses the number 1 in place of a lowercase l" },
        { id: "c", label: "The domain adds the word login after the bank's name" },
        { id: "d", label: "The bank's name appears only before the @ sign" },
      ],
      correctChoiceId: "a",
      explanation:
        "The displayed address uses exarnple-bank.example. The letters r and n side by side can look like an m. The link shows the same look-alike domain.",
    },
    {
      id: "q18",
      prompt:
        "On your work computer, you opened an attachment that posed as an invoice, and it may have malware. What do you do first?",
      choices: [
        { id: "a", label: "Disconnect from the network and call the help desk" },
        { id: "b", label: "Delete the file yourself and restart the computer" },
        { id: "c", label: "Keep working, and report it if something odd happens" },
        { id: "d", label: "Forward the file to a coworker to see if it opens for them" },
      ],
      correctChoiceId: "a",
      explanation:
        "Cutting the connection helps stop the damage from spreading. If you delete files or restart, you may erase clues the help desk needs. At work, follow your help desk's instructions.",
    },
    {
      id: "q19",
      prompt: "You typed your personal card number into a fake site. What is the right first step?",
      choices: [
        { id: "a", label: "Call the issuer using the number printed on the back" },
        { id: "b", label: "Call the customer service number written in the email" },
        { id: "c", label: "Wait for your next statement, then call about odd charges" },
        { id: "d", label: "Ask the fake site's contact form to cancel what you typed" },
      ],
      correctChoiceId: "a",
      explanation:
        "Your card issuer can block or replace the card. Use the number on the back of your card, since contact details in the email may lead to the scammer.",
    },
    {
      id: "q20",
      prompt: "After typing your password into a fake site, what is good to keep as a record?",
      choices: [
        { id: "a", label: "The email, the link's web address, and the time you typed it in" },
        { id: "b", label: "A photo of your password on screen, sent to a friend for advice" },
        { id: "c", label: "Nothing. Delete the email right away" },
        { id: "d", label: "A new look at the fake site, after signing in again" },
      ],
      correctChoiceId: "a",
      explanation:
        "The email, the address, and the time are useful clues when you report it or ask for help. Don't send anyone pictures that show your password.",
    },
    {
      id: "q21",
      prompt:
        "From a friend's real email address, you get an email that claims to be from a card company. It has your correct name. What should you do?",
      choices: [
        { id: "a", label: "Check in the card company's app, and warn your friend by phone" },
        { id: "b", label: "It's from your friend's address, so open the link and follow it" },
        { id: "c", label: "Your name is right, so it must be from the real card company" },
        { id: "d", label: "Reply to the email and ask your friend if it's real" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scams can be sent from real accounts that were taken over, and including your name doesn't make an email real. A reply may go to the scammer, so let your friend know another way.",
    },
    {
      id: "q22",
      prompt: "Which of these is the clearest sign that a phishing email may have fooled you?",
      choices: [
        { id: "a", label: "Your usual password stops working" },
        { id: "b", label: "Your bank's official app updated to a new version" },
        { id: "c", label: "You signed in from a bookmark you saved yourself" },
        { id: "d", label: "A package you ordered arrived on time" },
      ],
      correctChoiceId: "a",
      explanation:
        "A password that suddenly stops working can be a sign of account takeover. Check through the official app or a trusted bookmark, and contact the company's support team.",
    },
  ],
};
