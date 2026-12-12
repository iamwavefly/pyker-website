import type { Post } from "./types";

export const convertSolana: Post = {
  slug: "how-to-convert-solana-to-naira",
  title: "How to Convert Solana (SOL) to Naira in Nigeria",
  metaTitle: "How to Convert Solana (SOL) to Naira in Nigeria",
  description:
    "Convert SOL to naira in minutes: check what your Solana is worth today, send it to your own Pyker address on the Solana network, and get paid. No P2P.",
  excerpt:
    "Got SOL in Phantom or on an exchange? See what it's worth in naira today, then cash it out step by step, without a P2P buyer and without the network mistakes that lose coins.",
  category: "Selling crypto",
  tags: ["sell"],
  published: "2026-12-13",
  updated: "2026-12-13",
  cover: { kind: "coins", ids: ["solana"], tone: "ink" },
  photo: "calculator",
  body: [
    {
      type: "answer",
      text: "Open Pyker, tap **Sell crypto** and pick **Solana**. Copy your SOL address, then send from your wallet or exchange **on the Solana network**. Solana confirms in seconds, so your NGN Wallet is usually credited within minutes. Withdraw to your bank with no Pyker fee.",
    },
    {
      type: "p",
      text: "Solana is one of the fastest blockchains around, and plenty of Nigerians hold SOL: from trading, from memecoin seasons, from airdrops, or from getting paid by a client abroad. Converting it to naira should be just as quick as the network itself.",
    },
    {
      type: "p",
      text: "This guide shows you how. First, see what your SOL is worth today. Then send it to your own Pyker address and get paid automatically, without waiting for a P2P buyer. We'll also cover the one mistake that loses people their SOL, and what to do if you're sending from Phantom, Solflare or an exchange.",
    },
    { type: "h2", text: "How much is your Solana worth in naira today?" },
    {
      type: "p",
      text: "Type how much SOL you have to see its value at today's Pyker rate. Or type a naira amount to see how much SOL you'd need to send.",
    },
    { type: "converter", coinId: "solana" },
    {
      type: "p",
      text: "The rate moves with the market, so the app always shows your exact rate before you send. See today's [Solana to naira rate](/solana-to-naira) for a table of common amounts, from 0.1 SOL to 50.",
    },
    { type: "h2", text: "Before you convert: a quick checklist" },
    {
      type: "checklist",
      title: "Ready to cash out SOL?",
      items: [
        "My Pyker account is verified (BVN and liveness check done)",
        "I know where my SOL is: Phantom, Solflare, Trust Wallet or an exchange",
        "I've checked the minimum amount on the Pyker deposit screen",
        "I'll send on the **Solana** network, not BEP20 or any other",
        "I'll leave a tiny bit of SOL in my wallet for the network fee",
        "I'll paste or scan the address, never type it",
      ],
    },
    { type: "h2", text: "How to convert SOL to naira, step by step" },
    {
      type: "ol",
      items: [
        "Open Pyker, tap **Sell crypto** and choose **Solana**.",
        "Choose where you want to be paid: your **NGN Wallet** for naira, or your **USD Wallet** to keep dollars.",
        "Copy or scan your Solana deposit address. The live rate and the minimum amount are on the same screen.",
        "In your wallet or exchange, send SOL to that address on the Solana network.",
        "Follow it in the app, from payment detected to credited. Then withdraw naira to your bank, or spend it.",
      ],
    },
    {
      type: "tip",
      title: "Your address stays yours",
      text: "The Solana address Pyker gives you belongs to your account. Save it and send to it any time: every deposit is matched to you automatically. No reference codes, no screenshots.",
    },
    { type: "h2", text: "Sending from Phantom, Solflare or an exchange" },
    {
      type: "picker",
      question: "Where is your SOL right now?",
      options: [
        {
          label: "Phantom or Solflare",
          result:
            "Open your SOL balance and tap **Send**. Paste or scan your Pyker address, enter the amount and confirm. Don't send every last bit: leave a small amount of SOL behind to pay the network fee, or the wallet won't let the transfer go through.",
        },
        {
          label: "Trust Wallet",
          result:
            "Open **Solana (SOL)**, not a SOL token on BNB Smart Chain. The network shows under the coin name. Tap **Send**, paste your Pyker address and confirm.",
        },
        {
          label: "An exchange",
          result:
            "Go to **Withdraw**, choose SOL and paste your Pyker address. Under **Network**, choose **Solana (SOL)**. If you see BEP20 or BSC, that's the wrong one. Your exchange takes a withdrawal fee, so check that what arrives is still above Pyker's minimum.",
        },
        {
          label: "Someone is paying me in SOL",
          result:
            "Send them your Pyker SOL address and say clearly: **Solana network only**. Pyker credits your wallet automatically when it lands, so you don't need to wait on their screenshot.",
        },
      ],
    },
    {
      type: "tip",
      title: "Solana network only",
      text: "Some exchanges offer SOL on other networks, like BNB Smart Chain (BEP20). Your Pyker address is a Solana address. Sending on another network can mean losing your coins, so always pick Solana.",
    },
    { type: "h2", text: "SOL or a Solana token?" },
    {
      type: "p",
      text: "Your Solana wallet can hold SOL and also tokens that live on Solana: memecoins, USDC, and so on. Pyker's Solana address is for **SOL itself**. To cash out USDC that's on Solana, choose **USDC** in the app and pick the Solana network: see [how to convert USDC to naira](/blog/how-to-convert-usdc-to-naira). For a memecoin, swap it to SOL or USDC in your wallet first, then sell.",
    },
    { type: "h2", text: "How long does it take?" },
    {
      type: "p",
      text: "Solana is built for speed: transactions usually confirm in seconds. Most of the waiting, if any, is on the sending side, because some exchanges review withdrawals before they leave. Once your SOL hits the network, Pyker shows it as detected, and your wallet is credited when the network confirms it, usually within minutes.",
    },
    { type: "h2", text: "Pyker vs P2P for selling SOL" },
    {
      type: "table",
      head: ["", "P2P", "Pyker"],
      rows: [
        ["Who pays you", "A stranger", "Pyker, automatically"],
        ["Waiting for a buyer", "Yes", "No"],
        ["Fake payment alerts", "A real risk", "None: there's no buyer"],
        ["Your rate", "Negotiated", "Shown before you send"],
        ["When you get paid", "When the buyer pays", "When the network confirms"],
        ["Naira to your bank", "Depends on the buyer", "No Pyker withdrawal fee"],
      ],
    },
    { type: "h2", text: "Mistakes that cost people their SOL" },
    {
      type: "ul",
      items: [
        "**Wrong network.** The big one. Always send on Solana, never BEP20.",
        "**Sending everything.** Wallets need a little SOL for the fee. Leave some behind, or the transfer fails.",
        "**Sending a token instead of SOL.** USDC or a memecoin sent to the SOL option won't be credited as SOL. Choose the right coin in Pyker first.",
        "**Below the minimum after fees.** Exchange withdrawal fees come out of what you send. Send a little above the minimum.",
        "**Typing the address.** Solana addresses are long. Copy and paste, or scan the QR code.",
        "**\"Support\" in your DMs.** Pyker will never ask for your PIN, password or recovery phrase. Read our guide on [avoiding crypto scams](/blog/how-to-avoid-crypto-scams-in-nigeria).",
      ],
    },
    { type: "h2", text: "A real example" },
    {
      type: "p",
      text: "Amaka got paid 2 SOL by a client for a design job. It's sitting in her Phantom wallet. She opens Pyker, picks **Solana** and the NGN Wallet, and copies her address. In Phantom, she taps **Send**, pastes the address and sends 1.99 SOL, leaving a small amount behind for the fee. Within minutes, Pyker shows the deposit as credited. She withdraws the naira to her bank and still has time to buy data before her meeting.",
    },
    { type: "h2", text: "After you convert" },
    {
      type: "ul",
      items: [
        "**Withdraw to your bank** with no Pyker fee.",
        "**Pay bills** like airtime, data, light and DStv, with [cashback on every bill](/pay-bills).",
        "**Keep dollars instead.** Sell to your USD Wallet and [fund a virtual dollar card](/blog/fund-virtual-dollar-card-with-crypto) for Netflix, ChatGPT and more.",
        "**Sell other coins** too: [Bitcoin](/sell-bitcoin), [USDT](/sell-usdt), [Ethereum](/sell-ethereum) and more.",
      ],
    },
    {
      type: "cta",
      title: "Convert your SOL now",
      text: "See your rate, send to your own address, and get paid when the network confirms.",
      to: "/sell-solana",
      label: "Sell Solana",
    },
  ],
  faq: [
    {
      question: "How do I convert Solana to naira in Nigeria?",
      answer:
        "Open Pyker, tap Sell crypto and choose Solana. Copy your SOL address and send from your wallet or exchange on the Solana network. Your wallet is credited when the network confirms, usually within minutes.",
    },
    {
      question: "How much is 1 SOL in naira today?",
      answer:
        "Use the converter on this page or today's Solana to naira rate page. The Pyker app shows your exact rate before you send.",
    },
    {
      question: "Which network should I use to send SOL?",
      answer: "Solana. Sending SOL on another network, such as BEP20, can mean losing it.",
    },
    {
      question: "Can I sell USDC or memecoins on Solana with my SOL address?",
      answer:
        "No. The SOL address is for SOL only. Sell USDC by choosing USDC in the app and the Solana network. Swap memecoins to SOL or USDC first.",
    },
    {
      question: "Why won't Phantom let me send all my SOL?",
      answer: "The network needs a small fee in SOL. Leave a little in your wallet and send the rest.",
    },
  ],
};
