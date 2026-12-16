import type { Course } from "../../types.ts";

export const englishConsentPhishingCourse: Course = {
  id: "en-consent-phishing",
  title: "When a Scam App Gets Access to Your Account (Consent Phishing)",
  summary:
    'Follow a fictional example of a scam that uses a file share or an event invitation to get you to click "Allow" on an app permission screen, right after a real sign-in page. Learn how to read a permission screen, the signs that you may have allowed a bad app, how companies can control app permissions, and how to remove access and check your account if you already clicked "Allow."',
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Account Access Without Your Password",
      subtitle: "A real sign-in page can lead to a dangerous request",
      narration:
        "In this lesson, you will learn about a scam that can let someone use your account without stealing your password. Your account is your own way into services like email and online file storage. This scam starts with a link in an email or a messaging app. The sign-in page you see may be completely real. The scammer is not after your password. They want you to click the Allow button that comes after it. Once you click it, someone else may be able to read your email and your files. This is sometimes called consent phishing. You will learn three things. How the scam works. How to read the permission screen, and the signs that something is wrong. And what to do if you already clicked Allow.",
    },
    {
      id: "where-it-arrives",
      kind: "flow",
      heading: "How it reaches you (a fictional example)",
      steps: [
        {
          label: 'An email: "A file was shared with you. Today only"',
          detail: "Arrives on her computer",
          tone: "danger",
        },
        {
          label: "She opens the link and signs in on the real page",
          detail: "Password and a code sent to her phone",
          tone: "normal",
        },
        {
          label: 'She clicks "Allow" without reading',
          detail: "An unknown app asked for her email and files",
          tone: "danger",
        },
        { label: "The file never opens", detail: "It seems like nothing happened", tone: "normal" },
        {
          label: "Days later, a client calls about odd emails",
          detail: '"I got a strange email from you"',
          tone: "danger",
        },
      ],
      narration:
        "First, let's see how it reaches you, with a fictional example. Karen is reading her work email on her computer. A message says a file has been shared with her. It's a contract, and it can only be viewed today. Karen opens the link in a hurry. The sign-in page for the service she always uses appears. This page is real. She types her password, and the code sent to her phone. That code is a number used to check that it's really you. Next, a screen says that an app wants access to her email and her files. Karen clicks Allow without reading it. But the file never opens. It seems like nothing happened. A few days later, a client calls her. I got a strange email from you, he says. Someone had been reading and using Karen's email without her knowing. Besides email, these links can also come straight to you in a messaging app.",
    },
    {
      id: "what-is-stolen",
      kind: "points",
      heading: "You hand over permission, not your password",
      points: [
        "A connected app works with your email or files for you",
        'Clicking "Allow" gives that app a pass to your account',
        "The screen is real, even when a scammer made the app",
        "The app can read, send, and open what you allowed",
      ],
      narration:
        "Let's start with what an app permission means. Here, an app means a separate tool that you connect to your email or file service. For example, a calendar app, or an app that organizes documents. When you connect one, a screen asks, do you want to allow access? If you click Allow, the app gets something like a pass, so it can act on your behalf. But a scammer can make an app too. Then the very same permission screen appears, shown by the real service. In September twenty twenty-six, the FBI warned about this scam. It said that once you allow the app, the criminals can read and send email as you, and open your files, within the access you allowed.",
    },
    {
      id: "lure-chat",
      kind: "conversation",
      channel: "chat",
      contactName: "Example Forum event team",
      contactDetail: "An account that has never contacted you before",
      messages: [
        { from: "them", text: "We'd like to invite you to speak at our forum next month." },
        { from: "them", text: "The details are in a shared folder. Please open the link below." },
        { from: "me", text: "It's asking me to allow an app to access my account." },
        { from: "them", text: 'That just confirms who you are. Please click "Allow."' },
      ],
      redFlags: [
        "A first contact reaches you directly in a messaging app",
        "Asks you to allow an app just to view a document",
        '"Just confirms who you are" pushes you to click',
      ],
      narration:
        "The FBI's warning describes criminals who pretend to be government officials, reporters, or other well-known people, and message their targets directly in a messaging app. They use an invitation or a shared file as an excuse to send a link. The link opens a screen that asks you to allow an app to access your account. The sender says, that just confirms who you are, please click Allow. But you only wanted to view a document. Being asked to allow an app for that is the strange part.",
    },
    {
      id: "chain",
      kind: "flow",
      heading: 'What happens when you click "Allow"',
      steps: [
        { label: "You open the link", detail: "An invitation, a shared file, an ID check", tone: "normal" },
        { label: "You sign in on the real page yourself", detail: "Your password and your code", tone: "normal" },
        { label: "An unknown app asks for your email and files", detail: "The permission screen", tone: "danger" },
        {
          label: 'You click "Allow," and the scammer\'s app gets a pass',
          detail: "Access is handed over",
          tone: "danger",
        },
        { label: "The app may keep access after a password change", detail: "Email, files, contacts", tone: "danger" },
      ],
      narration:
        "Let's look at the steps. You open the link, and the real sign-in page of your usual service appears. You type your password and your code, and sign in yourself. Then a screen appears where an unknown app asks for access to your email or files. If you click Allow, the scammer's app gets a pass to your account. Without knowing your password or your code, they can read your email, send email, and open your files, within what you allowed.",
    },
    {
      id: "why-hard",
      kind: "points",
      heading: "Why it's hard to notice",
      points: [
        "The sign-in page is on the real company's domain",
        "You signed in and passed the extra check yourself",
        "Changing your password may not remove the app",
        "We see these screens so often that we click without reading",
      ],
      narration:
        "This scam gets around the usual ways to spot a fake. In this example, the sign-in page is genuine, and its web address matches the service you normally use. That still tells you nothing about whether you should trust the app. Many accounts use a second check besides your password, like a code sent to your phone. This is called multi-factor authentication. But in this scam, you sign in yourself and type the code yourself. So that second check doesn't stop it. The FBI warns that changing your password alone may leave the app with access. Remove its permission in your account's security settings. And because we see connection screens so often, many of us click Allow without reading. That habit is part of what scammers count on.",
    },
    {
      id: "consent-screen",
      kind: "code",
      heading: "What to read on a permission screen",
      language: "Permission screen (example)",
      lines: [
        { text: '"Docs Viewer Secure" wants to access your account' },
        { text: "Publisher: Unverified", mark: "bad" },
        { text: "- Read and send your email", mark: "bad" },
        { text: "- See all your files", mark: "bad" },
        { text: "- See your contacts", mark: "bad" },
        { text: "- Keep access when you are not using the app", mark: "bad" },
        { text: "[Cancel]   [Allow]" },
      ],
      notes: [
        "Did you choose this app yourself?",
        "Names and icons can copy well-known apps",
        "Is it asking for too much for what you want to do?",
        "Unsure? Cancel without granting new access",
        "Each service shows this screen in its own way",
      ],
      narration:
        "Here is what to read on a permission screen. First, is this an app you chose to use yourself? An app's name and icon can be made to look like a well-known one, so they don't prove it's real. Some services also show that the publisher is unverified. Next, look at what it wants. Read and send your email. See all your files. See your contacts. Keep access even when you are not using it. Asking for much more than it needs is a reason to say no. If you're unsure, choose Cancel. That avoids granting the new permissions requested on this screen.",
    },
    {
      id: "share-email",
      kind: "email",
      email: {
        fromName: "File Share Notice",
        fromAddress: "notice@doc-share-center.example",
        subject: "Shared with you: 2027 contract documents (view by today)",
        body: [
          "Laura Hill at Example Trading shared files with you.",
          "To view them, sign in and allow the viewer app to access your account.",
          "The files will be deleted after today.",
        ],
        linkLabel: "Open the files",
        linkUrl: "https://doc-share-center.example/open?file=contract2027",
      },
      redFlags: [
        { target: "from", label: "An unknown sender, not the person who shared it" },
        { target: "subject", label: '"By today" rushes you' },
        { target: "body", label: "Says you must allow an app to view the files" },
        { target: "link", label: "The real target is the permission screen it leads to" },
      ],
      narration:
        "It can also come by email. A notice says a business contact shared contract documents with you, and you can only view them today. The email says that to view them, you need to sign in, and allow a viewer app to access your account. If a link from an unknown sender asks you to allow an unknown app just to see a file, be suspicious. The deadline is there to rush you to the permission screen. If you were expecting a file, don't use this link. Ask the person through a contact you already know, or look for the shared file in the service you normally use.",
    },
    {
      id: "domains",
      kind: "url",
      heading: "A real sign-in page doesn't make it safe",
      urls: [
        {
          parts: [
            { text: "https://", isRegisteredDomain: false },
            { text: "doc-share-center.example", isRegisteredDomain: true },
            { text: "/open?file=contract2027", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The link you got: an unknown sharing site",
        },
        {
          parts: [
            { text: "https://", isRegisteredDomain: false },
            { text: "login.", isRegisteredDomain: false },
            { text: "example-cloud.example", isRegisteredDomain: true },
            { text: "/authorize", isRegisteredDomain: false },
          ],
          verdict: "safe",
          note: "Official sign-in page. Check the app requesting access",
        },
      ],
      narration:
        "Let's look at these two web addresses. A domain is a name used to reach a site. It can help you spot a fake, but it can't prove who runs the site. The first address is the unfamiliar link in the message. In this example, it leads to the second address, the real sign-in page of your usual service. The sign-in page is genuine. The app asking for permission may still be dangerous. Check which app wants access and what it wants to do.",
    },
    {
      id: "variant",
      kind: "points",
      heading: "Similar tricks: a code or an address to hand over",
      points: [
        "You're told to type someone's code into a real sign-in page",
        "You're told to copy the address shown after you sign in",
        "Either trick can give someone access to your account",
        "Reject strangers' sign-in codes. Keep sign-in links private",
      ],
      narration:
        "There are similar tricks. In one, someone gives you a code, and asks you to type it into a real sign-in page of a well-known company. That can link your account to their device, without them ever knowing your password or your one-time code. In another, after you sign in on a real page, they ask you to copy the web address that appears, and send it to them or paste it somewhere. Either trick can give someone access to your account. Don't enter a sign-in code someone sends you in an unexpected message. Never send anyone a code or web address from your sign-in process.",
    },
    {
      id: "protect",
      kind: "points",
      heading: "Habits that protect you",
      points: [
        "Don't approve an app from a stranger's link",
        "Check the sender through a contact you already know",
        "Allow only apps you looked for and trust",
        "Review your connected apps from time to time",
        "At work, don't allow apps your company hasn't approved",
      ],
      narration:
        "Here are habits that protect you. If a link from someone you don't know leads to a screen asking you to allow an app, stop. Check whether an invitation or interview request is real through a contact you already know, like the organization's official contact information, not the message you received. Connect only apps that you looked for and chose yourself, and that you trust. From time to time, review the connected apps in your account settings. Remove apps you no longer use. If an app looks suspicious, follow the recovery steps coming up. At work, don't allow apps that your company hasn't approved.",
    },
    {
      id: "company",
      kind: "points",
      heading: "At work, manage app permissions",
      points: [
        "Limit which apps employees can approve on their own",
        "Other apps go through review and admin approval",
        "Regularly review apps that already have access",
        "Watch for unfamiliar apps and very broad permissions",
      ],
      narration:
        "At work, don't rely only on each person being careful. Manage the permissions themselves. If your services have a setting for it, limit which apps and which permissions employees can approve on their own. For other apps, employees can request access, and an administrator decides whether to approve or deny the request. Where a service has no such setting, use a list of approved apps and clear rules. In its guidance for securing certain government cloud accounts, CISA, the federal cybersecurity agency, recommends restricting which apps users can approve and setting up an administrator review process. Also, regularly list the apps that already have access and what they can do, and watch for new permissions to unfamiliar apps, or permissions that are very broad.",
    },
    {
      id: "signs",
      kind: "points",
      heading: "Signs an app may be misusing your account",
      points: [
        "You allowed an app to see a file, but it never opened",
        'An alert says "A new app has access to your account"',
        "Replies arrive to emails you never sent",
        "Friends or clients say they got strange email from you",
        "Your connected apps list has an app you don't know",
      ],
      narration:
        "Here are signs that you may have allowed a bad app. You allowed an app so you could see a file, but the file never opened, or it was empty. Some services send an alert that says a new app now has access to your account. Replies arrive to emails you never sent. Friends or clients tell you they got a strange email from you. Your list of connected apps includes one you don't recognize. If you notice even one of these, check your account right away.",
    },
    {
      id: "check",
      kind: "code",
      heading: "Where to check if you may have clicked",
      language: "Account settings (example)",
      lines: [
        { text: "Connected apps: apps you don't know, and their access", mark: "good" },
        { text: "Sent and Trash: email you didn't send", mark: "good" },
        { text: "Forwarding and filters: rules you didn't make", mark: "good" },
        { text: "File sharing: shares with strangers or open links", mark: "good" },
        { text: "Security alerts and activity: access by apps", mark: "good" },
      ],
      notes: [
        "Screen names and places differ by service",
        "Suspicious app? Revoke now. Record rules before undoing",
        "At work, tell your security team before you change things",
      ],
      narration:
        "If you think you may have clicked Allow, act right away. At work, contact your security team first. For a personal account, start with the list of connected apps in your account settings. Look for apps you don't recognize, and what they can access. If an app looks suspicious, revoke its access immediately. Take a private screenshot first only if you can do it without delaying revocation. Next, look in Sent and Trash for emails you didn't send. Depending on the access, someone may have set up forwarding, which sends your incoming email somewhere else automatically, or a filter that moves messages out of sight. Check whether your files are shared with strangers, or with anyone who has the link. Also look at security alerts, and your recent sign-in and activity history. Keep the original messages and security alerts. Record unauthorized rules and sharing settings before you undo them.",
    },
    {
      id: "after",
      kind: "flow",
      heading: 'If you clicked "Allow"',
      steps: [
        { label: "At work, tell your security team right away", detail: "Admins can cut off the app", tone: "normal" },
        {
          label: "Revoke access now. Need help? Contact the provider",
          detail: "Open your account yourself. Screenshot the list",
          tone: "safe",
        },
        {
          label: "On a trusted device, change password. Sign out all",
          detail: "Check your recovery phone and email",
          tone: "safe",
        },
        {
          label: "Record, then undo bad forwarding, filters and shares",
          detail: "Screenshot first, then remove",
          tone: "safe",
        },
        {
          label: "Warn your contacts by phone, not by email",
          detail: "Fake email may have gone out in your name",
          tone: "safe",
        },
      ],
      narration:
        "Here is what to do if you clicked Allow. At work, tell your security team right away, and follow their instructions. Administrators can cut off the app's access and sign-ins, following company procedures. For a personal account, use a trusted device to open the official app or a bookmark you trust. Find the connected apps in your account settings. If you can do it immediately, take a private screenshot of the suspicious app and its permissions. Revoke its access right away. Don't delay revoking access to collect evidence. If you can't revoke it, contact the account provider through its official help page. Changing your password alone may not cut off the app. Next, change your password, sign out of all devices, and check that the recovery phone number and email address are yours. Keep suspicious messages, including messages in Sent and Trash. Take screenshots of unauthorized forwarding rules, filters, and file sharing settings. Then undo those changes. Some access may continue for a while, so check your account activity and contact the provider if anything looks wrong. Revoking access can't undo emails that were already read or files that were already copied. Fake emails may have been sent in your name, so warn your friends and clients another way, like a phone call.",
    },
    {
      id: "contacts",
      kind: "points",
      heading: "Where to report and get help",
      points: [
        "At work, alert security and follow the response process",
        "Paid? Call your bank, card issuer, or payment provider",
        "Report the scam to the FBI at ic3.gov",
        "Personal info exposed? Go to IdentityTheft.gov",
        "Also report it at ReportFraud.ftc.gov",
      ],
      narration:
        "Here is where to report and get help. At work, alert your security team and follow your organization's response process. If personal information may have been exposed, your organization's security, privacy, and legal teams can determine what notifications are required under applicable laws and contracts. If money was sent or taken, contact your bank, card issuer, or payment provider immediately through a trusted number. Ask whether the transaction can be stopped or reversed. You can report the scam to the FBI at I C three dot gov. If your personal information was exposed, Identity Theft dot gov has steps to protect yourself. And you can report it to the FTC at Report Fraud dot F T C dot gov.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Read before you allow access. Check unfamiliar apps",
      narration:
        "Let's review. In consent phishing, a scammer tricks you into giving an app permission to use your account. What the app can do depends on what you approved. Even when the sign-in page is real, read who you are allowing, and what you are allowing them to do. If viewing a document requires allowing an app, don't click, and check the sender another way. Even one warning sign, like a file that never opens or an unexpected email sent in your name, is enough to check. If you clicked, don't just change your password. Revoke the app's access, keep the evidence, check forwarding and sharing, and warn people. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "In this scam, what does the scammer actually get?",
      choices: [
        { id: "a", label: "A pass to use your account, from the permission you gave" },
        { id: "b", label: "The password you typed in on the real sign-in page, which they copy" },
        { id: "c", label: "Your phone itself" },
        { id: "d", label: "Your bank debit card" },
      ],
      correctChoiceId: "a",
      explanation:
        "The app receives permission to act on your behalf, limited to the access you approved. The scammer doesn't need your password.",
    },
    {
      id: "q2",
      prompt: "Which action could an app perform if you granted it permission to read your email?",
      choices: [
        { id: "a", label: "See the contents of messages in your inbox" },
        { id: "b", label: "Change which phone carrier your number uses" },
        { id: "c", label: "Reset the PIN on your bank debit card" },
        { id: "d", label: "Turn off the battery saver on your phone" },
      ],
      correctChoiceId: "a",
      explanation:
        "Permission to read email can expose private conversations. Other actions, such as sending messages, may require separate permission.",
    },
    {
      id: "q3",
      prompt: "Why doesn't a second sign-in check, like a code sent to your phone, stop this scam?",
      choices: [
        { id: "a", label: "You sign in and pass the check yourself, then click Allow" },
        { id: "b", label: "The code is sent to the scammer automatically" },
        { id: "c", label: "That kind of check doesn't work on email accounts" },
        { id: "d", label: "Opening the permission screen turns off the sign-in check for good" },
      ],
      correctChoiceId: "a",
      explanation:
        "The extra check confirms your identity. It doesn't decide whether the requested access is appropriate.",
    },
    {
      id: "q4",
      prompt: "You allowed an unknown app, then changed your password. What else must you do?",
      choices: [
        { id: "a", label: "Revoke the permission you granted" },
        { id: "b", label: "Nothing, since the password is now changed" },
        { id: "c", label: "Clear your browser history and cookies on every device you own" },
        { id: "d", label: "Message the app and ask it to stop" },
      ],
      correctChoiceId: "a",
      explanation:
        "A password change may leave previously granted permissions in effect. Revoke the suspicious grant directly.",
    },
    {
      id: "q5",
      prompt:
        "An event organizer says an app only confirms your identity. The screen also asks to see your contacts. What is misleading?",
      choices: [
        { id: "a", label: "The access requested goes beyond an identity check" },
        { id: "b", label: "Event organizers must always contact speakers by mail" },
        { id: "c", label: "Invitations cannot be delivered through messaging apps" },
        { id: "d", label: "Official events never require an identity check" },
      ],
      correctChoiceId: "a",
      explanation: "The sender described an identity check, but the requested access also covers the people you know.",
    },
    {
      id: "q6",
      prompt:
        "A link took you to a sign-in page on the real domain of your usual service. What is the right way to think?",
      choices: [
        { id: "a", label: "Check which app wants access and what it wants to do" },
        { id: "b", label: "The domain is real, so anything you click after that is safe" },
        { id: "c", label: "On a real domain, any app shown is an official app" },
        { id: "d", label: "On a real domain, you can skip the code you're sent" },
      ],
      correctChoiceId: "a",
      explanation:
        "In this scam, the sign-in and permission screens really belong to the service. What matters is whether you are giving access to an app you don't know.",
    },
    {
      id: "q7",
      prompt: "On a permission screen, which of these is a reason to say no?",
      choices: [
        { id: "a", label: "Just to view a file, it wants to send email and see all files" },
        { id: "b", label: "An app you chose asks only for what it needs" },
        { id: "c", label: "The text on the screen is easy to read" },
        { id: "d", label: "The logo of a service you use is shown" },
      ],
      correctChoiceId: "a",
      explanation: "An app should request only the access necessary for the task you chose.",
    },
    {
      id: "q8",
      prompt: "A permission screen shows an app with a name and icon like a well-known service. What is true?",
      choices: [
        { id: "a", label: "Names and icons can be copied, so they prove nothing" },
        { id: "b", label: "It has a famous name, so it's real" },
        { id: "c", label: "If the icon looks sharp, clear, and colorful, it must be real" },
        { id: "d", label: "If the name is spelled right, it's real" },
      ],
      correctChoiceId: "a",
      explanation:
        "A scammer can imitate a familiar app's appearance. A recognizable name or icon does not establish its identity.",
    },
    {
      id: "q9",
      prompt: "You're not sure about a permission screen. What is the safest thing to do?",
      choices: [
        { id: "a", label: 'Click "Cancel" and check the sender and app another way' },
        { id: "b", label: "Allow it for now, since you can always remove it later on" },
        { id: "c", label: "Leave the screen open and walk away" },
        { id: "d", label: "Read part of the list, then allow it" },
      ],
      correctChoiceId: "a",
      explanation:
        "Canceling avoids granting the new permissions requested on that screen. It doesn't reverse any earlier approval.",
    },
    {
      id: "q10",
      prompt:
        "A file-sharing notice says the documents will disappear tonight. Why might a scammer include that deadline?",
      choices: [
        { id: "a", label: "To pressure you into acting before you think" },
        { id: "b", label: "To guarantee that the documents are confidential" },
        { id: "c", label: "To demonstrate that the sender owns the files" },
        { id: "d", label: "To make the account provider verify the recipient" },
      ],
      correctChoiceId: "a",
      explanation: "Artificial urgency can rush people past important security decisions.",
    },
    {
      id: "q11",
      prompt: 'Someone asks, "Copy the web address that appears after you sign in, and paste it here." What do you do?',
      choices: [
        { id: "a", label: "Never share it, even though it isn't a password" },
        { id: "b", label: "It isn't a password, so pasting it is perfectly fine" },
        { id: "c", label: "It's fine if the person asking is polite and patient" },
        { id: "d", label: "Pasting just part of the address is fine" },
      ],
      correctChoiceId: "a",
      explanation:
        "An address or code that appears while you sign in can act as a key to your account. Handing it over can let someone use your account.",
    },
    {
      id: "q12",
      prompt: "Where can you review which outside services have permission to use your personal account?",
      choices: [
        { id: "a", label: "The connected apps section of your account settings" },
        { id: "b", label: "Your browser's list of downloaded files" },
        { id: "c", label: "Your phone's display preferences" },
        { id: "d", label: "Your account's email signature editor" },
      ],
      correctChoiceId: "a",
      explanation:
        "Account settings commonly include a list of connected apps and their permissions. The name varies by service.",
    },
    {
      id: "q13",
      prompt: "Which company practice helps prevent this scam?",
      choices: [
        { id: "a", label: "Limit what employees can approve. Admins review the rest" },
        { id: "b", label: "Let employees allow any app they want" },
        { id: "c", label: "Never review apps that already have access" },
        { id: "d", label: "Set rules for password length, and skip app controls altogether" },
      ],
      correctChoiceId: "a",
      explanation:
        "Don't rely only on each person. Limit approvals in settings, have administrators review other apps, and regularly review apps that already have access.",
    },
    {
      id: "q14",
      prompt: "You realize you clicked Allow for an unknown app on your work account. What do you do first?",
      choices: [
        { id: "a", label: "Tell your security team right away and follow their lead" },
        { id: "b", label: "Say nothing and wait to see what happens" },
        { id: "c", label: "Delete all your sent email to clean things up" },
        { id: "d", label: "Stop using the account and don't tell anyone" },
      ],
      correctChoiceId: "a",
      explanation:
        "Report it immediately through your company's incident process. Administrators may need to act across multiple accounts.",
    },
    {
      id: "q15",
      prompt: "Where might you find evidence of unauthorized activity after this scam?",
      choices: [
        { id: "a", label: "Sent mail, forwarding and filter rules, and file sharing" },
        { id: "b", label: "The brightness and volume settings on your phone's screen" },
        { id: "c", label: "The order of your browser bookmarks" },
        { id: "d", label: "Your computer's wallpaper" },
      ],
      correctChoiceId: "a",
      explanation:
        "Check Sent mail for messages you didn't send, and look for unauthorized forwarding, filters, and file sharing.",
    },
    {
      id: "q16",
      prompt: "What damage may remain even after you secure your account?",
      choices: [
        { id: "a", label: "Email that was already read, or files already copied" },
        { id: "b", label: "None, since securing it erases what they saw" },
        { id: "c", label: "Only the app's name, left behind in a list" },
        { id: "d", label: "Your account must be closed for good" },
      ],
      correctChoiceId: "a",
      explanation:
        "Securing your account can't undo what was already read or copied. Check for unauthorized changes and warn anyone affected.",
    },
    {
      id: "q17",
      prompt:
        "You discover a suspicious change in your personal account settings. What should you preserve before correcting it?",
      choices: [
        { id: "a", label: "A private screenshot showing what happened" },
        { id: "b", label: "A public post displaying your account details" },
        { id: "c", label: "A list of unrelated messages from last year" },
        { id: "d", label: "A new message asking the stranger for an explanation" },
      ],
      correctChoiceId: "a",
      explanation: "A private record of the unauthorized change can help with investigation and recovery.",
    },
    {
      id: "q18",
      prompt: "Your personal account was misused this way. Where can you report the scam to the FBI?",
      choices: [
        { id: "a", label: "At ic3.gov" },
        { id: "b", label: "To the person who sent you the link" },
        { id: "c", label: "To the contact address in the email" },
        { id: "d", label: "To the support team of the app you allowed" },
      ],
      correctChoiceId: "a",
      explanation:
        "You can report it to the FBI at ic3.gov. If you lost money, also contact your bank, card issuer, or payment provider right away.",
    },
    {
      id: "q19",
      prompt:
        'Someone in a chat says, "To confirm who you are, type this code into your usual service\'s official sign-in page." What do you do?',
      choices: [
        { id: "a", label: "Don't type it. Check the person another way" },
        { id: "b", label: "Type it, since it's the official page" },
        { id: "c", label: "Type it, then change your password afterward" },
        { id: "d", label: "Type it if the code is short" },
      ],
      correctChoiceId: "a",
      explanation:
        "Some scammers get access to your account by having you enter their code on a real page. Even if the page is real, don't enter a code someone else gave you.",
    },
    {
      id: "q20",
      prompt:
        "You granted an unfamiliar app access so you could view a shared file. But the file never opened. What should you think?",
      choices: [
        { id: "a", label: "It may be a warning sign. Review your account activity" },
        { id: "b", label: "The document must have been too large to display" },
        { id: "c", label: "The file didn't open, so nothing went to the app" },
        { id: "d", label: "Open the same link again, sign in, and click Allow once more" },
      ],
      correctChoiceId: "a",
      explanation:
        "A missing file can be a warning sign that the invitation had another purpose. Investigate promptly, even if nothing else seems unusual.",
    },
  ],
};
