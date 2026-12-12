import type { Post } from "./types";

// Steps follow GOtv Nigeria's own E16 help pages (gotvafrica.com/en-ng/e16).
// Don't add USSD or SMS short codes here without checking them there first:
// they differ by country.
export const fixE16: Post = {
  slug: "fix-e16-error-gotv-dstv",
  title: "How to Fix the E16 Error on GOtv and DStv (and Check Your Subscription)",
  metaTitle: "How to Clear E16 on GOtv and DStv in Nigeria",
  description:
    "Paid for GOtv or DStv and still seeing E16? What the error means, how to clear it yourself in minutes, and how to check what you owe before you renew.",
  excerpt:
    "You don pay, but the screen still says E16. Here's what the error means, how to clear it yourself, and how to stop it happening next month.",
  category: "Bills",
  tags: ["bills"],
  published: "2026-12-12",
  updated: "2026-12-12",
  cover: { kind: "art", src: "/art/bills.webp" },
  photo: "tv",
  body: [
    {
      type: "answer",
      text: "**E16** means your decoder isn't authorised to show the channels, usually because the subscription expired or a new payment hasn't reached the decoder yet. Switch the decoder **on**, tune to a channel, then use **Fix errors** on the GOtv or DStv app, website, USSD or WhatsApp self-service and choose **E16**. Leave the decoder on: it can take about **15 minutes** to clear.",
    },
    {
      type: "p",
      text: "Match day, the boys are seated, suya don land, and the screen says E16. Or you renewed GOtv ten minutes ago and it still won't show. E16 is the most common decoder error in Nigeria, and the good news is that you can almost always clear it yourself without calling anybody.",
    },
    {
      type: "p",
      text: "This guide explains what E16 means, how to clear it on GOtv and DStv, how to check what you owe, and how to avoid it next time.",
    },
    { type: "h2", text: "What E16 means" },
    {
      type: "p",
      text: "E16 is the decoder telling you it isn't allowed to show the package you're trying to watch. It almost always comes from one of these:",
    },
    {
      type: "ul",
      items: [
        "**Your subscription expired** and you haven't renewed yet.",
        "**You just paid, but the decoder hasn't received the update.** This often happens when the decoder was off while you paid.",
        "**You changed your package** and the decoder is still waiting for the new one.",
        "**The payment went to a different IUC or smartcard number**, so it renewed someone else's decoder.",
      ],
    },
    { type: "h2", text: "What's happening on your screen?" },
    {
      type: "picker",
      question: "Which of these sounds like you?",
      options: [
        {
          label: "E16, and I haven't paid yet",
          result:
            "Your subscription has run out. Renew your package (on Pyker it takes seconds), keep the decoder on and tuned to a channel, and the picture should come back shortly. If it doesn't, use Fix errors as below.",
        },
        {
          label: "E16 right after paying",
          result:
            "The payment hasn't reached the decoder yet. Switch the decoder on, tune to a channel, then use Fix errors in the GOtv or DStv app, website, USSD or WhatsApp and pick E16. Wait about 15 minutes with the decoder on.",
        },
        {
          label: "Still E16 after Fix errors and 15 minutes",
          result:
            "Check that you paid for the right IUC or smartcard number: it's on a sticker under the decoder or on screen in the decoder's menu. If the number matches and the error stays, contact GOtv or DStv customer care with your IUC or smartcard number and payment receipt.",
        },
        {
          label: "A different error code",
          result:
            "Other codes mean other problems, like no signal or a smartcard issue. Check the self-service menu for that code, or contact GOtv or DStv customer care.",
        },
      ],
    },
    { type: "h2", text: "How to clear E16 yourself" },
    {
      type: "p",
      text: "GOtv and DStv both have self-service that can clear E16 without a phone call: the website, the mobile app, USSD, WhatsApp and Telegram. The steps are almost the same on each. First:",
    },
    {
      type: "checklist",
      title: "Before you start",
      items: [
        "The decoder is switched on (not on standby)",
        "The TV is on a channel, not a menu",
        "Your subscription is paid, or you've just renewed it",
        "You have your IUC number (GOtv) or smartcard number (DStv) ready",
      ],
    },
    { type: "h3", text: "On the app or website" },
    {
      type: "ol",
      items: [
        "Log in to the GOtv or DStv app, or the self-service website.",
        "Open **Fix errors** (it may be on your dashboard).",
        "Choose your IUC or smartcard number.",
        "Select **E16** and confirm.",
        "Leave the decoder on and tuned to a channel. The error should clear within about 15 minutes.",
      ],
    },
    { type: "h3", text: "On USSD" },
    {
      type: "ol",
      items: [
        "Dial the GOtv or DStv USSD code for Nigeria (shown on their website).",
        "Choose **Fix errors** from the menu.",
        "Confirm your profile and enter your IUC or smartcard number.",
        "Select **E16** from the list of error codes.",
        "Wait for the confirmation message, and keep the decoder on for about 15 minutes.",
      ],
    },
    {
      type: "tip",
      title: "Keep the decoder on when you pay",
      text: "GOtv says a decoder that's off when you pay is a common cause of E16. Switch it on and tune to a channel before you renew, and the payment usually comes through without any fixing at all.",
    },
    { type: "h2", text: "How to check what you owe before you renew" },
    {
      type: "p",
      text: "Not sure if your subscription has run out, or how much is due? Use the same self-service: log in to the app or website, or use the USSD menu, enter your IUC or smartcard number and choose **Check balance**. It shows the balance due on your account.",
    },
    {
      type: "p",
      text: "When you pay on Pyker, you also see the name on the IUC or smartcard before you pay, so you know the money is going to the right decoder.",
    },
    { type: "h2", text: "How to stop E16 from coming back" },
    {
      type: "ul",
      items: [
        "**Renew before the due date,** not on match day. A day early costs you nothing.",
        "**Pay with the decoder on** and tuned to a channel.",
        "**Save your IUC or smartcard number** so you never type it wrong.",
        "**Check the name before you pay.** If it isn't yours or your landlord's, stop and check the number.",
      ],
    },
    { type: "h2", text: "A real example" },
    {
      type: "p",
      text: "Chidi renews his GOtv on Pyker at 7:55pm for the 8pm match. The decoder was off, so when he switches it on: E16. He opens the GOtv app, taps Fix errors, picks his IUC number and E16, and leaves the TV on the channel. Ten minutes later the picture is back, just in time for kick-off. Next month he renews on the 28th, with the decoder on, and there's no E16 at all. And the cashback from both renewals is sitting in his wallet.",
    },
    {
      type: "p",
      text: "Renewing now? See [GOtv](/pay-bills/gotv), [DStv](/pay-bills/dstv) and [StarTimes](/pay-bills/startimes), or the full guide to [paying bills online in Nigeria](/blog/how-to-pay-bills-online-in-nigeria).",
    },
    {
      type: "cta",
      title: "Renew GOtv and DStv with cashback",
      text: "Check the name on the decoder before you pay, renew in seconds and get cashback every time.",
      to: "/pay-bills",
      label: "See bill payments",
    },
  ],
  faq: [
    {
      question: "What does E16 mean on GOtv or DStv?",
      answer:
        "E16 means the decoder isn't authorised to show the channels, usually because the subscription expired or a new payment hasn't reached the decoder yet.",
    },
    {
      question: "How long does E16 take to clear after payment?",
      answer:
        "Usually within about 15 minutes after you use Fix errors, as long as the decoder stays on and tuned to a channel.",
    },
    {
      question: "I paid but still see E16. What should I do?",
      answer:
        "Switch the decoder on, use Fix errors in the GOtv or DStv app, website or USSD and choose E16. If it doesn't clear, check that you paid for the right IUC or smartcard number, then contact customer care.",
    },
    {
      question: "How do I check my GOtv or DStv balance?",
      answer:
        "Log in to the app or self-service website, or use the USSD menu, enter your IUC or smartcard number and choose Check balance.",
    },
  ],
};
