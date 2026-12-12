import type { Post } from "./types";

export const sellEthereum: Post = {
  slug: "how-to-sell-ethereum-in-nigeria",
  title: "How to Sell Ethereum (ETH) for Naira in Nigeria",
  metaTitle: "How to Sell Ethereum for Naira in Nigeria (No P2P)",
  description:
    "Sell ETH for naira: see today's value, send to your own Pyker address on the Ethereum network, and get paid once it confirms. Plus gas fees and L2 mistakes.",
  excerpt:
    "Holding ETH and ready to cash out? Here's how to sell Ethereum for naira step by step, how gas fees work, and why ETH on Arbitrum or Base needs extra care.",
  category: "Selling crypto",
  tags: ["sell"],
  published: "2026-12-13",
  updated: "2026-12-13",
  cover: { kind: "coins", ids: ["ethereum"], tone: "ink" },
  photo: "ethereum",
  body: [
    {
      type: "answer",
      text: "Open Pyker, tap **Sell crypto** and pick **Ethereum**. Copy your ETH address, then send from your wallet or exchange **on the Ethereum network**. Your wallet is credited once the network confirms, usually within minutes. Withdraw naira to your bank with no Pyker fee.",
    },
    {
      type: "p",
      text: "Ethereum is the second-biggest crypto after Bitcoin, and ETH is what you pay network fees with on Ethereum. Maybe you bought some years ago, earned it, or swapped into it. Either way, you want naira, and you want the rate you were shown.",
    },
    {
      type: "p",
      text: "This guide covers what your ETH is worth today, the steps to sell it, how gas fees work, and the network trap that catches people who hold ETH on Arbitrum, Base or BNB Smart Chain.",
    },
    { type: "h2", text: "What is your ETH worth in naira today?" },
    {
      type: "p",
      text: "Type how much ETH you have to see its value at today's Pyker rate, or type a naira amount to see how much ETH you'd need.",
    },
    { type: "converter", coinId: "ethereum" },
    {
      type: "p",
      text: "Prices change all day, and the app shows your exact rate before you send. See today's [Ethereum to naira rate](/ethereum-to-naira) for common amounts from 0.001 ETH to 2.",
    },
    {
      type: "tip",
      title: "Is there a \"black market\" ETH rate?",
      text: "No. ETH's naira price comes from the global ETH price and the dollar to naira rate. Apps differ in the rate and fees they give you. The fair comparison is the naira that actually lands in your bank after every fee, checked at the same moment.",
    },
    { type: "h2", text: "How to sell Ethereum for naira, step by step" },
    {
      type: "checklist",
      title: "Before you send ETH",
      items: [
        "My Pyker account is verified (BVN and liveness check done)",
        "My ETH is on the **Ethereum network**, or I'll withdraw it on Ethereum",
        "I'm sending more than the minimum on the deposit screen",
        "If I'm using a wallet app, I've left some ETH for the gas fee",
        "I'll paste or scan the address, never type it",
      ],
    },
    {
      type: "ol",
      items: [
        "Open Pyker, tap **Sell crypto** and choose **Ethereum**.",
        "Choose your **NGN Wallet** for naira, or your **USD Wallet** to keep dollars.",
        "Copy or scan your Ethereum deposit address. The live rate and minimum are on the same screen.",
        "Send ETH from your wallet or exchange to that address, on the Ethereum network.",
        "Follow it in the app until it's credited, then withdraw to your bank or spend it.",
      ],
    },
    { type: "h2", text: "The network trap: Ethereum vs Layer 2s" },
    {
      type: "p",
      text: "ETH doesn't only live on Ethereum. Networks like Arbitrum, Optimism and Base (called Layer 2s), and BNB Smart Chain, have their own version of ETH. It looks the same in your wallet, but it's on a different network.",
    },
    {
      type: "p",
      text: "Your Pyker ETH address is for the **Ethereum network**. Sending ETH on another network to it can mean it never arrives. So:",
    },
    {
      type: "picker",
      question: "Where is your ETH?",
      options: [
        {
          label: "On an exchange",
          result:
            "Choose **Withdraw**, pick ETH, paste your Pyker address, and under **Network** choose **Ethereum (ERC20)**. Not Arbitrum, Base, Optimism or BSC, even if they're cheaper.",
        },
        {
          label: "In MetaMask or Trust Wallet, on Ethereum",
          result:
            "Make sure the network at the top says **Ethereum** (or Ethereum Mainnet). Tap **Send**, paste your address, and keep some ETH for the gas fee.",
        },
        {
          label: "On Arbitrum, Base or another L2",
          result:
            "Move it to the Ethereum network first using the network's official bridge, or send it to an exchange that accepts that network and withdraw from there on Ethereum. Only then send it to Pyker.",
        },
        {
          label: "I'm not sure",
          result:
            "In your wallet, check the network name shown at the top or under the coin. If it doesn't say Ethereum, don't send to Pyker until you've moved it.",
        },
      ],
    },
    { type: "h2", text: "Gas fees, explained simply" },
    {
      type: "p",
      text: "Every transaction on Ethereum pays a network fee called **gas**, in ETH. It goes to the network, not to Pyker. Gas goes up when the network is busy and down when it's quiet.",
    },
    {
      type: "ul",
      items: [
        "**From an exchange:** the exchange charges a withdrawal fee instead, shown before you confirm.",
        "**From a wallet app:** you pay gas from your ETH balance, so you can't send every last bit. Leave some behind.",
        "**Small amounts:** gas can be a big share of a small sale. If you can wait, send when the network is quieter.",
      ],
    },
    { type: "h2", text: "How long does it take?" },
    {
      type: "p",
      text: "A new Ethereum block comes roughly every 12 seconds. Pyker shows your deposit as detected once it's on the network, and credits your wallet after enough confirmations, usually within minutes. If you're sending from an exchange, its own withdrawal review can add a little time before it leaves.",
    },
    { type: "h2", text: "Can I sell ETH in Nigeria without ID?" },
    {
      type: "p",
      text: "Not on Pyker. To sell crypto for naira, you verify your account once with your BVN and a quick liveness check. That's what lets you withdraw to a Nigerian bank in your own name, and it's how Pyker keeps other people from using stolen or scam funds. Apps that skip verification also skip those protections.",
    },
    { type: "h2", text: "Pyker vs P2P for selling ETH" },
    {
      type: "table",
      head: ["", "P2P", "Pyker"],
      rows: [
        ["Who pays you", "A stranger", "Pyker, automatically"],
        ["Waiting for a buyer", "Yes", "No"],
        ["Fake payment alerts", "A real risk", "None: there's no buyer"],
        ["Your rate", "Negotiated", "Shown before you send"],
        ["Naira to your bank", "Depends on the buyer", "No Pyker withdrawal fee"],
      ],
    },
    { type: "h2", text: "Mistakes that cost people ETH" },
    {
      type: "ul",
      items: [
        "**Sending L2 ETH.** ETH on Arbitrum, Base or Optimism isn't on the Ethereum network. Move it first.",
        "**Sending tokens to the ETH option.** USDT, USDC or other tokens on Ethereum aren't ETH. Choose the right coin in Pyker.",
        "**No ETH left for gas.** Wallet apps need some ETH to pay the fee.",
        "**Below the minimum after fees.** Send a little above the minimum shown.",
        "**Typing the address.** Copy and paste, or scan the QR code. Check the first and last few characters.",
        "**\"Support\" in your DMs.** Pyker never asks for your PIN, password or recovery phrase. See [how to avoid crypto scams](/blog/how-to-avoid-crypto-scams-in-nigeria).",
      ],
    },
    { type: "h2", text: "A real example" },
    {
      type: "p",
      text: "Ifeanyi has 0.3 ETH on an exchange and his school fees are due. He opens Pyker, picks **Ethereum** and his NGN Wallet, and copies his address. On the exchange, he taps **Withdraw**, pastes the address and picks the **Ethereum (ERC20)** network, even though Arbitrum is cheaper, because his Pyker address is for Ethereum. A few minutes after the exchange releases it, Pyker credits his wallet, and he withdraws the naira to his bank the same afternoon.",
    },
    {
      type: "cta",
      title: "Sell your ETH",
      text: "See your rate, send to your own address, and get paid when the network confirms.",
      to: "/sell-ethereum",
      label: "Sell Ethereum",
    },
  ],
  faq: [
    {
      question: "How do I sell Ethereum for naira in Nigeria?",
      answer:
        "Open Pyker, tap Sell crypto and choose Ethereum. Copy your ETH address and send from your wallet or exchange on the Ethereum network. Your wallet is credited once the network confirms.",
    },
    {
      question: "Can I send ETH on Arbitrum or Base to Pyker?",
      answer:
        "No. Your Pyker ETH address is for the Ethereum network. Move ETH from a Layer 2 to Ethereum first, then send it.",
    },
    {
      question: "Who gets the gas fee?",
      answer:
        "The Ethereum network. Gas isn't a Pyker fee. Pyker's own fee is shown on your receipt, and naira withdrawals have no Pyker fee.",
    },
    {
      question: "Can I sell ETH without ID in Nigeria?",
      answer:
        "Not on Pyker. You verify once with your BVN and a liveness check, so you can withdraw to a bank account in your own name.",
    },
    {
      question: "How much is 1 ETH in naira today?",
      answer:
        "Use the converter on this page or today's Ethereum to naira rate page. The app shows your exact rate before you send.",
    },
  ],
};
