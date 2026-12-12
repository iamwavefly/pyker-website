import type { Block } from "./blog";
import type { CardColor, CardNetwork } from "../data/cards";
import type { FaqItem } from "../seo/meta";

export type ServiceCategory =
  | "streaming"
  | "apps"
  | "ads"
  | "learning"
  | "tools"
  | "shopping"
  | "work"
  | "travel"
  | "gaming";

/** Card types as the Pyker app labels them on "Select card option". */
type CardType = "Standard" | "Lite";

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  metaTitle: string;
  description: string;
  /** Hero intro, specific to this service. */
  intro: string;
  /** The card option to pick in the app for this service, and why. */
  cardType: CardType;
  cardTypeReason: string;
  /** How much to fund, for this service. */
  fundAdvice: string;
  /** Everything after the Pyker setup: the service's own walkthrough. */
  body: Block[];
  faq: FaqItem[];
  card: { color: CardColor; network: CardNetwork };
  /** Slugs of related services, linked at the bottom of the page. */
  related: string[];
  /** ISO date the page content last changed. */
  updated: string;
};

export const PAY_FOR_PATH = "/pay-for";

export function serviceLabel(category: ServiceCategory) {
  return {
    streaming: "Streaming",
    apps: "App stores",
    ads: "Ads",
    learning: "Online courses",
    tools: "AI tools",
    shopping: "Shopping",
    work: "Work tools",
    travel: "Travel",
    gaming: "Gaming",
  }[category];
}

