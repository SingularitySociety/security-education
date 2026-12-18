import type { Course } from "../../types.ts";

export const englishP2pTradeScamsCourse: Course = {
  id: "en-p2p-trade-scams",
  title: "Scams When Buying and Selling Online",
  summary:
    "Follow a fictional example of a ticket sale on social media that ends with the seller gone. Learn the signs that you may have been scammed, how scammers pull you away from a marketplace's checkout, fake payment screenshots, pressure to confirm receipt early, and what to do if you already paid.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Person-to-Person Sales Scams",
      subtitle: "Where they happen, how to spot them, what to do if you paid",
      narration:
        "In this lesson, you'll learn about scams that can happen when you buy from or sell to another person online. One place this happens is an online marketplace. An online marketplace is a website or app where people list things they no longer need, and others buy them. People also buy and sell through social media apps. Social media apps let people share photos and short posts. There, people sometimes post that they have tickets to sell. Scams can reach you through social media posts, marketplace messages, and emails that claim to be from the marketplace. You will learn four things. Where these scams start, and how. How to spot them and protect yourself. The signs that you may have been scammed. And what to do if you already paid. Let's start with one person's story.",
    },
    {
      id: "ticket-flow",
      kind: "flow",
      heading: "Tickets on social media: a common story (fictional)",
      steps: [
        { label: 'A post: "Selling 2 tickets at face value"', detail: "Selling fast, at face value", tone: "danger" },
        {
          label: '"Others want them too." The chat moves fast',
          detail: "Direct messages, with pressure to hurry",
          tone: "danger",
        },
        { label: "Photos of the tickets and an ID", detail: "To make the seller seem real", tone: "danger" },
        { label: "She pays first, by payment app", detail: "Payment app, transfer, or gift card", tone: "danger" },
        { label: "Blocked. The account disappears", detail: "The account is gone", tone: "danger" },
      ],
      narration:
        "This is Jessica's story. It is made up. Jessica couldn't get tickets to a concert she wanted to see. One night, scrolling through social media on her phone, she saw a post. Selling two tickets at face value. Face value means the ticket's original price. Jessica sent the seller a direct message. A direct message is a private, one-to-one message. The seller said other people wanted the tickets too, and sent photos of the tickets and of an ID card. Jessica felt reassured, and paid through a payment app. A payment app lets you send money from your phone. Right after she paid, the seller blocked her. Being blocked means you can no longer contact that person. The photos had been stolen or copied from somewhere else. The same kind of scam happens in online marketplaces, and in emails that pretend to come from the marketplace. Let's look at where Jessica could have spotted it.",
    },
    {
      id: "ticket-dm",
      kind: "conversation",
      channel: "chat",
      contactName: "Ticket seller (self-described)",
      contactDetail: "Direct messages, after a social media post",
      messages: [
        { from: "them", text: "Face value, just like I posted. Three other people have asked." },
        { from: "them", text: "I can send you pictures of my ID and the tickets." },
        { from: "them", text: "First person to send the money through the app gets them." },
        { from: "me", text: "Could you list them on the official resale site instead?" },
      ],
      redFlags: [
        '"Others want them" and "first to pay" rush you',
        "ID and ticket photos may be stolen or copied",
        "Pay first, and the money is hard to get back",
      ],
      narration:
        "Here is how the messages went. The seller rushes her. Other people want the tickets, and the first person to pay gets them. Photos of an ID or tickets can make a seller seem trustworthy. But the photos may be stolen, or copied from someone else's post. Watch out for the opposite too. Some scammers ask you to send a photo of your own ID. Don't send it. Someone could use it to pretend to be you. Even one warning sign is enough to stop. Check through the event's official seller or the marketplace you open yourself.",
    },
    {
      id: "ticket-rules",
      kind: "points",
      heading: "Buy tickets through official channels",
      points: [
        "Buy from the venue, the event, or its official seller",
        "Can't go? Use the resale option the event names",
        "Some events restrict transfers or require ID or mobile entry",
        "Paying a stranger first by payment app is hard to undo",
      ],
      narration:
        "Buy tickets from the venue, the event's official website, or the ticket seller the event names. If you can't go, or you want a ticket from someone who can't, use the resale option that the event or its official seller offers. Some events restrict transfers, require identification, or accept only mobile tickets. Check the event's entry and transfer rules before you buy. When a stranger on social media wants to be paid first, by payment app, the money is hard to get back if something goes wrong. For a direct purchase from an official seller, a credit card usually offers more protection. If anything feels off, walk away.",
    },
    {
      id: "checkout-flow",
      kind: "flow",
      heading: "One way a marketplace checkout can work",
      steps: [
        { label: "You pay through the marketplace's checkout", detail: "Pay in the app", tone: "safe" },
        { label: "The marketplace holds the payment", detail: "The seller isn't paid yet", tone: "safe" },
        { label: "The seller ships the item with tracking", detail: "Track the package in the app", tone: "safe" },
        {
          label: "You inspect it and report problems promptly",
          detail: "Condition, and match with the listing",
          tone: "safe",
        },
        {
          label: "Acceptance or a deadline can release payment",
          detail: "Payment timing depends on the marketplace",
          tone: "normal",
        },
      ],
      narration:
        "Let's look at online marketplaces. Some marketplaces hold payment until the buyer accepts the item or a review period ends. Others may pay the seller before delivery. Check how your marketplace handles payments, returns, and disputes. A local purchase paid in cash or through a payment app may have little protection. Check the item promptly and report problems before the deadline. Confirming acceptance can limit your options.",
    },
    {
      id: "outside-app",
      kind: "conversation",
      channel: "chat",
      contactName: "Seller (marketplace messages)",
      contactDetail: "A seller you're asking about an item",
      messages: [
        { from: "them", text: "Skip the fees. Pay me directly by payment app, and I'll take $20 off." },
        { from: "them", text: "Let's keep talking by text. Here's my number." },
        { from: "me", text: "No thanks. I'm going to pass on this offer." },
      ],
      redFlags: [
        "Asks you to pay outside the marketplace's checkout",
        "Moves the chat to text or another app",
        'Uses a discount or "the last buyer canceled" as bait',
      ],
      narration:
        "Scammers try to pull you outside that protection. Skip the fees, pay me directly, and I'll give you a discount. Let's keep talking by text. Or, the last buyer canceled, so I'll sell it to you directly. Rules differ, but many marketplaces don't protect payments made outside their checkout. If a seller asks you to pay outside the marketplace, walk away from the deal and report the seller in the app. Sellers are targets too. A buyer may ask you to read them a code sent to your phone, to prove you're real. Don't. A scammer could use it to create a phone number linked to yours. Never share a verification code or password.",
    },
    {
      id: "fake-paid",
      kind: "conversation",
      channel: "chat",
      contactName: "Buyer (self-described)",
      contactDetail: "Messaged you about an item you listed",
      messages: [
        { from: "them", text: "I paid! Here's a screenshot of the payment. (image)" },
        { from: "them", text: "I need it fast, so please ship it today." },
        { from: "me", text: "I'll ship when the marketplace says the order is ready." },
      ],
      redFlags: [
        'Images and emails saying "paid" can be faked',
        "Pushes you to ship before the app confirms the order",
        "Check the app you opened yourself, not their image",
      ],
      narration:
        "Sellers are targeted in other ways too. A buyer sends a screenshot that seems to show a payment, and asks you to ship today. Screenshots and emails that say a payment went through can be made up or edited. Some fake emails even say the money is on hold until you ship. Some buyers send a check for too much and ask you to send back the difference. Don't do it. Even if the money appears in your account, the bank may discover weeks later that the check is fake. Don't use links or images the buyer sends. Open the official app yourself. Check that the order is paid and ready to ship, and use the shipping address shown there.",
    },
    {
      id: "rush-review",
      kind: "points",
      heading: "Confirm receipt only after you check the item",
      points: [
        "Asked to confirm receipt before it arrives? Don't",
        "When it arrives, open it and compare it with the listing",
        "Fake or wrong item? Don't confirm. Report it in the app",
        "Accepting the item may limit your return options",
      ],
      narration:
        "When you're the buyer, be careful about confirming that you received the item. Some sellers ask you to confirm before the item has even arrived. Confirm now, and I'll ship right away. Don't. On some marketplaces, accepting an item releases payment or limits your options for a return. When the item arrives, open it and compare it with the listing. If it's fake, or not what was described, don't confirm. Tell the seller in the marketplace's messages, and report the problem through the marketplace's official process before the deadline.",
    },
    {
      id: "phish-message",
      kind: "email",
      email: {
        fromName: "Example Market Support",
        fromAddress: "notice@example-market-support.example",
        subject: "Action required: Your payouts are on hold",
        body: [
          "We could not complete your identity check, so payouts from your sales are on hold.",
          "Verify your identity and add a card within 24 hours using the link below.",
          "After that, your earnings will be forfeited.",
        ],
        linkLabel: "Verify my identity",
        linkUrl: "https://example-market.account-check.example/verify",
      },
      redFlags: [
        { target: "from", label: "You can't confirm it's the marketplace's address" },
        { target: "subject", label: '"On hold" is meant to worry you' },
        { target: "body", label: "A deadline, and a threat to keep your earnings" },
        { target: "link", label: "The registered domain is account-check.example" },
      ],
      narration:
        "Messages from a buyer, or from someone claiming to be the marketplace, can also lead to fake websites. In this example, the email says your identity check is incomplete, so your payouts are on hold. It asks you to verify your identity and add a card, within twenty-four hours. If you type your username, password, or card number into a fake site, someone can take over your account or use your card.",
    },
    {
      id: "url-check",
      kind: "url",
      heading: "Check in the app, not through a link",
      urls: [
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "example-market.example", isRegisteredDomain: true },
            { text: "/account", isRegisteredDomain: false },
          ],
          verdict: "safe",
          note: "The domain you confirmed in the official app or a bookmark",
        },
        {
          parts: [
            { text: "https://example-market.", isRegisteredDomain: false },
            { text: "account-check.example", isRegisteredDomain: true },
            { text: "/verify", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The registered domain is account-check.example",
        },
        {
          parts: [
            { text: "https://", isRegisteredDomain: false },
            { text: "example-market-support.example", isRegisteredDomain: true, isLookalike: true },
            { text: "/login", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The marketplace's name plus a word: a different domain",
        },
      ],
      narration:
        "Let's look at the web addresses. In these simple examples, read the part after the two slashes and before the next slash, from the right. The first uses example dash market dot example, the domain you confirmed in the official app or a bookmark you saved. The second starts with the marketplace's name, but the registered domain is account dash check dot example. The third adds the word support to the marketplace's name. That's a different domain. A domain can help you spot a fake, but it doesn't prove who runs a site. And telling them apart by eye is hard. Don't open sign-in pages from links in messages. Check your account and your sales in the official app, or from a bookmark you saved yourself.",
    },
    {
      id: "seller-side",
      kind: "points",
      heading: "Before you buy, and when you sell",
      points: [
        "Check ratings and past sales, but don't rely on them alone",
        "Watch for very low prices or only catalog photos",
        "Ask questions in the app before you buy",
        "Selling? Use tracked shipping. Photograph the item first",
        "Returns: follow the app's steps. Check it's your item",
      ],
      narration:
        "Before you buy, look at the seller's ratings and past sales, but don't trust ratings alone. Be careful with a listing priced far below what the item usually sells for, or one with only the maker's catalog photos and none the seller took. Ask any questions in the app before you buy. When you sell, use a shipping method with tracking, and take photos of the item before you send it. Sometimes a buyer returns a different item from the one the seller shipped. If you accept a return, keep the messages, follow the marketplace's steps, and check that what comes back is the item you sent.",
    },
    {
      id: "signs",
      kind: "points",
      heading: "Signs you may have been scammed",
      points: [
        "After you paid, the seller stopped answering or blocked you",
        "The account or the post disappeared",
        '"I paid," but the app shows no payment',
        "Pushed to confirm receipt before the item arrives",
        "You typed a password or card number from an email link",
      ],
      narration:
        "Here are some signs that you may have been scammed. After you paid, the seller stopped answering, or blocked you. The seller's account, or the post, disappeared. A buyer says they paid, but the marketplace app shows no payment. You're pushed to confirm receipt before the item arrives. Or you typed your password or card number into a page you opened from an email. If even one of these fits, don't wait. Take the next steps right away.",
    },
    {
      id: "after",
      kind: "flow",
      itemsAtOnce: true,
      heading: "If scammed, get help from someone you trust",
      steps: [
        {
          label: "Stop paying. Call bank or card issuer now. Wire? ic3.gov now",
          detail: "Bank or card issuer",
          tone: "safe",
        },
        { label: "Contact the payment app and linked bank or card issuer", detail: "Payment app", tone: "safe" },
        {
          label: "Gift card? Call issuer. Report to marketplace or social app",
          detail: "Gift card, marketplace",
          tone: "safe",
        },
        { label: "Save evidence. Shared a code? Contact account provider", detail: "Evidence, code", tone: "safe" },
        { label: "Report to ic3.gov, ReportFraud.ftc.gov, state AG, police", detail: "Report", tone: "safe" },
      ],
      narration:
        "If you think you were scammed, stop paying and stop responding. If you exposed your card details, call your card issuer immediately, even if you don't see a charge. If you sent money or had money taken, contact the company that handled the payment immediately, using a trusted number. If a payment app was linked to your bank account or card, contact that bank or card issuer immediately too. Don't delay the call to gather evidence. Keep the messages, listing, order details, account name, and payment records. Save screenshots if you can. For a credit or debit card, call the number on the back. If there's a charge, ask about disputing it. For a credit card billing error, also send a written dispute to the billing inquiries address so it arrives within sixty days after the first statement showing the error was sent. For a bank transfer or payment app, ask whether the payment can be stopped or reversed. For a fraudulent wire transfer, also report it immediately to the FBI at I C three dot gov. For a gift card, contact the company that issued it immediately, and keep the card and receipt. If you shared a verification code, contact the service that sent it immediately through its official app or website. A one-time code can't be changed. Report the account to the marketplace or social media app too, using its own reporting tools. From a device you trust, change the affected password and any others you reused. Sign out of all devices and review your recovery information, email, and payout settings. You may not get your money back. Report the scam to the FTC at Report Fraud dot F T C dot gov, and to the FBI at I C three dot gov. You can also contact your state attorney general and your local police. You don't have to handle it alone. Talk to family or someone you trust.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Stay in the app. Don't rush. Trust the app, not images",
      narration:
        "Let's review. Scams between buyers and sellers online come through social media posts, marketplace messages, and emails that claim to be from the marketplace. Buy tickets through official channels and official resale. Don't pay a stranger first because of a post. On a marketplace, keep the chat and payment inside the app. Walk away if a seller asks you to pay outside it. Don't trust a payment screenshot. Check the app yourself. Confirm receipt only after you check the item. Check your account in the official app, not through links. If money was sent or taken, contact the payment service and any bank or card issuer involved immediately. Keep evidence and report the scam. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt:
        'On social media, you see a post: "Selling 2 concert tickets at face value." You want to go. What is the safest choice?',
      choices: [
        { id: "a", label: "Buy through the event's official seller or resale" },
        { id: "b", label: "Message the seller and pay right away, since it's face value" },
        { id: "c", label: "Pay after exchanging a few friendly messages" },
        { id: "d", label: "Pay if the seller's account has lots of followers" },
      ],
      correctChoiceId: "a",
      explanation:
        "People have paid strangers for tickets and then been blocked. Use the venue, the event's official seller, or the resale option the event names.",
    },
    {
      id: "q2",
      prompt: "A person selling tickets sends you a photo of their ID. How should you see it?",
      choices: [
        { id: "a", label: "It may be stolen, so it proves nothing" },
        { id: "b", label: "It shows who they are, so paying them is safe" },
        { id: "c", label: "With an ID photo, you can always track them down later if needed" },
        { id: "d", label: "Send a photo of your own ID back, to be fair" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers send stolen or copied photos to seem real. A photo doesn't prove who you're dealing with, and don't send a photo of your own ID either.",
    },
    {
      id: "q3",
      prompt:
        'A ticket seller says, "Three other people have asked. The first to pay today gets them." How should you see this?',
      choices: [
        { id: "a", label: "Rushing you is a common trick. Stop" },
        { id: "b", label: "Popular tickets go fast, so pay now before someone else does" },
        { id: "c", label: "Pay if the seller promises to send a receipt" },
        { id: "d", label: "If others want them, the tickets must be real" },
      ],
      correctChoiceId: "a",
      explanation: "Scammers rush you so you don't have time to think. When someone pushes you to pay now, stop.",
    },
    {
      id: "q4",
      prompt: "You want tickets from someone who can't go to the event. What should you check first?",
      choices: [
        { id: "a", label: "Whether transfers are allowed and what entry requires" },
        { id: "b", label: "The seller's profile picture" },
        { id: "c", label: "Which payment app the seller likes best" },
        { id: "d", label: "The name of the seller's bank" },
      ],
      correctChoiceId: "a",
      explanation:
        "Rules vary. Check transfer restrictions, identification requirements, and mobile entry before buying.",
    },
    {
      id: "q5",
      prompt: "Which statement about marketplace payouts is accurate?",
      choices: [
        { id: "a", label: "Timing depends on the platform's rules" },
        { id: "b", label: "Sellers are always paid the moment the buyer taps Buy" },
        { id: "c", label: "Every marketplace pays the seller as soon as the item ships" },
        { id: "d", label: "Sellers are paid a full year after the sale" },
      ],
      correctChoiceId: "a",
      explanation:
        "Some services hold funds through a review period. Others pay sooner. Check the platform's payout and dispute policies.",
    },
    {
      id: "q6",
      prompt: "Why should you keep a copy of the original listing?",
      choices: [
        { id: "a", label: "It records what the seller promised" },
        { id: "b", label: "It guarantees a full refund" },
        { id: "c", label: "It prevents the seller from blocking you" },
        { id: "d", label: "It automatically opens a dispute" },
      ],
      correctChoiceId: "a",
      explanation:
        "The original description and photos can help document a difference between what was offered and what arrived.",
    },
    {
      id: "q7",
      prompt: 'A marketplace seller says, "Skip the fees. Pay me directly and I\'ll take $20 off." What do you do?',
      choices: [
        { id: "a", label: "Walk away and report the seller in the app" },
        { id: "b", label: "Pay directly, since you save $20" },
        { id: "c", label: "Pay directly if the seller has good ratings" },
        { id: "d", label: "Pay directly if the account is in the seller's own name" },
      ],
      correctChoiceId: "a",
      explanation:
        "Many marketplaces don't protect outside payments. Walk away from a seller who asks you to pay that way, even if they have good ratings.",
    },
    {
      id: "q8",
      prompt:
        "A person you're dealing with on a marketplace says, \"Let's keep talking by text.\" How should you see it?",
      choices: [
        { id: "a", label: "The marketplace may have no record of the conversation" },
        { id: "b", label: "Texting is faster, so it's safer" },
        { id: "c", label: "The marketplace still watches your texts" },
        { id: "d", label: "Texts automatically become part of your order history" },
      ],
      correctChoiceId: "a",
      explanation:
        "Messages outside the marketplace may be unavailable to its support team if you need help with a dispute. Keep the conversation in the app.",
    },
    {
      id: "q9",
      prompt:
        "A buyer sends a check for more than the agreed price and asks for the difference back. What should you do?",
      choices: [
        { id: "a", label: "Refuse and contact your financial institution" },
        { id: "b", label: "Send the extra amount as soon as funds appear" },
        { id: "c", label: "Return half of the extra amount to be safe" },
        { id: "d", label: "Send the difference to someone the buyer names" },
      ],
      correctChoiceId: "a",
      explanation: "A deposited check can appear available before the bank discovers it is fake.",
    },
    {
      id: "q10",
      prompt:
        'A buyer sends a screenshot that says "Payment complete" and asks you to ship your item today. What do you do?',
      choices: [
        { id: "a", label: "Check the official order status before shipping" },
        { id: "b", label: "Ship now, since there's a screenshot" },
        { id: "c", label: "Ship if the amount in the image is right" },
        { id: "d", label: "Ship if the image shows the buyer's full name and the amount" },
      ],
      correctChoiceId: "a",
      explanation:
        "Screenshots and emails that show a payment can be faked or edited. Open the official app yourself and check that the order is paid and ready to ship.",
    },
    {
      id: "q11",
      prompt:
        "You bought an item that hasn't arrived. The seller asks you to mark it as received first, and promises to ship right after. What do you do?",
      choices: [
        { id: "a", label: "Say no. Confirm after it arrives and you check it" },
        { id: "b", label: "Confirm it now, or the seller won't ship it to you" },
        { id: "c", label: "Confirm, since it's only a rating" },
        { id: "d", label: "Confirm, but leave a low rating" },
      ],
      correctChoiceId: "a",
      explanation:
        "On some marketplaces, accepting an item releases payment or limits your options for a return. Confirm only after the item arrives and you've checked it.",
    },
    {
      id: "q12",
      prompt:
        "You receive the wrong item. The marketplace gives you a short period to raise a problem. What should you do?",
      choices: [
        { id: "a", label: "Open a dispute through the official process promptly" },
        { id: "b", label: "Wait until the deadline passes" },
        { id: "c", label: "Accept a promise to fix it outside the marketplace" },
        { id: "d", label: "Delete the order record and start over" },
      ],
      correctChoiceId: "a",
      explanation: "The marketplace may require a report within a specific review period.",
    },
    {
      id: "q13",
      prompt:
        'An email signed "Example Market Support" says, "Your payouts are on hold. Verify your identity and add a card using the link below." What do you do?',
      choices: [
        { id: "a", label: "Skip the link. Check in the official app" },
        { id: "b", label: "Use the link now so your earnings aren't lost" },
        { id: "c", label: "Open the link, and add your card if the page looks real" },
        { id: "d", label: "Reply and ask whether the email is real" },
      ],
      correctChoiceId: "a",
      explanation:
        "Links in messages can lead to fake sites that steal your password or card number. Open the official app or a bookmark you saved instead.",
    },
    {
      id: "q14",
      prompt: "Which is the registered domain in https://example-market.account-check.example/verify?",
      choices: [
        { id: "a", label: "account-check.example" },
        { id: "b", label: "example-market.account-check.example" },
        { id: "c", label: "example-market" },
        { id: "d", label: "/verify" },
      ],
      correctChoiceId: "a",
      explanation:
        "In this example, read the host name from the right. The registered domain is account-check.example, even though the marketplace's name comes first.",
    },
    {
      id: "q15",
      prompt: "You're looking at listings on a marketplace. Which one calls for the most caution?",
      choices: [
        { id: "a", label: "Far below market price, with only the maker's catalog photos" },
        { id: "b", label: "Lots of photos the seller took, at a usual price" },
        { id: "c", label: "The seller answers questions about condition in detail" },
        { id: "d", label: "A detailed description with clear photos of minor flaws" },
      ],
      correctChoiceId: "a",
      explanation:
        "A price far below the usual one, with no photos the seller took, is a warning sign. Ask questions in the app before you buy.",
    },
    {
      id: "q16",
      prompt: "You're about to sell something on a marketplace. Which habit protects you best?",
      choices: [
        { id: "a", label: "Ship with tracking, and photograph the item first" },
        { id: "b", label: "Ship without tracking to save money" },
        { id: "c", label: "Throw away the shipping receipt immediately" },
        { id: "d", label: "Leave the item's flaws out of the listing photos" },
      ],
      correctChoiceId: "a",
      explanation:
        "Tracking and photos of the item before you ship help if a buyer says it never arrived, or sends back something different.",
    },
    {
      id: "q17",
      prompt: "You paid for tickets by payment app, and the seller blocked you right after. What should you do first?",
      choices: [
        { id: "a", label: "Contact the payment service and linked bank now. Keep records" },
        { id: "b", label: "Delete the chat and payment records, since it's embarrassing" },
        { id: "c", label: "Pay again from another account and ask for the tickets" },
        { id: "d", label: "Post the name you think is theirs online" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact the payment service and linked bank immediately. Keep the messages and records, and report the scam.",
    },
    {
      id: "q18",
      prompt:
        "You typed your marketplace password into a fake site. You use that same password on other sites too. What should you do?",
      choices: [
        { id: "a", label: "Use the real services to replace every reused password" },
        { id: "b", label: "Change only the marketplace password" },
        { id: "c", label: "Wait and see whether anything happens to your accounts first" },
        { id: "d", label: "Keep the password, and reinstall the app" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers try stolen passwords on other sites. Change it everywhere you used it, and give each account a different password.",
    },
    {
      id: "q19",
      prompt: "Which website takes internet crime reports for the FBI?",
      choices: [
        { id: "a", label: "ic3.gov" },
        { id: "b", label: "ReportFraud.ftc.gov" },
        { id: "c", label: "IdentityTheft.gov" },
        { id: "d", label: "DoNotCall.gov" },
      ],
      correctChoiceId: "a",
      explanation:
        "The FBI's Internet Crime Complaint Center is at ic3.gov. You can also report fraud to the FTC at ReportFraud.ftc.gov.",
    },
    {
      id: "q20",
      prompt:
        "You're selling a phone. A buyer asks you to read them a code just texted to you, \"to prove you're real.\" What do you do?",
      choices: [
        { id: "a", label: "Don't share it" },
        { id: "b", label: "Read it, since honest sellers have nothing to hide" },
        { id: "c", label: "Read it if the buyer has good ratings" },
        { id: "d", label: "Send a screenshot of it instead of reading it" },
      ],
      correctChoiceId: "a",
      explanation:
        "A scammer could use that code to create a phone number linked to yours. Never share a code with a buyer or anyone who contacts you. Already shared it? Contact the service that sent it immediately.",
    },
  ],
};
