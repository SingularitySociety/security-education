import type { Course } from "../../types.ts";

export const englishPayrollTakeoverCourse: Course = {
  id: "en-payroll-takeover",
  title: "Payroll Diversion: When Someone Redirects Your Pay",
  summary:
    "Learn how a fake sign-in page for a payroll or HR site, or an email posing as an employee, gets your direct deposit or personal details changed. Learn how to spot it, how a company's steps protect against it, and who to contact and what to do first if it happens.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Payroll Diversion",
      subtitle: "Payday comes, but your pay doesn't. What happened before",
      narration:
        "In this lesson, you will learn how criminals change where your pay goes, or change the personal details you gave to H R. Direct deposit means your employer sends your pay straight into your bank account. Many employers have a payroll or H R website, often called an employee portal, where you can see your pay stubs and enter your bank account details. If a criminal gets into that site, your next paycheck can go to the criminal's account. We'll look at this as an employee, as someone who works in H R or payroll, and as an individual. Where can you catch it, how can you prevent it, and what should you do if it happens?",
    },
    {
      id: "what-target",
      kind: "points",
      heading: "What can be changed on a payroll or HR site",
      points: [
        "The bank account for your direct deposit",
        "Your home address, phone number, and email",
        "How you sign in, like the phone for your codes",
        "Where notices about changes are sent",
      ],
      narration:
        "The FBI has warned about criminals who steal employees' sign-in details for payroll and H R websites, and then change the direct deposit to an account they control. It isn't only the bank account. If they also change your address and contact details, the way you sign in, or where notices about changes are sent, it gets harder for you to notice.",
    },
    {
      id: "chain",
      kind: "flow",
      heading: "From a fake sign-in page to payday",
      steps: [
        { label: "A fake pay-stub email, or a search ad", detail: "Leads to a fake sign-in page", tone: "danger" },
        {
          label: "Your password and code are used on the real site",
          detail: "Used right away, on the real site",
          tone: "danger",
        },
        { label: "They add their own phone to sign in", detail: "A second way in for them", tone: "danger" },
        {
          label: "They change your bank account and hide the notice",
          detail: "An email rule hides the change",
          tone: "danger",
        },
        { label: "Payday comes, and no pay arrives", detail: "You find out too late", tone: "danger" },
      ],
      narration:
        "Let's see how it works. It often starts with an email that looks like it's from H R, about a pay stub or a bonus. Or with an ad in search results that imitates the real site. The password and one-time code you type into the fake sign-in page can be used on the real site right away, sometimes along with the signed-in session itself. Attacks like this against university staff have been reported. Once inside, the attacker adds their own phone number as a way to sign in, so they can stay, and then changes the bank account for your pay. In those attacks, the notices from the H R system were hidden by email rules. The employee may only find out on payday, when the pay doesn't arrive.",
    },
    {
      id: "lure-email",
      kind: "email",
      email: {
        fromName: "Payroll Team",
        fromAddress: "payroll-notice@payroll-portal-check.example",
        subject: "URGENT: Re-confirm your direct deposit by 5 PM today",
        body: [
          "To all employees,",
          "Due to a payroll system update, we are re-confirming every employee's bank details.",
          "Please sign in using the link below by 5 PM today and confirm your deposit account.",
          "If you don't confirm in time, this month's pay may be delayed.",
        ],
        linkLabel: "Sign in to the payroll portal",
        linkUrl: "https://payroll-portal-check.example/login",
      },
      redFlags: [
        { target: "from", label: "Not the sender your company told you to expect" },
        { target: "subject", label: '"Urgent" and "today" rush you' },
        { target: "body", label: "Worries you that your pay will be late" },
        { target: "link", label: "Has you sign in from a link in the email" },
      ],
      narration:
        "This email arrives, signed by the payroll team. It's a made-up example. It says a system update means everyone must re-confirm their bank details, by five o'clock today. If you don't, your pay may be late. The sender isn't the one your company told you payroll emails come from. It rushes you, worries you, and has you sign in from a link. Even when a message looks real, go to payroll and H R sites the way your company told you to, not through a link in an email. Even one warning sign is enough to stop and check with payroll using a contact you already know.",
    },
    {
      id: "search-ad",
      kind: "url",
      heading: "Search ads can imitate the real site",
      urls: [
        {
          parts: [
            { text: "https://payroll.", isRegisteredDomain: false },
            { text: "examplecorp.example", isRegisteredDomain: true },
            { text: "/login", isRegisteredDomain: false },
          ],
          verdict: "safe",
          note: "The usual address your company gave you",
        },
        {
          parts: [
            { text: "https://", isRegisteredDomain: false },
            { text: "examplecorp", isRegisteredDomain: true },
            { text: "-payroll", isRegisteredDomain: true, isLookalike: true },
            { text: ".example", isRegisteredDomain: true },
            { text: "/login", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The company's name plus a word: a different domain",
        },
      ],
      narration:
        "The FBI has also warned that criminals buy search ads that imitate real businesses, leading to fake sites that look just like the real ones. The first address is the usual one your company gave you. The second adds a word after the company's name, so it's a different domain. The page itself may look exactly like the real one. A domain can help you spot a fake, but it doesn't prove who runs a site. Don't search for your payroll or H R site. Check that the address matches the one your company gave you, save it as a bookmark, and use that bookmark, or the official app.",
    },
    {
      id: "code-call",
      kind: "conversation",
      channel: "phone",
      contactName: "Payroll System Support",
      contactDetail: "Unknown caller",
      messages: [
        { from: "them", text: "This is payroll system support. We see a suspicious sign-in on your account." },
        { from: "them", text: "To secure it, please read me the code we just texted to your phone." },
        { from: "me", text: "I don't share codes. I'll check with my company's help desk." },
      ],
      redFlags: [
        "They call you, and say someone signed in",
        "Asks you to read out a code",
        "Never give a caller your sign-in code",
      ],
      narration:
        "Some criminals call to get the code from you. This caller says they're from payroll system support, that someone signed in to your account, and that you need to read them the code that just arrived. That code is what the attacker needs, right now, to get into your account. Never share your password or sign-in code. Hang up, and contact your company's help desk or H R yourself, using a contact you already know.",
    },
    {
      id: "after-login",
      kind: "code",
      heading: "What an attacker may change once inside",
      language: "Example payroll and email settings",
      lines: [
        { text: "Direct deposit: Example Bank ****4821 → a different bank", mark: "bad" },
        { text: "Sign-in methods: an unknown phone number added", mark: "bad" },
        { text: 'Email rule: from "payroll system" → delete', mark: "bad" },
        { text: "Contact email: changed to an outside address", mark: "bad" },
      ],
      notes: [
        "A new password may leave their sign-in method in place",
        "A change notice that never arrives is a sign too",
        "What can be changed depends on the system",
      ],
      narration:
        "Here are changes an attacker may make once inside. Change the bank account for your direct deposit. Add an unknown phone number as a way to sign in. Create an email rule that deletes messages from the payroll system. Change your contact email to an outside address. That way, notices about the changes may never reach you. And even if you change your password, the attacker may get back in with the sign-in method they added. Some attackers also flood your inbox with junk email, so a real notice gets buried.",
    },
    {
      id: "fake-employee",
      kind: "email",
      email: {
        fromName: "Amanda Lee",
        fromAddress: "amanda.lee.0412@freemail.example",
        subject: "Change to my direct deposit",
        body: [
          "Hi Payroll,",
          "This is Amanda Lee in Sales. I switched banks, so could you change my direct deposit starting with this month's pay?",
          "My new account details are below.",
          "My work laptop is acting up, so I'm using my personal email.",
          "I'm out at meetings all day and can't take calls, so please just reply to this email.",
          "[New bank account details omitted.]",
        ],
      },
      redFlags: [
        { target: "from", label: "A personal email, not a company address" },
        { target: "subject", label: "Asks to change a bank account by email alone" },
        { target: "body", label: "Rushes for this month, and avoids a phone call" },
      ],
      narration:
        "Now an email to someone in H R or payroll. It claims to be from an employee who switched banks, and asks to change where their pay goes, starting this month. The FBI has long warned about criminals who pose as employees and ask H R or payroll to change direct deposit details. This one comes from a personal email address, not a company one. But if the employee's own email account has been hacked, the request can come from their real address. Either way, never change bank details based on an email alone.",
    },
    {
      id: "verify-call",
      kind: "conversation",
      channel: "phone",
      notesKind: "keyPoints",
      contactName: "Amanda Lee (Sales)",
      contactDetail: "Her number in the employee directory",
      messages: [
        { from: "me", text: "Hi Amanda, it's Daniel in payroll. I got an email asking to change your deposit." },
        { from: "them", text: "What? I didn't send that. I haven't changed banks." },
        { from: "me", text: "Then I won't change anything. I'll let our security team know." },
      ],
      redFlags: [
        "Call a number already on file, not one in the email",
        "If they didn't ask, make no change",
        "Report a possible fake or hacked account",
      ],
      narration:
        "Here's how to check. Don't reply to the email to ask. Contact the employee directly, using a number you already have, like the one in the employee directory. If they say they didn't send it, make no change. Someone may be posing as the employee, or their email may have been hacked. Tell your security team, or whoever your company says handles this.",
    },
    {
      id: "company-rules",
      kind: "points",
      heading: "At work: steps for changing bank details",
      points: [
        "Take deposit changes only through set steps, not email",
        "Confirm with the employee using a contact on file",
        "A second person checks before the change is approved",
        "Notify the employee through a verified contact",
        "Protect the portal with phishing-resistant sign-in",
      ],
      narration:
        "At work, a clear process helps protect everyone. Don't accept a direct deposit change by email. Take it only through the steps your company set, and confirm with the employee using a contact already on file. Don't let one person decide alone. A second person checks before the change is approved. Send a notice through a previously verified contact. It may help the employee spot a change they didn't request. And protect sign-in to payroll and H R sites with a method that resists phishing, like a passkey, so a fake page can't simply collect a code. CISA, the federal cybersecurity agency, recommends phishing-resistant sign-in.",
    },
    {
      id: "self-check",
      kind: "points",
      heading: "What you can do as an employee, and on your own",
      points: [
        "Open the portal from a checked bookmark or official app",
        "Never share codes. Deny sign-in prompts you didn't start",
        "On payday, check the deposit and your pay stub",
        "Freelance or gig payouts? Check payout settings too",
      ],
      narration:
        "Here's what each person can do. Open payroll and H R sites from a bookmark you checked against the address your company gave you, or from the official app. Never share your password or sign-in code. If you get a sign-in prompt when you didn't try to sign in, deny it. If you entered your password on a suspicious page, shared a code, or approved a sign-in you didn't start, report it immediately. Don't wait for payday. On payday, check that your pay arrived and matches your pay stub. If you get a notice about a change you didn't make, don't use its link. Open the site the usual way and check. These precautions apply to personal accounts too. Sites where you receive payouts, for freelance work, gig work, or things you sell, can be targeted the same way. Sign in from a bookmark, and check now and then that your payout account hasn't changed.",
    },
    {
      id: "after-damage",
      kind: "flow",
      heading: "Shared information or found an unauthorized change?",
      steps: [
        {
          label: "Tell HR, payroll, and security now. Follow their guidance",
          detail: "Report it right away",
          tone: "normal",
        },
        {
          label: "Employer calls bank or payroll firm now. Wire? ic3.gov now",
          detail: "Ask whether it can be stopped",
          tone: "normal",
        },
        { label: "Own money sent or taken? Call your bank immediately", detail: "Your bank", tone: "normal" },
        { label: "Save evidence. Gig work? Contact platform and payer", detail: "Keep evidence", tone: "safe" },
        { label: "Secure affected accounts. Report at ic3.gov", detail: "Report", tone: "safe" },
      ],
      narration:
        "If you shared sign-in information, approved an unexpected prompt, or found an unauthorized change, act immediately. At work, tell H R, payroll, and your security team. If money was sent from or taken from your own account, call your bank immediately too. Your employer may be able to stop the next deposit. If the pay has already been sent, your employer should immediately contact its bank or payroll provider and ask whether the deposit can be stopped or recalled. It may not come back. If it was sent by wire, the employer should also report it to the FBI at I C three dot gov right away. For your own freelance or gig payouts, contact the platform and the person who paid you right away. Don't delete the change history, sign-in history, or emails. At work, follow your security team's instructions before you remove anything yourself, so they can investigate with the records intact. For your own accounts, use a device you trust to change your password on the official site, sign out of all devices, and remove unknown sign-in methods and email rules. If it isn't reported yet, report it to the FBI at I C three dot gov.",
    },
    {
      id: "personal-info",
      kind: "points",
      heading: "Beyond the bank account: what else was seen",
      points: [
        "Your address or tax details may have been seen",
        "At work, leaders and legal decide on required notices",
        "Change that password anywhere else you used it",
        "SSN exposed? IdentityTheft.gov, and credit bureau freezes",
        "Ignore the message. Contact the organization directly",
      ],
      narration:
        "Payroll and H R sites can also hold your address, tax forms, and Social Security number. At work, depending on what may have been seen, state laws may require the company to notify the people affected. Tell your company's leaders, so they can decide with legal counsel. If you used the same password elsewhere, change it there too, from a device you trust. If your Social Security number may have been exposed, go to Identity Theft dot gov for a recovery plan, and consider a free credit freeze with the three credit bureaus. Criminals may also use the details they saw to make calls or send emails that seem real. Don't respond. Contact the organization yourself.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Use the right way in. Never share codes. Check changes another way",
      narration:
        "Let's review. Open payroll and H R sites from a bookmark you checked or the official app, not from email links or search ads. Never share your password or sign-in code. At work, don't accept a direct deposit change by email alone. Confirm with the employee another way, have a second person review the request before approval, and notify the employee through a verified contact. If you shared information or noticed a change you didn't make, tell H R, payroll, and your security team right away, and report it. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        'An email signed "Payroll Team" says, "Due to a system update, use the link below to re-confirm your direct deposit by 5 PM today." What do you do?',
      choices: [
        { id: "a", label: "Skip the link. Use the usual portal or a known contact" },
        { id: "b", label: "Sign in from the link quickly, so your pay isn't late" },
        { id: "c", label: "Reply to the email and ask whether it's real" },
        { id: "d", label: "Forward it to a coworker to try the link first" },
      ],
      correctChoiceId: "a",
      explanation:
        "Rushing you to sign in from a link is how fake sign-in pages work. Open the site the way your company told you, or check with payroll using a contact you know.",
    },
    {
      id: "q2",
      prompt:
        'You didn\'t try to sign in, but your phone shows a payroll site prompt: "Approve this sign-in?" What do you do?',
      choices: [
        { id: "a", label: "Deny it, and report it to your company or the provider" },
        { id: "b", label: "Approve it, just to make the prompt stop" },
        { id: "c", label: "Approve it if it keeps coming back" },
        { id: "d", label: "Ask a family member to approve it for you" },
      ],
      correctChoiceId: "a",
      explanation: "A sign-in prompt you didn't start means someone may be using your password. Deny it and report it.",
    },
    {
      id: "q3",
      prompt:
        "Your company says its payroll site is https://payroll.examplecorp.example/. Which address is on that site?",
      choices: [
        { id: "a", label: "https://payroll.examplecorp.example/login" },
        { id: "b", label: "https://examplecorp-payroll.example/login" },
        { id: "c", label: "https://payroll.examplecorp.example.login-check.example/" },
        { id: "d", label: "https://payroll-examplecorp.example/login" },
      ],
      correctChoiceId: "a",
      explanation:
        "Only https://payroll.examplecorp.example/login is on payroll.examplecorp.example. The others contain the company's name, but are different domains.",
    },
    {
      id: "q4",
      prompt:
        'A caller says, "This is payroll system support. Someone signed in to your account. Read me the code we just texted you." What do you do?',
      choices: [
        { id: "a", label: "Hang up, call your help desk" },
        { id: "b", label: "Read it, since it's support calling" },
        { id: "c", label: "Hang up, call a support number you found by searching, and give the code there" },
        { id: "d", label: "Email the code if they ask for it" },
      ],
      correctChoiceId: "a",
      explanation:
        "The code is what the attacker needs to sign in right now. Never share your password or sign-in code. Contact your company yourself, using a contact you know.",
    },
    {
      id: "q5",
      prompt: "What can happen if you type your password and a code into a fake sign-in page?",
      choices: [
        { id: "a", label: "The attacker may use them on the real site right away" },
        { id: "b", label: "Nothing, since the code protects you" },
        { id: "c", label: "Your password automatically becomes a stronger one" },
        { id: "d", label: "Nothing, since fake pages can't save what you type" },
      ],
      correctChoiceId: "a",
      explanation:
        "What you type into a fake page can be used on the real site on the spot. Report it immediately, even if nothing has changed yet.",
    },
    {
      id: "q6",
      prompt: "After getting into a payroll site, why might an attacker add an email rule that deletes payroll emails?",
      choices: [
        { id: "a", label: "To hide notices about the change" },
        { id: "b", label: "To free up space in your mailbox" },
        { id: "c", label: "To get your pay stubs to you faster" },
        { id: "d", label: "To protect you from junk email" },
      ],
      correctChoiceId: "a",
      explanation:
        "Hiding the change notice means you may not notice until payday. An email rule you didn't make is a sign of a takeover.",
    },
    {
      id: "q7",
      prompt: "Why can an attacker sometimes get back into a payroll site even after you change your password?",
      choices: [
        { id: "a", label: "A sign-in method they added may still be there" },
        { id: "b", label: "Passwords switch back to the old one the next day" },
        { id: "c", label: "New passwords are always sent to the attacker" },
        { id: "d", label: "Payroll sites don't use passwords" },
      ],
      correctChoiceId: "a",
      explanation:
        "Attackers may add their own phone number as a way to sign in. At work, have your security team check and remove unfamiliar sign-in methods.",
    },
    {
      id: "q8",
      prompt: "Hundreds of unexpected messages appear in your work inbox. What is a sensible response?",
      choices: [
        { id: "a", label: "Alert security and review recent account activity" },
        { id: "b", label: "Delete everything without checking" },
        { id: "c", label: "Reply to each sender asking them to stop" },
        { id: "d", label: "Disable all future notifications" },
      ],
      correctChoiceId: "a",
      explanation: "A sudden flood can conceal important information. Preserve the messages and report the incident.",
    },
    {
      id: "q9",
      prompt:
        "An email claiming to be from an employee asks for a direct deposit change. The sender says they can't take calls. What do you do?",
      choices: [
        { id: "a", label: "Check with the employee using a contact on file" },
        { id: "b", label: "Change it, since the employee's name is right" },
        { id: "c", label: "Reply and ask whether it's really them" },
        { id: "d", label: "Change it without telling your manager, since it's just this month" },
      ],
      correctChoiceId: "a",
      explanation:
        "Criminals pose as employees to change where pay goes. A reply may reach the impersonator. Use a previously verified contact.",
    },
    {
      id: "q10",
      prompt: "Why might a fraudulent request come from an employee's usual work address?",
      choices: [
        { id: "a", label: "Someone else may have gained access" },
        { id: "b", label: "Company email automatically approves banking changes" },
        { id: "c", label: "An internal address makes impersonation impossible" },
        { id: "d", label: "Only personal addresses can receive replies" },
      ],
      correctChoiceId: "a",
      explanation: "A genuine mailbox can be misused by someone who has taken it over.",
    },
    {
      id: "q11",
      prompt: "Why have two staff members review a proposed deposit change?",
      choices: [
        { id: "a", label: "One may catch a mistake the other missed" },
        { id: "b", label: "It guarantees the next paycheck will arrive" },
        { id: "c", label: "It removes the need to keep records" },
        { id: "d", label: "It makes every request legitimate" },
      ],
      correctChoiceId: "a",
      explanation: "A second reviewer can catch a mistake or a fraudulent request before approval.",
    },
    {
      id: "q12",
      prompt: "Why does it help to notify an employee after their bank details are changed?",
      choices: [
        { id: "a", label: "If they didn't ask for it, they can spot it" },
        { id: "b", label: "A notice makes the deposit go through faster" },
        { id: "c", label: "A notice replaces checking with the employee first" },
        { id: "d", label: "A notice blocks the attacker's emails automatically" },
      ],
      correctChoiceId: "a",
      explanation:
        "The employee can notice a change they didn't ask for. But notices can be hidden, so checking with the employee before the change still matters.",
    },
    {
      id: "q13",
      prompt: "Which way of signing in to payroll and HR sites is hardest for a fake sign-in page to steal?",
      choices: [
        { id: "a", label: "A passkey" },
        { id: "b", label: "A short password that's easy to remember" },
        { id: "c", label: "The same password you use on other sites" },
        { id: "d", label: "Codes you share with a coworker" },
      ],
      correctChoiceId: "a",
      explanation:
        "A passkey is tied to the real site, so a fake page can't simply collect it. A password alone, or a reused one, is easier to steal.",
    },
    {
      id: "q14",
      prompt: "As an employee, which payday habit helps you notice payroll diversion?",
      choices: [
        { id: "a", label: "Check that your pay arrived and matches your pay stub" },
        { id: "b", label: "Tell a coworker your portal password" },
        { id: "c", label: "Open your pay stub from a link in an email" },
        { id: "d", label: "Set payroll notices to delete automatically" },
      ],
      correctChoiceId: "a",
      explanation:
        "Missing pay, or pay that doesn't match your stub, is often how people notice. If something's off, tell HR or payroll right away.",
    },
    {
      id: "q15",
      prompt: "You find that the bank account for your pay was changed without your permission. What do you do first?",
      choices: [
        { id: "a", label: "Tell HR, payroll, and your security team now" },
        { id: "b", label: "Change it back yourself and tell no one" },
        { id: "c", label: "Call the attacker's bank yourself and demand the money back" },
        { id: "d", label: "Wait until the next payday to see what happens" },
      ],
      correctChoiceId: "a",
      explanation:
        "Prompt reporting may prevent another deposit from going to the wrong account. If your own bank account was also affected, call your bank immediately.",
    },
    {
      id: "q16",
      prompt: "An employee's pay went to an attacker's account. What is true about contacting the bank?",
      choices: [
        { id: "a", label: "The employer asks its bank to try to recall it" },
        { id: "b", label: "Calling the bank always gets all of the money back" },
        { id: "c", label: "Wait about a month before calling the bank" },
        { id: "d", label: 'Hire a "refund agent" you found by searching online' },
      ],
      correctChoiceId: "a",
      explanation:
        "The employer that sent the pay contacts its bank or payroll provider right away. The money may not come back, so the sooner the better. Don't pay anyone who promises to recover it.",
    },
    {
      id: "q17",
      prompt: "After you find that your bank details were changed, what should you keep?",
      choices: [
        { id: "a", label: "The change history, sign-in history, and emails" },
        { id: "b", label: "Nothing. Delete it all and move on" },
        { id: "c", label: "Only the code you gave the attacker" },
        { id: "d", label: "A note of your new password, shared with your whole team" },
      ],
      correctChoiceId: "a",
      explanation:
        "The change history, sign-in history, and emails help your company, the bank, and investigators. Don't delete them.",
    },
    {
      id: "q18",
      prompt: "Where can you report payroll diversion to the FBI?",
      choices: [
        { id: "a", label: "ic3.gov" },
        { id: "b", label: "The help line in the fake email" },
        { id: "c", label: 'The "support" number that called you' },
        { id: "d", label: "The help line in the top search ad" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FBI's Internet Crime Complaint Center is at ic3.gov. Don't use contacts given in the fake email or call.",
    },
    {
      id: "q19",
      prompt:
        "Someone got into your company's HR site. Employees' addresses and tax forms may have been seen. What should the company do?",
      choices: [
        { id: "a", label: "Tell leaders, who decide with legal counsel on notices" },
        { id: "b", label: "Tell no one, since it isn't clear anything was seen" },
        { id: "c", label: "Delete the logs and act as if nothing was seen" },
        { id: "d", label: "Email everyone's records again to confirm them" },
      ],
      correctChoiceId: "a",
      explanation:
        "Depending on what was exposed, state laws may require notifying the people affected. Leaders should decide with legal counsel.",
    },
    {
      id: "q20",
      prompt: "You get paid for freelance work through a website that has your bank account. How can you protect it?",
      choices: [
        { id: "a", label: "Check where the platform is set to send your pay" },
        { id: "b", label: "Only employees are targeted, so do nothing" },
        { id: "c", label: "Review only the color and logo on the home page" },
        { id: "d", label: "Assume a successful sign-in means nothing changed" },
      ],
      correctChoiceId: "a",
      explanation:
        "Sites that hold your payout account are targeted too. Sign in from a bookmark, and check now and then that your payout account hasn't changed.",
    },
  ],
};
