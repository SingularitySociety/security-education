import type { Course } from "../../types.ts";

export const englishShoppingSiteScamsCourse: Course = {
  id: "en-shopping-site-scams",
  title: "Fake Online Stores and Scams After You Buy",
  summary:
    "See a fictional example of how a fake online store, found through a social media ad or a search result, takes your money and sends nothing, sends a fake, or uses a refund to take even more. Learn what to check before you order, the signs that you may have been scammed, and what to do after you paid.",
  scenes: [
    {
      id: "intro",
      kind: "title",
      title: "Fake Online Stores",
      subtitle: "Where you find them, how to spot them, what to do if you paid",
      narration:
        "In this lesson, you will learn about fake online stores. An online store is a website where you can buy things. A fake online store takes your money, and then sends nothing, or sends a cheap fake. You will learn four things. First, where people run into fake stores, and how. Second, what to check before you order. Third, the signs that you may have been scammed. And fourth, what to do if you already paid. Let's start with one person's story.",
    },
    {
      id: "story",
      kind: "flow",
      heading: "One person's story (fictional)",
      steps: [
        {
          label: "A social media ad: her dream sneakers below half price",
          detail: "Far below the usual price",
          tone: "danger",
        },
        { label: "A store with a famous logo and an address", detail: "It looks like a real business", tone: "danger" },
        {
          label: "Pay only by payment app, to a person's name",
          detail: "Not to a company",
          tone: "danger",
        },
        { label: "No shipping notice, no reply, then the site is gone", detail: "The page won't load", tone: "danger" },
        {
          label: '"We\'ll refund you," and she loses even more',
          detail: "A refund used as bait",
          tone: "danger",
        },
      ],
      narration:
        "This is Rachel's story. It is made up. One night, Rachel was scrolling through social media on her phone. Social media are apps where people share photos and short posts. Between the posts, she saw an ad. The sneakers she had wanted were on sale for less than half price. She tapped the ad, and an online store opened. It showed a famous brand's logo and a company address. The only way to pay was through a payment app, to an account in a person's name, not a company's. It seemed a little odd, but the price was so low that she paid. Days went by, and no shipping notice came. She emailed the store, but no one answered. Then the site stopped loading. A few days later, an email offered her a refund. She followed its instructions, and lost even more money. Rachel had found a fake online store. Stores like this also show up in search results, and in ads in video and news apps. It can happen on a phone or a computer. Let's look at where she could have spotted it.",
    },
    {
      id: "entry",
      kind: "points",
      heading: "An ad or a top search result isn't proof",
      points: [
        "Fake stores can appear in ads and at the top of search",
        "Ads in video and news apps can lead there too",
        "A famous logo doesn't mean the brand is involved",
        "Check the brand's official site for the item",
      ],
      narration:
        "You can run into fake stores through ads or search results. In twenty twenty-two, the FBI warned that criminals buy search ads that imitate real businesses and appear above regular search results. The FTC reported that in the first half of twenty twenty-three, online shopping scams were the most commonly reported scams that started on social media. Ads in video apps and news apps can lead to fake stores too. A logo alone proves nothing. Scammers copy the logos of famous brands to sell items the brand never made. Before you trust a brand name in an ad, go to the brand's official website yourself. Check whether it really sells that item, and whether it warns about fake stores.",
    },
    {
      id: "url",
      kind: "url",
      heading: "Find the registered domain",
      urls: [
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "example-shoes.example", isRegisteredDomain: true },
            { text: "/shop", isRegisteredDomain: false },
          ],
          verdict: "safe",
          note: "The domain you confirmed on the brand's official site",
        },
        {
          parts: [
            { text: "https://example-shoes.", isRegisteredDomain: false },
            { text: "outlet-deal.example", isRegisteredDomain: true },
            { text: "/", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The registered domain is outlet-deal.example",
        },
        {
          parts: [
            { text: "https://www.", isRegisteredDomain: false },
            { text: "example-shoes-sale.example", isRegisteredDomain: true, isLookalike: true },
            { text: "/", isRegisteredDomain: false },
          ],
          verdict: "fake",
          note: "The brand's name plus a word: a different domain",
        },
      ],
      narration:
        "Look at the store's web address, also called a U R L. In these three simple examples, the host name is the part after the two slashes and before the next slash. Read that part from the right. The first address uses example dash shoes dot example, the domain you confirmed on the brand's official site. In the second, the registered domain is outlet dash deal dot example. The brand's name at the beginning doesn't make it the brand's site. The third uses example dash shoes dash sale dot example. That's another domain entirely. A domain can help you spot a fake, but it doesn't prove who runs a store or whether it's safe. Open stores you know from a trusted bookmark or the official app. A padlock only tells you that the connection is encrypted. It doesn't prove the store is real.",
    },
    {
      id: "site-check",
      kind: "points",
      heading: "Check these things on the site",
      points: [
        "Prices far below what other stores charge",
        'Hard-to-find items "in stock" only here',
        "Odd wording, or photos copied from other sites",
        "No return, refund, or cancellation policy",
        '"Only 2 left!" or "Today only!" to rush you',
      ],
      narration:
        "On the site itself, check these things. Are the prices far below what other stores charge? Are items that are sold out everywhere else somehow in stock here? Is the wording odd, or are the photos copied from other sites? Some fake stores even copy photos and descriptions from listings on resale sites. Is there no policy for returns, refunds, or cancellations anywhere? And does the site rush you, with messages like only two left, or today only? If even one of these fits, it is safest not to order. But some fake stores show none of these signs, so a site that passes this check is not proven safe.",
    },
    {
      id: "seller-info",
      kind: "code",
      heading: "Check what the contact page really says",
      language: "The store's Contact Us page",
      lines: [
        { text: "Company: Example Outlet Inc" },
        { text: "Address: (belongs to an unrelated business)", mark: "bad" },
        { text: "Phone: none listed", mark: "bad" },
        { text: "Email: outletdeals.help@freemail.example", mark: "bad" },
        { text: "Payment: payment app only, to a personal account", mark: "bad" },
        { text: "Returns: no policy listed", mark: "bad" },
      ],
      notes: [
        "Look for a name, street address, phone, and return policy",
        "Scammers may copy a real, unrelated company's details",
        'Search the store name with "scam" or "complaint"',
      ],
      narration:
        "A real store usually tells you who it is, where it is, and how to reach it. It also explains its return policy. On many sites, you'll find this on a page called Contact Us or About Us. In this example, there is no phone number and no return policy. The email address is from a free email service, not the store's own domain. But even when every line is filled in, you can't relax. Some fake stores copy the name, address, and phone number of a real company that has nothing to do with them. The FTC suggests searching online for the store's name with words like scam, complaint, or review. You can also look up the address on a map, and check whether that business is really there.",
    },
    {
      id: "payment",
      kind: "points",
      heading: "How a store asks you to pay can warn you",
      points: [
        "Only bank transfer, payment app, gift card, or crypto",
        "The money goes to a person, not the store",
        'Told to use a payment app\'s "friends and family" option',
        "Credit cards usually give you the most dispute rights",
        "A card number typed into a fake site can be misused",
      ],
      narration:
        "The way a store asks you to pay can also warn you. Be careful if a store only takes bank transfers, payment apps, gift cards, or cryptocurrency. Cryptocurrency is a form of digital money. Money sent these ways is hard to get back. Be careful, too, if the money goes to a person's name instead of the store. Some payment apps have one option for paying a business, and another for sending money to friends and family. Scammers may tell you to use the friends and family option. Payments sent that way may have little or no purchase protection. In general, a credit card gives you the strongest rights to dispute a charge. Federal law lets you dispute a credit card charge for something that was never delivered. Even so, if you type your card number into a fake store, criminals can use it for other purchases. If that happens, contact your card issuer right away.",
    },
    {
      id: "junk-delivery",
      kind: "flow",
      heading: "A package arriving doesn't mean you're safe",
      steps: [
        { label: "You order, and get a tracking number", detail: "It looks normal", tone: "normal" },
        { label: "A package is delivered", detail: "Tracking says it arrived", tone: "normal" },
        { label: "Inside: a fake, or something much cheaper", detail: "Not what the ad showed", tone: "danger" },
        {
          label: "Told to ship it back overseas, at your own cost",
          detail: "Before any refund",
          tone: "danger",
        },
        { label: "No refund comes, and the store goes silent", detail: "The money is gone", tone: "danger" },
      ],
      narration:
        "Some people think that if a package arrives, the store must be real. But some fake stores do send something. You get a tracking number, and a package arrives. Inside is a fake, or something far cheaper than what the ad showed. Some tracking numbers even belong to someone else's package. When you ask for a refund, the store tells you to ship the item back to an address in another country, at your own cost. Even if you pay to ship it, the refund may never come. Before you pay to send anything back, contact your card issuer or payment company, and ask what they need from you. Take photos of what you got, and save the tracking page and your messages.",
    },
    {
      id: "refund-email",
      kind: "email",
      email: {
        fromName: "Example Store Refund Desk",
        fromAddress: "refund@examplestore-help.example",
        subject: "URGENT: Your refund is waiting",
        body: [
          "The item you ordered is out of stock, so your order has been canceled.",
          "To receive your refund, add our refund agent on the chat app below.",
          "Refund requests expire in 24 hours.",
        ],
        linkLabel: "Chat with a refund agent",
        linkUrl: "https://chat-add.example/refund",
      },
      redFlags: [
        { target: "from", label: "You can't confirm it's the store's official address" },
        { target: "subject", label: '"Urgent" pushes you to act fast' },
        { target: "body", label: "Requires another app to claim the refund" },
        { target: "link", label: "The link leads away from the store to a chat app" },
      ],
      narration:
        "After you order, an email like this may arrive. It says the item is out of stock, so your order has been canceled, and you'll get a refund. To get it, you must add a refund agent on a chat app, within twenty-four hours. Moving you to another app to claim a refund is a warning sign. You can't confirm that this address belongs to the store. And a real refund doesn't require you to chat with an agent on another app. Don't use the link, and don't follow the instructions.",
    },
    {
      id: "refund-chat",
      kind: "conversation",
      channel: "chat",
      contactName: "Refund agent (self-described)",
      contactDetail: "Added from the link in the email",
      messages: [
        { from: "them", text: "To process your refund, please install this screen-sharing app." },
        { from: "them", text: "Now log in to your bank. I'll send $90 to your account." },
        { from: "them", text: "Oh no, I typed $900 by mistake. Please send back $810." },
        { from: "me", text: "Wait. Why do I have to send money to get a refund?" },
      ],
      redFlags: [
        "A refund that ends with you sending money",
        "Screen sharing can expose your bank login and codes",
        'A "mistake" you are asked to "send back"',
        "Pressure to act before you can check",
      ],
      narration:
        "If you add the agent, they may ask you to install a screen-sharing app, and log in to your bank while they watch. Then they say they sent too much by mistake, and ask you to send back the difference, by payment app, wire transfer, or gift cards. The FTC warns about this trick. There may have been no refund at all. If the scammer has control of your device, they may move money between your own accounts or change what appears on the screen. Sharing your screen can expose account details, passwords, and one-time codes. You never need to send money to receive a refund. Don't share your screen or give a stranger control of your device. If you already did, disconnect the device from the internet and contact your bank immediately from another device.",
    },
    {
      id: "before-order",
      kind: "points",
      heading: "Before and when you order",
      points: [
        'Search the store name with "scam" or "complaint"',
        "Open stores you use from a bookmark or official app",
        "Pay by credit card when you can",
        "Screenshot the item page and your order confirmation",
        "Still unsure? Don't order",
      ],
      narration:
        "Here's what to do before and when you order. Search for the store's name with words like scam or complaint. For stores you already use, don't go through an ad. Open them from a bookmark or the official app. Pay by credit card when you can, because it usually gives you the most protection if something goes wrong. Take screenshots of the item page, the price, and your order confirmation. If you need to dispute a charge later, they help show what you were promised. And if anything seems off, the best choice is not to order.",
    },
    {
      id: "signs",
      kind: "points",
      heading: "Signs you may have been scammed",
      points: [
        "No shipping notice, or tracking that doesn't work",
        "No reply from the store, or the site is gone",
        "A fake, or a different item, arrives",
        "Charges on your card that you don't recognize",
        'A "refund" that moves you to a chat app or a call',
      ],
      narration:
        "After you order, some signs tell you that you may have been scammed. No shipping notice arrives. Or the tracking number the store gave you doesn't work on the delivery company's website. The store doesn't answer, and the site stops loading. A fake, or a different item, arrives. You see charges on your card that you don't recognize. Or someone offers a refund, and asks you to move to a chat app or a phone call. If even one of these fits, don't wait. Take the next steps right away.",
    },
    {
      id: "after",
      kind: "flow",
      heading: "If you paid, act by how you paid",
      steps: [
        { label: "Stop paying. Contact the payment provider now", detail: "Act now", tone: "danger" },
        {
          label: "Call your bank, card issuer, payment app, or wire service",
          detail: "Bank, card, app, or wire",
          tone: "safe",
        },
        { label: "Gift card? Call the issuer. Keep the card and receipt", detail: "Gift card", tone: "safe" },
        { label: "Crypto? Contact the exchange or ATM operator", detail: "Cryptocurrency", tone: "safe" },
        { label: "Save evidence. Report at ReportFraud.ftc.gov and ic3.gov", detail: "Report", tone: "safe" },
      ],
      narration:
        "If you already paid, stop paying and stop replying. Contact whoever handled the payment immediately. For a credit or debit card, call the number on the back and ask to dispute the charge. For a credit card billing error, ask where to send a written dispute. To protect your rights, make sure it reaches the issuer's billing dispute address within sixty days after the first statement showing the error was sent. If you entered your card number on a fake site, ask for a new card. For a bank transfer, wire transfer, or payment app, contact your bank, wire transfer company, or payment app immediately. Ask whether the payment can be stopped or reversed. If you used a linked bank account or card, contact your bank or card issuer too. For a gift card, contact the company that issued it. Ask about freezing the remaining balance and getting a refund. Keep the card and receipt. For cryptocurrency, contact the exchange or the cryptocurrency ATM operator immediately. Ask about any refund rights and deadlines. You may not get your money back. Save the store's web address, screenshots, emails, and receipts. Report the scam to the FTC at Report Fraud dot F T C dot gov, and to the FBI at I C three dot gov. You can also contact your state attorney general.",
    },
    {
      id: "after-info",
      kind: "points",
      heading: "If you shared information or device access",
      points: [
        "Remote access? Disconnect and get trusted help",
        "Bank login or code exposed? Call your bank now",
        "Card details exposed? Call the issuer for a new card",
        "Change exposed passwords from a trusted device",
        "Recovery fee? Say no. AARP helpline: 877-908-3360",
      ],
      narration:
        "If someone had access to your device, end the call or chat and disconnect the device from the internet. From another device, call your bank right away if they could see your banking information or codes. Tell the bank exactly what happened. Ask a trusted computer repair service to check the device. If you entered your card number on a fake site, contact your card issuer and ask for a new card. Check your accounts for transactions you didn't make. From a trusted device, change any password that may have been exposed, everywhere you used it. Give each account a different password. If you used a work account or card, tell your company right away. Don't pay anyone who contacts you offering to recover your money. For free guidance, call the AARP Fraud Watch Network Helpline. Its number is on the screen.",
    },
    {
      id: "summary",
      kind: "title",
      title: "Summary",
      subtitle: "Check before you buy. If you paid, act fast",
      narration:
        "Let's review. Fake online stores show up in social media ads, video app ads, and search results. Being at the top of the results doesn't make a store real. Prices that are too low, odd wording, no contact details or return policy, and payments to a person are all warning signs. If you see them, don't order. A package arriving doesn't prove the store is real. If no shipping notice comes, or the store won't answer, act right away. If a refund leads you to a chat app or screen sharing, don't follow it. If you paid, stop paying and contact whoever handled the payment immediately. Then save the evidence and report the scam. Now, go on to the quiz.",
    },
  ],
  questionPool: [
    {
      id: "q1",
      prompt: "You search for a product, and an ad for a very cheap store appears at the top. What is true?",
      choices: [
        { id: "a", label: "Fake stores can buy ads that show up above real results" },
        { id: "b", label: "Only stores that pass a safety review can appear at the top" },
        { id: "c", label: "A store in an ad is safe, however low its prices are" },
        { id: "d", label: "A store you see often in search doesn't need checking" },
      ],
      correctChoiceId: "a",
      explanation:
        "Criminals buy search ads that look like real businesses. Where a store appears in search results doesn't prove it is real.",
    },
    {
      id: "q2",
      prompt:
        "A social media ad shows a heater at half price, with a famous brand's logo. What should you do before ordering?",
      choices: [
        { id: "a", label: "Go to the brand's official site and see if it sells that heater" },
        { id: "b", label: "Order right away, since the logo shows the brand is the one selling it" },
        { id: "c", label: "Order the heater if the comments under the ad are positive" },
        { id: "d", label: "Ask the store in the ad whether it is real" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers copy famous logos to sell items the brand never made. Check the brand's official website yourself.",
    },
    {
      id: "q3",
      prompt: "Which is the registered domain in https://example-shoes.outlet-deal.example/?",
      choices: [
        { id: "a", label: "outlet-deal.example" },
        { id: "b", label: "example-shoes.outlet-deal.example" },
        { id: "c", label: "example-shoes" },
        { id: "d", label: "outlet-deal" },
      ],
      correctChoiceId: "a",
      explanation:
        "In this example, read the host name from the right. The registered domain is outlet-deal.example. The name before it is a subdomain.",
    },
    {
      id: "q4",
      prompt: "A store's address bar shows a padlock. What does it tell you?",
      choices: [
        { id: "a", label: "The connection is encrypted. It doesn't prove the store is real" },
        { id: "b", label: "The government has checked and approved the store as a real business" },
        { id: "c", label: "Your order is guaranteed to arrive" },
        { id: "d", label: "The store doesn't sell fakes" },
      ],
      correctChoiceId: "a",
      explanation:
        "A padlock only means the connection is encrypted. Fake stores can show one too, so judge the store in other ways.",
    },
    {
      id: "q5",
      prompt:
        "A store's Contact Us page lists a company name, a street address, and a phone number. How should you see it?",
      choices: [
        { id: "a", label: "It may be copied from a real, unrelated company. Check it" },
        { id: "b", label: "Any store that lists them can be trusted" },
        { id: "c", label: "A listed phone number means you can always reach someone" },
        { id: "d", label: "A street address in the United States means a US company runs the store" },
      ],
      correctChoiceId: "a",
      explanation:
        "Some fake stores copy the details of a real company that has nothing to do with them. Search the store's name with words like scam or complaint, and check the address.",
    },
    {
      id: "q6",
      prompt: "You check a store, and none of the usual warning signs fit. What is true?",
      choices: [
        { id: "a", label: "Some fake stores show none of the signs, so stay careful" },
        { id: "b", label: "It is certainly a safe store" },
        { id: "c", label: "The warning signs are out of date, so you can safely ignore them now" },
        { id: "d", label: "None of the signs fit, so paying by bank transfer is fine" },
      ],
      correctChoiceId: "a",
      explanation:
        "The signs help you spot fakes, but some fake stores show none of them. Passing the check doesn't prove a store is safe.",
    },
    {
      id: "q7",
      prompt:
        'A limited item is sold out everywhere, but one site has it "in stock," far below the usual price. How should you see this?',
      choices: [
        { id: "a", label: "Rare items in stock at a low price are a sign of a fake store" },
        { id: "b", label: "You were lucky to find it, so order right away before it sells out" },
        { id: "c", label: "The low price just means old stock is being cleared" },
        { id: "d", label: "Nobody makes fakes of limited items" },
      ],
      correctChoiceId: "a",
      explanation:
        "Hard-to-find items in stock at a very low price are a typical sign of a fake store. Stop before you order.",
    },
    {
      id: "q8",
      prompt: "At checkout, the only way to pay is by payment app, to an account in a person's name. What do you do?",
      choices: [
        { id: "a", label: "Don't pay yet. Check the store first, or skip the order" },
        { id: "b", label: "Pay, since it is probably the owner's own account" },
        { id: "c", label: "Pay, since the amount is small" },
        { id: "d", label: "Pay first, then ask the store why it isn't a company account" },
      ],
      correctChoiceId: "a",
      explanation:
        "A store that takes payment only to a person's account is a warning sign. Money sent this way is hard to get back, so decide before you pay.",
    },
    {
      id: "q9",
      prompt: 'A store asks you to pay with a payment app\'s "friends and family" option. What is true?',
      choices: [
        { id: "a", label: "Purchases sent that way may have little or no protection" },
        { id: "b", label: "It is the safest way to pay any store" },
        { id: "c", label: "Every option in a payment app comes with exactly the same protection" },
        { id: "d", label: "You can cancel a friends and family payment anytime" },
      ],
      correctChoiceId: "a",
      explanation:
        "That option is meant for sending money to people you know. Payments sent that way may have little or no purchase protection.",
    },
    {
      id: "q10",
      prompt:
        "A fake item arrives. The store says you must ship it to an address overseas, at your own cost, to get a refund. What should you do first?",
      choices: [
        { id: "a", label: "Ask your card issuer or payment company what they need" },
        { id: "b", label: "Ship it right away, since the refund will follow once it arrives" },
        { id: "c", label: "Throw the item away, since it is a fake" },
        { id: "d", label: "Pay the store an extra fee to speed up the refund" },
      ],
      correctChoiceId: "a",
      explanation:
        "The refund may never come. Before you pay to send anything back, contact whoever handled the payment. Keep photos of the item, the tracking page, and your messages.",
    },
    {
      id: "q11",
      prompt:
        'You receive an email with a link: "Your item is out of stock. Add our refund agent on a chat app to get your refund." What do you do?',
      choices: [
        { id: "a", label: "Don't use the link. Check the order independently" },
        { id: "b", label: "Add the agent right away so the refund can go through" },
        { id: "c", label: "Use the link, but only to ask the agent for their name" },
        { id: "d", label: "Reply to the email and ask the agent to confirm the refund" },
      ],
      correctChoiceId: "a",
      explanation:
        "Open the store's official app or a trusted bookmark yourself. Don't follow instructions in the unexpected email.",
    },
    {
      id: "q12",
      prompt: 'Someone handling your "refund" asks you to install an app so they can see your screen. What do you do?',
      choices: [
        { id: "a", label: "Refuse. Your bank login and codes could be exposed" },
        { id: "b", label: "Install it, since it helps you avoid mistakes" },
        { id: "c", label: "Install it, and close the app before you type your PIN" },
        { id: "d", label: "Install it, since they sound polite and helpful" },
      ],
      correctChoiceId: "a",
      explanation:
        "Sharing your screen can expose your account details, passwords, and codes. Don't share your screen or give a stranger control of your device.",
    },
    {
      id: "q13",
      prompt:
        'The "refund agent" says they refunded $900 instead of $90 by mistake, and asks you to send back $810. What is true?',
      choices: [
        { id: "a", label: "It's a trick. You never need to send money to get a refund" },
        { id: "b", label: "It's fair to send back the extra refund money right away" },
        { id: "c", label: "Send it by gift card, since a gift card refund is easy to trace" },
        { id: "d", label: "Send half now, and half after you check your bank" },
      ],
      correctChoiceId: "a",
      explanation:
        "There may have been no refund at all. A scammer with control of your device may move money between your own accounts or change what appears on the screen. Never send money to correct a supposed refund mistake.",
    },
    {
      id: "q14",
      prompt: "Which habit helps you most if you need to dispute an online order later?",
      choices: [
        { id: "a", label: "Taking screenshots of the item page and your order" },
        { id: "b", label: "Ordering quickly before the price changes" },
        { id: "c", label: "Deleting the order emails once the item arrives" },
        { id: "d", label: "Paying with a gift card to keep the whole order simple" },
      ],
      correctChoiceId: "a",
      explanation:
        "Screenshots of the item page, the price, and your order confirmation help show what you were promised if you need to dispute a charge.",
    },
    {
      id: "q15",
      prompt:
        "A store you've never used has photos and descriptions copied from resale listings. How should you see this?",
      choices: [
        { id: "a", label: "That's a sign of a fake store" },
        { id: "b", label: "It must be a partner of the resale site" },
        { id: "c", label: "New items are guaranteed to be real" },
        { id: "d", label: "Low prices are normal for a store like that" },
      ],
      correctChoiceId: "a",
      explanation:
        "Some fake stores copy photos and descriptions from other sites, including resale listings. If you see this, don't order.",
    },
    {
      id: "q16",
      prompt: "You paid by credit card, but nothing arrived and the store won't answer. What should you do first?",
      choices: [
        { id: "a", label: "Call your card issuer right away and dispute the charge" },
        { id: "b", label: "Wait a few months for the store to reply" },
        { id: "c", label: "Order again from the same store" },
        { id: "d", label: "Ignore your card statement until the next bill comes in" },
      ],
      correctChoiceId: "a",
      explanation:
        "Call the issuer promptly. To preserve federal billing-error rights, send a written dispute to the designated billing dispute address so it arrives within 60 days after the first statement showing the error was sent. Even if more time has passed, ask the issuer what options remain.",
    },
    {
      id: "q17",
      prompt: "You paid a store by bank transfer, and then you realize it was a scam. What should you do first?",
      choices: [
        { id: "a", label: "Call your bank right away and ask about stopping it" },
        { id: "b", label: "Send the store more money from your bank to get it shipped" },
        { id: "c", label: "Say nothing, since it's embarrassing" },
        { id: "d", label: "Wait to see if the site disappears" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact your bank right away and ask whether the transfer can be stopped or reversed. The sooner you act, the better your chances, but money may not all come back.",
    },
    {
      id: "q18",
      prompt: "A fake store has disappeared. Which record helps identify the website you used?",
      choices: [
        { id: "a", label: "The full web address" },
        { id: "b", label: "Only the delivery date" },
        { id: "c", label: "Only the price" },
        { id: "d", label: "Only the size you ordered" },
      ],
      correctChoiceId: "a",
      explanation:
        "The full web address helps identify the site even after it stops loading. Keep it when you report the scam.",
    },
    {
      id: "q19",
      prompt: "You made an account on a fake store, with a password you also use on other sites. What should you do?",
      choices: [
        { id: "a", label: "Change it on each of those sites, to different passwords" },
        { id: "b", label: "Nothing, since the fake store is gone" },
        { id: "c", label: "Remember that the fake store had that password" },
        { id: "d", label: "Change all those sites to one new password that they share" },
      ],
      correctChoiceId: "a",
      explanation:
        "Scammers try stolen passwords on other sites. Change each account that used it, and give each one a different password.",
    },
    {
      id: "q20",
      prompt: "After you lost money to a fake store, someone offers to get it back for an upfront fee. What do you do?",
      choices: [
        { id: "a", label: "Say no. It's likely another scam" },
        { id: "b", label: "Pay, since getting your money back is worth it" },
        { id: "c", label: "Pay half now and half after the money comes back" },
        { id: "d", label: "Send them your card number so they can start" },
      ],
      correctChoiceId: "a",
      explanation:
        "Offers to recover your money for a fee are a common follow-up scam. Say no, and report the offer to the FTC.",
    },
    {
      id: "q21",
      prompt: "You paid a fake store with a gift card. What should you do?",
      choices: [
        { id: "a", label: "Contact the gift card company and keep the card and receipt" },
        { id: "b", label: "Throw the card away, since it's already used" },
        { id: "c", label: "Buy another gift card to unlock a refund" },
        { id: "d", label: "Do nothing, since money on a gift card can never be traced or frozen" },
      ],
      correctChoiceId: "a",
      explanation:
        "Contact the company that issued the card right away. Ask it to freeze any remaining balance, and keep the card and receipt.",
    },
    {
      id: "q22",
      prompt: "Which website accepts complaints about fake online stores for the Federal Trade Commission?",
      choices: [
        { id: "a", label: "ReportFraud.ftc.gov" },
        { id: "b", label: "IdentityTheft.gov" },
        { id: "c", label: "DoNotCall.gov" },
        { id: "d", label: "ic3.gov" },
      ],
      correctChoiceId: "a",
      explanation:
        "ReportFraud.ftc.gov is the FTC's reporting site. The FBI accepts internet crime reports separately at ic3.gov.",
    },
  ],
};
