import type { Post } from "./types";

export const convertUsdc: Post = {
  slug: "how-to-convert-usdc-to-naira",
  title: "How to Convert USDC to Naira (or Keep It in Dollars)",
  metaTitle: "How to Convert USDC to Naira in Nigeria",
  description:
    "Cash out USDC to naira or keep it as dollars: pick the right network, send to your own Pyker address, and get paid in minutes. No P2P, rate shown upfront.",
  excerpt:
    "Paid in USDC by a client or holding it on an exchange? Here's how to turn it into naira, or keep it in dollars, without picking the wrong network on the way.",
  category: "Selling crypto",
  tags: ["sell", "usdt"],
  published: "2026-12-13",
  updated: "2026-12-13",
  cover: { kind: "coins", ids: ["usd-coin"], tone: "lilac" },
  photo: "stablecoin",
  body: [
    {
      type: "answer",
      text: "Open Pyker, tap **Sell crypto** and pick **USDC**. Choose the **network you're sending from**, copy the address for that network, and send. Pick your NGN Wallet for naira or your USD Wallet to keep dollars. You're credited once the network confirms.",
    },
    {
      type: "p",
      text: "USDC is a stablecoin: a digital dollar issued by Circle, meant to always be worth one US dollar. That makes it popular with Nigerian freelancers, remote workers and traders who want dollars that don't move like Bitcoin does.",
    },
    {
      type: "p",
      text: "Converting it is simple once you get one thing right: the **network**. USDC lives on several blockchains, and the network you send on must match the address you send to. This guide covers that, then the steps, and how to choose between naira and keeping it in dollars.",
    },
    { type: "h2", text: "How much is your USDC worth in naira?" },
    {
      type: "p",
      text: "Type an amount of USDC to see its value in naira at today's Pyker rate, or type naira to see how much USDC you'd need.",
    },
    { type: "converter", coinId: "usd-coin" },
    {
      type: "p",
      text: "Because USDC tracks the dollar, its naira value moves mostly with the dollar rate, not with crypto prices. See today's [USDC to naira rate](/usdc-to-naira) for common amounts from 1 to 1,000 USDC.",
    },
    { type: "h2", text: "The one thing to get right: the network" },
    {
      type: "p",
      text: "The same USDC can sit on Ethereum, Solana, BNB Smart Chain and other networks. Each network has its own addresses. When you send, the network you pick on the sending side must be the network your Pyker address is for.",
    },
    {
      type: "ol",
      items: [
        "Check which network your USDC is on. On an exchange, the withdraw screen lists the networks. In a wallet app, the network shows under the coin name.",
        "In Pyker, choose USDC and pick **that same network**. The app only lists the networks it accepts.",
        "Send on that network. Never mix them: USDC sent on one network to an address for another can be lost.",
      ],
    },
    {
      type: "tip",
      title: "Network fees differ a lot",
      text: "Sending on the Ethereum network can cost several dollars in fees. Networks like Solana usually cost a tiny fraction of that. If your exchange lets you choose, pick a cheaper network that Pyker also lists.",
    },
    { type: "h2", text: "Which network is your USDC on?" },
    {
      type: "picker",
      question: "Where are you sending USDC from?",
      options: [
        {
          label: "An exchange",
          result:
            "Your USDC is just a balance, so you choose the network when you withdraw. Pick one that Pyker lists for USDC, ideally a cheaper one, then generate your Pyker address for that same network.",
        },
        {
          label: "Phantom or Solflare",
          result:
            "Your USDC is on **Solana**. In Pyker, choose USDC and the Solana network if it's listed. Leave a little SOL in your wallet to pay the fee.",
        },
        {
          label: "MetaMask or Trust Wallet",
          result:
            "Check the network shown under USDC: Ethereum, BNB Smart Chain or another. Pick the same one in Pyker. You'll need a little of that network's coin (ETH or BNB) to pay the fee.",
        },
        {
          label: "A client is paying me",
          result:
            "Ask which network they'll send on, generate your Pyker address for that network, and send them that address. Say clearly which network it's for.",
        },
      ],
    },
    { type: "h2", text: "How to convert USDC to naira, step by step" },
    {
      type: "checklist",
      title: "Before you send",
      items: [
        "My Pyker account is verified (BVN and liveness check done)",
        "I know which network my USDC is on",
        "I've picked the same network in Pyker",
        "I'm sending more than the minimum shown, after fees",
        "I'll paste or scan the address, never type it",
      ],
    },
    {
      type: "ol",
      items: [
        "Open Pyker, tap **Sell crypto** and choose **USDC**.",
        "Pick the network you're sending from.",
        "Choose your **NGN Wallet** for naira, or your **USD Wallet** to keep dollars.",
        "Copy or scan your USDC address. The live rate and minimum are on the same screen.",
        "Send from your exchange or wallet on the same network, then follow it in the app until it's credited.",
      ],
    },
    { type: "h2", text: "Naira or dollars?" },
    {
      type: "table",
      head: ["Choose", "Good for"],
      rows: [
        ["NGN Wallet (naira)", "Rent, school fees, bills, sending to your bank. Withdraw with no Pyker fee."],
        ["USD Wallet (dollars)", "Keeping your value in dollars, and funding a virtual dollar card to pay online."],
      ],
    },
    {
      type: "p",
      text: "Many freelancers do both: keep part in dollars for subscriptions and online tools, and convert the rest to naira for monthly spending. With a [virtual dollar card](/virtual-dollar-card), your USD Wallet can pay for Netflix, ChatGPT, Canva and more.",
    },
    { type: "h2", text: "How long does it take?" },
    {
      type: "p",
      text: "It depends on the network. Solana confirms in seconds, and Ethereum usually takes a few minutes. Exchanges may also review withdrawals before they leave. Pyker shows your deposit as detected as soon as it's on the network, and credits your wallet when it confirms.",
    },
    { type: "h2", text: "Mistakes to avoid" },
    {
      type: "ul",
      items: [
        "**Mismatched network.** The costliest mistake. The network you send on must match your Pyker address.",
        "**Sending USDT to the USDC address**, or the other way round. They're different coins. Choose the right one in Pyker.",
        "**No gas in your wallet.** Wallet apps need the network's own coin (ETH, SOL, BNB) to pay the fee.",
        "**Below the minimum.** Fees come out of what you send. Send a little above the minimum shown.",
        "**Rates that look too good.** A P2P buyer offering far above the market is usually setting a trap. Read our guide on [avoiding crypto scams](/blog/how-to-avoid-crypto-scams-in-nigeria).",
      ],
    },
    { type: "h2", text: "A real example" },
    {
      type: "p",
      text: "Tunde does product design for a startup in Canada and gets paid 600 USDC each month. His client sends on Solana. Tunde generates his Pyker USDC address on the Solana network and saves it with his client. When the payment lands, Pyker credits him automatically. He sends 400 USDC worth to his NGN Wallet for rent and bills, and keeps 200 in his USD Wallet to pay for Figma and his ChatGPT subscription with his Pyker card.",
    },
    {
      type: "p",
      text: "Selling USDT instead? It works the same way: see [how to sell USDT for naira](/blog/how-to-sell-usdt-for-naira-in-nigeria) and our guide to [USDT networks](/blog/usdt-networks-trc20-vs-erc20-vs-bep20).",
    },
    {
      type: "cta",
      title: "Convert your USDC",
      text: "Pick your network, send to your own address, and get naira or dollars.",
      to: "/sell-usdc",
      label: "Sell USDC",
    },
  ],
  faq: [
    {
      question: "How do I convert USDC to naira in Nigeria?",
      answer:
        "Open Pyker, tap Sell crypto and choose USDC. Pick the network you're sending from, copy the address, and send on that same network. Choose your NGN Wallet to be paid in naira.",
    },
    {
      question: "Which network should I use to send USDC?",
      answer:
        "The one your USDC is on, as long as Pyker lists it. Pick the same network in the app and when you send. A mismatch can lose your funds.",
    },
    {
      question: "Can I keep my USDC as dollars?",
      answer:
        "Yes. Choose your USD Wallet when you sell. You can then fund a virtual dollar card and pay online in dollars.",
    },
    {
      question: "Is USDC the same as USDT?",
      answer:
        "Both are dollar stablecoins, but they're different coins from different issuers. Choose the right one in Pyker before you send.",
    },
    {
      question: "How much is 100 USDC in naira?",
      answer: "Use the converter on this page. USDC tracks the dollar, so its naira value follows the dollar rate.",
    },
  ],
};