// Rules for this file:
// - Pyker steps use the app's real labels (mobile/app/(cards)).
// - Each service's steps follow its own help centre, checked when written
//   (see `updated`). Keep menu names to the ones those pages use.
// - No prices, plan prices, fees or billing currencies: they change and
//   differ by account. Only add a service once Pyker users have used it.
export const SERVICES: Service[] = [
  {
    slug: "netflix",
    name: "Netflix",
    category: "streaming",
    metaTitle: "How to Pay for Netflix in Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from your naira balance, and add it to Netflix. Plus how to fix an account on hold.",
    intro:
      "Your naira card keeps failing on Netflix? Here's how to set up a Pyker virtual dollar card and add it to your Netflix account, step by step, and what to do if your account goes on hold.",
    cardType: "Standard",
    cardTypeReason:
      "Netflix renews every month, so you want a long-lived card. A Lite card expires on its own, which would eventually stop your renewals.",
    fundAdvice:
      "Fund at least your plan's price. Netflix may also place a small temporary authorisation when you add a card, so a little extra helps.",
    body: [
      { type: "h2", text: "Step 2: Add your card to Netflix" },
      {
        type: "p",
        text: "Netflix lets you change how you pay from your account page at any time. Use a web browser: it always shows the payment options, while some devices don't let you manage payment in the app.",
      },
      {
        type: "ol",
        items: [
          "Go to **netflix.com** and sign in.",
          "Open your **Account** and go to **Manage payment info**.",
          "To replace your current card, select **Update** next to it. To add Pyker as a new method, choose to add a payment method.",
          "Choose credit or debit card and enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Save. Netflix may place a small temporary authorisation to check the card. It's released automatically.",
        ],
      },
      {
        type: "tip",
        title: "Billed through Apple or your network provider?",
        text: "If you pay for Netflix through the App Store or a phone or internet provider, you can't switch it from Netflix. Change it with that provider first, then add your Pyker card on netflix.com.",
      },
      { type: "h2", text: "If your Netflix account is on hold" },
      {
        type: "p",
        text: "Netflix puts an account on hold when a renewal payment fails. To start watching again:",
      },
      {
        type: "ol",
        items: [
          "In Pyker, open your card and tap **Fund card** to top it up.",
          "On netflix.com, go to **Manage payment info** and update your card, even if the details haven't changed.",
          "If the hold doesn't clear straight away, refresh the page.",
        ],
      },
      { type: "h2", text: "Netflix payment errors and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your account is on hold because of a problem with your last payment",
            "Fund your Pyker card, then update your card under **Manage payment info**.",
          ],
          [
            "Your card was declined",
            "Check your card balance, make sure the card isn't frozen, and re-enter the details exactly as shown under **Card details**.",
          ],
          [
            "This card is not supported in this territory",
            "Contact Pyker support with a screenshot so we can check the card with you.",
          ],
          [
            "Sorry, something went wrong (while changing payment)",
            "Wait a few minutes, then try again on netflix.com in a browser.",
          ],
        ],
      },
      { type: "h2", text: "Keep Netflix paid every month" },
      {
        type: "ul",
        items: [
          "Your next billing date is on your Netflix account page. Fund your Pyker card a day or two before it.",
          "Open **View transactions** on your card in Pyker to see each Netflix charge.",
          "Want to stop paying? Cancel your plan on Netflix. Freezing your card stops the payment going through, but it doesn't cancel your subscription.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Netflix in Nigeria with a virtual dollar card?",
        answer:
          "Yes. Netflix accepts Visa and Mastercard, and Pyker users pay for Netflix with their virtual dollar card. Add it under Manage payment info on netflix.com.",
      },
      {
        question: "Why does Netflix decline my naira card?",
        answer:
          "Usually because of your bank: many Nigerian banks limit or block online payments to international merchants on naira cards. A dollar card you fund yourself avoids those limits.",
      },
      {
        question: "Should I choose a Standard or Lite card for Netflix?",
        answer:
          "Standard. Netflix renews every month, and a Lite card expires on its own, which would eventually stop your renewals.",
      },
      {
        question: "Why do I see a small charge when I add my card?",
        answer:
          "Netflix may place a temporary authorisation to check that a new card works. It's a hold, not a payment, and it's released automatically.",
      },
    ],
    card: { color: "black", network: "visa" },
    related: ["spotify", "youtube-premium", "apple"],
    updated: "2026-10-30",
  },
  {
    slug: "apple",
    name: "Apple",
    category: "apps",
    metaTitle: "How to Pay for iCloud & App Store in Nigeria",
    description:
      "Add a Pyker virtual dollar card to your Apple Account for iCloud+, Apple Music and App Store purchases. Step by step, with fixes for common errors.",
    intro:
      "iCloud storage, Apple Music and App Store purchases all charge the card on your Apple Account. Here's how to set up a Pyker virtual dollar card, add it on your iPhone, and make sure Apple charges it first.",
    cardType: "Standard",
    cardTypeReason:
      "Apple keeps your card on file for every purchase and subscription, so you want a long-lived card. A Lite card expires on its own.",
    fundAdvice: "Fund enough for what you're buying, or for your next iCloud+ or other subscription renewal.",
    body: [
      { type: "h2", text: "Step 2: Add your card to your Apple Account" },
      {
        type: "p",
        text: "Once your card is on your Apple Account, it's used for App Store purchases, iCloud+, Apple Music and your other Apple subscriptions. On your iPhone or iPad:",
      },
      {
        type: "ol",
        items: [
          "Open **Settings** and tap your name at the top.",
          "Tap **Payment & Shipping**. Sign in with your Apple Account if asked.",
          "Tap **Add Payment Method**, then choose credit or debit card.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Enter the **name on card** and the **billing address** exactly as Pyker shows them, then tap **Done**.",
        ],
      },
      {
        type: "tip",
        title: "Use the address from your card, not your home",
        text: "Apple checks that the name and billing address match what the card issuer has on file. Use the street, city, state, zip code and country shown under **Card details** in Pyker.",
      },
      { type: "h2", text: "Make Apple charge your Pyker card first" },
      {
        type: "p",
        text: "Apple tries your payment methods in the order they're listed. Put your Pyker card at the top so renewals use it:",
      },
      {
        type: "ol",
        items: [
          "Go to **Settings**, tap your name, then **Payment & Shipping**.",
          "Tap **Edit**.",
          "Touch and hold your Pyker card and drag it to the top.",
          "Tap **Done**.",
        ],
      },
      { type: "h2", text: "Replacing an old card" },
      {
        type: "p",
        text: "If Apple won't let you update an existing card, add your Pyker card as a new payment method first, then remove the old one.",
      },
      { type: "h2", text: "Apple payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "**Add Payment Method** is greyed out",
            "You're probably in a Family Sharing group with purchase sharing on, where only the organiser can add a card. Turn off purchase sharing to use your own card.",
          ],
          [
            "Your payment method was declined",
            "Fund your Pyker card, check it isn't frozen, and make sure the name and billing address match **Card details** exactly.",
          ],
          [
            "There's a billing problem with a previous purchase",
            "An earlier charge failed. Fund your card and update your payment method, then Apple can collect what's owed.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for iCloud in Nigeria with a virtual dollar card?",
        answer:
          "Yes. Add your Pyker card to your Apple Account under Payment & Shipping, and iCloud+ and your other subscriptions renew from it.",
      },
      {
        question: "Why is my card declined on the App Store?",
        answer:
          "Common reasons are not enough balance, a frozen card, or a name and billing address that don't match the card. Use the details shown under Card details in Pyker.",
      },
      {
        question: "Which billing address should I use for Apple?",
        answer:
          "The one shown under Card details in the Pyker app, not your home address. Apple checks it against the card issuer's records.",
      },
      {
        question: "Can I use the card for Apple Music and apps too?",
        answer:
          "Yes. Once it's on your Apple Account, it's used for App Store purchases and all your Apple subscriptions, in the order your payment methods are listed.",
      },
    ],
    card: { color: "black", network: "mastercard" },
    related: ["google-play", "spotify", "netflix"],
    updated: "2026-10-30",
  },
  {
    slug: "google-play",
    name: "Google Play",
    category: "apps",
    metaTitle: "How to Pay on Google Play in Nigeria",
    description:
      "Add a Pyker virtual dollar card to Google Play for apps, games, in-app purchases and subscriptions. Step by step, with fixes for declined payments.",
    intro:
      "Apps, games, in-app purchases and Google subscriptions all charge the card on your Google account. Here's how to set up a Pyker virtual dollar card and add it to Google Play, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "Google saves your card to your account for future purchases and renewals, so you want a long-lived card. A Lite card expires on its own.",
    fundAdvice: "Fund enough for what you're buying, or for your next subscription renewal.",
    body: [
      { type: "h2", text: "Step 2: Add your card to Google Play" },
      {
        type: "ol",
        items: [
          "Open the **Play Store** app and tap your profile picture.",
          "Tap **Payments & subscriptions**, then **Payment methods**.",
          "Tap **Add a payment method** and choose credit or debit card.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Enter the **billing address** exactly as Pyker shows it, then save.",
        ],
      },
      {
        type: "p",
        text: "You can also add the card while buying: choose to add a card at checkout. A card you add during a purchase is saved to your account.",
      },
      {
        type: "tip",
        title: "A different address can get you declined",
        text: "Google says a billing address that doesn't match the card's can cause a payment to be declined. Use the address under **Card details** in Pyker.",
      },
      { type: "h2", text: "One card for your whole Google account" },
      {
        type: "p",
        text: "Your card is saved to your Google account, not just the Play Store, so you can pick it for other Google purchases and subscriptions too. You can see and manage your saved cards at **pay.google.com**.",
      },
      { type: "h2", text: "Set a backup for your subscriptions" },
      {
        type: "p",
        text: "If a renewal fails, Google can try a backup payment method. In the Play Store, go to **Payments & subscriptions**, then **Payment methods**, and look for the backup payment option. What you see can differ between accounts.",
      },
      { type: "h2", text: "Google Play payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your card was declined",
            "Fund your Pyker card, check it isn't frozen, and make sure the billing address matches **Card details**.",
          ],
          [
            "Your transaction cannot be completed",
            "Check your card balance and details, then try again. If it keeps failing, contact Pyker support.",
          ],
          [
            "You can't change the payment method on a family purchase",
            "Only the family manager can add or change a family payment method.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I buy apps on Google Play in Nigeria with a virtual card?",
        answer:
          "Yes. Google Play accepts Visa and Mastercard. Add your Pyker card under Payments & subscriptions in the Play Store.",
      },
      {
        question: "Why does Google Play decline my card?",
        answer:
          "Most often it's not enough balance, a frozen card, or a billing address that doesn't match the card. Use the address shown under Card details in Pyker.",
      },
      {
        question: "Can I pay for in-app purchases and game items?",
        answer: "Yes. In-app purchases are charged through Google Play, so they use the card on your Google account.",
      },
      {
        question: "Does the card work for other Google subscriptions?",
        answer:
          "Your card is saved to your Google account, so you can choose it for other Google purchases. Manage your saved cards at pay.google.com.",
      },
    ],
    card: { color: "blue", network: "visa" },
    related: ["youtube-premium", "apple", "udemy"],
    updated: "2026-10-30",
  },
  {
    slug: "udemy",
    name: "Udemy",
    category: "learning",
    metaTitle: "How to Pay for Udemy Courses in Nigeria",
    description:
      "Buy Udemy courses with a Pyker virtual dollar card: set up the card, fund it for the checkout total, and pay. Plus how to avoid failed payments.",
    intro:
      "Found the course you want but your card fails at checkout? Here's how to buy Udemy courses with a Pyker virtual dollar card, and the small things that stop Udemy payments going through.",
    cardType: "Lite",
    cardTypeReason:
      "Buying one course? A Lite card is made for one-off purchases and expires on its own, so there's nothing to cancel later. If you'll buy courses often or subscribe, choose Standard instead.",
    fundAdvice:
      "Fund the checkout total plus a small buffer. Udemy prices change often with sales, so check the total in your cart first.",
    body: [
      { type: "h2", text: "Step 2: Buy your course on Udemy" },
      {
        type: "ol",
        items: [
          "Add the course to your cart and go to checkout.",
          "Choose to pay by card.",
          "Enter the card number, expiry date and CVV exactly as shown under **Card details** in Pyker.",
          "For the postal code, enter the **zip code** from your card's billing address in Pyker.",
          "Complete the purchase. If Udemy shows an extra confirmation step, follow it.",
        ],
      },
      { type: "h2", text: "Avoid the most common failed payments" },
      {
        type: "p",
        text: "Udemy says most card failures come from the card itself. With a Pyker card you control the balance and details, so check these before you pay:",
      },
      {
        type: "ul",
        items: [
          "**Balance:** your card holds at least the checkout total.",
          "**Details:** the CVV and expiry date match **Card details** exactly.",
          "**VPN:** turn it off. Udemy lists VPNs and changing IP addresses as a cause of failed payments.",
          "**Card status:** your card isn't frozen in Pyker.",
        ],
      },
      { type: "h2", text: "Saw a charge, but the payment failed?" },
      {
        type: "p",
        text: "Udemy explains that a failed payment can still show as a temporary hold. It isn't a completed charge and is released automatically, usually within a few business days.",
      },
      { type: "h2", text: "Save your card for your next course" },
      {
        type: "p",
        text: "Udemy lets you save a card to your account and delete it later. If you used a Lite card, remember it will expire on its own. For regular purchases, a Standard card saves you setting up a new one each time.",
      },
      { type: "h2", text: "Udemy payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          ["Payment failed or declined", "Fund your Pyker card for the full total, turn off any VPN, and try again."],
          [
            "Postal code rejected",
            "Enter the zip code from your card's billing address under **Card details** in Pyker.",
          ],
          [
            "A charge appears but you didn't get the course",
            "It's likely a temporary hold from a failed attempt. It's released automatically within a few business days.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I buy Udemy courses in Nigeria with a virtual card?",
        answer:
          "Yes. Udemy accepts major international cards, including Visa and Mastercard. Pay with your Pyker card at checkout.",
      },
      {
        question: "Should I use a Standard or Lite card for Udemy?",
        answer:
          "For a single course, Lite: it's made for one-off purchases and expires on its own. If you'll buy often or subscribe, choose Standard.",
      },
      {
        question: "What postal code do I enter on Udemy?",
        answer: "The zip code from your card's billing address, shown under Card details in the Pyker app.",
      },
      {
        question: "Why was I charged when my Udemy payment failed?",
        answer:
          "A failed payment can show as a temporary hold. It isn't a completed charge and is released automatically, usually within a few business days.",
      },
    ],
    card: { color: "indigo", network: "visa" },
    related: ["coursera", "claude", "canva"],
    updated: "2026-10-30",
  },
  {
    slug: "claude",
    name: "Claude",
    category: "tools",
    metaTitle: "How to Pay for Claude Pro in Nigeria",
    description:
      "Subscribe to Claude Pro or Max with a Pyker virtual dollar card. Set up the card, subscribe on the web, and switch your billing card, step by step.",
    intro:
      "Here's how to pay for a Claude plan from Nigeria with a Pyker virtual dollar card: set up the card, subscribe on the web, and keep your plan renewing without failed payments.",
    cardType: "Standard",
    cardTypeReason:
      "Claude plans renew automatically, so you want a long-lived card. A Lite card expires on its own, which would eventually stop your renewals.",
    fundAdvice:
      "Fund at least your plan's price. If you upgrade partway through a billing cycle, Claude charges you straight away, so fund before you upgrade.",
    body: [
      { type: "h2", text: "Step 2: Subscribe to Claude on the web" },
      {
        type: "p",
        text: "Subscribe at **claude.ai** in a browser. If you subscribe in the Claude app on iPhone or Android, Apple or Google bills you instead, and you'd manage payment in that app store.",
      },
      {
        type: "ol",
        items: [
          "Sign in at **claude.ai**.",
          "Go to **Settings**, then **Billing**, and choose to upgrade.",
          "Pick your plan and continue to payment.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker, with the billing address shown there.",
          "Confirm. Your plan starts and renews from this card.",
        ],
      },
      { type: "h2", text: "Already subscribed? Switch to your Pyker card" },
      {
        type: "ol",
        items: [
          "On claude.ai, go to **Settings**, then **Billing**.",
          "Select **Update** next to your payment method.",
          "Enter your Pyker card details and save.",
        ],
      },
      {
        type: "p",
        text: "Your Pyker card becomes your default, and future renewals are charged to it. Claude keeps one card on file, so the new card replaces the old one.",
      },
      { type: "h2", text: "How Claude bills your card" },
      {
        type: "ul",
        items: [
          "Your plan renews automatically on your billing date. Fund your Pyker card before then.",
          "Upgrading partway through a cycle charges you right away and starts a new billing cycle.",
          "Your billing address comes from your card, so enter the one shown in Pyker.",
          "Invoices are under **Settings**, then **Billing**.",
        ],
      },
      { type: "h2", text: "Claude payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your card was declined",
            "Fund your Pyker card, check it isn't frozen, and re-enter the details from **Card details**.",
          ],
          [
            "Your plan was downgraded",
            "A renewal probably failed. Fund your card, then check the payment status and update your card under **Settings**, then **Billing**.",
          ],
          [
            "You can't find the payment settings",
            "You may have subscribed in the iPhone or Android app. Manage that subscription in the App Store or Google Play.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Claude Pro in Nigeria with a dollar card?",
        answer:
          "Yes. Claude accepts credit and debit cards on the web. Subscribe at claude.ai with your Pyker virtual dollar card.",
      },
      {
        question: "How do I change the card on my Claude plan?",
        answer:
          "On claude.ai, go to Settings, then Billing, and select Update next to your payment method. The new card replaces the old one for renewals.",
      },
      {
        question: "Why was I charged straight away when I upgraded?",
        answer:
          "Upgrading partway through a billing cycle is charged immediately and starts a new cycle. Fund your card before you upgrade.",
      },
      {
        question: "Can I use the same card for ChatGPT?",
        answer: "Yes. Our guide on paying for ChatGPT Plus in Nigeria walks through it.",
      },
    ],
    card: { color: "brown", network: "visa" },
    related: ["canva", "udemy", "coursera"],
    updated: "2026-10-30",
  },
  {
    slug: "tiktok-ads",
    name: "TikTok Ads",
    category: "ads",
    metaTitle: "How to Pay for TikTok Ads in Nigeria",
    description:
      "Run TikTok ads from Nigeria with a Pyker virtual dollar card. Add it in TikTok Ads Manager, choose manual or automatic payment, and keep ads live.",
    intro:
      "Here's how to pay for TikTok ads from Nigeria with a Pyker virtual dollar card: set up the card, add it in TikTok Ads Manager, and fund it the right way for how your account is billed.",
    cardType: "Standard",
    cardTypeReason:
      "Your ad account charges or tops up from this card for as long as you advertise, so you want a long-lived card. A Lite card expires on its own.",
    fundAdvice:
      "How much depends on your billing option (see below): the top-up amount for manual payment, or enough to cover your billing threshold for automatic payment.",
    body: [
      { type: "h2", text: "Step 2: Add your card in TikTok Ads Manager" },
      {
        type: "ol",
        items: [
          "In TikTok Ads Manager, open **Tools**, then **Billing** under Settings.",
          "Go to the **Payment** page and click to add a payment method.",
          "Choose credit or debit card.",
          "Enter the card details and billing address from **Card details** in Pyker, then submit.",
        ],
      },
      {
        type: "p",
        text: "The payment methods you see depend on your billing country, billing option and currency, so your screen may differ slightly. Ads Manager lets you add more than one payment method.",
      },
      { type: "h2", text: "Manual or automatic payment: how to fund your card" },
      {
        type: "table",
        head: ["", "Manual payment", "Automatic payment"],
        rows: [
          [
            "How it works",
            "You add balance to your ad account before your ads run.",
            "TikTok charges your card when you reach your billing threshold or bill date, whichever comes first.",
          ],
          [
            "Fund your Pyker card",
            "Before each top-up, for the amount you're adding.",
            "Keep enough on it to cover your threshold at all times.",
          ],
          ["Good for", "Fixed budgets and testing campaigns.", "Always-on campaigns."],
        ],
      },
      { type: "h2", text: "Add balance with your Pyker card (manual payment)" },
      {
        type: "ol",
        items: [
          "Fund your Pyker card for the amount you want to add.",
          "In Ads Manager, go to **Billing**, then the **Payment** section, and click **Add Balance**.",
          "Enter the amount, select your Pyker card, and complete the payment.",
        ],
      },
      { type: "h2", text: "Keep your campaigns running" },
      {
        type: "ul",
        items: [
          "TikTok needs enough balance before and throughout your campaign. Top up before your balance runs low.",
          "If a charge fails, pay the outstanding balance from **Billing** after funding your card.",
          "Add a second payment method as a backup so one failed charge doesn't stop delivery.",
          "Check **View transactions** on your card in Pyker to match each TikTok charge.",
        ],
      },
      { type: "h2", text: "TikTok Ads payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your card was declined",
            "Fund your Pyker card, check it isn't frozen, and re-enter the details and billing address from **Card details**.",
          ],
          [
            "Your ads stopped delivering",
            "Your balance or a charge may have run out. Fund your card, then add balance or pay the outstanding amount in **Billing**.",
          ],
          [
            "Card isn't an option",
            "Available methods depend on your billing country, billing option and currency. Check your account's billing settings.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for TikTok ads in Nigeria with a virtual card?",
        answer: "Yes. Add your Pyker virtual dollar card as a payment method in TikTok Ads Manager, under Billing.",
      },
      {
        question: "Should I use manual or automatic payment?",
        answer:
          "Manual payment means you add balance before ads run, so you only fund your card when you top up. Automatic payment charges your card at your billing threshold, so keep enough on it at all times.",
      },
      {
        question: "Why did my TikTok ads stop running?",
        answer:
          "Usually the account ran out of balance or a charge failed. Fund your Pyker card, then add balance or pay the outstanding amount in Billing.",
      },
      {
        question: "Can I add more than one card?",
        answer: "Yes. Ads Manager supports more than one payment method, which is a good backup if a charge fails.",
      },
    ],
    card: { color: "pink", network: "mastercard" },
    related: ["facebook-instagram-ads", "google-ads", "canva"],
    updated: "2026-10-30",
  },
  {
    slug: "spotify",
    name: "Spotify",
    category: "streaming",
    metaTitle: "How to Pay for Spotify Premium in Nigeria",
    description:
      "Pay for Spotify Premium with a Pyker virtual dollar card: set up the card, add it on your Spotify account page, and keep Premium from lapsing.",
    intro:
      "Here's how to pay for Spotify Premium from Nigeria with a Pyker virtual dollar card: set up the card, add it to your Spotify account, and what happens if a payment fails.",
    cardType: "Standard",
    cardTypeReason:
      "Premium renews every month, so you want a long-lived card. A Lite card expires on its own, which would eventually stop your renewals.",
    fundAdvice:
      "Fund at least your plan's price. Spotify may place a small temporary authorisation when you add a card, so a little extra helps.",
    body: [
      { type: "h2", text: "Step 2: Add your card to Spotify" },
      {
        type: "p",
        text: "Manage payment on Spotify's website. If your Premium is billed by an app store or a phone or internet partner, payment is handled there instead (see the tip below).",
      },
      {
        type: "ol",
        items: [
          "Log in to your account page at **spotify.com**.",
          "Find your plan and select **Update** next to your payment method. Not subscribed yet? Choose a Premium plan and pick card at checkout.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Save. A change of card applies from your next billing date.",
        ],
      },
      {
        type: "p",
        text: "Spotify may place a small temporary authorisation to check a new card. It's a hold, not a payment, and it disappears shortly.",
      },
      {
        type: "tip",
        title: "Billed by a partner?",
        text: "If Premium came with your phone or internet plan, Spotify can't change the card. Manage it with that provider, or end that billing and subscribe on spotify.com with your Pyker card.",
      },
      { type: "h2", text: "If a Spotify payment fails" },
      {
        type: "p",
        text: "You don't lose Premium straight away. Spotify tries the payment again over the next few days, so fund your Pyker card in that window and the retry can go through.",
      },
      { type: "h2", text: "Paying for Family or Duo" },
      {
        type: "p",
        text: "On Family and Duo plans, the plan manager pays for everyone. Only the manager adds the Pyker card; members don't pay separately.",
      },
      { type: "h2", text: "Spotify payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your payment failed",
            "Fund your Pyker card within the next few days so Spotify's retry goes through, and check the details match **Card details**.",
          ],
          [
            "You can't change your payment details",
            "Your plan is probably billed by a partner or app store. Manage it there, or subscribe on spotify.com instead.",
          ],
          [
            "A small charge appeared when you added your card",
            "It's a temporary authorisation to check the card. It disappears shortly.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Spotify Premium with a virtual card in Nigeria?",
        answer:
          "Yes. Spotify accepts Visa and Mastercard. Add your Pyker virtual dollar card on your account page at spotify.com.",
      },
      {
        question: "Do I lose Premium if a payment fails?",
        answer:
          "Not straight away. Spotify retries the payment over the next few days, so fund your Pyker card and the retry can go through.",
      },
      {
        question: "When does a new card start being charged?",
        answer: "From your next billing date. Your current period stays paid on the old method.",
      },
      {
        question: "Can I pay for Spotify Family with it?",
        answer: "Yes. The plan manager adds the Pyker card, and the whole plan renews from it.",
      },
    ],
    card: { color: "indigo", network: "mastercard" },
    related: ["youtube-premium", "netflix", "prime-video"],
    updated: "2026-10-30",
  },
  {
    slug: "youtube-premium",
    name: "YouTube Premium",
    category: "streaming",
    metaTitle: "How to Pay for YouTube Premium in Nigeria",
    description:
      "Pay for YouTube Premium or YouTube Music with a Pyker virtual dollar card. Add it on a computer or in the app, set a backup, and fix declines.",
    intro:
      "Here's how to pay for YouTube Premium or YouTube Music Premium from Nigeria with a Pyker virtual dollar card, on a computer or in the app, and what to do when YouTube can't process your payment.",
    cardType: "Standard",
    cardTypeReason:
      "Premium renews every month, so you want a long-lived card. A Lite card expires on its own, which would eventually stop your renewals.",
    fundAdvice: "Fund at least your plan's price before each renewal.",
    body: [
      { type: "h2", text: "Step 2: Add your card to YouTube Premium" },
      {
        type: "p",
        text: "YouTube Premium is billed through your Google account. If you signed up through Apple on an iPhone, or through Google Play on Android, change your payment there instead.",
      },
      { type: "h3", text: "On a computer" },
      {
        type: "ol",
        items: [
          "Go to **youtube.com/paid_memberships** and click **Manage membership**.",
          "Click **Edit** next to your payment method.",
          "Choose to add a card and enter the number, expiry date, CVV and billing address from **Card details** in Pyker.",
          "Save.",
        ],
      },
      { type: "h3", text: "In the YouTube app" },
      {
        type: "ol",
        items: [
          "Tap your profile picture, then **Purchases and memberships**.",
          "Select your membership and edit the payment method.",
          "Add your Pyker card with the details from **Card details**, then save.",
        ],
      },
      {
        type: "p",
        text: "Not subscribed yet? Visit **youtube.com/premium**, choose a plan, and add your Pyker card at checkout.",
      },
      { type: "h2", text: "Add a backup payment method" },
      {
        type: "p",
        text: "On your membership page, click **Edit** next to **Backup payment method** to add another card. If your main card can't be charged, YouTube uses the backup so your membership keeps going.",
      },
      { type: "h2", text: "If YouTube can't process your payment" },
      {
        type: "ol",
        items: [
          "Fund your Pyker card in the app.",
          "On your membership, select the message **Current payment method could not be processed**.",
          "Choose **Update payment method** and re-enter your Pyker card.",
        ],
      },
      { type: "h2", text: "YouTube Premium payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Current payment method could not be processed",
            "Fund your Pyker card, then select the message and choose **Update payment method**.",
          ],
          [
            "You can't change the payment method",
            "You probably subscribed through Apple or Google Play. Change it in that store.",
          ],
          [
            "Your card was declined",
            "Check your card balance, make sure it isn't frozen, and re-enter the details and billing address from **Card details**.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for YouTube Premium in Nigeria with a dollar card?",
        answer:
          "Yes. YouTube Premium is billed through your Google account, which accepts Visa and Mastercard. Add your Pyker card to your membership.",
      },
      {
        question: "Does this work for YouTube Music Premium?",
        answer: "Yes. YouTube Music Premium is managed and billed the same way.",
      },
      {
        question: "How do I change the card on YouTube Premium?",
        answer:
          "On a computer, go to youtube.com/paid_memberships, click Manage membership, then Edit next to your payment method. In the app, go to Purchases and memberships.",
      },
      {
        question: "Can I add a backup card?",
        answer:
          "Yes. Click Edit next to Backup payment method on your membership. YouTube uses it if your main card can't be charged.",
      },
    ],
    card: { color: "pink", network: "visa" },
    related: ["spotify", "netflix", "google-play"],
    updated: "2026-10-30",
  },
  {
    slug: "facebook-instagram-ads",
    name: "Facebook & Instagram Ads",
    category: "ads",
    metaTitle: "How to Pay for Facebook & Instagram Ads in Nigeria",
    description:
      "Run Facebook and Instagram ads from Nigeria with a Pyker virtual dollar card. Add it to your Meta ad account, manage your threshold, keep ads live.",
    intro:
      "Here's how to pay for Facebook and Instagram ads from Nigeria with a Pyker virtual dollar card: set up the card, add it to your Meta ad account, and keep charges in step with your card balance.",
    cardType: "Standard",
    cardTypeReason:
      "Your ad account charges this card for as long as you advertise, so you want a long-lived card. A Lite card expires on its own.",
    fundAdvice:
      "Keep enough on the card to cover your payment threshold. If your ad account already has an amount due, Meta may charge it as soon as you add the card.",
    body: [
      { type: "h2", text: "Step 2: Add your card to your Meta ad account" },
      {
        type: "p",
        text: "You need to be an admin of the ad account. Facebook and Instagram ads, including boosted posts, are billed through the same Meta ad account.",
      },
      {
        type: "ol",
        items: [
          "Open **Billing & payments** for your ad account, then **Payment settings**.",
          "Choose to add a payment method and pick credit or debit card.",
          "Enter the card number, expiry date, CVV and billing address from **Card details** in Pyker.",
          "Save, and make it your default payment method so charges go to it.",
        ],
      },
      { type: "h2", text: "How Meta charges your card" },
      {
        type: "p",
        text: "Most ad accounts use automatic payments. Meta charges your card each time your spend reaches your **payment threshold**, then again on your monthly bill date for anything left over.",
      },
      {
        type: "tip",
        title: "Pick your payment setting carefully",
        text: "Once an ad account is set up for automatic or manual payments, Meta doesn't let you switch it to the other.",
      },
      { type: "h2", text: "Keep charges within your card balance" },
      {
        type: "ul",
        items: [
          "**Lower your threshold:** in **Billing & payments**, go to **Payment settings** and edit **When you'll pay** under Current balance. A lower threshold takes effect immediately, so each charge stays small.",
          "**Pay early:** use **Pay now** next to Amount due to settle what you owe before you hit your threshold, while your card is funded.",
          "**Match charges:** check **View transactions** on your card in Pyker against your Meta billing history.",
        ],
      },
      { type: "h2", text: "Ads paused?" },
      {
        type: "p",
        text: "A failed charge can stop your ads, but so can your daily spending limit, which is separate from your payment threshold. Check both in **Billing & payments**.",
      },
      { type: "h2", text: "Meta ads payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          ["Your payment failed", "Fund your Pyker card, then pay the amount due from **Payment settings**."],
          [
            "Your ads stopped delivering",
            "Check for a failed payment first, then check whether you've reached your daily spending limit.",
          ],
          [
            "You can't add a payment method",
            "Only ad account admins can manage payment. Ask an admin to add you or to add the card.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Facebook ads in Nigeria with a dollar card?",
        answer:
          "Yes. Add your Pyker card as a payment method in Billing & payments for your ad account, and make it your default.",
      },
      {
        question: "Does the same card work for Instagram ads?",
        answer:
          "Yes. Instagram ads, including boosted posts, are billed through your Meta ad account, so they use its payment method.",
      },
      {
        question: "What is a payment threshold?",
        answer:
          "The amount of spend at which Meta charges your card on automatic payments. You can lower it under Payment settings so each charge stays within your card balance.",
      },
      {
        question: "Why did my Facebook ads stop running?",
        answer:
          "Usually a failed charge or your daily spending limit. Fund your Pyker card and pay the amount due, then check your spending limit.",
      },
    ],
    card: { color: "indigo", network: "visa" },
    related: ["tiktok-ads", "google-ads", "canva"],
    updated: "2026-10-30",
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    category: "ads",
    metaTitle: "How to Pay for Google Ads in Nigeria",
    description:
      "Pay for Google Ads from Nigeria with a Pyker virtual dollar card. Add it in Billing, choose automatic or manual payments, and keep ads running.",
    intro:
      "Here's how to pay for Google Ads from Nigeria, including YouTube ads, with a Pyker virtual dollar card: set up the card, add it in your billing settings, and fund it for how your account pays.",
    cardType: "Standard",
    cardTypeReason:
      "Your ads account charges this card for as long as you advertise, so you want a long-lived card. A Lite card expires on its own.",
    fundAdvice:
      "On automatic payments, keep enough to cover your payment threshold. On manual payments, fund the amount you'll add. A new card may show a small temporary authorisation that drops off within a week.",
    body: [
      { type: "h2", text: "Step 2: Add your card in Google Ads" },
      {
        type: "ol",
        items: [
          "In Google Ads, open the **Billing** menu and go to **Settings**.",
          "Open **Payment methods** and choose to add a payment method.",
          "Enter the card number, expiry date, CVV and billing address from **Card details** in Pyker, then save.",
          "To charge this card, choose **Set as primary payment method** from its **Actions** menu.",
        ],
      },
      {
        type: "p",
        text: "On an organisation account, you need Admin or Billing access to add a payment method.",
      },
      { type: "h2", text: "Automatic or manual payments: how to fund your card" },
      {
        type: "table",
        head: ["", "Automatic payments", "Manual payments"],
        rows: [
          [
            "How it works",
            "Google charges your card after your ads run: on the 1st of each month, and whenever you reach your payment threshold.",
            "You pay before your ads run. Your ads stop when that credit is used up.",
          ],
          [
            "Fund your Pyker card",
            "Keep enough on it to cover your threshold at all times.",
            "Before each payment, for the amount you're adding.",
          ],
          ["Good for", "Always-on campaigns.", "Fixed budgets."],
        ],
      },
      {
        type: "p",
        text: "Whether you can choose depends on the country of your billing address: manual payments aren't available everywhere.",
      },
      { type: "h2", text: "Add funds with your Pyker card (manual payments)" },
      {
        type: "ol",
        items: [
          "Fund your Pyker card for the amount you want to add.",
          "In Google Ads Billing, go to **Summary** and click **Add funds**.",
          "Choose your Pyker card, enter the amount and confirm. Card payments clear almost immediately.",
        ],
      },
      { type: "h2", text: "Google Ads payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your payment was declined",
            "Fund your Pyker card, check it isn't frozen, and make sure the billing address matches **Card details**.",
          ],
          [
            "Your ads stopped running",
            "On manual payments, your credit ran out: add funds. On automatic payments, a charge failed: fund your card and make a payment.",
          ],
          [
            "A small charge appeared when you added your card",
            "It's a temporary authorisation. It drops off automatically within a week.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Google Ads in Nigeria with a dollar card?",
        answer:
          "Yes. Add your Pyker card under Billing, then Settings, then Payment methods, and set it as your primary payment method.",
      },
      {
        question: "Does this cover YouTube ads?",
        answer: "Yes. YouTube ads are run and billed through Google Ads, so they use the same payment method.",
      },
      {
        question: "When does Google Ads charge my card?",
        answer:
          "On automatic payments, on the 1st of each month and whenever you reach your payment threshold. On manual payments, only when you add funds.",
      },
      {
        question: "Why did my Google Ads stop running?",
        answer:
          "Usually your prepaid credit ran out or a charge failed. Fund your Pyker card, then add funds or make a payment in Billing.",
      },
    ],
    card: { color: "blue", network: "mastercard" },
    related: ["facebook-instagram-ads", "tiktok-ads", "youtube-premium"],
    updated: "2026-10-30",
  },
  {
    slug: "coursera",
    name: "Coursera",
    category: "learning",
    metaTitle: "How to Pay for Coursera in Nigeria",
    description:
      "Pay for Coursera courses, certificates and Coursera Plus with a Pyker virtual dollar card. Set up the card, start your plan, and avoid trial charges.",
    intro:
      "Here's how to pay for Coursera from Nigeria with a Pyker virtual dollar card: set up the card, start a course or subscription, and handle free trials and failed payments.",
    cardType: "Standard",
    cardTypeReason:
      "Most Coursera certificates and Coursera Plus are subscriptions that renew, so you want a long-lived card. A Lite card expires on its own.",
    fundAdvice:
      "Fund your subscription price before your free trial ends or your next renewal. Coursera may place a small temporary authorisation to check the card when you sign up.",
    body: [
      { type: "h2", text: "Step 2: Pay on Coursera" },
      {
        type: "ol",
        items: [
          "Choose your course, certificate or Coursera Plus, and select enroll or start your free trial.",
          "Choose to pay by card.",
          "Enter the card number, expiry date, CVV and billing address from **Card details** in Pyker.",
          "Confirm. A small temporary authorisation may appear: it checks the card and isn't charged.",
        ],
      },
      { type: "h2", text: "Already subscribed? Switch to your Pyker card" },
      {
        type: "ol",
        items: [
          "On Coursera, go to **Settings**, then **Payment**.",
          "Click **Edit** next to your current payment method.",
          "Enter your Pyker card details and click **Save**.",
        ],
      },
      {
        type: "p",
        text: "Coursera keeps one payment method at a time, so the Pyker card replaces your old one and is charged for your next subscription payment.",
      },
      { type: "h2", text: "Free trials: don't get caught out" },
      {
        type: "ul",
        items: [
          "When a free trial ends, Coursera automatically charges you for the first month.",
          "Want to keep going? Fund your Pyker card before the trial ends.",
          "Don't want to pay? Cancel within the trial from **Purchases**. Your progress is saved.",
        ],
      },
      { type: "h2", text: "If a Coursera payment fails" },
      {
        type: "p",
        text: "You have **7 days**. Update your payment info within 7 days of a failed charge and Coursera automatically tries again. After 7 days without a successful charge, your subscription is cancelled. So fund your Pyker card, then re-save it under **Settings**, then **Payment**.",
      },
      { type: "h2", text: "Coursera payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your payment failed",
            "Within 7 days, fund your Pyker card and update your payment info. Coursera retries automatically.",
          ],
          [
            "You were charged after a free trial",
            "Trials convert to a paid month automatically. Cancel from **Purchases** to stop future charges.",
          ],
          [
            "Your subscription was cancelled",
            "A charge failed for more than 7 days. Fund your card and subscribe again.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Coursera in Nigeria with a virtual card?",
        answer: "Yes. Coursera accepts Visa and Mastercard. Pay with your Pyker virtual dollar card at checkout.",
      },
      {
        question: "How do I change my card on Coursera?",
        answer:
          "Go to Settings, then Payment, click Edit next to your current method, and save your Pyker card. It replaces the old one.",
      },
      {
        question: "What happens if my Coursera payment fails?",
        answer:
          "Update your payment info within 7 days and Coursera retries automatically. After 7 days without a successful charge, the subscription is cancelled.",
      },
      {
        question: "Will I be charged after my free trial?",
        answer:
          "Yes, for the first month, unless you cancel within the trial from Purchases. Fund your card first if you want to continue.",
      },
    ],
    card: { color: "brown", network: "mastercard" },
    related: ["udemy", "claude", "canva"],
    updated: "2026-10-30",
  },
  {
    slug: "canva",
    name: "Canva",
    category: "tools",
    metaTitle: "How to Pay for Canva Pro in Nigeria",
    description:
      "Pay for Canva Pro with a Pyker virtual dollar card. Set up the card, add it in Canva's billing settings, and keep your plan from dropping to Free.",
    intro:
      "Here's how to pay for Canva Pro from Nigeria with a Pyker virtual dollar card: set up the card, add it in your Canva settings, and keep your plan from dropping to Free.",
    cardType: "Standard",
    cardTypeReason:
      "Canva plans renew automatically, so you want a long-lived card. A Lite card expires on its own, which would eventually stop your renewals.",
    fundAdvice: "Fund at least your plan's price before your free trial ends or your renewal date.",
    body: [
      { type: "h2", text: "Step 2: Add your card to Canva" },
      {
        type: "p",
        text: "Manage payment on canva.com. If you subscribed in the Canva app on iPhone or Android, Apple or Google handles your payment instead.",
      },
      {
        type: "ol",
        items: [
          "Sign in at **canva.com** and open **Settings**, then **Billing**.",
          "Add a payment method, or update the one you have. Not subscribed yet? Choose to upgrade and pick your plan.",
          "Enter the card number, expiry date, CVV and billing address from **Card details** in Pyker.",
          "Save.",
        ],
      },
      {
        type: "p",
        text: "On a team, only owners and administrators can manage the payment method.",
      },
      { type: "h2", text: "Starting with a free trial" },
      {
        type: "ul",
        items: [
          "Canva's free trial is available once per account and once per payment method.",
          "Your trial end date is on the **Billing** page, next to your plan.",
          "Plans renew automatically unless you cancel, so fund your Pyker card before the trial ends.",
        ],
      },
      { type: "h2", text: "If a Canva payment fails" },
      {
        type: "p",
        text: "Canva retries the charge several times within **16 days** of your billing date. If it still fails after 16 days, your subscription is cancelled and your account moves to the Free plan. Fund your Pyker card inside that window.",
      },
      { type: "h2", text: "Canva payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your payment failed",
            "Fund your Pyker card. Canva retries for up to 16 days, or update your card on the **Billing** page.",
          ],
          [
            "Your account moved to the Free plan",
            "Payments failed for more than 16 days. Fund your card and upgrade again.",
          ],
          [
            "You can't change the payment method",
            "You may have subscribed through Apple or Google, or you're not a team owner or administrator.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Canva Pro in Nigeria with a virtual card?",
        answer:
          "Yes. Canva accepts Visa and Mastercard. Add your Pyker card on the Billing page in your Canva settings.",
      },
      {
        question: "What happens if my Canva payment fails?",
        answer:
          "Canva retries several times within 16 days. If it still fails, your subscription is cancelled and your account moves to the Free plan.",
      },
      {
        question: "Can I start a Canva free trial with my Pyker card?",
        answer:
          "Yes, if you haven't used a trial before. Canva's trial is available once per account and once per payment method.",
      },
      {
        question: "Who can change the card on a Canva team?",
        answer: "Only team owners and administrators can manage the payment method.",
      },
    ],
    card: { color: "pink", network: "visa" },
    related: ["claude", "facebook-instagram-ads", "coursera"],
    updated: "2026-10-30",
  },
  {
    slug: "amazon",
    name: "Amazon",
    category: "shopping",
    metaTitle: "How to Pay on Amazon From Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, and add it to Amazon for orders and Prime. Plus fixes for declined payments.",
    intro:
      "Want to order from Amazon or pay for Prime, but your naira card won't go through? Here's how to add a Pyker virtual dollar card to your Amazon account and check out, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "Amazon sends refunds back to the card you paid with, and Prime renews automatically, so you want a card that stays active. A Lite card expires on its own.",
    fundAdvice:
      "Fund the order total shown at checkout, including shipping and any import charges Amazon lists, plus a small buffer.",
    body: [
      { type: "h2", text: "Step 2: Add your card to Amazon" },
      {
        type: "p",
        text: "You can save your Pyker card to your account first, or add it while you check out. Either way, it's saved for your next order.",
      },
      { type: "h3", text: "Save it to your account" },
      {
        type: "ol",
        items: [
          "Sign in to Amazon and open **Your Account**.",
          "Select **Your Payments**, then **Add a payment method**.",
          "Choose to add a credit or debit card and enter the card number, name and expiry date from **Card details** in Pyker.",
          "Enter the billing address shown under **Card details** in Pyker, then save the card.",
        ],
      },
      { type: "h3", text: "Or add it at checkout" },
      {
        type: "ol",
        items: [
          "Add your items to your cart and proceed to checkout.",
          "On **Select a Payment Method**, choose **Add a credit or debit card**.",
          "Enter your Pyker card details and billing address, then place your order.",
        ],
      },
      {
        type: "tip",
        title: "Billing address and delivery address are different",
        text: "Your billing address is the one Pyker shows under Card details. Your delivery address is where the parcel goes. Amazon asks for both, so don't swap them.",
      },
      { type: "h2", text: "Paying for Prime" },
      {
        type: "p",
        text: "Prime is charged to the payment method on your Prime membership. Once your Pyker card is saved, open your Prime membership page and update the payment method to your Pyker card. Fund the card before each renewal date.",
      },
      { type: "h2", text: "If Amazon declines your card" },
      {
        type: "ul",
        items: [
          "**Check the balance.** The card needs to cover the full order total, including shipping and import charges.",
          "**Check the billing address.** It must match **Card details** in Pyker exactly.",
          "**Make sure the card isn't frozen.** Unfreeze it in Pyker, then try again.",
          "**Changing card on an open order?** Updating Your Payments doesn't change open orders. Change the payment on the order itself from Your Orders.",
        ],
      },
      { type: "h2", text: "Refunds" },
      {
        type: "p",
        text: "Amazon refunds a returned or cancelled order to the card you paid with. Keep your Pyker card active (don't terminate it) until any refund has arrived. You'll see it under **View transactions** on your card.",
      },
    ],
    faq: [
      {
        question: "Can I pay on Amazon from Nigeria with a virtual dollar card?",
        answer:
          "Yes. Amazon accepts Visa and Mastercard. Add your Pyker card under Your Payments, or at checkout on the Select a Payment Method page.",
      },
      {
        question: "Can I pay for Amazon Prime with my Pyker card?",
        answer:
          "Yes. Save the card to your account, then set it as the payment method on your Prime membership page. Fund it before each renewal.",
      },
      {
        question: "Where do Amazon refunds go?",
        answer:
          "Back to the card you paid with. Keep your Pyker card active until the refund arrives, then you can withdraw it to your wallet.",
      },
    ],
    card: { color: "black", network: "mastercard" },
    related: ["aliexpress", "temu", "airbnb"],
    updated: "2026-10-31",
  },
  {
    slug: "aliexpress",
    name: "AliExpress",
    category: "shopping",
    metaTitle: "How to Pay on AliExpress From Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, and pay for AliExpress orders. Plus what to do when a payment is declined.",
    intro:
      "Shopping on AliExpress but your naira card keeps failing at checkout? Here's how to pay with a Pyker virtual dollar card, step by step, and what to do if AliExpress asks you to verify the card.",
    cardType: "Standard",
    cardTypeReason:
      "AliExpress refunds cancelled orders and won disputes to the card you paid with, sometimes weeks later. A Standard card stays active for those refunds, while a Lite card expires on its own.",
    fundAdvice:
      "Fund the order total shown at checkout, plus a small buffer. AliExpress may check the card when you add it.",
    body: [
      { type: "h2", text: "Step 2: Pay for your AliExpress order" },
      {
        type: "p",
        text: "The simplest way is to add your Pyker card when you check out. AliExpress saves it so you can pick it next time.",
      },
      {
        type: "ol",
        items: [
          "Add your items to your cart and go to checkout.",
          "Check your shipping address and the order total.",
          "In the payment section, choose to pay with a new card.",
          "Enter the card number, expiry date, CVV and name from **Card details** in Pyker. If you're asked for a billing address, use the one Pyker shows.",
          "Place the order. If AliExpress sends a verification code to your email or phone, enter it to finish.",
        ],
      },
      {
        type: "tip",
        title: "One card, one AliExpress account",
        text: "AliExpress may not let you use the same card on more than one account. Keep your Pyker card on the account you shop with.",
      },
      { type: "h2", text: "If your payment is declined" },
      {
        type: "ul",
        items: [
          "**Check the balance.** The card needs to cover the whole order in one payment.",
          "**Re-enter the details** exactly as shown under **Card details**, including the name on the card.",
          "**Make sure the card isn't frozen** in Pyker.",
          "**Asked to verify?** AliExpress sometimes asks you to confirm a card before it accepts payments from it. Follow the steps it shows, then try again.",
          "Still failing? Contact Pyker support with a screenshot of the message and we'll check the card with you.",
        ],
      },
      { type: "h2", text: "Refunds and disputes" },
      {
        type: "p",
        text: "If an order is cancelled or you win a dispute, AliExpress refunds the card you paid with. Keep your Pyker card active until the refund arrives. You'll see it under **View transactions**, and you can then withdraw it to your wallet.",
      },
    ],
    faq: [
      {
        question: "Can I pay on AliExpress with a Pyker virtual dollar card?",
        answer: "Yes. AliExpress accepts Visa and Mastercard. Add your Pyker card at checkout and it's saved for next time.",
      },
      {
        question: "Why is AliExpress asking me to verify my card?",
        answer:
          "AliExpress sometimes checks a card before accepting payments, especially a new one. Follow the steps it shows. If you get stuck, contact Pyker support.",
      },
      {
        question: "Where does my AliExpress refund go?",
        answer: "Back to the card you paid with. Keep your Pyker card active until the refund arrives.",
      },
    ],
    card: { color: "brown", network: "visa" },
    related: ["temu", "amazon", "shopify"],
    updated: "2026-10-31",
  },
  {
    slug: "temu",
    name: "Temu",
    category: "shopping",
    metaTitle: "How to Pay on Temu From Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, and add it to Temu. Plus fixes for declined payments and how refunds work.",
    intro:
      "Your naira card keeps failing on Temu? Here's how to add a Pyker virtual dollar card to your Temu account and check out, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "Temu refunds orders to the card you paid with, so you want a card that stays active after you shop. A Lite card expires on its own.",
    fundAdvice: "Fund the order total shown at checkout, plus a small buffer.",
    body: [
      { type: "h2", text: "Step 2: Add your card to Temu" },
      {
        type: "ol",
        items: [
          "Sign in to Temu and open your account's payment methods page.",
          "Select **+ Add a credit or debit card**.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "If you're asked for a billing address, use the one shown under **Card details**, not your delivery address. Save the card.",
        ],
      },
      {
        type: "p",
        text: "You can also add the card at checkout: choose to pay by card and enter the same details.",
      },
      {
        type: "tip",
        title: "Need to fix a typo?",
        text: "In the Temu app, select Edit next to your saved card, then Edit your card, and re-enter the details from Pyker.",
      },
      { type: "h2", text: "If Temu declines your card" },
      {
        type: "ul",
        items: [
          "**Check the balance** covers the full order total.",
          "**Match the billing address** to **Card details** in Pyker exactly.",
          "**Unfreeze the card** in Pyker if it's frozen.",
          "Still failing? Contact Pyker support with a screenshot and we'll check the card with you.",
        ],
      },
      { type: "h2", text: "Refunds" },
      {
        type: "p",
        text: "Temu refunds to your original payment method or as Temu credit, depending on what you choose. If it goes to your card, keep your Pyker card active until the refund arrives under **View transactions**.",
      },
    ],
    faq: [
      {
        question: "Can I pay on Temu with a virtual dollar card from Nigeria?",
        answer: "Yes. Temu accepts Visa and Mastercard. Add your Pyker card on your payment methods page or at checkout.",
      },
      {
        question: "Which billing address should I use on Temu?",
        answer:
          "The billing address shown under Card details in the Pyker app. Your delivery address is separate.",
      },
      {
        question: "Can I get my Temu refund back on my Pyker card?",
        answer:
          "Yes, if you choose a refund to your original payment method. Keep the card active until it arrives, then withdraw it to your wallet if you like.",
      },
    ],
    card: { color: "pink", network: "mastercard" },
    related: ["aliexpress", "amazon", "shopify"],
    updated: "2026-10-31",
  },
  {
    slug: "shopify",
    name: "Shopify",
    category: "work",
    metaTitle: "How to Pay for Shopify in Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, and add it to your Shopify billing so your store bills are paid on time.",
    intro:
      "Running a Shopify store from Nigeria? Shopify bills in dollars, and many naira cards fail on recurring international payments. Here's how to pay your Shopify bills with a Pyker virtual dollar card, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "Shopify bills your store on a regular cycle, and an unpaid bill can freeze your store. You need a long-lived card, so don't use Lite, which expires on its own.",
    fundAdvice:
      "Fund at least your next bill, including any app charges, which you'll find under Billing in your Shopify admin. Shopify may also place a small temporary authorisation to check the card.",
    body: [
      { type: "h2", text: "Step 2: Add your card to Shopify billing" },
      {
        type: "ol",
        items: [
          "In your Shopify admin, go to **Settings** > **Billing**.",
          "Click **Billing profile**, then **Add payment method**.",
          "If you're asked to pick a type, choose a card from **Payment method type**.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker, and the billing address Pyker shows. Save.",
        ],
      },
      { type: "h3", text: "Replacing your old card" },
      {
        type: "p",
        text: "Shopify doesn't let you edit a saved card's number. Add your Pyker card as above, then in **Payment methods** open the menu (**⋯**) on the old card and select **Delete**. You need at least one other payment method on file before you can delete one.",
      },
      {
        type: "tip",
        title: "Add a backup method",
        text: "If your main card can't be charged, Shopify can use a backup payment method. Keeping a second method on file helps avoid a missed bill.",
      },
      { type: "h2", text: "If a Shopify bill fails" },
      {
        type: "ol",
        items: [
          "In Pyker, open your card and tap **Fund card** to top it up.",
          "In Shopify, go to **Settings** > **Billing** and pay the outstanding bill.",
          "If your store still shows as frozen after paying, wait a few minutes and refresh. If it's still frozen after 30 minutes, contact Shopify Support with proof of payment.",
        ],
      },
      {
        type: "p",
        text: "Shopify freezes a store when a bill stays unpaid for 28 days after the first failed attempt. Your store keeps working until then, but don't leave it that long.",
      },
      { type: "h2", text: "Keep your store paid" },
      {
        type: "ul",
        items: [
          "Check your billing date and upcoming charges under **Settings** > **Billing**, and fund your Pyker card a few days before.",
          "Apps you install can add charges to your Shopify bill. Count them when you fund your card.",
          "Use **Card statement** in Pyker to match each Shopify charge to your bills.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Shopify in Nigeria with a virtual dollar card?",
        answer:
          "Yes. Shopify bills accept Visa and Mastercard. Add your Pyker card under Settings > Billing > Billing profile in your Shopify admin.",
      },
      {
        question: "Why did Shopify reject my naira card?",
        answer:
          "Shopify bills recur and are charged in dollars. Many naira cards block recurring international payments. A dollar card you fund yourself avoids those limits.",
      },
      {
        question: "What happens if my Shopify bill isn't paid?",
        answer:
          "Shopify retries, and freezes your store if the bill is still unpaid 28 days after the first failed attempt. Fund your card and pay the bill under Settings > Billing.",
      },
    ],
    card: { color: "indigo", network: "mastercard" },
    related: ["canva", "facebook-instagram-ads", "google-ads"],
    updated: "2026-10-31",
  },
  {
    slug: "upwork",
    name: "Upwork",
    category: "work",
    metaTitle: "How to Buy Upwork Connects in Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, add it as your Upwork billing method, and buy Connects or a membership.",
    intro:
      "Need Connects to send proposals on Upwork? You need a billing method on your account first, and many naira cards are declined. Here's how to add a Pyker virtual dollar card to Upwork and buy Connects, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "Upwork keeps your billing method on file for every Connects purchase and for membership renewals, so you want a long-lived card. A Lite card expires on its own.",
    fundAdvice: "Fund the cost of the Connects bundle or membership you're buying, plus a small buffer.",
    body: [
      { type: "h2", text: "Step 2: Add your card as a billing method" },
      {
        type: "ol",
        items: [
          "On Upwork, go to **Settings** > **Billing & Payments**.",
          "Choose **Add a billing method**, then pick the payment card option.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Enter the billing address shown under **Card details**. Address line 1 and line 2 together can be up to 60 characters. Save.",
        ],
      },
      { type: "h2", text: "Step 3: Buy Connects" },
      {
        type: "ol",
        items: [
          "Open your profile menu and select **Connects**.",
          "Choose a bundle and confirm the purchase.",
        ],
      },
      {
        type: "tip",
        title: "Have earnings on Upwork?",
        text: "Upwork uses your earnings balance first. It can't split one purchase between your balance and your card, so if your balance doesn't cover the whole amount, your card is charged instead. You need a verified billing method either way.",
      },
      { type: "h2", text: "If Upwork can't authorise your card" },
      {
        type: "ul",
        items: [
          "**Check the balance** on your Pyker card covers the purchase.",
          "**Re-enter the details** exactly as shown under **Card details**, including the billing address.",
          "**Make sure the card isn't frozen** in Pyker.",
          "If you still see \"We are unable to authorize your card\", contact Pyker support with a screenshot, then Upwork support if needed.",
        ],
      },
      { type: "h2", text: "Paying for a membership" },
      {
        type: "p",
        text: "A Freelancer Plus membership is charged to your billing method each month. Fund your Pyker card before your renewal date, and check charges under **View transactions** on your card.",
      },
    ],
    faq: [
      {
        question: "Can I buy Upwork Connects with a virtual dollar card from Nigeria?",
        answer:
          "Yes. Upwork accepts Visa and Mastercard as a billing method. Add your Pyker card under Settings > Billing & Payments, then buy Connects from your profile menu.",
      },
      {
        question: "Do I need a billing method if I have Upwork earnings?",
        answer:
          "Yes. Upwork requires a verified billing method to buy Connects, even if your earnings will cover the purchase.",
      },
      {
        question: "Why does Upwork charge my card instead of my balance?",
        answer:
          "Upwork can't split a purchase. If your earnings balance doesn't cover the full amount, the whole purchase goes to your billing method.",
      },
    ],
    card: { color: "blue", network: "visa" },
    related: ["linkedin-premium", "microsoft-365", "canva"],
    updated: "2026-10-31",
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    category: "work",
    metaTitle: "How to Pay for Microsoft 365 in Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, add it to your Microsoft account and switch your Microsoft 365 subscription to it.",
    intro:
      "Want Word, Excel and OneDrive storage with Microsoft 365, but your naira card won't renew it? Here's how to add a Pyker virtual dollar card to your Microsoft account and pay for your subscription, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "Microsoft 365 renews automatically, monthly or yearly, so you need a card that lasts. A Lite card expires on its own and would stop your renewals.",
    fundAdvice: "Fund at least your plan's price before you subscribe and before each renewal.",
    body: [
      { type: "h2", text: "Step 2: Add your card to your Microsoft account" },
      {
        type: "ol",
        items: [
          "Sign in at **account.microsoft.com** and open **Payment options**.",
          "Select **Add a new payment method**.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker, and the billing address it shows.",
          "Save. If the card is rejected, try entering the postal code with and without spaces.",
        ],
      },
      { type: "h2", text: "Step 3: Pay for Microsoft 365 with it" },
      {
        type: "p",
        text: "New subscriber? Choose your Pyker card at checkout. Already subscribed with another card? Switch it:",
      },
      {
        type: "ol",
        items: [
          "Go to **account.microsoft.com/services**.",
          "Find Microsoft 365 and select **Manage**.",
          "Select **Change how you pay** and choose your Pyker card.",
        ],
      },
      {
        type: "tip",
        title: "Don't see Change how you pay?",
        text: "Your recurring billing may be off. The subscription then simply ends at the end of its term. Turn recurring billing on, or buy a new subscription with your Pyker card when it ends.",
      },
      {
        type: "tip",
        title: "Bought it through Apple or Google Play?",
        text: "Microsoft can't change billing for subscriptions bought through the App Store or Google Play. Update the card with them instead: see our Apple and Google Play guides.",
      },
      { type: "h2", text: "If your payment is declined" },
      {
        type: "ul",
        items: [
          "**Check the balance** on your Pyker card covers the renewal.",
          "**Match the billing address** to **Card details** in Pyker. Microsoft checks it against the card.",
          "**Make sure the card isn't frozen.**",
          "If your subscription is past due, fund the card and pay the balance from **account.microsoft.com/services**.",
        ],
      },
      { type: "h2", text: "Microsoft 365 for business" },
      {
        type: "p",
        text: "Business plans are billed through the Microsoft 365 admin center, not a personal account. With billing permissions, add your Pyker card under **Billing** > **Payment methods**. Without them, ask your IT administrator.",
      },
    ],
    faq: [
      {
        question: "Can I pay for Microsoft 365 in Nigeria with a virtual dollar card?",
        answer:
          "Yes. Add your Pyker card under Payment options on account.microsoft.com, then choose it for your subscription with Manage > Change how you pay.",
      },
      {
        question: "Can I change the card number on my saved Microsoft card?",
        answer:
          "No. You can edit details like the expiry date or billing address, but for a different card, add a new payment method and move your subscription to it.",
      },
      {
        question: "Why is my Microsoft payment declined?",
        answer:
          "Usually the balance is too low or the billing address doesn't match. Fund your Pyker card and use the billing address from Card details exactly.",
      },
    ],
    card: { color: "blue", network: "mastercard" },
    related: ["linkedin-premium", "canva", "upwork"],
    updated: "2026-10-31",
  },
  {
    slug: "linkedin-premium",
    name: "LinkedIn Premium",
    category: "work",
    metaTitle: "How to Pay for LinkedIn Premium in Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, and pay for LinkedIn Premium. Plus how to switch an existing subscription to it.",
    intro:
      "Want LinkedIn Premium for job hunting or growing your network, but your naira card is declined? Here's how to pay with a Pyker virtual dollar card, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "LinkedIn Premium renews automatically, so you need a long-lived card. A Lite card expires on its own and would stop your renewals.",
    fundAdvice: "Fund at least the plan price shown at checkout, and top up before each renewal.",
    body: [
      { type: "h2", text: "Step 2: Pay for Premium with your Pyker card" },
      {
        type: "p",
        text: "Use LinkedIn on a computer or a mobile browser. You can't add or update payment information in the LinkedIn app.",
      },
      {
        type: "ol",
        items: [
          "On LinkedIn, choose the Premium plan you want and continue to checkout.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Enter the billing country and postal code from the billing address Pyker shows.",
          "Confirm your purchase.",
        ],
      },
      { type: "h2", text: "Already on Premium? Switch to your Pyker card" },
      {
        type: "p",
        text: "Adding a new card doesn't move your subscription to it. You need to do both:",
      },
      {
        type: "ol",
        items: [
          "Open your Premium subscription settings and go to **Manage payment methods**.",
          "Select **Add a payment method** and enter your Pyker card details. Save.",
          "On your subscription, select **Change payment method** and choose your Pyker card.",
        ],
      },
      {
        type: "tip",
        title: "Billing country must match",
        text: "Use the billing country and postal code from Card details in Pyker. A mismatch is a common reason LinkedIn won't accept a card.",
      },
      { type: "h2", text: "If your renewal fails" },
      {
        type: "ul",
        items: [
          "In Pyker, tap **Fund card** to top up your card.",
          "Check the card isn't frozen.",
          "If you have more than one card saved, LinkedIn may try another one. Make sure your Pyker card is the one on your subscription.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for LinkedIn Premium in Nigeria with a virtual dollar card?",
        answer:
          "Yes. LinkedIn accepts Visa and Mastercard. Pay at checkout on a computer or mobile browser with your Pyker card details.",
      },
      {
        question: "Can I update my LinkedIn payment method in the app?",
        answer: "No. LinkedIn doesn't allow payment updates in its mobile app. Use a web browser.",
      },
      {
        question: "Why is my new card not being charged for Premium?",
        answer:
          "Adding a card doesn't switch your subscription. Select Change payment method on your subscription and choose your Pyker card.",
      },
    ],
    card: { color: "indigo", network: "visa" },
    related: ["upwork", "microsoft-365", "coursera"],
    updated: "2026-10-31",
  },
  {
    slug: "airbnb",
    name: "Airbnb",
    category: "travel",
    metaTitle: "How to Pay for Airbnb From Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, and book on Airbnb. Plus fixes for the most common declined payment errors.",
    intro:
      "Booking an Airbnb but your naira card is declined? Here's how to pay with a Pyker virtual dollar card, step by step, and how to fix the errors Airbnb shows most often.",
    cardType: "Standard",
    cardTypeReason:
      "Airbnb may refund you after a cancellation, or charge later for changes to your trip. A Standard card stays active for those. A Lite card expires on its own.",
    fundAdvice:
      "Fund the booking total Airbnb shows before you confirm. Airbnb may also place small temporary authorisations to verify a new card, so add a little extra.",
    body: [
      { type: "h2", text: "Step 2: Book with your Pyker card" },
      {
        type: "ol",
        items: [
          "Choose your stay on Airbnb and select **Reserve**.",
          "In the payment section, choose to add a credit or debit card.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Enter the billing address and postal code exactly as Pyker shows them.",
          "Confirm and pay. If Airbnb shows an authentication request, complete it rather than closing it.",
        ],
      },
      {
        type: "tip",
        title: "Small charges when you add the card?",
        text: "Airbnb verifies a new card with two small temporary authorisations. They're released automatically. They aren't payments.",
      },
      { type: "h2", text: "Airbnb payment errors and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Looks like your bank declined the payment",
            "Check your card balance, then try again and complete any authentication step Airbnb shows.",
          ],
          [
            "Postal code must match your bank's records",
            "Re-enter the postal code and billing address exactly as shown under **Card details** in Pyker.",
          ],
          [
            "This credit card can't be added right now",
            "Airbnb may have flagged unusual activity. Wait up to 24 hours, then try again.",
          ],
          [
            "Can't complete this payment in your currency",
            "Pay in the currency Airbnb suggests. Your Pyker card is a dollar card, so USD is the natural choice.",
          ],
          [
            "There was an error adding your payment method",
            "Check each field carefully, or try adding the card on a different device.",
          ],
        ],
      },
      { type: "h2", text: "Why your balance drops before the host accepts" },
      {
        type: "p",
        text: "When you request a booking, Airbnb holds the full amount on your card. If the host accepts, the hold becomes the charge within about 24 hours. If they decline or the request expires, the hold is released, which can take up to 7 business days. So fund enough for the hold, and don't spend it elsewhere while you wait.",
      },
      { type: "h2", text: "Looking for a Payoneer card for Airbnb?" },
      {
        type: "p",
        text: "Many Nigerians used to book Airbnb with a Payoneer card. Payoneer's card is now a business card: you need a business account that has received payments, and Payoneer says cards aren't available in every country. If you don't qualify, a Pyker card is a personal dollar card you can create in minutes and fund from naira.",
      },
      {
        type: "tip",
        title: "Hosting, not booking?",
        text: "Airbnb can pay hosts out to a Payoneer account, but that's for receiving money. To pay for your own stays, use a card like your Pyker card.",
      },
      { type: "h2", text: "Before and after your trip" },
      {
        type: "ul",
        items: [
          "If you pay in instalments, fund your card before each payment date.",
          "Cancelled? Refunds go back to the card you paid with. Keep your Pyker card active until it arrives.",
          "Track every Airbnb charge and refund under **View transactions** on your card.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Airbnb from Nigeria with a virtual dollar card?",
        answer:
          "Yes. Airbnb accepts Visa and Mastercard. Add your Pyker card when you reserve, using the billing address from Card details.",
      },
      {
        question: "Why did Airbnb put small charges on my card?",
        answer:
          "Airbnb verifies new cards with two small temporary authorisations. They're released automatically.",
      },
      {
        question: "Where does my Airbnb refund go?",
        answer: "To the card you paid with. Keep your Pyker card active until the refund arrives.",
      },
      {
        question: "Can I use a Payoneer card for Airbnb in Nigeria?",
        answer:
          "Payoneer's card is now for eligible business accounts only, and isn't offered in every country. A Pyker virtual dollar card works for Airbnb and you fund it from naira.",
      },
      {
        question: "Why is the full booking amount held on my card?",
        answer:
          "Airbnb holds the total when you request to book. It becomes a charge if the host accepts, or is released within about 7 business days if not.",
      },
    ],
    card: { color: "pink", network: "visa" },
    related: ["amazon", "google-ads", "netflix"],
    updated: "2026-12-13",
  },
  {
    slug: "steam",
    name: "Steam",
    category: "gaming",
    metaTitle: "How to Buy Games on Steam in Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, and buy games or add funds to your Steam Wallet. Plus fixes for declined cards.",
    intro:
      "Your naira card won't go through on Steam? Here's how to buy games and top up your Steam Wallet with a Pyker virtual dollar card, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "Steam refunds eligible purchases to the card you paid with, so keep a card that stays active. A Lite card expires on its own.",
    fundAdvice: "Fund the total shown in your Steam cart, plus a small buffer.",
    body: [
      { type: "h2", text: "Step 2: Pay on Steam with your Pyker card" },
      {
        type: "ol",
        items: [
          "Add a game to your cart, or choose an amount to add to your Steam Wallet.",
          "Select **Purchase for myself**.",
          "Choose Visa or Mastercard as your payment method.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker, and the billing address it shows. Continue.",
          "Review your order, agree to the Steam Subscriber Agreement and select **Purchase**.",
        ],
      },
      {
        type: "tip",
        title: "Top up once, buy many times",
        text: "Adding funds to your Steam Wallet lets you buy several games, or items on the Community Market, without paying by card each time.",
      },
      { type: "h2", text: "If Steam declines your card" },
      {
        type: "ul",
        items: [
          "**Check the balance.** Steam charges the full total in one payment.",
          "**Match the billing address** to **Card details** in Pyker exactly. A mismatch is the most common reason for a decline.",
          "**Make sure the card isn't frozen** in Pyker.",
          "Too many failed attempts can block card purchases for a while. Wait before trying again.",
        ],
      },
      { type: "h2", text: "Refunds" },
      {
        type: "p",
        text: "Steam refunds eligible purchases to the payment method you used, or to your Steam Wallet. If it's your card, keep it active until the refund appears under **View transactions**.",
      },
    ],
    faq: [
      {
        question: "Can I buy Steam games in Nigeria with a virtual dollar card?",
        answer:
          "Yes. Steam accepts Visa and Mastercard. Choose your card at checkout and use the billing address from Card details in Pyker.",
      },
      {
        question: "Can I add funds to my Steam Wallet with my Pyker card?",
        answer: "Yes. Choose an amount to add, then pay with your Pyker card at checkout.",
      },
      {
        question: "Why does Steam keep declining my card?",
        answer:
          "Usually a billing address mismatch or low balance. Fund your card and re-enter the address exactly as Pyker shows it.",
      },
    ],
    card: { color: "black", network: "visa" },
    related: ["playstation", "google-play", "apple"],
    updated: "2026-10-31",
  },
  {
    slug: "playstation",
    name: "PlayStation",
    category: "gaming",
    metaTitle: "How to Pay on PlayStation Store From Nigeria",
    description:
      "Step-by-step: create a Pyker virtual dollar card, fund it from naira, and add it to PlayStation Store on PS5, PS4, web or the PlayStation App.",
    intro:
      "Want games or PlayStation Plus but your naira card won't link? Here's how to add a Pyker virtual dollar card to your PlayStation account on any device, step by step.",
    cardType: "Standard",
    cardTypeReason:
      "PlayStation keeps your card on file, and PlayStation Plus renews automatically. You need a card that lasts, so don't use Lite, which expires on its own.",
    fundAdvice: "Fund the price of what you're buying, or your PlayStation Plus plan, plus a small buffer.",
    body: [
      {
        type: "tip",
        title: "Check your account's region first",
        text: "PlayStation may not link a card registered to an address in a different country from your PlayStation Store region. Your Pyker card's billing address is under Card details in the app.",
      },
      { type: "h2", text: "Step 2: Add your card to PlayStation" },
      { type: "h3", text: "On PS5" },
      {
        type: "ol",
        items: [
          "Go to **Settings** > **Users and Accounts** > **Account** > **Payment and Subscriptions** > **Payment Methods**.",
          "Choose to add a credit or debit card.",
          "Enter the card details from **Card details** in Pyker, then the billing address it shows. Save.",
        ],
      },
      { type: "h3", text: "On PS4" },
      {
        type: "ol",
        items: [
          "Open **PlayStation Store** and scroll to the bottom of the sidebar.",
          "Select **Payment Methods** and choose to add a credit or debit card.",
          "Enter your Pyker card details and billing address. Save.",
        ],
      },
      { type: "h3", text: "On the web or PlayStation App" },
      {
        type: "ol",
        items: [
          "**Web:** sign in to Account Management, open **Payment Method** and select **Add Payment Method**.",
          "**PlayStation App:** tap the **PlayStation Store** icon, open the menu at the top right, then **Payment Methods** > **Add Payment Method**.",
          "Choose the card option and enter your Pyker card details and billing address.",
        ],
      },
      { type: "h2", text: "If your card won't link" },
      {
        type: "ul",
        items: [
          "**Enter the name and address exactly** as shown under **Card details** in Pyker.",
          "**Check you haven't hit the limit.** You can save up to 3 cards on a PlayStation account.",
          "**Check the region.** A card from a different country to your Store region may not link.",
          "**Make sure the card has a balance and isn't frozen.**",
        ],
      },
      { type: "h2", text: "Keep PlayStation Plus paid" },
      {
        type: "p",
        text: "PlayStation Plus renews automatically with the card on your account. Fund your Pyker card before each renewal, and check charges under **View transactions**.",
      },
    ],
    faq: [
      {
        question: "Can I use a virtual dollar card on PlayStation Store from Nigeria?",
        answer:
          "Yes, if your card's country matches your PlayStation Store region. PlayStation may not link a card registered in a different country from your account's region.",
      },
      {
        question: "How many cards can I add to my PlayStation account?",
        answer: "Up to 3 credit or debit cards.",
      },
      {
        question: "Can I pay for PlayStation Plus with my Pyker card?",
        answer: "Yes. Add the card to your account and fund it before each renewal date.",
      },
    ],
    card: { color: "blue", network: "visa" },
    related: ["steam", "google-play", "youtube-premium"],
    updated: "2026-10-31",
  },  {
    slug: "x-premium",
    name: "X Premium",
    category: "work",
    metaTitle: "How to Pay for X Premium in Nigeria",
    description:
      "Pay for X Premium with a Pyker virtual dollar card: subscribe on x.com, keep your blue check renewing, and fix declined payments.",
    intro:
      "Want X Premium for the checkmark, longer posts or creator payouts, but your naira card won't go through? Here's how to subscribe on x.com with a Pyker virtual dollar card and keep it renewing.",
    cardType: "Standard",
    cardTypeReason:
      "X Premium renews automatically, monthly or yearly. A Standard card stays active for every renewal. A Lite card expires on its own and would stop your subscription.",
    fundAdvice:
      "Fund at least the price X shows at checkout, plus any tax it adds, before you subscribe and before each renewal date.",
    body: [
      { type: "h2", text: "Step 2: Subscribe on x.com with your card" },
      {
        type: "p",
        text: "Subscribe on the web, not in the app. Premium bought in the X app on iPhone or Android is billed by Apple or Google, not by your card.",
      },
      {
        type: "ol",
        items: [
          "Log in at **x.com** in your browser.",
          "Select **Premium** from the menu on the left.",
          "Choose your tier, and monthly or yearly billing.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker, with the billing address shown there.",
          "Confirm. Your benefits switch on once the payment goes through.",
        ],
      },
      {
        type: "tip",
        title: "Already subscribed through the app?",
        text: "X says you manage Premium on the platform you subscribed on. If you subscribed in the iPhone or Android app, cancel it there first, then subscribe again on x.com with your Pyker card. Your card can't pay for an app store subscription.",
      },
      { type: "h2", text: "Changing the card on your subscription" },
      {
        type: "p",
        text: "For a web subscription, open your Premium settings on x.com and update the payment method there. Use the details from **Card details** in Pyker. Fund your new card before the next renewal date so the first charge on it goes through.",
      },
      {
        type: "tip",
        title: "Moved to The X Subscription?",
        text: "X now also sells a bundle with Grok, billed from your grok.com account. If you've switched to it, update your card at **grok.com** under **Billing & invoices** > **Payment details**.",
      },
      { type: "h2", text: "Renewals and cancelling" },
      {
        type: "ul",
        items: [
          "Premium renews automatically on the same day each month or year.",
          "To stop it, cancel at least 24 hours before the renewal date.",
          "X doesn't refund amounts you've already paid, so cancel before you're charged, not after.",
          "Upgrading tiers on the web uses up your remaining credit and charges the difference straight away.",
        ],
      },
      { type: "h2", text: "X Premium payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your payment was declined",
            "Check your Pyker card's balance covers the price plus tax, and that the card isn't frozen. Then try again.",
          ],
          [
            "The card won't save",
            "Re-enter the number, expiry, CVV and billing address exactly as **Card details** in Pyker shows them.",
          ],
          [
            "Premium stopped after a renewal",
            "The renewal charge probably failed. Fund your card, then subscribe again from **Premium** on x.com.",
          ],
          [
            "You can't find where to change the card",
            "You probably subscribed in the app. Manage it in the App Store or Google Play instead.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for X Premium in Nigeria with a virtual dollar card?",
        answer:
          "Yes. Subscribe on x.com in your browser and pay with your Pyker card. Subscriptions bought in the X app are billed by Apple or Google instead.",
      },
      {
        question: "Does X Premium renew automatically?",
        answer:
          "Yes, monthly or yearly. Keep your Pyker card funded before each renewal, and cancel at least 24 hours before the renewal date if you want to stop.",
      },
      {
        question: "Will X refund me if I cancel?",
        answer: "X says it doesn't refund amounts already paid. You keep Premium until the end of the period you paid for.",
      },
      {
        question: "Why should I subscribe on the web and not in the app?",
        answer:
          "Only web subscriptions are paid with your own card. In the app, Apple or Google bills you through your app store account.",
      },
    ],
    card: { color: "black", network: "visa" },
    related: ["linkedin-premium", "youtube-premium", "tiktok-ads"],
    updated: "2026-12-13",
  },
  {
    slug: "zoom",
    name: "Zoom",
    category: "work",
    metaTitle: "How to Pay for Zoom Pro in Nigeria",
    description:
      "Upgrade to Zoom Pro with a Pyker virtual dollar card: the checkout steps, how to change your card, and what Zoom's payment errors mean.",
    intro:
      "Meetings cutting off at the time limit? Here's how to upgrade to Zoom Pro from Nigeria with a Pyker virtual dollar card, how to change the card on your plan, and how to fix the errors Zoom shows most.",
    cardType: "Standard",
    cardTypeReason:
      "Zoom bills monthly or yearly until you cancel. A Standard card stays active for every renewal. A Lite card expires on its own and would leave your plan unpaid.",
    fundAdvice:
      "Fund the order total Zoom shows, including tax, before you place the order. Zoom bills in US dollars, which is what your Pyker card holds.",
    body: [
      { type: "h2", text: "Step 2: Upgrade to Pro on zoom.us" },
      {
        type: "p",
        text: "You need to be the account owner or admin, and have no unpaid Zoom invoices.",
      },
      {
        type: "ol",
        items: [
          "Sign in at **zoom.us** and open **Plans and Billing**, then **Plan Management**.",
          "On your Basic plan, select **Upgrade to Pro**.",
          "Choose the number of users and monthly or annual billing, then check the **Order Summary** and select **Continue**.",
          "In **Address**, enter the billing address from **Card details** in Pyker and select **Continue to Payment**.",
          "Enter the card number, expiry date and CVV, then select **Place Order**.",
          "Assign the Pro licence to yourself if Zoom asks.",
        ],
      },
      {
        type: "tip",
        title: "Bought Pro in the iPhone app?",
        text: "Zoom Pro bought in the iOS app is billed by Apple, and Zoom can't cancel or change it from its website. Manage it in your App Store settings.",
      },
      { type: "h2", text: "Changing the card on your Zoom plan" },
      {
        type: "ol",
        items: [
          "Sign in, select your profile picture, then **Plans and Billing**.",
          "Open the **Billing Information** tab and select **Edit** under **Payment Method**.",
          "Enter your Pyker card details. To use a different address, clear **Use the existing address for this payment method** and type the one from **Card details**.",
          "Select **Save Changes**.",
        ],
      },
      {
        type: "p",
        text: "Zoom also lets you add a **Backup Payment Method** under **Billing Information**. It's only charged if a renewal on your main card is declined, so your plan doesn't lapse.",
      },
      { type: "h2", text: "Zoom payment errors and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Invalid address (code 200)",
            "The billing address must match the card's exactly. Copy it from **Card details** in Pyker, field by field.",
          ],
          [
            "Insufficient funds",
            "Fund your Pyker card to cover the order total, including tax.",
          ],
          [
            "This transaction type is not allowed on this credit card",
            "Check your Pyker card isn't frozen, then try again.",
          ],
          [
            "Invalid card number or CVV (codes 202, 208)",
            "Re-enter the details from **Card details** in Pyker.",
          ],
          [
            "Too many attempts",
            "Zoom locks the card for about 30 minutes. Wait, then try once more with the details checked.",
          ],
          [
            "The payment page won't load",
            "Turn off ad blockers or use a private window. Zoom's checkout needs its security check to load.",
          ],
        ],
      },
      { type: "h2", text: "Renewals and cancelling" },
      {
        type: "ul",
        items: [
          "Zoom renews your plan each month or year until you cancel.",
          "Cancel from **Plans and Billing** > **Plan Management** > **Cancel Plan**. You keep Pro until the end of the period you've paid for.",
          "Zoom doesn't refund automatically. Cloud recordings are kept for 30 days after a paid plan ends.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Zoom Pro in Nigeria with a virtual dollar card?",
        answer:
          "Yes. Zoom accepts Visa and Mastercard and bills in US dollars. Upgrade on zoom.us and pay with your Pyker card, using the billing address from Card details.",
      },
      {
        question: "Why does Zoom say my address is invalid?",
        answer:
          "Zoom checks the billing address against the card. Enter the one shown under Card details in Pyker exactly.",
      },
      {
        question: "Can I add a backup card on Zoom?",
        answer:
          "Yes. Add a Backup Payment Method under Billing Information. Zoom only charges it if your main card is declined at renewal.",
      },
      {
        question: "What happens if a Zoom renewal fails?",
        answer:
          "Zoom may suspend paid features if an invoice stays unpaid. Fund your Pyker card and pay the invoice from Plans and Billing.",
      },
    ],
    card: { color: "blue", network: "mastercard" },
    related: ["microsoft-365", "notion", "linkedin-premium"],
    updated: "2026-12-13",
  },
  {
    slug: "adobe",
    name: "Adobe",
    category: "tools",
    metaTitle: "How to Pay for Adobe Creative Cloud in Nigeria",
    description:
      "Pay for Photoshop and Adobe Creative Cloud with a Pyker virtual dollar card: subscribe, change your card, and avoid Adobe's early cancellation fee.",
    intro:
      "Need Photoshop, Premiere Pro or the full Creative Cloud? Here's how to pay for an Adobe plan from Nigeria with a Pyker virtual dollar card, and what to check before you pick a plan.",
    cardType: "Standard",
    cardTypeReason:
      "Adobe plans renew automatically and you can't switch renewal off without cancelling. A Standard card stays active for every payment. A Lite card expires on its own.",
    fundAdvice:
      "Fund the first payment Adobe shows at checkout, then fund before each billing date. On an annual plan paid monthly, you pay every month for 12 months.",
    body: [
      { type: "h2", text: "Before you subscribe: pick the right plan type" },
      {
        type: "p",
        text: "Adobe's most common plan is **annual, paid monthly**. It looks like a monthly plan, but it's a 12-month commitment.",
      },
      {
        type: "ul",
        items: [
          "Cancel within 14 days of buying and Adobe gives a full refund.",
          "Cancel after that and Adobe charges an early termination fee of 50% of what's left on the year.",
          "A **monthly** plan costs more per month but you can cancel any time.",
        ],
      },
      {
        type: "p",
        text: "Adobe states these terms for its plans and they can differ by country, so read the plan summary at checkout before you agree.",
      },
      { type: "h2", text: "Step 2: Subscribe with your Pyker card" },
      {
        type: "ol",
        items: [
          "Open Adobe's Creative Cloud plans page and select **Buy now** on the plan you want.",
          "Sign in to your Adobe account or enter your email, then select **Continue**.",
          "Choose to pay by card and enter the number, expiry date and CVV from **Card details** in Pyker.",
          "Enter the name and billing address exactly as Pyker shows them.",
          "Select **Agree and subscribe**.",
        ],
      },
      {
        type: "tip",
        title: "Adobe checks your card's country",
        text: "Adobe ties a plan to the country you buy it in, and its help pages say to check your payment method is registered in the same country as your account. If Adobe declines your card for this, contact Adobe Customer Care before you try again.",
      },
      { type: "h2", text: "Changing the card on your Adobe plan" },
      {
        type: "ol",
        items: [
          "Sign in to your Adobe account.",
          "In **Plans and payment**, select **Change payment**.",
          "Select **Add new** and enter your Pyker card details, or **Edit** to update your current card.",
          "Save.",
        ],
      },
      {
        type: "p",
        text: "You can't change your card on the billing date itself, so do it a day before or after. If a payment has already failed, Adobe retries it on the new card.",
      },
      { type: "h2", text: "If an Adobe payment fails" },
      {
        type: "ul",
        items: [
          "Your account shows a **Billing issue** alert.",
          "You have up to 30 days from the first failed payment to fix it. On day 30, Adobe suspends the plan.",
          "Fund your Pyker card, then update your payment details or select **Retry** where Adobe offers it.",
          "Once a payment goes through, your apps work again.",
        ],
      },
      {
        type: "table",
        head: ["Why Adobe declines a card", "What to do"],
        rows: [
          ["Not enough funds", "Fund your Pyker card to cover the payment."],
          ["Wrong card details or billing address", "Re-enter them from **Card details** in Pyker."],
          ["The card is frozen", "Unfreeze it in the Pyker app, then retry."],
          ["The card is registered in a different country", "Contact Adobe Customer Care about your plan's country."],
        ],
      },
      {
        type: "tip",
        title: "Bought it in the app?",
        text: "Adobe plans bought through Google Play or the App Store are billed and cancelled there, not on Adobe's site.",
      },
    ],
    faq: [
      {
        question: "Can I pay for Adobe Creative Cloud in Nigeria with a virtual dollar card?",
        answer:
          "Adobe accepts credit cards for Creative Cloud in every country it sells in, and prices plans in US dollars for Nigeria. Subscribe with your Pyker card using the details from Card details. Adobe checks that your card is registered in the same country as your account.",
      },
      {
        question: "Can I cancel Adobe any time?",
        answer:
          "On a monthly plan, yes. On an annual plan paid monthly, you get a full refund within 14 days. After that, Adobe charges 50% of what's left on the year.",
      },
      {
        question: "Can I turn off auto-renewal on Adobe?",
        answer: "No. Adobe plans renew automatically. The only way to stop renewal is to cancel the plan.",
      },
      {
        question: "What happens if my Adobe payment fails?",
        answer:
          "You get a Billing issue alert and up to 30 days to update your payment. After that, Adobe suspends the plan until a payment succeeds.",
      },
    ],
    card: { color: "pink", network: "mastercard" },
    related: ["canva", "midjourney", "microsoft-365"],
    updated: "2026-12-13",
  },
  {
    slug: "notion",
    name: "Notion",
    category: "work",
    metaTitle: "How to Pay for Notion Plus in Nigeria",
    description:
      "Upgrade to Notion Plus with a Pyker virtual dollar card: the steps in Settings, how to change your card, and what happens if a payment fails.",
    intro:
      "Outgrown Notion's free plan? Here's how to upgrade your workspace to Plus or another paid plan from Nigeria with a Pyker virtual dollar card, and how to keep it paid.",
    cardType: "Standard",
    cardTypeReason:
      "Notion bills your workspace every month or year until you downgrade. A Standard card stays active for every renewal. A Lite card expires on its own.",
    fundAdvice:
      "Fund at least the total Notion shows when you upgrade, including VAT. Notion charges you straight away, then on the same day each billing period.",
    body: [
      { type: "h2", text: "Step 2: Upgrade your workspace" },
      {
        type: "p",
        text: "Only a workspace owner can change the plan and billing. Upgrade on the web or desktop app so the card is yours.",
      },
      {
        type: "ol",
        items: [
          "Open Notion and select **Settings** in the sidebar.",
          "Select **Upgrade plan**.",
          "Select **Upgrade** under the plan you want, and check the order summary.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Select **Upgrade now**. Notion charges you immediately and starts a new billing period.",
        ],
      },
      {
        type: "tip",
        title: "Notion adds VAT for Nigeria",
        text: "Notion charges VAT to customers in Nigeria, and works out tax from your billing address. Check the total on the order summary and fund your card to cover it.",
      },
      {
        type: "tip",
        title: "Upgraded on your phone?",
        text: "Plans bought in Notion's iPhone or Android app are billed by Apple or Google Play. They only work for one-person workspaces. To pay with your Pyker card, manage the plan on the web instead.",
      },
      { type: "h2", text: "Changing the card on Notion" },
      {
        type: "ol",
        items: [
          "Go to **Settings** > **Billing**.",
          "Select **Edit method** next to your payment method.",
          "Enter your Pyker card details and select **Update**.",
        ],
      },
      {
        type: "p",
        text: "Your billing address and tax details are also edited under **Settings** > **Billing**.",
      },
      { type: "h2", text: "If a Notion payment fails" },
      {
        type: "ul",
        items: [
          "Notion emails you and retries the payment up to 8 times over about a month.",
          "If every retry fails, your workspace is restricted and then moved to the Free plan.",
          "Fund your Pyker card, then settle the unpaid invoice from the **Upgrade** tab in Settings to get your plan back.",
        ],
      },
      { type: "h2", text: "Monthly or yearly?" },
      {
        type: "p",
        text: "Yearly billing costs less per month. Switch under **Settings** > **Billing** > **Edit period**. Going from monthly to yearly is prorated. Going from yearly to monthly takes effect when your year ends.",
      },
    ],
    faq: [
      {
        question: "Can I pay for Notion in Nigeria with a virtual dollar card?",
        answer:
          "Yes. Notion accepts major credit and debit cards and prices plans in US dollars. Upgrade in Settings and pay with your Pyker card.",
      },
      {
        question: "Does Notion charge VAT in Nigeria?",
        answer:
          "Yes. Notion charges VAT to customers in Nigeria, based on your billing address. It shows on your order summary.",
      },
      {
        question: "What happens if my Notion payment fails?",
        answer:
          "Notion retries up to 8 times in a month. If they all fail, the workspace is restricted and then downgraded to Free. Fund your card and pay the invoice to restore it.",
      },
      {
        question: "Can I get a refund from Notion?",
        answer:
          "Notion refunds you in full if you downgrade within 3 days on a monthly plan, or within 30 days on a yearly plan.",
      },
    ],
    card: { color: "black", network: "mastercard" },
    related: ["zoom", "claude", "microsoft-365"],
    updated: "2026-12-13",
  },
  {
    slug: "prime-video",
    name: "Prime Video",
    category: "streaming",
    metaTitle: "How to Pay for Prime Video in Nigeria",
    description:
      "Pay for Amazon Prime Video in Nigeria with a Pyker virtual dollar card: where to add the card, bank verification, renewals and payment errors.",
    intro:
      "Prime Video is available in Nigeria. Here's how to pay for it with a Pyker virtual dollar card, what Amazon checks when you add a card, and how to fix the payment errors it shows.",
    cardType: "Standard",
    cardTypeReason:
      "Prime Video renews automatically every month. A Standard card stays active for every renewal. A Lite card expires on its own and would end your subscription.",
    fundAdvice:
      "Fund at least the subscription price shown when you sign up, before you start and before each renewal.",
    body: [
      { type: "h2", text: "Step 2: Add your card on primevideo.com" },
      {
        type: "ol",
        items: [
          "Sign in at **primevideo.com** in your browser.",
          "Start your subscription, or open **Account & Settings** if you already have one.",
          "Add a card and enter the number, expiry date and CVV from **Card details** in Pyker, with the billing address shown there.",
          "If Prime Video asks you to verify the card with your bank, complete it rather than closing it.",
        ],
      },
      {
        type: "tip",
        title: "Amazon checks your card's country",
        text: "Amazon accepts Visa and Mastercard from anywhere, but says a card should be registered to an address that matches your Prime Video country. To pay in naira, Amazon needs a card from a Nigerian bank. Your Pyker card is a dollar card, so you pay in dollars.",
      },
      {
        type: "tip",
        title: "Subscribed through Apple?",
        text: "On iPhone and Apple TV, Prime Video may be billed to your Apple account. Change the card in your Apple settings: see our Apple guide.",
      },
      { type: "h2", text: "Changing your card" },
      {
        type: "p",
        text: "Update your payment method from **Account & Settings** on primevideo.com. If you pay for Prime Video as part of an Amazon Prime membership, change it from **Manage Your Memberships & Subscriptions** on Amazon instead.",
      },
      { type: "h2", text: "Renewals" },
      {
        type: "ul",
        items: [
          "Prime Video renews automatically until you cancel.",
          "If your card is declined, Amazon may try another card you've saved. If every card fails, the subscription is cancelled until you add a working one.",
          "Cancel within 3 business days of signing up and Amazon refunds you, minus anything you've watched.",
          "To cancel, go to **Account & Settings** > **Your Account** > **End Subscription**.",
        ],
      },
      { type: "h2", text: "Prime Video payment errors and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your card was declined",
            "Fund your Pyker card, check it isn't frozen, then try again.",
          ],
          [
            "Card details are incorrect",
            "Re-enter the number, expiry and CVV from **Card details** in Pyker.",
          ],
          [
            "Verify your card with your bank",
            "Complete the check on screen. Closing it fails the payment.",
          ],
          [
            "The billing address doesn't match",
            "Use the billing address under **Card details** in Pyker exactly.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Is Prime Video available in Nigeria?",
        answer: "Yes. Amazon lists Nigeria among the countries where Prime Video is available.",
      },
      {
        question: "Can I pay for Prime Video with a virtual dollar card?",
        answer:
          "Amazon accepts Visa and Mastercard from anywhere in the world. Add your Pyker card on primevideo.com with the billing address from Card details. Amazon may ask you to verify the card.",
      },
      {
        question: "Can I pay for Prime Video in naira?",
        answer:
          "Amazon offers naira pricing to subscribers who live in Nigeria and pay with a card from a Nigerian bank. With your Pyker dollar card, you pay in dollars.",
      },
      {
        question: "What happens if my Prime Video payment fails?",
        answer:
          "Amazon may try another saved card. If none work, your subscription is cancelled until you add a card that does. Fund your Pyker card and update your payment method.",
      },
    ],
    card: { color: "blue", network: "visa" },
    related: ["netflix", "amazon", "youtube-premium"],
    updated: "2026-12-13",
  },
  {
    slug: "namecheap",
    name: "Namecheap",
    category: "work",
    metaTitle: "How to Pay for a Domain on Namecheap in Nigeria",
    description:
      "Buy and renew domains and hosting on Namecheap with a Pyker virtual dollar card: checkout, auto-renewal, account balance, and fixes for declined cards.",
    intro:
      "Registering a .com for your business or renewing your hosting? Here's how to pay Namecheap from Nigeria with a Pyker virtual dollar card, and how to make sure your domain never lapses.",
    cardType: "Standard",
    cardTypeReason:
      "Domains and hosting renew every year. A Standard card stays active for renewals and refunds. A Lite card expires on its own, and a missed domain renewal can cost you the name.",
    fundAdvice:
      "Fund the cart total Namecheap shows at checkout. For renewals, fund your card before Namecheap tries it, about 30 days before the domain expires.",
    body: [
      { type: "h2", text: "Step 2: Pay at checkout" },
      {
        type: "ol",
        items: [
          "Add your domain or hosting to the cart on **namecheap.com** and select **Checkout**.",
          "Choose **Secure Card Payment**.",
          "Enter the card number, expiry date and CVV from **Card details** in Pyker, with the billing address shown there.",
          "Confirm your order.",
        ],
      },
      {
        type: "tip",
        title: "Asked to verify your ID?",
        text: "Namecheap's fraud checks can hold an order or lock the account until you verify your identity. If that happens, follow the steps in the email and upload your ID. Paying with a card in your own name and with the right billing address makes this less likely.",
      },
      { type: "h2", text: "Set up auto-renewal so you never lose a domain" },
      {
        type: "ol",
        items: [
          "Go to **Profile** > **Billing** > **Payment Cards** and select **Add New**.",
          "Enter your Pyker card details and tick **Use for auto-renewal**.",
          "Check that auto-renew is switched on for each domain in your **Domain List**.",
        ],
      },
      {
        type: "p",
        text: "Namecheap tries to renew a domain about 30 days before it expires. It charges your **Account Balance** first, then your default card, then any backup cards. Fund your Pyker card before that window.",
      },
      { type: "h2", text: "Or top up your Namecheap balance" },
      {
        type: "p",
        text: "You can add funds to your **Account Balance** with your Pyker card. Renewals and new orders are paid from the balance first, so a topped-up balance is a safety net if your card is low on renewal day.",
      },
      { type: "h2", text: "Namecheap payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "The card was declined",
            "Fund your Pyker card, check it isn't frozen, and re-enter the details from **Card details**.",
          ],
          [
            "The address doesn't match",
            "Use the billing address under **Card details** in Pyker exactly.",
          ],
          [
            "Your order is under review",
            "Namecheap's fraud check is holding it. Follow the email to verify your identity.",
          ],
          [
            "The domain didn't auto-renew",
            "Check the card is marked **Use for auto-renewal** and was funded. Then renew the domain manually before it expires.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I buy a domain on Namecheap with a virtual dollar card from Nigeria?",
        answer:
          "Yes. Namecheap accepts Visa and Mastercard. Pay with your Pyker card at checkout using Secure Card Payment and the billing address from Card details.",
      },
      {
        question: "How do I stop my domain from expiring?",
        answer:
          "Save your Pyker card under Profile > Billing > Payment Cards with Use for auto-renewal ticked, keep auto-renew on for the domain, and fund the card before Namecheap renews it about 30 days before expiry.",
      },
      {
        question: "Why did Namecheap ask for my ID?",
        answer:
          "Its fraud checks sometimes hold an order or account until you verify your identity. Follow the steps in Namecheap's email.",
      },
      {
        question: "Can I pay Namecheap from my account balance?",
        answer:
          "Yes. Top up your Account Balance with your Pyker card. Namecheap uses the balance first for renewals and orders.",
      },
    ],
    card: { color: "brown", network: "mastercard" },
    related: ["shopify", "notion", "google-ads"],
    updated: "2026-12-13",
  },
  {
    slug: "midjourney",
    name: "Midjourney",
    category: "tools",
    metaTitle: "How to Pay for Midjourney in Nigeria",
    description:
      "Subscribe to Midjourney with a Pyker virtual dollar card: where to subscribe, how to change your card, and what to do if your plan is paused.",
    intro:
      "Want to make images with Midjourney? Its plans are paid by card in US dollars. Here's how to subscribe from Nigeria with a Pyker virtual dollar card and keep your plan from being paused.",
    cardType: "Standard",
    cardTypeReason:
      "Midjourney plans renew automatically. A Standard card stays active for every renewal. A Lite card expires on its own, and a failed renewal pauses your plan.",
    fundAdvice:
      "Fund at least your plan's price plus any tax Midjourney adds at checkout, before you subscribe and before each renewal.",
    body: [
      { type: "h2", text: "Step 2: Subscribe on midjourney.com" },
      {
        type: "ol",
        items: [
          "Sign in at **midjourney.com** and open your account page.",
          "Select **Manage Subscription**, then **Subscribe**, and choose a plan and billing period.",
          "On the payment page, enter the card number, expiry date and CVV from **Card details** in Pyker.",
          "Enter the billing address from **Card details**. Midjourney works out tax from it.",
          "Confirm.",
        ],
      },
      {
        type: "p",
        text: "Midjourney charges in US dollars only, which is what your Pyker card holds, so there's no conversion at checkout.",
      },
      { type: "h2", text: "Changing your card" },
      {
        type: "p",
        text: "On your account page, open **Manage Subscription** and select **Edit Billing**. Enter your Pyker card details and save.",
      },
      { type: "h2", text: "If your plan is paused" },
      {
        type: "p",
        text: "When a renewal payment fails, Midjourney pauses your plan and you can't generate images. Fund your Pyker card, check it isn't frozen, then update your card through **Edit Billing** so the payment can go through.",
      },
      { type: "h2", text: "Midjourney payment problems and fixes" },
      {
        type: "table",
        head: ["What you see", "What to do"],
        rows: [
          [
            "Your card was declined",
            "Fund your Pyker card to cover the price plus tax, and check it isn't frozen.",
          ],
          [
            "Your plan is Paused",
            "A renewal failed. Fund your card and update it under **Edit Billing**.",
          ],
          [
            "The billing address is rejected",
            "Use the address under **Card details** in Pyker exactly.",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can I pay for Midjourney from Nigeria?",
        answer:
          "Yes. Subscribe at midjourney.com and pay by card in US dollars. Use your Pyker card and the billing address from Card details.",
      },
      {
        question: "Does Midjourney renew automatically?",
        answer: "Yes. Keep your Pyker card funded before each renewal so your plan isn't paused.",
      },
      {
        question: "Why is my Midjourney plan paused?",
        answer:
          "A renewal payment failed. Fund your Pyker card, then update the card under Manage Subscription > Edit Billing.",
      },
    ],
    card: { color: "indigo", network: "visa" },
    related: ["claude", "canva", "adobe"],
    updated: "2026-12-13",
  },
];

export function servicePath(service: Service) {
  return `${PAY_FOR_PATH}/${service.slug}`;
}

export function findService(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}

/** "An Adobe account", "An X account", "A Udemy account": by sound, not spelling. */
function accountNeeded(name: string) {
  const account = name === "X Premium" ? "X" : name;
  return `${/^([AEIO]|Up|X\b)/.test(account) ? "An" : "A"} ${account} account`;
}

/** The full guide: what you need, the Pyker setup tailored to the service, then its own walkthrough. */
export function serviceGuide(service: Service): Block[] {
  const { name } = service;
  const network = service.card.network === "visa" ? "Visa" : "Mastercard";
  return [
    { type: "h2", text: "What you need" },
    {
      type: "ul",
      items: [
        "The Pyker app, with your account verified (BVN and a quick liveness check).",
        "Naira in your Pyker wallet. Top up by bank transfer, or [sell crypto for naira](/sell-crypto).",
        `${accountNeeded(name)}.`,
      ],
    },
    { type: "h2", text: "Step 1: Set up your card in Pyker" },
    {
      type: "ol",
      items: [
        "**Open Virtual card.** On the Pyker home screen, tap **Virtual card**. If you already have a card, tap **Add card**.",
        `**Choose ${service.cardType}.** Under **Select card option**, pick **${service.cardType}**. ${service.cardTypeReason}`,
        `**Pick a colour and network.** On **Customise your virtual card**, choose a colour, then Visa or Mastercard. ${name} accepts both.`,
      ],
    },
    {
      type: "screens",
      items: [
        {
          src: `/screens/card-option-${service.cardType.toLowerCase()}.webp`,
          alt: `Pyker Select card option screen with ${service.cardType} selected`,
          caption: `Pick ${service.cardType} under Select card option.`,
        },
        {
          src: `/screens/card-customise-${service.card.network}.webp`,
          alt: `Pyker Customise your virtual card screen with ${network} selected`,
          caption: "Choose a colour, then Visa or Mastercard.",
        },
      ],
    },
    {
      type: "ol",
      start: 4,
      items: [
        `**Fund it from your wallet.** Choose **Wallet** as the funding source, enter an amount in USD and tap **Create virtual card**. ${service.fundAdvice} The creation fee is shown before you confirm.`,
        "**Open your card details.** On your card, tap **Card details** and enter your PIN. You'll see the card number, CVV, expiry (**Valid till**), name on card and billing address.",
      ],
    },
    {
      type: "screens",
      items: [
        {
          src: "/screens/card-create-fund.webp",
          alt: "Pyker Fund card screen with Wallet as the funding source and a USD amount field",
          caption: "Fund the card from your naira wallet in USD.",
        },
        {
          src: "/screens/card-details.webp",
          alt: "Pyker Card details screen with card number, CVV, expiry, name and billing address",
          caption: `Everything ${name} asks for, with a copy button on each line.`,
        },
      ],
    },
    {
      type: "tip",
      title: "Keep Card details open",
      text: `You'll copy the card number, CVV, expiry and billing address into ${name} in the next step. Use the billing address Pyker shows, not your home address.`,
    },
    ...service.body,
    {
      type: "cta",
      title: "Don't have a Pyker card yet?",
      text: "Create a USD Visa or Mastercard in about a minute, funded from your naira balance.",
      to: "/virtual-dollar-card",
      label: "Get the card",
    },
  ];
}

export function serviceFaq(service: Service): FaqItem[] {
  return [
    ...service.faq,
    {
      question: "How do I fund my Pyker dollar card?",
      answer:
        "Open your card in the app and tap Fund card. It's paid from your Pyker wallet, which you can top up by bank transfer or by selling crypto for naira.",
    },
    {
      question: "What if my payment is still declined?",
      answer:
        "Check that your card has enough balance and isn't frozen, and that the details match Card details exactly. If it still fails, contact Pyker support and we'll help.",
    },
  ];
}
