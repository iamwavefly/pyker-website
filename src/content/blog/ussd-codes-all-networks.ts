import type { Post } from "./types";

// Codes follow the NCC's harmonised short codes (consumer.ncc.gov.ng,
// "13 New Universal Short Codes", June 2023). Don't add network-specific
// codes here without checking them on the network's own site first.
export const ussdCodes: Post = {
  slug: "ussd-codes-mtn-airtel-glo-9mobile",
  title: "USSD Codes for MTN, Airtel, Glo and 9mobile: Balance, Data, Borrow and More",
  metaTitle: "MTN, Airtel, Glo & 9mobile USSD Codes: Balance, Data",
  description:
    "The same USSD codes now work on MTN, Airtel, Glo and 9mobile: check airtime and data balance, buy data, borrow, share and stop unwanted services.",
  excerpt:
    "*310# for balance, *323# for data balance, *312# for data plans. One list of codes that work on every Nigerian network, plus what each one does.",
  category: "Bills",
  tags: ["bills"],
  published: "2026-12-12",
  updated: "2026-12-12",
  cover: { kind: "art", src: "/art/bills.webp" },
  photo: "sofa",
  body: [
    {
      type: "answer",
      text: "On MTN, Airtel, Glo and 9mobile: *310# checks your airtime balance, *323# checks your data balance, *312# shows data plans, *311# recharges airtime, *303# borrows airtime or data, *321# shares airtime or data and *305# stops unwanted services. Call **300** for customer care. These are the NCC's harmonised codes, and they're free to dial.",
    },
    {
      type: "p",
      text: "Remember when every network had its own codes? MTN had one for data balance, Airtel another, Glo another, and if you carried two SIMs you needed a notebook just for codes. In 2023 the Nigerian Communications Commission (NCC) fixed that. It gave every network the same short codes for the things people do every day, so *310# checks your balance whether you're on MTN or 9mobile.",
    },
    {
      type: "p",
      text: "This guide lists every harmonised code, explains what each one does, and covers the one or two situations where a code might not work the way you expect.",
    },
    { type: "h2", text: "All the codes at a glance" },
    {
      type: "table",
      head: ["Dial", "What it does"],
      rows: [
        ["*310#", "Check airtime balance"],
        ["*323#", "Check data balance"],
        ["*312#", "See and buy data plans"],
        ["*311#", "Recharge airtime"],
        ["*303#", "Borrow airtime or data"],
        ["*321#", "Share airtime or data"],
        ["*305#", "Stop unwanted services (VAS)"],
        ["*996#", "Check your NIN-SIM link"],
        ["2442", "Do Not Disturb (block promo messages)"],
        ["3232", "Move your number to another network"],
        ["Call 300", "Customer care"],
        ["301 / 302", "Voicemail: leave / retrieve"],
      ],
    },
    {
      type: "p",
      text: "Every code works on MTN, Airtel, Glo and 9mobile. Source: the NCC's list of harmonised short codes, which says they're free to use, except voicemail.",
    },
    { type: "h2", text: "Find the right code fast" },
    {
      type: "picker",
      question: "What do you want to do?",
      options: [
        {
          label: "See how much airtime I have",
          result: "Dial *310#. Your main balance shows on the screen in a few seconds.",
        },
        {
          label: "See how much data I have left",
          result:
            "Dial *323#. You'll see your remaining data and when it expires. If you have more than one bundle, they may be listed separately.",
        },
        {
          label: "Buy data",
          result:
            "Dial *312# and pick a plan from the menu. It's paid from your airtime. Or buy data on Pyker and get cashback on it.",
        },
        {
          label: "My airtime finished and I need to make a call",
          result:
            "Dial *303# to borrow. Your network takes the loan plus a service fee from your next recharge, so only borrow what you need.",
        },
        {
          label: "Send airtime or data to someone",
          result:
            "Dial *321# and follow the prompts. Some networks ask you to set a transfer PIN first. On Pyker you can top up any number on any network directly, with cashback.",
        },
        {
          label: "Something keeps eating my airtime",
          result:
            "You're probably subscribed to a value-added service (caller tunes, news, games). Dial *305# to see and stop them.",
        },
      ],
    },
    { type: "h2", text: "Check your airtime balance: *310#" },
    {
      type: "p",
      text: "Dial *310# on any network to see your main airtime balance. Some networks also show bonus balances on the same screen. If you've just recharged and the balance looks wrong, wait a minute and dial again: it can take a moment to update.",
    },
    { type: "h2", text: "Check your data balance: *323#" },
    {
      type: "p",
      text: "Dial *323# to see how much data you have left and when it expires. This is the one to check before a long video call or a big download, so your bundle doesn't run out halfway and start eating your airtime at out-of-bundle rates.",
    },
    {
      type: "tip",
      title: "Data finished? Your airtime is next",
      text: "When a data bundle runs out, many lines keep browsing on your airtime at a much higher rate. Turn off mobile data or buy a new bundle as soon as *323# shows you're low.",
    },
    { type: "h2", text: "Buy data: *312#" },
    {
      type: "p",
      text: "Dial *312# to see the data plans on your line and buy one from your airtime. The menu shows daily, weekly and monthly options. Plans and prices change often, so check the menu rather than an old list online.",
    },
    {
      type: "p",
      text: "Want cashback on your data? On Pyker, tap **Pay bills**, then **Data**, pick the network and plan, and pay from your wallet. See [MTN](/pay-bills/mtn), [Airtel](/pay-bills/airtel), [Glo](/pay-bills/glo) and [9mobile](/pay-bills/9mobile).",
    },
    { type: "h2", text: "Recharge airtime: *311#" },
    {
      type: "p",
      text: "Bought a recharge card? Dial *311# and follow the prompts to load the PIN. If you'd rather skip scratch cards altogether, buy airtime online and it lands on the line straight away.",
    },
    { type: "h2", text: "Borrow airtime or data: *303#" },
    {
      type: "p",
      text: "Dial *303# to borrow airtime or data when you've run out. Your network decides how much you can borrow, usually based on how long you've had the line and how much you recharge. The loan and a service fee are taken from your next recharge.",
    },
    {
      type: "checklist",
      title: "Before you borrow",
      items: [
        "I really can't wait to buy airtime or data",
        "I know my next recharge will be reduced by the loan and the fee",
        "I'm borrowing only what I need for now",
        "I've checked I don't already have an unpaid loan on the line",
      ],
    },
    { type: "h2", text: "Share airtime or data: *321#" },
    {
      type: "p",
      text: "Dial *321# to send airtime or data from your line to someone else's. This only works within the same network. To send airtime to someone on a different network, buy it for their number directly instead. Not sure which network a number is on? Use our [network checker](/blog/mtn-airtel-glo-9mobile-number-prefixes).",
    },
    { type: "h2", text: "Stop services eating your airtime: *305#" },
    {
      type: "p",
      text: "If your airtime keeps disappearing, you may have been subscribed to a value-added service: daily news, caller tunes, games or \"tips\". Dial *305# to see your active services and stop the ones you didn't ask for. For promotional texts and calls, text **STOP** to **2442** to turn on Do Not Disturb.",
    },
    { type: "h2", text: "Other useful codes" },
    {
      type: "ul",
      items: [
        "**NIN-SIM check:** dial *996# to see whether your NIN is linked to your SIM. Lines without a linked NIN can be barred.",
        "**Porting:** 3232 starts moving your number to another network. Your number stays the same.",
        "**Customer care:** call 300 on any network.",
        "**Your own number:** there's no harmonised code for this yet. See [how to find your own number](/blog/mtn-airtel-glo-9mobile-number-prefixes).",
      ],
    },
    { type: "h2", text: "What if a code doesn't work?" },
    {
      type: "p",
      text: "The networks rolled the codes out from 2023, and a few took longer than others to switch every code on. If a harmonised code gives an error on your line, try again after a few minutes, then call **300**. Your network's older code for the same service may also still work.",
    },
    { type: "h2", text: "A real example" },
    {
      type: "p",
      text: "Tunde is in a cab when his data stops. He dials *323# and sees his bundle finished an hour ago, and *310# shows the airtime he'd saved for calls is also gone, eaten by browsing out of bundle. He borrows ₦200 with *303# to call his sister, then opens Pyker, buys a monthly data plan for his line and gets cashback. At his next recharge, the network takes back the ₦200 plus its fee. Lesson learnt: check *323# before the bundle finishes, not after.",
    },
    {
      type: "cta",
      title: "Airtime and data with cashback",
      text: "Top up any number on MTN, Airtel, Glo or 9mobile in seconds, and get cashback every time.",
      to: "/pay-bills",
      label: "See bill payments",
    },
  ],
  faq: [
    {
      question: "What is the code to check balance on MTN, Airtel, Glo and 9mobile?",
      answer: "Dial *310# on any of the four networks to check your airtime balance.",
    },
    {
      question: "How do I check my data balance?",
      answer: "Dial *323# on MTN, Airtel, Glo or 9mobile to see your remaining data and when it expires.",
    },
    {
      question: "What is the code to borrow airtime?",
      answer:
        "Dial *303# on any network. The amount you borrow plus a service fee is taken from your next recharge.",
    },
    {
      question: "How do I stop unwanted services that take my airtime?",
      answer: "Dial *305# to see and stop value-added services. Text STOP to 2442 to block promotional messages.",
    },
    {
      question: "Are these USSD codes free?",
      answer: "The NCC says the harmonised codes are free to dial, except voicemail.",
    },
  ],
};
