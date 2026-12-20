export interface FAQLink {
  label: string;
  href: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  learnMoreLabel?: string;
  learnMoreHref?: string;
  links?: FAQLink[];
}

export interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    id: "buying",
    title: "Buying Gold & Silver",
    items: [
      {
        question: "What is the spot price of gold and silver?",
        answer: "The spot price is the current wholesale benchmark for raw metal on global commodity exchanges like COMEX and the London Bullion Market. It changes throughout the trading day based on futures contracts, currency movements, and global supply and demand. The spot price is your starting point for evaluating any purchase \u2014 but it\u2019s not the price you\u2019ll pay. Every dealer charges a premium above spot. Understanding that premium is the key to knowing whether you\u2019re getting a fair deal.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
      },
      {
        question: "What is a premium, and how much should I expect to pay?",
        answer: "The premium is the amount a dealer charges above the spot price. It covers manufacturing, refining, minting, shipping, insurance, and the dealer\u2019s margin. Premiums aren\u2019t fixed; they move with mint supply, how much metal the public is selling back, and demand. They start at the mint: the U.S. Mint charges its wholesale buyers the LBMA gold price plus 3% for a 1-ounce Gold Eagle and the LBMA silver price plus $3.05 per Silver Eagle, and dealers add their margins. The best protection against overpaying is to compare a quote with that product\u2019s own recent range and with two or three other dealers the same day. Silver premiums run higher as a percentage because fixed costs are a bigger share of a lower metal value.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
      },
      {
        question: "What\u2019s the difference between bullion and numismatic coins?",
        answer: "Bullion is valued primarily by its metal content and weight \u2014 a 1 oz gold bar is worth roughly 1 oz of gold plus a modest premium. Numismatic coins are valued for rarity, condition, historical significance, and collector demand, often well above their metal value. A rare date Morgan Silver Dollar might sell for hundreds of times the value of its silver content. If your goal is to own metal, buy bullion. If you\u2019re a collector who understands grading and mintage numbers, numismatic premiums can be justified \u2014 but understand that you\u2019re paying for the coin, not just the metal inside it.",
        learnMoreLabel: "Numismatic Premium vs Bullion Value: When Scarcity Drives the Price",
        learnMoreHref: "/blog/numismatic-premium-vs-bullion-value",
        links: [
          { label: "Gold Coin Premiums Compared", href: "/blog/gold-coin-premiums-compared" },
        ],
      },
      {
        question: "Should I buy gold online or from a local coin shop?",
        answer: "Either can work well. Local coin shops offer hands-on inspection \u2014 especially important for numismatic coins \u2014 plus immediate possession with no shipping risk. Online dealers typically offer wider selection and posted premiums that are easy to compare across multiple sites. The channel matters less than the premium you\u2019re paying. A local dealer at 3% over spot is a better deal than an online dealer at 5% over spot, and vice versa. Compare at least three dealers regardless of channel.",
        learnMoreLabel: "Online vs. Local Coin Dealer \u2014 Does It Actually Matter?",
        learnMoreHref: "/blog/online-vs-local-coin-dealer",
        links: [
          { label: "Shipping Gold and Silver: Carrier Rules, Insurance, and Lost Packages", href: "/blog/shipping-gold-silver-insurance-carriers-2026" },
        ],
      },
      {
        question: "What\u2019s the difference between gold bars and gold coins?",
        answer: "Gold bars \u2014 especially generic or private-mint bars \u2014 usually carry lower premiums than coins of the same weight because they\u2019re cheaper to produce; on one price-comparison site\u2019s tracking of the lowest dealer prices, 1-ounce secondary-market bars averaged a lower premium than random-year Gold Eagles in most months from mid-2025 to November 2026. Government-minted coins like Eagles, Maple Leafs, and Krugerrands carry higher premiums but are more universally recognized and generally easier to sell. There\u2019s also a size tradeoff: larger bars have lower per-ounce premiums, but they\u2019re less divisible. You can\u2019t sell half a 10 oz bar. Many buyers hold a mix of coins and bars to balance cost efficiency with flexibility.",
        learnMoreLabel: "Gold Coin Premiums Compared",
        learnMoreHref: "/blog/gold-coin-premiums-compared",
        links: [
          { label: "Does the Refiner on Your Gold Bar Matter? Hallmarks, Assay Cards, and LBMA Accreditation", href: "/blog/does-refiner-matter-gold-bars-valcambi-2026" },
        ],
      },
      {
        question: "Is it better to buy gold or silver?",
        learnMoreLabel: "The Gold-to-Silver Ratio: What Buyers Actually Need to Know",
        learnMoreHref: "/blog/gold-silver-ratio-buyers-guide",
        answer: "They serve different purposes. Gold stores more value in less space and weight \u2014 an ounce of gold has been worth roughly 65\u201385 ounces of silver in 2026, making it far easier to store, transport, and liquidate in large amounts. Silver is more affordable per ounce, making it accessible for smaller budgets, but it requires significantly more storage space for equivalent value. Many buyers hold both. The gold-to-silver ratio \u2014 which tells you how many ounces of silver it takes to buy one ounce of gold at current prices \u2014 is one metric some buyers use to decide which metal is relatively cheaper at any given time. You can see the live ratio on our homepage ticker.",
        links: [
          { label: "Gold and Wars: 125 Years as a Geopolitical Risk Hedge", href: "/blog/gold-and-wars-geopolitical-risk-hedge" },
          { label: "Central Bank Gold Buying: What It Is, Who’s Doing It, and Why It Matters to You", href: "/blog/central-bank-gold-buying" },
          { label: "Silver’s Industrial Demand: Why It Behaves Differently Than Gold", href: "/blog/silver-industrial-demand" },
          { label: "Solar, AI Data Centers, EVs: What the 2026 Numbers Say About Silver Demand", href: "/blog/silver-demand-solar-ai-ev-2026" },
        ],
      },
      {
        question: "How do I know if a coin dealer is legitimate?",
        answer: "Look for a verifiable physical address \u2014 not a P.O. box. Check their Better Business Bureau rating and Google reviews, paying attention to the actual content of the reviews, not just the star count. See how long they\u2019ve been in business. Transparent posted pricing is a good sign \u2014 if everything is \u201Ccall for a quote,\u201D that\u2019s a negotiation setup. Avoid dealers who cold-call you, use extreme urgency tactics, or try to steer you away from the product you asked about into higher-margin items.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
      },
      {
        question: "What should I buy first if I\u2019m just starting out?",
        answer: "Most experienced buyers suggest starting with widely recognized government-minted bullion \u2014 American Gold Eagles, Silver Eagles, or Canadian Maple Leafs. These carry moderate premiums, are universally recognized by dealers worldwide, and are easy to sell anywhere. They\u2019re a straightforward entry point while you learn how the market works. Avoid numismatic or collectible coins until you have a solid understanding of premiums, grading, and how the secondary market for rare coins operates.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
      },
      {
        question: "Should I buy silver bars or silver coins?",
        answer: "It depends on your priorities. Silver coins from government mints (American Eagles, Canadian Maple Leafs) are universally recognized and easy to sell, but carry higher premiums, starting with the U.S. Mint\u2019s own charge of $3.05 per Silver Eagle to its wholesale buyers. Larger silver bars spread fixed costs over more ounces, so their premiums per ounce are usually much lower, giving you more silver for the same dollars. Silver premiums move more than gold\u2019s, so compare quotes on the same day rather than relying on a published range. The tradeoff is liquidity and divisibility: you can sell one coin at a time, but you can\u2019t sell half a bar. Most experienced buyers hold a mix \u2014 coins for flexibility, bars for cost efficiency.",
        learnMoreLabel: "Silver Premiums and How Bar Size Affects What You Pay",
        learnMoreHref: "/blog/silver-premiums-and-bar-size",
        links: [
          { label: "Why Silver Eagles Cost So Much in 2026, and When They\u2019re Worth It", href: "/blog/silver-eagle-premiums-2026" },
        ],
      },
      {
        question: "Why are silver premiums higher than gold premiums?",
        answer: "It costs roughly the same amount to mint, package, ship, and sell a 1 oz silver coin as a 1 oz gold coin. But an ounce of gold is worth roughly 80 times an ounce of silver, so the same dollar cost is a far bigger share of the silver coin\u2019s value. The U.S. Mint\u2019s own wholesale charges show it: 3% over the gold price for a 1-ounce Gold Eagle, but $3.05 per Silver Eagle, which was about 6% of a roughly $51 ounce of silver in November 2026, before any dealer margin. This is arithmetic, not dealer greed. The most effective way to reduce the percentage premium on silver is to buy larger formats \u2014 10 oz bars, 100 oz bars, or monster boxes \u2014 where the fixed cost is spread across more ounces.",
        learnMoreLabel: "Silver Premiums and How Bar Size Affects What You Pay",
        learnMoreHref: "/blog/silver-premiums-and-bar-size",
      },
      {
        question: 'What is "junk silver"?',
        answer: "\u201CJunk silver\u201D refers to pre-1965 U.S. coins \u2014 dimes, quarters, and half dollars \u2014 that contain 90% silver. The term \u201Cjunk\u201D doesn\u2019t mean they\u2019re worthless. It means they have no significant numismatic or collectible value \u2014 they\u2019re bought and sold purely for their silver content. A $1 face value bag of pre-1965 quarters contains approximately 0.715 troy ounces of pure silver. Junk silver is popular because it comes in small, divisible denominations, is widely recognized, and has a fixed supply that makes it genuinely scarce during high-demand periods.",
        learnMoreLabel: "Junk Silver Premiums Explained: The Constitutional Silver Guide",
        learnMoreHref: "/blog/junk-silver-premiums-explained",
        links: [
          { label: "Junk Silver Pricing: How Face Value Converts to Premium Over Spot", href: "/blog/junk-silver-pricing-face-value-premium" },
        ],
      },
      {
        question: "Should I dollar-cost average or wait for the right time to buy precious metals?",
        answer: "Dollar-cost averaging\u2014buying a fixed dollar amount at regular intervals regardless of price\u2014outperforms most retail timing attempts for two structural reasons: it eliminates emotional decision-making, and round-trip dealer premiums plus sell-back spreads (typically 4-8% combined) mean timing needs to be right by more than that amount just to break even versus systematic buying. Set an interval (monthly or quarterly), choose a consistent product, automate purchases if possible, and track your average cost per ounce over time.",
        learnMoreLabel: "Dollar-Cost Averaging vs Timing the Market for Precious Metals",
        learnMoreHref: "/blog/dca-vs-timing-precious-metals",
      },
      {
        question: "How do I track my cost basis for physical silver and gold?",
        answer: "Record every purchase with date, product, quantity, total cost including shipping, and average cost per ounce at time of purchase. Your overall average cost per ounce is total dollars spent divided by total ounces owned. This matters for tax purposes when you sell (physical metals are taxed as collectibles at up to 28% for long-term gains), and for tracking whether your strategy is working. A simple spreadsheet updated with each purchase is sufficient for most buyers.",
        learnMoreLabel: "Dollar-Cost Averaging vs Timing the Market for Precious Metals",
        learnMoreHref: "/blog/dca-vs-timing-precious-metals",
      },
      {
        question: "Should I pay with credit card or bank transfer?",
        answer: "Many dealers list a lower price for bank wire, check or ACH than for credit card, and some cap card orders, so compare the total cost by payment method. A card gives you a way to dispute a charge for goods that weren\u2019t delivered; a wire is hard to reverse once it\u2019s sent. If you wire, confirm the dealer\u2019s instructions by phone using a number you already have, never one from an email, because criminals send fake \u201Cupdated\u201D wiring instructions.",
        learnMoreLabel: "Paying for Gold Safely: Wire Instructions, Email Fraud and Payment Methods",
        learnMoreHref: "/blog/paying-a-dealer-safely-wire-instructions-fraud",
        links: [
          { label: "Paid for Gold That Hasn't Shipped? How Prepaid Orders Fail and How to Protect Yourself", href: "/blog/prepaid-gold-orders-delivery-delays-dealer-bankruptcy" },
        ],
      },
      {
        question: "When should I pay numismatic premiums instead of buying bullion?",
        answer: "Pay numismatic premiums when you\u2019re building a collection for personal enjoyment, have expertise to identify undervalued coins, are buying PCGS or NGC graded coins at prices verified against auction results, or view numismatics as a hobby first and investment second. Don\u2019t pay numismatic premiums when buying silver as an inflation hedge, when dealers pressure you with \u201Crare investment opportunities,\u201D when coins aren\u2019t third-party graded, or when premiums are justified with vague \u201Ccollectible\u201D claims.",
        learnMoreLabel: "Numismatic Premium vs Bullion Value: When Scarcity Drives the Price",
        learnMoreHref: "/blog/numismatic-premium-vs-bullion-value",
      },
      {
        question: "What\u2019s the difference between bullion value and numismatic value?",
        answer: "Bullion value is based on precious metal content \u2014 spot price plus a small premium for manufacturing and distribution. Numismatic value is based on rarity, condition (grade), historical significance, or mint errors. A common Morgan silver dollar contains about 0.77 troy ounces of silver, so its melt value moves with the silver price; a rare date in high grade can sell for many times that. Everything above melt value is numismatic premium.",
        learnMoreLabel: "Numismatic Premium vs Bullion Value: When Scarcity Drives the Price",
        learnMoreHref: "/blog/numismatic-premium-vs-bullion-value",
      },
      {
        question: "Should I get my coins professionally graded?",
        answer: "Only if the grade significantly affects value. Grading costs $25\u201350 per coin plus shipping. You wouldn\u2019t grade a common-date silver dollar worth $25 raw because fees exceed any premium gain. You would grade a rare-date Morgan that might be worth $500 in MS-64 but $1,500 in MS-65. For buyers: don\u2019t pay numismatic premiums for raw coins unless you have expertise to grade accurately. If dealers won\u2019t send coins for third-party grading, they\u2019re either overgrading or the coins have problems professional examination would reveal.",
        learnMoreLabel: "Numismatic Premium vs Bullion Value: When Scarcity Drives the Price",
        learnMoreHref: "/blog/numismatic-premium-vs-bullion-value",
        links: [
          { label: "Is Coin Grading Worth It? PCGS and NGC Explained", href: "/blog/is-coin-grading-worth-it-pcgs-ngc" },
        ],
      },
      {
        question: "What\u2019s the difference between physical silver and a silver ETF?",
        answer: "Physical silver means you own the actual metal \u2014 you can hold it, store it, sell it directly. A silver ETF means you own shares in a fund that tracks silver\u2019s price, but you don\u2019t own specific silver. The ETF is inside the financial system; physical silver isn\u2019t. ETFs offer better liquidity in normal markets and no storage hassle; physical offers direct ownership with no counterparty risk. For investors who want precious metals specifically because they\u2019re outside the banking system, an ETF doesn\u2019t serve that purpose.",
        learnMoreLabel: "Physical Silver vs. Silver ETFs: What You Actually Own",
        learnMoreHref: "/blog/physical-silver-vs-etf",
        links: [
          { label: "Tokenized Gold vs. the Bar in Your Safe: What PAXG and Tether Gold Actually Give You", href: "/blog/tokenized-gold-vs-physical-bullion-2026" },
        ],
      },
      {
        question: "Can I get my money back if a silver ETF goes down in value?",
        answer: "No more than you can get money back on any investment that declines. An ETF tracks silver\u2019s price \u2014 if silver falls, your ETF shares fall proportionally. This is not a dealer or fund failure; it\u2019s normal price risk. The risk you\u2019re protecting against with ETF structure research is fund-level problems (custody, accounting) rather than silver price risk.",
        learnMoreLabel: "Physical Silver vs. Silver ETFs: What You Actually Own",
        learnMoreHref: "/blog/physical-silver-vs-etf",
      },
      {
        question: "What is tokenized gold, and is it the same as owning physical gold?",
        answer: "Gold tokens such as PAX Gold (PAXG) and Tether Gold (XAUt) each correspond to one fine troy ounce of vaulted gold, but a token is a claim issued by a company, not metal you hold. Physical delivery generally starts at a full Good Delivery bar (Paxos lists 430 troy ounces or more for PAXG), so most holders exit by selling the token. The issuers can freeze balances under defined conditions, and token holders carry issuer, smart-contract, and exchange or wallet risk on top of the price of gold. As of October 2026 the IRS has not issued guidance specifically on gold-backed tokens. This is general information, not tax or investment advice.",
        learnMoreLabel: "Tokenized Gold vs. the Bar in Your Safe: What PAXG and Tether Gold Actually Give You",
        learnMoreHref: "/blog/tokenized-gold-vs-physical-bullion-2026",
      },
      {
        question: "Can I earn interest on gold?",
        answer: "Some programs lease gold to jewelers, refiners and mints and pay the owner interest, often in gold. The yield comes from taking on a borrower: during the lease the metal may be melted and used, and your return depends on the lessee returning the same quantity. Ask who the lessee is, what security backs the lease, whether holdings are pooled, what insurance covers (physical loss only, or also a lessee default), and how you get your metal back. Income paid in metal is still taxable; talk to a tax adviser first.",
        learnMoreLabel: "Earning a Yield on Gold: How Gold Leasing Works and What Can Go Wrong",
        learnMoreHref: "/blog/gold-leasing-yield-programs-risks",
      },
      {
        question: "Is it safe to buy gold from Costco?",
        answer: "Costco has been selling PAMP Suisse and Credit Suisse gold bars \u2014 both legitimate, recognized bullion products with assay cards from LBMA-approved refineries. The products are genuine. The pricing has been competitive at times. Check Costco\u2019s premium against current prices at APMEX or JM Bullion before buying \u2014 if it\u2019s comparable, it\u2019s a reasonable source. If not, online dealers are likely cheaper. Inventory at Costco is inconsistent; products sell out quickly and restocking is unpredictable.",
        learnMoreLabel: "Buying Gold from Costco and Retail Chains: What to Know",
        learnMoreHref: "/blog/buying-gold-costco-retail",
      },
      {
        question: "What should I look for when buying gold or silver for the first time?",
        answer: "Start with these basics: (1) Know the current spot price before you talk to any seller. (2) Buy products with clear assay documentation \u2014 government-minted coins (American Gold Eagle, Maple Leaf, Silver Eagle) or bars from recognized refineries with assay cards. (3) Understand what premium you\u2019re paying above spot, as a percentage. (4) Buy from a dealer with a track record you can verify. (5) Keep your purchase receipts \u2014 you\u2019ll need cost documentation for taxes when you eventually sell.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
      },
      {
        question: "What\u2019s the difference between the American Gold Eagle and the Canadian Gold Maple Leaf?",
        answer: "Both are 1-ounce government-minted gold coins, widely recognized by dealers worldwide. The key differences: the Maple Leaf is .9999 fine (99.99% gold) while the Eagle is .9167 fine (22 karat) \u2014 the Eagle contains 1 troy ounce of gold but the coin weighs slightly more due to copper and silver alloy added for hardness. The Eagle has a specific statutory exemption making it IRA-eligible despite its lower fineness; the Maple Leaf is also IRA-eligible at .9999 purity. Eagles tend to be more liquid in the U.S. domestic market; Maple Leafs have broader international recognition.",
        learnMoreLabel: "Gold Coin Premiums: Eagles, Maples, Krugerrands, and Buffaloes Compared",
        learnMoreHref: "/blog/gold-coin-premiums-compared",
      },
      {
        question: "How do I verify a gold coin or bar is authentic?",
        answer: "No single test is definitive, so run multiple: (1) Magnet test \u2014 gold and silver are non-magnetic; a coin that sticks to a magnet is fake. (2) Weight and dimension check against published mint specifications \u2014 counterfeits rarely hit both simultaneously. (3) Ping test \u2014 real silver and gold ring with a long, clear tone; base metals produce a dull thud. (4) Sigma Metalytics or XRF analyzer \u2014 the most reliable electronic verification, available at many reputable coin shops. (5) For high-value coins, PCGS or NGC third-party grading is the definitive standard. Counterfeit Eagles, Maple Leafs, and Krugerrands do circulate \u2014 do not skip verification on private or secondary market purchases.",
        learnMoreLabel: "How to Spot Counterfeit Gold and Silver Coins: 7 Tests You Can Do at Home",
        learnMoreHref: "/blog/how-to-spot-counterfeit-gold-silver-coins",
        links: [
          { label: "Does the Refiner on Your Gold Bar Matter? Hallmarks, Assay Cards, and LBMA Accreditation", href: "/blog/does-refiner-matter-gold-bars-valcambi-2026" },
        ],
      },
      {
        question: "What are the differences between APMEX, JM Bullion, and SD Bullion?",
        answer: "APMEX, JM Bullion, and SD Bullion are online precious metals dealers that sell gold, silver, platinum, and palladium products and publish prices on their websites. Prices, shipping thresholds, payment-method surcharges, and product availability vary by product and change over time, so compare the final cart total for the specific item on each site at the time of purchase rather than assuming one dealer is always cheapest.",
      },
      {
        question: "Is it legal to split a large cash purchase to avoid Form 8300?",
        answer: "No. Breaking up a purchase to keep a business from filing a required report is called \u201cstructuring.\u201d It is prohibited by statute (31 U.S.C. \u00a7 5324(b) covers transactions with nonfinancial businesses) and carries criminal penalties. The underlying purchase can be entirely legal; structuring is a separate offense tied to the purpose of evading the report. A dealer who suggests splitting a transaction to stay under the threshold is a red flag.",
        learnMoreLabel: "Paying Cash for Gold Over $10,000? What Form 8300 Means, and Why Splitting Payments Is a Crime",
        learnMoreHref: "/blog/paying-cash-for-gold-form-8300-structuring",
        links: [
          { label: "Precious Metals Reporting: 1099-B, Form 8300, and the Felony Trap Called Structuring", href: "/blog/1099-b-precious-metals-reporting" },
          { label: "The IRS Withdrew Its Confusing Coin Example: What Precious Metals Sellers Need to Know About 1099-B Reporting in 2026", href: "/blog/1099-b-reporting-precious-metals-2026-irs-correction" },
        ],
      },
      {
        question: "Is platinum a good investment in 2026?",
        answer: "Platinum has real long-term upside if hydrogen fuel cell adoption scales, plus structural demand from diesel and industrial catalyst use. It’s not a monetary metal in the same sense as gold — it’s an industrial commodity with investment demand layered on. A modest position (5–15% of a precious metals allocation) makes sense for diversification.",
        learnMoreLabel: "Should You Buy Platinum or Palladium Bullion in 2026?",
        learnMoreHref: "/blog/should-i-buy-platinum-bullion-2026",
      },
      {
        question: "Should I buy palladium at current prices?",
        answer: "Palladium is well below its 2022 highs, but the demand outlook is challenging — gasoline vehicles (the primary use) are being displaced by EVs. Position sizing should reflect the uncertainty.",
        learnMoreLabel: "Should You Buy Platinum or Palladium Bullion in 2026?",
        learnMoreHref: "/blog/should-i-buy-platinum-bullion-2026",
      },
      {
        question: "Is a graded MS-70 Silver Eagle a better investment than a raw one?",
        answer: "For metal exposure, no — you’re paying a substantial premium above the coin’s silver value for a grade assigned by a third-party service. For a collector actively building a registry set, yes. The question is whether you’re a bullion buyer or a collector; dealers sometimes conflate the two.",
        learnMoreLabel: "Is Coin Grading Worth It? PCGS and NGC Explained",
        learnMoreHref: "/blog/is-coin-grading-worth-it-pcgs-ngc",
      },
      {
        question: "Are coin shows a good place to buy or sell gold and silver?",
        answer: "They can be, because many dealers are in one room and you can compare prices on the same item in minutes. Get several quotes or bids before you buy or sell, get the price and item details on a receipt, check what you buy for weight and dimensions, and bring ID if you are selling. A dealer that receives more than $10,000 in cash files Form 8300, and splitting payments to avoid it is a crime. Keep cash and metal out of sight and go straight home or to the bank afterward.",
        learnMoreLabel: "Buying and Selling at a Coin Show",
        learnMoreHref: "/blog/coin-show-buying-selling-guide",
      },
      {
        question: "Can I cancel a gold or silver order after it\u2019s confirmed?",
        answer: "Usually only by paying for it. Once a dealer confirms your order, the price is locked and the order is treated as a binding purchase. Most dealers charge a cancellation fee plus any market loss (the drop in the metal price since you ordered), and most keep any gain if the price rose. Published terms differ: in December 2026, for example, APMEX listed the greater of $50 or 5% of the order plus market loss, SD Bullion the greater of 5% or $35, and JM Bullion market loss only. Missing the payment deadline is generally treated the same as canceling. Read the terms you accept at checkout.",
        learnMoreLabel: "Canceling a Bullion Order: Market-Loss Fees and Price Locks",
        learnMoreHref: "/blog/cancel-bullion-order-market-loss-fees",
      },
    ],
  },
  {
    id: "selling",
    title: "Selling Gold & Silver",
    items: [
      {
        question: "How do I sell gold or silver I already own?",
        answer: "You have two main options. Sell to a local dealer for immediate cash \u2014 walk in, get a quote, walk out with payment. Or sell to an online dealer \u2014 ship your metals, receive payment after they verify the product. Local is faster and simpler. Online may offer slightly better prices on larger quantities because high-volume online buyers operate on thinner margins. In either case, check the spot price before you go, and get quotes from at least two or three buyers before committing.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        links: [
          { label: "Shipping Gold and Silver: Carrier Rules, Insurance, and Lost Packages", href: "/blog/shipping-gold-silver-insurance-carriers-2026" },
        ],
      },
      {
        question: "What will a dealer pay me for my gold or silver?",
        answer: "Dealers typically buy common bullion at or below the current spot price, and often pay closer to spot for highly recognizable products like American Gold Eagles and Maple Leafs. Bids change daily with the market, the product, and the size of your sale. The gap between what you paid when you bought (premium above spot) and what you receive when you sell (at or near spot) is the round-trip cost of ownership. This spread varies by product and by dealer. Always ask about buyback pricing before you make a purchase.",
        learnMoreLabel: "What Dealers Actually Pay: Sell-Back Spreads Explained",
        learnMoreHref: "/blog/sell-back-spreads-what-dealers-actually-pay",
        links: [
          { label: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)", href: "/blog/how-much-over-spot-should-i-pay-for-gold-2026" },
        ],
      },
      {
        question: "Where can I sell gold and silver coins I inherited?",
        answer: "Start by identifying what you have. Government-minted bullion coins \u2014 Eagles, Maple Leafs, Krugerrands \u2014 are straightforward. Their value is primarily their metal content, and any reputable dealer can quote you a price. Numismatic or collectible coins are more complex. Their value may be significantly above metal content based on rarity, condition, and collector demand. For bullion, get quotes from multiple local and online dealers. For potentially valuable collectible coins, consider a written appraisal before selling, from an appraiser who isn\u2019t also bidding to buy the coins, and then compare several offers against it.",
        learnMoreLabel: "Numismatic Premium vs Bullion Value: When Scarcity Drives the Price",
        learnMoreHref: "/blog/numismatic-premium-vs-bullion-value",
        links: [
          { label: "Getting a Coin Collection Appraised", href: "/blog/coin-collection-appraisal-who-to-hire" },
          { label: "What Dealers Actually Pay: Sell-Back Spreads Explained", href: "/blog/sell-back-spreads-what-dealers-actually-pay" },
        ],
      },
      {
        question: "Should I sell my gold when the price goes up?",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        answer: "That\u2019s a personal financial decision that depends on your goals, and we can\u2019t advise on it. What we can tell you is that if you do decide to sell, the same principles apply as when buying: know the spot price, compare offers from at least two or three dealers, and understand that premiums and buyback spreads vary. Selling in a panic \u2014 whether driven by fear the price will drop or excitement that it\u2019s risen \u2014 is rarely optimal. A calm, informed seller who compares offers will almost always get a better result than one who accepts the first quote.",
      },
      {
        question: "Do I owe taxes when I sell gold or silver?",
        answer: "Generally, yes. Under IRC \u00a7 1(h)(4)\u2013(5), long-term gain on a collectible is taxed at a maximum federal rate of 28%, and the definition of collectible (borrowed from \u00a7 408(m), without the \u00a7 408(m)(3) IRA exception) covers gold and silver coins and bullion. Long-term means held more than one year; the 28% figure is a cap, higher than the 0/15/20% rates that apply to stocks. Short-term gains (held one year or less) are taxed at your ordinary income rate. Your gain is the sale price minus your cost basis, which includes what you originally paid the dealer plus any premium, sales tax, shipping, and insurance. Keep every purchase receipt \u2014 without documentation, the IRS can treat the entire sale proceeds as gain.",
        learnMoreLabel: "Capital Gains Tax on Gold and Silver",
        learnMoreHref: "/blog/capital-gains-tax-gold-silver-2026",
        links: [
          { label: "Precious Metals Reporting: 1099-B, Form 8300, and the Felony Trap Called Structuring", href: "/blog/1099-b-precious-metals-reporting" },
          { label: "Constitutional Money: The States That Recognized Gold and Silver as Legal Tender by 2026", href: "/blog/constitutional-money-legal-tender-states-2026" },
          { label: "Gold Fell Below $4,000. Can You Harvest a Bullion Loss Before Dec. 31?", href: "/blog/gold-silver-tax-loss-selling-2026-wash-sale" },
        ],
      },
      {
        question: "Can I deduct a loss if I sell gold or silver for less than I paid?",
        answer: "Often, yes, if you held the metal as an investment. Under IRC \u00A7 165(c), individuals can deduct losses from transactions entered into for profit, but a loss on property held for personal use (such as jewelry you wore) is not deductible. A deductible loss is a capital loss: it offsets capital gains, then up to $3,000 of other income a year ($1,500 if married filing separately) under \u00A7 1211(b), and any excess carries forward to later years under \u00A7 1212(b). Bullion held more than a year is a collectible, so a long-term loss first reduces long-term collectibles gains taxed at up to 28% (\u00A7 1(h)(4)\u2013(5)). Keep your purchase invoices to prove the loss. This is general information, not tax advice.",
        learnMoreLabel: "Gold Fell Below $4,000. Can You Harvest a Bullion Loss Before Dec. 31?",
        learnMoreHref: "/blog/gold-silver-tax-loss-selling-2026-wash-sale",
        links: [
          { label: "Capital Gains Tax on Gold and Silver", href: "/blog/capital-gains-tax-gold-silver-2026" },
          { label: "IRS Publication 544: Sales and Other Dispositions of Assets", href: "https://www.irs.gov/publications/p544" },
        ],
      },
      {
        question: "Does the wash-sale rule apply to physical gold and silver?",
        answer: "By its terms, no. The wash-sale statute, 26 U.S.C. \u00A7 1091, disallows losses on \u201Cshares of stock or securities\u201D (and contracts or options on them) when substantially identical stock or securities are bought within 30 days before or after the sale. Physical coins and bars are not stock or securities, and as of November 2026 IRS Publication 550\u2019s wash-sale section does not mention physical precious metals; it says the rules do not apply to commodity futures. Two cautions: shares of metal ETFs trade like stock, and IRS guidance does not settle whether they are covered, so treat a quick repurchase of the same ETF as a possible wash sale; and a sale and instant buyback of identical metal from the same dealer can be questioned on substance. For exchange-traded sales, the trade date (not settlement) decides the tax year. This is general information, not tax advice.",
        learnMoreLabel: "Gold Fell Below $4,000. Can You Harvest a Bullion Loss Before Dec. 31?",
        learnMoreHref: "/blog/gold-silver-tax-loss-selling-2026-wash-sale",
        links: [
          { label: "IRS Publication 550: Investment Income and Expenses", href: "https://www.irs.gov/publications/p550" },
          { label: "Physical Silver vs. ETF", href: "/blog/physical-silver-vs-etf" },
        ],
      },
      {
        question: "Will the dealer report my sale to the IRS?",
        answer: "Sometimes \u2014 it depends on what and how much you sell. Dealers are required to file Form 1099-B for sales that meet specific IRS thresholds: 25 or more 1 oz gold Maple Leafs, Krugerrands, or Mexican Onzas; 1 kilogram or more of gold bars; 1,000 troy ounces or more of silver bars or rounds; and 90% silver U.S. coins with face value of $1,000 or more. Notably absent from this list are American Gold Eagles, American Silver Eagles, and American Buffalos in any quantity \u2014 these typically do not trigger 1099-B reporting. But the absence of a 1099-B does NOT mean the gain is tax-free. You are still legally required to report and pay tax on every taxable gain.",
        learnMoreLabel: "Capital Gains Tax on Gold and Silver",
        learnMoreHref: "/blog/capital-gains-tax-gold-silver-2026",
        links: [
          { label: "Precious Metals Reporting: 1099-B, Form 8300, and the Felony Trap Called Structuring", href: "/blog/1099-b-precious-metals-reporting" },
          { label: "The IRS Withdrew Its Confusing Coin Example: What Precious Metals Sellers Need to Know About 1099-B Reporting in 2026", href: "/blog/1099-b-reporting-precious-metals-2026-irs-correction" },
        ],
      },
      {
        question: "How are inherited gold and silver coins taxed?",
        answer: "Inherited precious metals receive a stepped-up basis under current federal law. Your cost basis becomes the fair market value on the date of the original owner\u2019s death \u2014 not the price they originally paid decades ago. This means heirs who sell soon after inheriting often owe little or no capital gains tax, even on metal held in the family for years. If you inherit gold or silver, document the date-of-death value (for bullion, a dated price source or dealer quote; for collector coins, a written appraisal) and keep it permanently \u2014 it establishes your basis for any future sale.",
        learnMoreLabel: "Capital Gains Tax on Gold and Silver",
        learnMoreHref: "/blog/capital-gains-tax-gold-silver-2026",
        links: [
          { label: "Giving Gold or Silver as a Gift: Gift Tax, Cost Basis, and the Paperwork That Matters", href: "/blog/gifting-gold-silver-gift-tax-basis" },
        ],
      },
      {
        question: "Do I owe tax when I give gold or silver as a gift?",
        answer: "For most families, no gift tax is owed. For 2026 the annual gift tax exclusion is $19,000 per recipient and the lifetime basic exclusion amount is $15,000,000. For 2027 the IRS has announced (Rev. Proc. 2026-35) an annual exclusion of $20,000 and a basic exclusion amount of $15,480,000. The donor, not the recipient, is generally responsible for any gift tax. Gifts above the annual exclusion to one person generally call for a Form 709 even when no tax is due. The bigger issue for metal is the recipient\u2019s cost basis: gifted property generally carries the donor\u2019s basis under IRC \u00A7 1015(a), so the recipient inherits any built-in gain, and a separate rule applies if the metal was worth less than the donor paid on the date of the gift. Keep the purchase records, the gift date, and date-of-gift valuation records with the metal. This is general information, not tax advice.",
        learnMoreLabel: "Giving Gold or Silver as a Gift: Gift Tax, Cost Basis, and the Paperwork That Matters",
        learnMoreHref: "/blog/gifting-gold-silver-gift-tax-basis",
        links: [
          { label: "Inheriting Gold and Silver: The Step-Up in Basis", href: "/blog/inheriting-gold-silver-tax-basis" },
        ],
      },
      {
        question: "What is the best gold or silver coin to give as a gift?",
        answer: "It depends on whether the gift is a keepsake or a store of value. Small pieces like a 1/10 oz gold coin make gold affordable but carry the highest premium per ounce and often sell back for less relative to their metal; a 1 oz silver coin is the least expensive way to give real bullion. Proof and commemorative coins are priced on collector demand and packaging, not just metal. Buy from an established dealer, keep the coin in its original packaging, and give the recipient a copy of your receipt, since they generally take your cost basis.",
        learnMoreLabel: "Giving Gold or Silver This Holiday: Fractional Coins, Premiums, and the Receipt That Matters Later",
        learnMoreHref: "/blog/gold-silver-holiday-gifts-fractional-coins-2026",
        links: [
          { label: "Giving Gold or Silver as a Gift: Gift Tax, Cost Basis, and the Paperwork That Matters", href: "/blog/gifting-gold-silver-gift-tax-basis" },
        ],
      },
      {
        question: "Which states charge sales tax on gold and silver bullion?",
        answer: "As of November 2026, six jurisdictions apply sales tax broadly to precious metals purchases: the District of Columbia, Hawaii, Maine, New Mexico, Vermont, and Washington. Maryland restored a full bullion exemption effective July 1, 2026, and Virginia extended its exemption through July 1, 2028. A few other states tax certain products or small purchases. Rules change with legislative sessions, so check your state's Department of Revenue before a significant purchase.",
        learnMoreLabel: "State Sales Tax on Precious Metals: The 2026 Exemption Map",
        learnMoreHref: "/blog/sales-tax-precious-metals-by-state-2026",
      },
      {
        question: "Where should I actually sell my gold jewelry to get the best price?",
        learnMoreLabel: "What Do Cash-for-Gold Shops Actually Pay?",
        learnMoreHref: "/blog/what-do-cash-for-gold-shops-actually-pay",
        answer: "There is no fixed percentage, so compare offers. First work out melt value: weight in grams times purity (the karat stamp) times today\u2019s gold price per gram. Then get written offers from several buyers on the same day and convert each to a percentage of that melt value. For standard non-collectible pieces, local coin and precious metals dealers and refiner-backed buyback programs generally offer more than cash-for-gold kiosks and pawn shops, but the gap varies by buyer, so let the offers decide. Walk away from any buyer that won\u2019t weigh and test the piece in front of you or won\u2019t put its offer in writing.",
      },
      {
        question: "What does \u2018we pay 90% of spot\u2019 actually mean?",
        learnMoreLabel: "What Do Cash-for-Gold Shops Actually Pay?",
        learnMoreHref: "/blog/what-do-cash-for-gold-shops-actually-pay",
        answer: "It generally means 90% of the melt value of the pure gold content in your item \u2014 not 90% of the total weight at spot. Multiply gram weight by karat purity, divide by 31.103 to convert to troy ounces, then multiply by current spot.",
      },
      {
        question: "What percentage of melt value should dealers pay when I sell silver?",
        answer: "There is no fixed percentage. A dealer\u2019s buy price (its bid) changes daily with the silver market, the product, the quantity, and how much of that product the dealer needs. Recognized government coins and standard bars usually draw the strongest bids; small lots, damaged pieces, and unusual items draw weaker ones. Get same-day bids from several dealers for the same product and quantity, convert each to a percentage of spot, and compare them. The warning sign is a bid well below what other dealers offer that day, not a bid below a rule-of-thumb percentage.",
        learnMoreLabel: "What Dealers Actually Pay: Sell-Back Spreads Explained",
        learnMoreHref: "/blog/sell-back-spreads-what-dealers-actually-pay",
      },
      {
        question: "Where should I sell silver \u2014 online dealers, local shops, or pawn shops?",
        answer: "Compare same-day bids rather than relying on a rule of thumb. Online dealers post buy prices for common products but require shipping, often have a minimum order, and pay after they receive and verify the metal, which can take days. Local coin shops pay on the spot, so you trade some price for speed and no shipping risk. Pawn shops buy too, but usually as one option among several, not the first stop. Get bids for the same product and quantity from two or three buyers, subtract shipping and insurance from the online offers, and take the best net number.",
        learnMoreLabel: "What Dealers Actually Pay: Sell-Back Spreads Explained",
        learnMoreHref: "/blog/sell-back-spreads-what-dealers-actually-pay",
        links: [
          { label: "Shipping Gold and Silver: Carrier Rules, Insurance, and Lost Packages", href: "/blog/shipping-gold-silver-insurance-carriers-2026" },
        ],
      },
      {
        question: "What products get the best sell-back rates?",
        answer: "Products a dealer can authenticate and resell quickly: government bullion coins such as Silver Eagles, Maple Leafs, and Britannias, and standard bars from recognized refiners. Generic rounds and 90% junk silver usually follow. Numismatic coins depend on the collector market and can sell well below what you paid. Bids for each product move on their own, so the order can change from month to month. Before you buy, ask the dealer what it is bidding today for the same product, so you know the round-trip cost.",
        learnMoreLabel: "What Dealers Actually Pay: Sell-Back Spreads Explained",
        learnMoreHref: "/blog/sell-back-spreads-what-dealers-actually-pay",
      },
      {
        question: "Which precious metals sales trigger a 1099-B?",
        answer: "Only specific products at specific quantities, with a customer\u2019s sales over 24 hours added together: gold bars or rounds (.995+ fine) totaling 1 kilogram (32.15 oz) or more; silver bars or rounds (.999+ fine) totaling 1,000 troy ounces or more; platinum totaling 25 oz or more; and palladium totaling 100 oz or more. Industry practice has also treated 25 or more 1 oz Krugerrands, Maple Leafs, or Mexican Onzas and $1,000+ face value of 90% silver US coins as reportable, but the status of these coin thresholds is less clear after the IRS\u2019s January 30, 2026 correction. American Gold Eagles, American Silver Eagles, American Gold Buffalos, and most fractional coins are not on the reportable list at any quantity — though the capital gains tax on any sale still applies regardless.",
        learnMoreLabel: "Precious Metals Reporting: 1099-B, Form 8300, and the Felony Trap Called Structuring",
        learnMoreHref: "/blog/1099-b-precious-metals-reporting",
        links: [
          { label: "The IRS Withdrew Its Confusing Coin Example: What Precious Metals Sellers Need to Know About 1099-B Reporting in 2026", href: "/blog/1099-b-reporting-precious-metals-2026-irs-correction" },
        ],
      },
      {
        question: "If no 1099 is filed on my sale, do I still owe capital gains tax?",
        answer: "Yes. The tax obligation is independent of whether a third-party report is filed. All capital gains on precious metals sales are taxable and must be reported on your tax return. The 1099-B is a reporting mechanism to the IRS; the tax obligation exists regardless.",
        learnMoreLabel: "Precious Metals Reporting: 1099-B, Form 8300, and the Felony Trap Called Structuring",
        learnMoreHref: "/blog/1099-b-precious-metals-reporting",
      },
      {
        question: "Should I get my inherited coin collection graded before selling?",
        answer: "Depends on what’s in the collection. For genuinely rare or valuable numismatic coins — pre-1933 US gold, key-date silver, classic type coins in high grades — professional grading often unlocks meaningful additional value. For modern bullion, generic silver rounds, or heavily worn common-date coins, the grading fees typically exceed the value added. Have the collection reviewed by a numismatist first.",
        learnMoreLabel: "Is Coin Grading Worth It? PCGS and NGC Explained",
        learnMoreHref: "/blog/is-coin-grading-worth-it-pcgs-ngc",
      },
      {
        question: "Who should appraise an inherited coin collection?",
        answer: "Someone who isn\u2019t buying it. A dealer\u2019s offer is a price to buy, not an independent valuation. For an estate tax return, an IRS regulation requires an expert\u2019s appraisal under oath when coin or stamp collections and similar valuables in the estate total more than $3,000 (26 CFR 20.2031-6(b)); a charitable deduction over $5,000 needs a qualified appraisal that follows USPAP, with a fee not based on the value. There\u2019s no government license for coin appraisers. Look for a personal-property appraisal credential (ASA, ISA or AAA) and experience with the kind of coins you have. The American Numismatic Association doesn\u2019t certify appraisers.",
        learnMoreLabel: "Getting a Coin Collection Appraised: Who to Hire and When the IRS Expects One",
        learnMoreHref: "/blog/coin-collection-appraisal-who-to-hire",
      },
      {
        question: "What changed in the 2026 Form 1099-B instructions for precious metals?",
        answer: "On January 30, 2026, the IRS posted a correction to the 2025 and 2026 Form 1099-B instructions that stated that an example about \u201ca single gold coin\u201d is being removed. The example itself said a single-coin sale is not reportable; it remains printed in the 2026 instructions and in the 2027 instructions now posted on irs.gov (checked December 13, 2026), with the removal stated only in the separate correction notice. The underlying rule was restated rather than changed: a sale is not reportable if no CFTC-approved regulated futures contract exists for that form of metal, or if the quantity sold is below the contract minimum. Sales by one customer within a 24-hour period are aggregated. The correction does not say which coins, if any, are covered by a CFTC-approved contract, so the status of the industry\u2019s coin thresholds remains unsettled. Any gain is taxable whether or not a 1099-B is filed.",
        learnMoreLabel: "The IRS Withdrew Its Confusing Coin Example: What Precious Metals Sellers Need to Know About 1099-B Reporting in 2026",
        learnMoreHref: "/blog/1099-b-reporting-precious-metals-2026-irs-correction",
      },
      {
        question: "Why does a dealer ask for my ID when I sell gold or silver?",
        answer: "Mostly because of state law. Many states require buyers of secondhand precious metal, especially jewelry, to record the seller\u2019s ID and a description of the items, and some require a report to police and a hold period before the items can be melted; in Texas the hold is through the 10th day after the report. A dealer may also need your taxpayer ID to file Form 1099-B for certain bullion sales, and must screen sellers against federal sanctions lists. Many dealers ask for ID on every purchase as policy.",
        learnMoreLabel: "Selling Gold or Silver to a Dealer: ID, Forms and Hold Periods",
        learnMoreHref: "/blog/selling-gold-silver-what-dealers-ask-id-hold-periods",
      },
    ],
  },
  {
    id: "premiums",
    title: "Understanding Premiums & Pricing",
    items: [
      {
        question: "Why does gold and silver cost more than the spot price?",
        answer: "The spot price is a wholesale benchmark for raw, unformed metal on commodity exchanges. Turning that raw metal into a finished coin or bar requires mining, refining, minting, quality assurance, packaging, shipping, insuring, and retailing. Every step in that supply chain adds cost. The premium above spot covers those production and distribution costs plus the dealer\u2019s operating margin. Premiums are a normal and unavoidable part of buying physical precious metals \u2014 the question isn\u2019t whether you\u2019ll pay one, but whether you\u2019re paying a fair one.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
      },
      {
        question: "Why do U.S. Mint proof gold coin prices change every week?",
        answer: "The Mint prices its numismatic gold, platinum, and palladium products (proofs, collector versions, commemoratives) from a published pricing grid. In an August 2026 Federal Register notice, it said prices can vary weekly with the LBMA gold price weekly average and are evaluated every Wednesday. The grid sets prices in $50 bands of the average gold price; if the average moves into a new band, every gold product reprices. Bullion Eagles are priced differently: the Mint sells them to Authorized Purchasers at the LBMA price plus a set markup (3% for a 1-ounce Gold Eagle), and dealers add their margins.",
        learnMoreLabel: "Why the U.S. Mint\u2019s Gold Coin Prices Change Every Wednesday",
        learnMoreHref: "/blog/us-mint-gold-coin-prices-weekly-pricing-grid",
        links: [
          { label: "Federal Register: Establish Prices for 2026 United States Mint Numismatic Products", href: "https://www.federalregister.gov/documents/2026/08/12/2026-16409/establish-prices-for-2026-united-states-mint-numismatic-products" },
        ],
      },
      {
        question: "What is a fair premium for gold coins?",
        answer: "It depends on the coin and the month. Premiums move with supply and demand, so compare a quote with that coin\u2019s own recent range rather than a fixed number. On one price-comparison site\u2019s tracking of the lowest dealer prices, monthly averages ran about 0.6% to 3.8% over spot for random-year Gold Eagles (mid-2025 to November 2026), about 2.0% to 2.4% for 2026 Maple Leafs, and about 4.2% to 5.3% for 2026 Buffaloes. Those are the cheapest tracked prices, before card fees and shipping; most buyers pay somewhat more. Proof and limited-mintage coins are priced on a different basis.",
        learnMoreLabel: "Gold Coin Premiums Compared",
        learnMoreHref: "/blog/gold-coin-premiums-compared",
      },
      {
        question: "What is a fair premium for silver?",
        answer: "Silver premiums run higher as a percentage than gold premiums. This is because the per-ounce price of silver is much lower, so fixed costs \u2014 minting, shipping, handling \u2014 represent a larger share of the total price. Government-minted silver coins carry the highest premiums; the U.S. Mint alone charges its wholesale buyers $3.05 per Silver Eagle before any dealer margin. Silver premiums also move a lot: one price-comparison site\u2019s lowest tracked price for the 2026 Silver Maple Leaf averaged anywhere from about 2.5% to 12.9% over spot by month in 2026. Larger bars carry lower percentage premiums, which makes them the cheapest way to buy silver by weight. Compare same-day quotes rather than relying on a fixed range.",
        learnMoreLabel: "Silver Premiums and How Bar Size Affects What You Pay",
        learnMoreHref: "/blog/silver-premiums-and-bar-size",
        links: [
          { label: "Why Silver Eagles Cost So Much in 2026, and When They\u2019re Worth It", href: "/blog/silver-eagle-premiums-2026" },
        ],
      },
      {
        question: "How is junk silver priced differently from bullion?",
        answer: "Junk silver (pre-1965 U.S. coins with 90% silver) is priced per dollar of face value, not per coin. The silver content per dollar of face value is approximately 0.715 troy ounces. To calculate melt value: multiply face value \u00d7 0.715 \u00d7 the current spot price of silver. Premiums on junk silver fluctuate more than standard bullion because supply is finite and shrinking \u2014 no new coins are being minted. During quiet markets, junk silver can trade near or even below melt value. During demand surges, premiums can spike dramatically.",
        learnMoreLabel: "Junk Silver Premiums Explained",
        learnMoreHref: "/blog/junk-silver-premiums-explained",
        links: [
          { label: "Junk Silver Pricing: How Face Value Converts to Premium Over Spot", href: "/blog/junk-silver-pricing-face-value-premium" },
        ],
      },
      {
        question: "What is the round-trip cost of buying and selling precious metals?",
        answer: "The round-trip cost is the total premium you pay when buying plus the discount you receive when selling. If you buy a gold coin at 5% over spot and sell it back at 2% below spot, your round-trip cost is roughly 7%. This is the true cost of ownership \u2014 not just the premium you paid going in. Product choice affects the round trip: government-minted coins like Eagles generally command better buyback prices than generic rounds, partially offsetting their higher purchase premium. Always ask about buyback pricing before you buy.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        links: [
          { label: "What Dealers Actually Pay: Sell-Back Spreads Explained", href: "/blog/sell-back-spreads-what-dealers-actually-pay" },
        ],
      },
      {
        question: "Why do premiums spike sometimes?",
        answer: "Premiums spike when physical demand outpaces the available supply of finished products. This typically happens during financial crises, geopolitical shocks, or sudden surges in retail buying. The spot price \u2014 which reflects futures contracts \u2014 may not move much, but the cost of an actual coin or bar can jump significantly because mints, refiners, and dealers simply can\u2019t produce and ship fast enough to meet demand. Premiums generally compress back to normal ranges once demand stabilizes, but that can take weeks or months.",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        links: [
          { label: "Silver’s Industrial Demand: Why It Behaves Differently Than Gold", href: "/blog/silver-industrial-demand" },
        ],
      },
      {
        question: "What is the gold-to-silver ratio?",
        learnMoreLabel: "The Gold-to-Silver Ratio: What Buyers Actually Need to Know",
        learnMoreHref: "/blog/gold-silver-ratio-buyers-guide",
        answer: "The gold-to-silver ratio tells you how many ounces of silver it takes to buy one ounce of gold at current prices. If gold is $3,000/oz and silver is $30/oz, the ratio is 100:1. The historical average over the past several decades has generally ranged between 50:1 and 80:1, though it has spiked above 100:1 during periods of financial stress. Some buyers use this ratio as a signal \u2014 a historically high ratio (meaning silver is cheap relative to gold) might favor silver purchases, and vice versa. The ratio is not a prediction tool, but it provides context. You can see the live gold-to-silver ratio on our homepage ticker.",
      },
      {
        question: "What\u2019s a fair premium over spot for a 1-oz American Gold Eagle in 2026?",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        answer: "It changes, so there isn\u2019t one fair number. The U.S. Mint charges its wholesale buyers 3% over the LBMA gold price for a new 1-ounce Eagle, and dealers add their margins. For previously owned (random-year) Eagles, the lowest tracked dealer price averaged between about 0.6% and 3.8% over spot by month from mid-2025 to November 2026. Compare a quote with that range and with two or three other dealers the same day; a price far above both, with no market event to explain it, is the dealer, not the market.",
      },
      {
        question: "How do I spot a padded spot price?",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        answer: "Compare the spot price shown on a dealer\u2019s website to an independent source \u2014 Kitco, the LBMA reference price, or a major financial news site \u2014 at the same moment. A discrepancy of more than a few dollars per ounce means the dealer is pricing against an inflated reference, and any \u2018X% over spot\u2019 claim is misleading. Reputable dealers update their spot displays in near real-time from live market feeds.",
      },
      {
        question: "What is the spot price of gold?",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        answer: "The spot price is the wholesale benchmark for institutional gold trading \u2014 what large dealers, refineries, and central banks pay each other for gold in large institutional bars, such as London Good Delivery bars of roughly 400 troy ounces. The LBMA Gold Price (set twice daily in London) and the COMEX gold futures contract together establish the reference point for nearly every other gold price worldwide. Retail buyers pay spot plus a premium covering minting, distribution, dealer overhead, and margin.",
      },
      {
        question: "Why does my dealer charge more than the spot price?",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        answer: "The premium covers six things: mint cost (producing the coin), refining and fabrication, wholesale distribution markup, dealer overhead (rent, staff, security, insurance), inventory risk (the dealer absorbs spot price drops on inventory they hold), and dealer margin. How much it adds up to changes with supply and demand. It starts at the mint: the U.S. Mint charges its wholesale buyers 3% over the gold price for a new 1-ounce Gold Eagle, before any dealer margin.",
      },
      {
        question: "What\u2019s a fair premium on a Gold American Eagle?",
        learnMoreLabel: "Gold Coin Premiums Compared",
        learnMoreHref: "/blog/gold-coin-premiums-compared",
        answer: "There isn\u2019t a fixed one. Premiums move with mint supply, buyback volume, and demand. As a yardstick, the U.S. Mint charges its wholesale buyers 3% over the LBMA gold price for a new 1-ounce Eagle, and one price-comparison site\u2019s lowest tracked price for random-year Eagles averaged about 0.6% to 3.8% over spot by month from mid-2025 to November 2026. Most buyers pay somewhat more than the cheapest tracked price. A quote far above the recent range with no market event behind it deserves questions; a price well below spot from an unfamiliar site is a counterfeit warning sign.",
      },
      {
        question: "Are gold bars cheaper than gold coins?",
        learnMoreLabel: "Gold Coin Premiums Compared",
        learnMoreHref: "/blog/gold-coin-premiums-compared",
        answer: "Per ounce, yes \u2014 bars typically carry lower premiums than coins of equal weight, and larger bars carry lower per-ounce premiums than smaller ones. The tradeoffs: bars are generally less recognized in informal resale markets than government-mint coins, large bars require selling the entire bar at once rather than partial liquidation, and some buyers value the design and recognition of coins enough to pay the premium difference.",
      },
      {
        question: "Is the Krugerrand IRA-eligible?",
        learnMoreLabel: "Gold Coin Premiums Compared",
        learnMoreHref: "/blog/gold-coin-premiums-compared",
        links: [
          { label: "IRA-Eligible Silver: The Purity Rules, the Depositories, and What Actually Counts", href: "/blog/ira-eligible-silver-rules-depositories-2026" },
        ],
        answer: "No. IRS rules require gold in retirement accounts to meet .995 fineness. The Krugerrand\u2019s .9167 fineness falls below the threshold. The Gold American Eagle, despite being .9167 fineness, has a specific statutory exemption that no other .9167 coin receives. For IRA-eligible gold positions, look to Eagles, Maple Leafs, or .9999-fine bars from approved refiners.",
      },
      {
        question: "Why are silver premiums so much higher than gold premiums in percentage terms?",
        learnMoreLabel: "Silver Premiums and Bar Size",
        learnMoreHref: "/blog/silver-premiums-and-bar-size",
        answer: "Fixed fabrication costs (minting, packaging, distribution) are similar between gold and silver in absolute dollars \u2014 roughly $1\u20133 per ounce of metal. Spread across a $32 ounce of silver, those costs become a much larger percentage than when spread across a $3,200 ounce of gold. The percentage premium on silver looks alarming but is proportionate to gold premium in dollar-of-fabrication terms.",
      },
      {
        question: "Why does silver's price move more than gold's on the same news?",
        answer: "Three structural factors make silver more volatile than gold. The silver market is roughly one-tenth the size of the gold market by total value, so the same buying or selling pressure moves silver's price proportionally more. Silver also has significant industrial demand (roughly 50% of annual consumption), so it responds to both monetary/investment forces and economic-growth expectations simultaneously, while gold's industrial demand is negligible. And the gold/silver ratio tends to widen in risk-off periods and narrow in risk-on periods, which amplifies whatever direction gold is already moving. This is a structural, permanent characteristic of silver \u2014 not a sign that something unusual is happening.",
        learnMoreLabel: "Silver at $64: Why Silver\u2019s Volatility Is Different From Gold\u2019s",
        learnMoreHref: "/blog/silver-volatility-different-from-gold",
        links: [
          { label: "Silver’s Industrial Demand: Why It Behaves Differently Than Gold", href: "/blog/silver-industrial-demand" },
        ],
      },
      {
        question: "Are 100-ounce silver bars a good deal?",
        learnMoreLabel: "Silver Premiums and Bar Size",
        learnMoreHref: "/blog/silver-premiums-and-bar-size",
        answer: "Per ounce of metal, yes \u2014 they typically carry the lowest premium of any common silver product (roughly 1.5\u20135% over spot). Tradeoffs: reduced divisibility (the bar must be sold whole), lower recognition in informal resale markets, and slightly higher counterfeit risk that responsible dealer selection mitigates. For long-hold positions where the bar will be held to maturity or sold all at once, 100-oz bars are usually the cost-efficient choice.",
      },
      {
        question: "What\u2019s the difference between a dealer\u2019s bid and ask price?",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        answer: "The ask is what the dealer charges you to buy. The bid is what the dealer pays you to sell. The spread between them is the dealer\u2019s full margin on a round-trip transaction. For a Gold Eagle, a representative spread might be $110 on a $2,800 buy price \u2014 about 4%. The bid-ask spread is the round-trip cost of holding the coin if you buy and sell at the same dealer with no spot price movement. Compare spreads, not just headline ask prices.",
      },
      {
        question: "Should I buy junk silver?",
        learnMoreLabel: "Silver Premiums and Bar Size",
        learnMoreHref: "/blog/silver-premiums-and-bar-size",
        answer: "Junk silver (pre-1965 U.S. dimes, quarters, half-dollars containing 90% silver) provides maximum divisibility \u2014 a roll of silver dimes lets you sell ten cents of silver at a time. Modern bullion provides higher purity (.999 vs .900) and cleaner authentication. In calm markets junk silver often carries a lower premium per ounce than modern government bullion, which makes it one of the most cost-effective ways to buy silver by weight. Modern bullion is easier to sell and more widely recognized. Junk silver makes sense if low cost per ounce or divisibility into very small units matters to you.",
      },
      {
        question: "What is the gold-to-silver ratio and why does it matter?",
        answer: "The gold-to-silver ratio is gold\u2019s spot price divided by silver\u2019s spot price\u2014it tells you how many ounces of silver it takes to buy one ounce of gold. The live ratio displays in our price ticker alongside spot prices. Historically, the ratio has averaged around 68 over the past 30 years, with a high of 126 (COVID panic in 2020) and lows near 30. When the ratio is above 80, silver is historically undervalued relative to gold, making it a better relative value for new buyers. When below 60, gold is relatively cheaper. The ratio doesn\u2019t predict where prices go\u2014it tells you which metal offers more per dollar today compared to historical norms.",
        learnMoreLabel: "The Gold-to-Silver Ratio: What Buyers Actually Need to Know",
        learnMoreHref: "/blog/gold-silver-ratio-buyers-guide",
      },
      {
        question: "Is a high gold-to-silver ratio a signal to buy silver?",
        answer: "It\u2019s a signal that silver is relatively undervalued compared to gold\u2014not necessarily that silver prices will rise. The ratio can stay elevated for years or push to new extremes before reverting. Experienced buyers use a high ratio as a tiebreaker when deciding between metals, not as a standalone buy signal. Pair ratio context with dealer premium awareness and your overall allocation goals.",
        learnMoreLabel: "The Gold-to-Silver Ratio: What Buyers Actually Need to Know",
        learnMoreHref: "/blog/gold-silver-ratio-buyers-guide",
      },
      {
        question: "How do dealer premium quotes change during market volatility?",
        learnMoreLabel: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)",
        learnMoreHref: "/blog/how-much-over-spot-should-i-pay-for-gold-2026",
        answer: "Premiums tend to widen meaningfully during periods of rapid spot price movement or unusual retail demand. In March 2020, Gold Eagle premiums briefly exceeded 10% over spot. In late 2022, similar spikes occurred. During those periods, dealers raise premiums to manage inventory risk and demand surge. Buying during volatility means paying inflated premiums on top of inflated spot prices. Disciplined buyers wait for premiums to normalize.",
      },
      {
        question: "How do I convert junk silver face value to actual silver weight?",
        answer: "The standard conversion for 90% silver coins: $1.00 face value = 0.715 troy ounces of pure silver. So $100 face value = 71.5 troy ounces, and a $1,000 face value bag contains 715 troy ounces. This applies to dimes, quarters, and half dollars minted 1964 and earlier.",
        learnMoreLabel: "Junk Silver Pricing: How Face Value Converts to Premium Over Spot",
        learnMoreHref: "/blog/junk-silver-pricing-face-value-premium",
      },
      {
        question: "Why does junk silver have lower premiums than modern bullion?",
        answer: "Junk silver skips minting costs (the government absorbed those in the 1950s\u201360s), has no government guarantee of weight and purity, and shows wear from circulation. Typical premiums run $0.99\u2013$2.49 per ounce over spot versus $3\u20135 for American Silver Eagles. You\u2019re buying worn coins valued purely for silver content, not pristine government-backed bullion products. This makes junk silver one of the most cost-effective ways to acquire physical silver by weight.",
        learnMoreLabel: "Junk Silver Pricing: How Face Value Converts to Premium Over Spot",
        learnMoreHref: "/blog/junk-silver-pricing-face-value-premium",
      },
      {
        question: "Do dimes, quarters, and halves have the same silver content per dollar of face value?",
        answer: "Yes. All 90% silver dimes, quarters, and half dollars contain 0.715 troy ounces of silver per dollar of face value. The mix doesn\u2019t affect total silver content \u2014 a $100 bag of all dimes contains the same amount of silver as a $100 bag of all quarters. The only difference is fractional flexibility (dimes give smaller units for potential barter).",
        learnMoreLabel: "Junk Silver Pricing: How Face Value Converts to Premium Over Spot",
        learnMoreHref: "/blog/junk-silver-pricing-face-value-premium",
      },
    ],
  },
  {
    id: "jewelry",
    title: "Selling Jewelry & Scrap",
    items: [
      {
        question: "How much is my gold jewelry worth?",
        learnMoreLabel: "What Do Cash-for-Gold Shops Actually Pay?",
        learnMoreHref: "/blog/what-do-cash-for-gold-shops-actually-pay",
        answer: "Gold jewelry value for resale is based on its metal content \u2014 weight multiplied by purity \u2014 not what you paid at a jewelry store. Check the karat stamp on the piece: 10K is 41.7% pure gold, 14K is 58.3%, 18K is 75%, and 24K is 99.9% pure. Weigh the piece in grams, multiply by the purity percentage, then multiply by the current gold price per gram. That calculation gives you the melt value. Buyers pay less than melt to cover testing, refining and their margin, and how much less varies widely. Get written quotes from several buyers on the same day, convert each to a percentage of your melt figure, and compare.",
      },
      {
        question: 'Should I sell gold jewelry to a "cash for gold" shop?',
        answer: "Approach with caution. Some cash-for-gold operations offer fair prices. Others offer 50% or less of the actual melt value, relying on the seller not knowing what their gold is worth. Protect yourself: calculate the melt value yourself before walking in (weight \u00d7 purity \u00d7 current gold price per gram). Get quotes from at least three buyers, including local coin dealers \u2014 many of them buy gold jewelry for melt and may offer better prices than dedicated cash-for-gold shops. Never accept the first offer without comparing.",
      },
      {
        question: "Is sterling silver flatware or jewelry worth selling?",
        learnMoreLabel: "What Do Cash-for-Gold Shops Actually Pay?",
        learnMoreHref: "/blog/what-do-cash-for-gold-shops-actually-pay",
        answer: "Sterling silver is 92.5% pure silver. Its melt value depends on weight and the current silver spot price. Because silver is much less valuable per ounce than gold, silver jewelry and flatware have lower melt value than most people expect. A sterling silver fork might contain $15\u201330 worth of silver at current spot prices. Whether selling is worthwhile depends on the total quantity you have and whether any of the pieces have collectible or antique value beyond their metal content.",
      },
      {
        question: "What about gold-plated or gold-filled items?",
        answer: "Gold-plated items have a microscopically thin layer of gold over a base metal. The actual gold content is negligible, and most dealers won\u2019t buy them for melt. Gold-filled items \u2014 often stamped \u201CGF\u201D or marked with a fraction like \u201C1/20 12K GF\u201D \u2014 contain more gold than plated items but still far less than solid gold. Some refiners accept gold-filled items in bulk, but individual pieces aren\u2019t typically worth selling for their gold content. If you\u2019re unsure whether a piece is solid gold, plated, or filled, a reputable local jeweler or coin dealer can help you identify it.",
      },
    ],
  },
  {
    id: "storage",
    title: "Storage & Security",
    items: [
      {
        question: "How should I store gold and silver at home?",
        answer: "If you store precious metals at home, use a quality safe that is both fireproof and securely anchored \u2014 bolted to the floor or wall. Keep your holdings private. Discussing what you own, how much you have, or where you store it creates unnecessary risk. Consider splitting your holdings across multiple locations to reduce the impact of any single loss. And check your homeowner\u2019s or renter\u2019s insurance policy carefully \u2014 standard policies often have surprisingly low coverage limits for precious metals, sometimes as little as $200. You may need a scheduled rider or separate policy.",
        learnMoreLabel: "Where to Store Your Gold: Home, Bank, or Depository?",
        learnMoreHref: "/blog/where-to-store-gold-home-bank-depository",
        links: [
          { label: "Where to Store Your Gold: Home, Bank, or Depository?", href: "/blog/where-to-store-gold-home-bank-depository" },
        ],
      },
      {
        question: "What about bank safe deposit boxes?",
        answer: "Safe deposit boxes offer strong physical security, but they have limitations worth understanding. Their contents are not FDIC insured \u2014 if items are lost, damaged, or stolen, the bank\u2019s liability is typically very limited. Access is restricted to bank hours, which means you can\u2019t reach your metals on weekends, holidays, or outside business hours. During banking crises, legal disputes, or certain government actions, access can be frozen. Some buyers use safe deposit boxes for a portion of their holdings while keeping some accessible at home.",
        learnMoreLabel: "Where to Store Your Gold: Home, Bank, or Depository?",
        learnMoreHref: "/blog/where-to-store-gold-home-bank-depository",
        links: [
          { label: "Where to Store Your Gold: Home, Bank, or Depository?", href: "/blog/where-to-store-gold-home-bank-depository" },
        ],
      },
      {
        question: "Should I buy gold through an IRA?",
        answer: "Gold IRAs exist and are legal, but the industry around them is one of the most aggressively marketed and fee-heavy corners of the precious metals world. Setup fees, annual custodian fees, storage fees, and transaction fees can significantly erode returns over time. Many gold IRA companies spend heavily on advertising \u2014 celebrity endorsements, free gold promotions, fear-based marketing \u2014 and those costs are ultimately passed on to the customer through higher premiums and fees. If you\u2019re considering a gold IRA, research the full fee structure thoroughly and compare the total cost to simply buying physical gold yourself and storing it independently. Consult a fee-only financial advisor who doesn\u2019t earn a commission from the sale.",
        links: [
          { label: "Gold IRA Scams: 7 Red Flags the SEC, CFTC, and FTC Have Already Warned You About", href: "/blog/gold-ira-scams-red-flags-federal" },
          { label: "The Home Storage Gold IRA Scam", href: "/blog/home-storage-gold-ira-scam" },
          { label: "Gold IRA Fees and Scams: What the Industry Doesn\u2019t Want You to Calculate", href: "/blog/gold-ira-fees-scams" },
          { label: "IRA-Eligible Silver: The Purity Rules, the Depositories, and What Actually Counts", href: "/blog/ira-eligible-silver-rules-depositories-2026" },
        ],
      },
      {
        question: "Is a gold IRA legitimate, or is the whole concept a scam?",
        learnMoreLabel: "Gold IRA Scams: 7 Red Flags the SEC, CFTC, and FTC Have Already Warned You About",
        learnMoreHref: "/blog/gold-ira-scams-red-flags-federal",
        answer: "The concept is legitimate. A self-directed IRA can legally hold IRA-eligible gold, silver, platinum, and palladium, and the structure is recognized by the IRS. What gets retirees in trouble is not the concept \u2014 it\u2019s the sales tactics and pricing of specific dealers, which the SEC, CFTC, and FTC have repeatedly pursued in enforcement actions.",
      },
      {
        question: "Can I store my gold IRA at home?",
        learnMoreLabel: "Gold IRA Scams: 7 Red Flags the SEC, CFTC, and FTC Have Already Warned You About",
        learnMoreHref: "/blog/gold-ira-scams-red-flags-federal",
        links: [
          { label: "IRA-Eligible Silver: The Purity Rules, the Depositories, and What Actually Counts", href: "/blog/ira-eligible-silver-rules-depositories-2026" },
        ],
        answer: "No. The IRS requires precious metals held in an IRA to be stored by an approved depository. The U.S. Tax Court confirmed this in McNulty v. Commissioner (2021), ruling that home storage constituted a taxable distribution \u2014 triggering income tax on the full value plus a 10% early withdrawal penalty for taxpayers under age 59\u00bd.",
      },
      {
        question: "What types of gold are IRA-eligible?",
        learnMoreLabel: "Gold IRA Scams: 7 Red Flags the SEC, CFTC, and FTC Have Already Warned You About",
        learnMoreHref: "/blog/gold-ira-scams-red-flags-federal",
        links: [
          { label: "IRA-Eligible Silver: The Purity Rules, the Depositories, and What Actually Counts", href: "/blog/ira-eligible-silver-rules-depositories-2026" },
        ],
        answer: "Gold held in an IRA must be at least 99.5% pure (with the American Gold Eagle as a statutory exception). IRA-eligible products include American Gold Eagles, American Gold Buffalos, Canadian Gold Maple Leafs, Austrian Gold Philharmonics, and gold bars from refiners on accredited lists.",
      },
      {
        question: "What is allocated vs. segregated vs. unallocated storage?",
        answer: "These terms describe how a depository holds your metals. Segregated storage means your items are physically separated from all other clients\u2019 holdings in a dedicated space \u2014 you get back the exact bars or coins you deposited. Allocated storage means your metals are identified and assigned to your account but may share vault space with others\u2019 holdings. Unallocated storage means you own a claim to a quantity of metal, but no specific items are assigned to you \u2014 the depository holds a pool and owes you your share. Unallocated is cheapest but carries the most counterparty risk: in a bankruptcy, unallocated metal may be treated as a general asset of the company, not as your property. For most individual buyers, allocated or segregated is the appropriate choice.",
        learnMoreLabel: "Where to Store Your Gold: Home, Bank, or Depository?",
        learnMoreHref: "/blog/where-to-store-gold-home-bank-depository",
        links: [
          { label: "What Happens to Your Metals When a Dealer Goes Out of Business", href: "/blog/dealer-insolvency-metals" },
          { label: "Where to Store Your Gold: Home, Bank, or Depository?", href: "/blog/where-to-store-gold-home-bank-depository" },
        ],
      },
      {
        question: "Does homeowner\u2019s insurance cover gold and silver?",
        answer: "Barely, unless you add coverage. The standard ISO homeowners form (HO-3) limits coverage of money, bullion, gold and silver (other than goldware and silverware) and coins to $200 in total per loss; insurers that write their own forms may use a different limit, so check yours. ISO\u2019s increased special limits endorsement can raise that figure, but meaningful holdings usually call for a scheduled personal property endorsement (also called a floater) or a separate valuable articles policy. The cost varies by insurer, location and how the metal is stored, so get a written quote. Expect to document what you own \u2014 purchase receipts, photographs, or an appraisal.",
        learnMoreLabel: "Where to Store Your Gold: Home, Bank, or Depository?",
        learnMoreHref: "/blog/where-to-store-gold-home-bank-depository",
        links: [
          { label: "Where to Store Your Gold: Home, Bank, or Depository?", href: "/blog/where-to-store-gold-home-bank-depository" },
        ],
      },
      {
        question: "What questions should I ask a storage provider before using them?",
        answer: "Regardless of whether you're evaluating a home safe, a bank safe deposit box, or a private depository, the same questions protect you. What is the insurance coverage, what events does it cover, and what is the claims process? Is the metal segregated or commingled, and what are the legal implications of each? What access do you have, and under what circumstances can access be restricted? What happens if the provider goes bankrupt, closes, or is acquired? And what documentation will you receive proving what you've deposited, where it is, and that it's yours?",
        learnMoreLabel: "Where to Store Your Gold: Home, Bank, or Depository?",
        learnMoreHref: "/blog/where-to-store-gold-home-bank-depository",
      },
      {
        question: "What happens to my metals if the dealer I bought from goes bankrupt?",
        answer: "If you took delivery (metal was shipped to you), dealer bankruptcy doesn\u2019t affect you \u2014 you have the metal. If your metal is in the dealer\u2019s storage program, the outcome depends on whether it\u2019s allocated (titled to you at an independent depository, likely recoverable) or unallocated (pooled metal, you\u2019re an unsecured creditor in the bankruptcy). Customers with unfilled orders are typically unsecured creditors and may recover only a portion of what\u2019s owed, or nothing, depending on the estate. This is why delivery or third-party depository storage is preferable to dealer-controlled storage for significant holdings.",
        learnMoreLabel: "What Happens to Your Metals When a Dealer Goes Out of Business",
        learnMoreHref: "/blog/dealer-insolvency-metals",
        links: [
          { label: "Paid for Gold That Hasn't Shipped? How Prepaid Orders Fail and How to Protect Yourself", href: "/blog/prepaid-gold-orders-delivery-delays-dealer-bankruptcy" },
        ],
      },
      {
        question: "What is allocated storage and why does it matter?",
        answer: "Allocated storage means specific, identifiable physical metal \u2014 your serial-numbered bars or coins \u2014 is legally titled to you and held separately from the dealer\u2019s own assets. If the dealer fails, you have a direct ownership claim on that specific metal rather than a general claim on the dealer\u2019s estate. Unallocated storage means you have a general claim on a pool of metal without specific bars identified as yours \u2014 this becomes an unsecured creditor claim in bankruptcy. For any significant storage arrangement, confirm in writing whether your holding is allocated or unallocated, and whether the depository is independent of the dealer.",
        learnMoreLabel: "What Happens to Your Metals When a Dealer Goes Out of Business",
        learnMoreHref: "/blog/dealer-insolvency-metals",
      },
      {
        question: "Is gold stored with a Gold IRA custodian safe if the custodian fails?",
        answer: "Gold IRA assets are required by IRS rules to be held at approved depositories, separate from the custodian\u2019s operating assets. If the custodian fails, the depository holds your allocated metal independently. However, your specific situation depends on the agreements in place and how the depository relationship is structured. For very large IRA holdings, reviewing the custodian\u2019s insolvency procedures and the depository arrangement with a qualified attorney provides more certainty than relying on standard disclosures.",
        learnMoreLabel: "What Happens to Your Metals When a Dealer Goes Out of Business",
        learnMoreHref: "/blog/dealer-insolvency-metals",
      },
      {
        question: "What are my options for storing physical gold and silver?",
        answer: "There are four main options, each with distinct tradeoffs. Home safe: immediate access, no fees, but requires a quality fireproof anchored safe and discreet ownership \u2014 the standard ISO homeowners form (HO-3) covers only $200 of money, bullion and coins per loss without added coverage. Safe deposit box: bank-grade physical security, but no FDIC protection for contents, access limited to bank hours, and access can be restricted during legal or banking disruptions. Professional vaulting (domestic): third-party storage at a specialized depository, typically 0.5\u20131% of the metal\u2019s value per year for segregated storage (less for commingled), often with an annual minimum around $100\u2013150, with insurance usually included. Offshore storage: legal for U.S. citizens, requires FBAR/FATCA reporting if the account value exceeds $10,000, and adds jurisdiction diversification but reduces accessibility.",
        learnMoreLabel: "Where to Store Your Gold: Home, Bank, or Depository?",
        learnMoreHref: "/blog/where-to-store-gold-home-bank-depository",
      },
    ],
  },
  {
    id: "scams",
    title: "Scams & Red Flags",
    items: [
      {
        question: "How do I spot a gold or silver scam?",
        answer: "The most common red flags: unsolicited phone calls pushing precious metals, extreme urgency or \u201Climited time\u201D pricing, steering from the bullion you asked about into high-premium numismatic coins, promises of guaranteed returns, refusal to post prices publicly (everything is \u201Ccall for a quote\u201D), and businesses with no verifiable physical address. Legitimate precious metals transactions are not high-pressure events. If something feels like a hard sell, it probably is. Trust that instinct. The FTC\u2019s consumer guidance on investment scams (consumer.ftc.gov) and the CFTC\u2019s precious metals advisory (cftc.gov) are both worth reading before making any purchase.",
        links: [
          { label: "FTC: Investment Scams", href: "https://consumer.ftc.gov/articles/investment-scams" },
          { label: "CFTC: Gold Is No Safe Investment", href: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/gold_is_no_safe_investment.htm" },
          { label: "How Much Over Spot Should I Pay for Gold in 2026? (With Real Dollar Examples)", href: "/blog/how-much-over-spot-should-i-pay-for-gold-2026" },
          { label: "The Home Storage Gold IRA Scam", href: "/blog/home-storage-gold-ira-scam" },
          { label: "How to Spot Counterfeit Gold and Silver Coins", href: "/blog/how-to-spot-counterfeit-gold-silver-coins" },
          { label: "Counterfeit Gold Bars: How They Work and How to Protect Yourself", href: "/blog/counterfeit-gold-bars-how-to-protect-yourself" },
          { label: "The “Free Silver” Trap: How Gold IRA Promotions Actually Work", href: "/blog/gold-ira-free-silver-trap" },
          { label: "No Real Agent Will Ask You to Buy Gold: How the Gold-Bar Courier Scam Works", href: "/blog/gold-bar-courier-scam-government-impersonators-2026" },
          { label: "Paid for Gold That Hasn't Shipped? How Prepaid Orders Fail and How to Protect Yourself", href: "/blog/prepaid-gold-orders-delivery-delays-dealer-bankruptcy" },
          { label: "America 250 Coins: What the Mint Is Actually Selling, and How to Spot the Knockoffs", href: "/blog/america-250-semiquincentennial-coins-fakes-buyers-guide" },
        ],
      },
      {
        question: "What does \u201CCOPY\u201D stamped on a coin mean?",
        answer: "It means the piece is a replica. Under the Hobby Protection Act (15 U.S.C. \u00A7 2101(b)), making, importing or selling an imitation coin or other numismatic item that is not plainly and permanently marked \u201Ccopy\u201D is an unfair or deceptive practice under the FTC Act. The FTC\u2019s rule at 16 C.F.R. \u00A7 304.6 requires the word \u201CCOPY\u201D in capital letters on the obverse or reverse (not only on the edge), at least 2 millimeters tall or one-sixth of the piece\u2019s diameter. A marked replica is legal to sell but is not a government coin and is worth only its metal content, if any. Restrikes issued by the U.S. or a foreign government are not imitations under the rule.",
        learnMoreLabel: "America 250 Coins: What the Mint Is Actually Selling, and How to Spot the Knockoffs",
        learnMoreHref: "/blog/america-250-semiquincentennial-coins-fakes-buyers-guide",
        links: [
          { label: "16 C.F.R. Part 304 (eCFR)", href: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-304" },
        ],
      },
      {
        question: "Is the 2026 Trump coin made of gold?",
        answer: "It depends which one. The 2026 Semiquincentennial Trump $1 coin is a gold-colored circulating dollar made of copper, zinc, manganese and nickel; the U.S. Mint notes that golden dollar coins \u201Care not actually gold.\u201D A separate Mint product, the Semiquincentennial President Donald J. Trump 24K Gold Proof Coin, contains one ounce of .9999 fine gold, carries a $250 denomination and the West Point \u201CW\u201D mint mark, and went on sale from the Mint on November 19, 2026. When checked in December 2026, the Mint\u2019s product page listed it at $4,790.00 with a 75,000 mintage limit and no household order limit (the pre-release limit was 4). The Mint evaluates its numismatic gold prices every Wednesday against the weekly LBMA gold price average. Pieces described as \u201Clayered in 24K gold\u201D or \u201Cgold-plated\u201D are neither of these.",
        learnMoreLabel: "America 250 Coins: What the Mint Is Actually Selling, and How to Spot the Knockoffs",
        learnMoreHref: "/blog/america-250-semiquincentennial-coins-fakes-buyers-guide",
        links: [
          { label: "U.S. Mint: Trump $1 coin specifications", href: "https://www.usmint.gov/campaigns/donald-trump-coin" },
        ],
      },
      {
        question: "What is the home storage gold IRA scam?",
        answer: "Promoters market \u201Chome storage\u201D or \u201Ccheckbook LLC\u201D gold IRAs as a way to hold IRA-owned coins in your own safe, supposedly avoiding depository fees. The IRS treats this as a prohibited transaction or a full distribution of the entire account. The 2021 U.S. Tax Court decision McNulty v. Commissioner ruled directly against this structure \u2014 the McNultys owed income tax on the full distributed amount plus penalties. IRA-owned bullion must be held by a qualified trustee or non-bank custodian at a custodian-approved depository. There is no legitimate way to store IRA-owned metal at home.",
        learnMoreLabel: "The Home Storage Gold IRA Scam",
        learnMoreHref: "/blog/home-storage-gold-ira-scam",
      },
      {
        question: "How do I avoid buying counterfeit gold or silver coins?",
        answer: "Counterfeit American Eagles, Maple Leafs, and Krugerrands circulate in larger numbers than most buyers realize. The most reliable defense is buying from reputable dealers with verifiable track records and asking for verification on the spot. For self-verification, run multiple tests: a magnet test (real precious metals are non-magnetic), a precise weight and dimension check against published mint specs, a ping test (real silver and gold ring with a long sustained tone), and for serious buyers, a Sigma Metalytics verifier. Any single test can be fooled, so always run several. For high-premium numismatic coins, only buy slabs authenticated by PCGS, NGC, ANACS, or ICG.",
        learnMoreLabel: "How to Spot Counterfeit Gold and Silver Coins",
        learnMoreHref: "/blog/how-to-spot-counterfeit-gold-silver-coins",
        links: [
          { label: "Counterfeit Gold Bars: How They Work and How to Protect Yourself", href: "/blog/counterfeit-gold-bars-how-to-protect-yourself" },
          { label: "America 250 Coins: What the Mint Is Actually Selling, and How to Spot the Knockoffs", href: "/blog/america-250-semiquincentennial-coins-fakes-buyers-guide" },
        ],
      },
      {
        question: "Can a gold bar be counterfeit even if it passes a weight check?",
        answer: "Yes — the most sophisticated gold bar counterfeits use a tungsten core plated with real gold. Tungsten’s density (19.25 g/cm³) is close enough to gold’s (19.32 g/cm³) that a tungsten-core bar passes a standard weight-and-dimension check, and the gold shell is real enough to pass a surface acid test or handheld XRF scan. The counterfeit is in the interior, not the surface. Reliable detection requires ultrasonic thickness testing (the industry standard, since sound travels at different speeds through gold and tungsten), a specific gravity (water displacement) test, or Sigma Metalytics electromagnetic conductivity testing. For significant purchases, also verify the bar’s serial number against the refiner’s registry.",
        learnMoreLabel: "Counterfeit Gold Bars: How They Work and How to Protect Yourself",
        learnMoreHref: "/blog/counterfeit-gold-bars-how-to-protect-yourself",
        links: [
          { label: "Does the Refiner on Your Gold Bar Matter? Hallmarks, Assay Cards, and LBMA Accreditation", href: "/blog/does-refiner-matter-gold-bars-valcambi-2026" },
        ],
      },
      {
        question: "Are gold IRA companies legitimate?",
        answer: "Some are. Many operate in a gray area where aggressive marketing and high fees border on predatory, even if they\u2019re technically legal. The gold IRA space has attracted companies that spend enormous sums on advertising \u2014 television commercials, celebrity spokespeople, \u201Cfree gold\u201D promotions \u2014 which should raise the question of where that marketing budget comes from. Watch for opaque or layered fee structures, pressure to roll over retirement accounts quickly, and claims about gold being \u201Cconfiscation-proof\u201D or \u201CIRA-approved\u201D that are either misleading or meaningless. Research independently, and consult a fee-only financial advisor. The CFTC warns that gold is not a guaranteed safe investment at cftc.gov/LearnAndProtect.",
        learnMoreLabel: "Gold IRA Scams: 7 Red Flags the SEC, CFTC, and FTC Have Already Warned You About",
        learnMoreHref: "/blog/gold-ira-scams-red-flags-federal",
      },
      {
        question: 'Is "cash for gold" a ripoff?',
        answer: "Not always, but the business model is built on information asymmetry \u2014 the buyer knows the melt value of your gold, and most sellers don\u2019t. That imbalance creates opportunities for lowball offers. Protect yourself by calculating the melt value before you walk in (weight \u00d7 purity \u00d7 current gold price per gram). Get quotes from at least three buyers. Be willing to leave if the offer isn\u2019t close to what your calculation says the metal is worth. The best defense is simply knowing what your gold is worth before anyone makes you an offer.",
      },
      {
        question: 'What does "confiscation-proof" mean? Should I worry about the government taking my gold?',
        answer: "\u201CConfiscation-proof\u201D is a marketing term frequently used by gold IRA companies and high-premium coin dealers to justify steering buyers toward expensive numismatic coins. The claim is usually that collectible coins were exempt from Executive Order 6102 in 1933, when the U.S. government required citizens to turn in gold holdings. While there was a narrow exemption for coins with recognized collector value in 1933, the circumstances of that era \u2014 the gold standard, fixed gold prices, a specific economic emergency \u2014 bear no resemblance to today\u2019s monetary system. No modern U.S. law or executive order has suggested gold confiscation, and no serious analysis treats it as a realistic near-term scenario. When a dealer uses confiscation fears to sell you a high-premium product, they\u2019re selling fear, not protection.",
      },
      {
        question: "How do I know if a precious metals dealer is legitimate?",
        answer: "Legitimate dealers provide transparent pricing (spot price + clearly stated premium), written quotes before payment, multiple payment options including credit cards, a verifiable physical address, and a track record you can research. Check the Better Business Bureau, look for Industry Council for Tangible Assets (ICTA) or Professional Numismatists Guild (PNG) membership, and search the company name plus \u201Creviews\u201D and \u201Ccomplaints\u201D before committing. Any dealer who pressures you to decide same-day or refuses to provide pricing in writing should be avoided.",
        learnMoreLabel: "How to Spot a Precious Metals Dealer Scam Before You Lose Money",
        learnMoreHref: "/blog/precious-metals-dealer-scams",
      },
      {
        question: "What are common precious metals scams to watch out for?",
        answer: "The most common are: selling gold or silver at dramatically inflated premiums (50\u2013100% above fair market value) by obscuring the comparison to spot price; pushing \u201Cnumismatic\u201D or \u201Cexclusive\u201D coins with collector premium claims that aren\u2019t supported by the actual market; high-pressure urgency tactics claiming limited allocation or imminent price spikes; and wire-only payment requirements that eliminate dispute mechanisms. A legitimate dealer won\u2019t pressure you and can explain their pricing clearly in writing.",
        learnMoreLabel: "How to Spot a Precious Metals Dealer Scam Before You Lose Money",
        learnMoreHref: "/blog/precious-metals-dealer-scams",
        links: [
          { label: "No Real Agent Will Ask You to Buy Gold: How the Gold-Bar Courier Scam Works", href: "/blog/gold-bar-courier-scam-government-impersonators-2026" },
          { label: "Paid for Gold That Hasn't Shipped? How Prepaid Orders Fail and How to Protect Yourself", href: "/blog/prepaid-gold-orders-delivery-delays-dealer-bankruptcy" },
        ],
      },
      {
        question: "Is it safe to buy gold online?",
        answer: "Yes, from established dealers with verifiable track records. The major online bullion dealers (APMEX, JM Bullion, SD Bullion, Kitco, Scottsdale Bullion & Coin) have processed millions of transactions. Use a credit card when possible for the buyer protection mechanism, confirm expected shipping timelines before purchase, and verify order tracking after payment. Be more cautious with smaller or unfamiliar online dealers \u2014 check their history and reviews before sending payment.",
        learnMoreLabel: "How to Spot a Precious Metals Dealer Scam Before You Lose Money",
        learnMoreHref: "/blog/precious-metals-dealer-scams",
        links: [
          { label: "Shipping Gold and Silver: Carrier Rules, Insurance, and Lost Packages", href: "/blog/shipping-gold-silver-insurance-carriers-2026" },
        ],
      },
      {
        question: "Can I borrow against my gold or silver instead of selling it?",
        answer: "Yes. Some lenders make loans secured by bullion, and pawn shops lend against coins and jewelry. Lenders lend only part of the metal\u2019s value, and if prices fall far enough they can demand more collateral or sell your metal to cover the loan, often at a low. Ask where the metal is held and in whose name, whether the lender can pledge it, and what notice you get before a forced sale. Be wary of offers to finance a purchase of metal the seller stores for you: the CFTC says off-exchange retail metal sales on credit or margin are illegal for non-registered firms unless the metal is actually delivered within 28 days.",
        learnMoreLabel: "Borrowing Against Your Gold and Silver",
        learnMoreHref: "/blog/borrowing-against-gold-silver-bullion-loans",
      },
    ],
  },
  {
    id: "gold-iras",
    title: "Gold IRAs",
    items: [
      {
        question: "Is a Gold IRA a legitimate retirement strategy?",
        answer: "Gold IRAs\u2014self-directed IRAs holding physical precious metals at a qualified depository\u2014are a legitimate account structure. The metals are real, the statutory framework under IRC \u00a7 408(m) is real, and the tax advantages mirror traditional or Roth IRAs. The concern isn\u2019t the structure; it\u2019s the cost structure most companies apply: dealer markups on the metal going into the account that can run far above open-market premiums, plus annual custodian fees, plus depository storage fees, plus liquidation costs. These fees require significant price appreciation just to break even. Evaluate total cost\u2014not just the tax advantage pitch\u2014before opening an account.",
        learnMoreLabel: "Gold IRA Fees and Scams: What the Industry Doesn\u2019t Want You to Calculate",
        learnMoreHref: "/blog/gold-ira-fees-scams",
      },
      {
        question: "What are the warning signs of a predatory Gold IRA company?",
        answer: "Red flags: urgent sales pressure around imminent currency collapse or hyperinflation; pushing numismatic or \u201Ccollector\u201D coins instead of standard bullion (these carry massive markups); refusing to provide complete written fee disclosures before account opening; unclear or slow buyback processes; \u201Cfree silver\u201D bonuses funded by inflated markup on your first purchase; claims of IRS \u201Cendorsement\u201D of specific products (federal law permits the structure; the IRS does not endorse companies). Legitimate providers give you complete fee schedules in writing without pressure to act immediately.",
        learnMoreLabel: "Gold IRA Fees and Scams: What the Industry Doesn\u2019t Want You to Calculate",
        learnMoreHref: "/blog/gold-ira-fees-scams",
        links: [
          { label: "Gold IRA Scams: 7 Red Flags the SEC, CFTC, and FTC Have Already Warned You About", href: "/blog/gold-ira-scams-red-flags-federal" },
          { label: "The \u201cFree Silver\u201d Trap: How Gold IRA Promotions Actually Work", href: "/blog/gold-ira-free-silver-trap" },
        ],
      },
      {
        question: "Is the \u201cfree silver\u201d bonus in a Gold IRA rollover offer actually free?",
        answer: "No \u2014 the cost is recovered through the markup on the metal you purchase for the account, not through any real discount. The CFTC and FINRA have jointly warned that spreads in precious metals transactions can range from 30% to over 300%, and that dealers often recover promotional costs through inflated pricing on the products purchased inside the IRA. On a $100,000 rollover, a $5,000 \u201cfree silver\u201d bonus funded by a 15% markup can cost you roughly $15,000 in excess premium \u2014 three dollars paid for every dollar of \u201cfree\u201d metal received. The way to evaluate any such offer is to ask for the total per-ounce cost of everything in the IRA, including all commissions and fees, and compare it to spot price \u2014 not to focus on the size of the bonus.",
        learnMoreLabel: "The \u201cFree Silver\u201d Trap: How Gold IRA Promotions Actually Work",
        learnMoreHref: "/blog/gold-ira-free-silver-trap",
      },
      {
        question: "What does physical gold in a Gold IRA actually cost?",
        answer: "Three fee layers: (1) the dealer\u2019s markup over spot on the metal bought for the account, which in direct-to-consumer gold IRA sales can be far above open-market premiums; (2) the custodian\u2019s fees, usually a setup fee plus an annual fee, flat or tiered by account value, set by each custodian\u2019s published schedule; (3) the depository\u2019s storage fee, flat or a percentage of value, with segregated storage usually costing more than commingled. Fees change and differ by provider, so get all three in writing and add them up for your account size. Then compare the product price you\u2019re quoted with same-day prices for the same coin or bar from ordinary bullion dealers.",
        learnMoreLabel: "Gold IRA Fees and Scams: What the Industry Doesn\u2019t Want You to Calculate",
        learnMoreHref: "/blog/gold-ira-fees-scams",
      },
      {
        question: "Can I hold silver in a self-directed IRA?",
        answer: "Yes, if it meets the purity standard. IRC Section 408(m) sets a minimum fineness of .999 for silver, which covers products such as American Silver Eagles and bars from approved refiners. Junk silver, sterling silver (.925), and most numismatic coins do not qualify. As with gold, IRA silver must be held by a depository rather than at home, and the specific coin or bar should appear on your custodian\u2019s approved-products list before you buy.",
        learnMoreLabel: "IRA-Eligible Silver: The Purity Rules, the Depositories, and What Actually Counts",
        learnMoreHref: "/blog/ira-eligible-silver-rules-depositories-2026",
        links: [
          { label: "Why Silver Eagles Cost So Much in 2026, and When They\u2019re Worth It", href: "/blog/silver-eagle-premiums-2026" },
        ],
      },
      {
        question: "Do I have to take required minimum distributions from a gold IRA?",
        answer: "Yes, if it\u2019s a traditional IRA. Owners who reached 72 after 2022 must begin RMDs by April 1 of the year after they turn 73, and each later RMD is due by December 31. The amount is the December 31 balance divided by your IRS life-expectancy factor, and the custodian must value the metal at fair market value each year. If you own more than one traditional IRA, you can total the RMDs and take them from any one or more of them, so a metal IRA\u2019s RMD can come from another traditional IRA. Original Roth IRA owners have no RMDs. This is general information, not tax advice.",
        learnMoreLabel: "Gold IRA RMDs: Sell the Metal or Take the Coins Before Dec. 31?",
        learnMoreHref: "/blog/gold-ira-rmd-in-kind-distribution-2026",
        links: [
          { label: "IRS Publication 590-B: Distributions from IRAs", href: "https://www.irs.gov/publications/p590b" },
        ],
      },
      {
        question: "Can I take my RMD in gold coins instead of cash?",
        answer: "Generally, yes, if your custodian offers in-kind distributions. The custodian ships the metal and reports its fair market value on the distribution date on Form 1099-R, and you owe ordinary income tax on that value as if it were cash. Your basis in the coins is generally that value, and your holding period generally starts when you receive them. You still need cash for the tax, custodians charge for shipping and handling, and RMD amounts can\u2019t be rolled back into an IRA. How custodians value coins (spot or a dealer\u2019s bid) isn\u2019t set by IRS guidance, so ask.",
        learnMoreLabel: "Gold IRA RMDs: Sell the Metal or Take the Coins Before Dec. 31?",
        learnMoreHref: "/blog/gold-ira-rmd-in-kind-distribution-2026",
      },
      {
        question: "How much can I contribute to a gold IRA in 2027?",
        answer: "The same as any IRA: $7,500 for 2027, plus a $1,100 catch-up if you\u2019re 50 or older, across all your IRAs combined. The IRS left both figures unchanged from 2026 in its November 12, 2026 announcement (IR-2026-136). Rollovers and trustee-to-trustee transfers from other retirement accounts don\u2019t count against the limit.",
        learnMoreLabel: "Gold IRA Contributions in 2027: The $7,500 Limit Didn\u2019t Change",
        learnMoreHref: "/blog/gold-ira-contribution-limit-2027",
      },
      {
        question: "Can I put gold coins I already own into my IRA?",
        answer: "No. Apart from rollovers, the tax code says an IRA can\u2019t accept a contribution unless it is in cash (26 U.S.C. § 408(a)(1)). You contribute dollars, and the IRA buys metal through its custodian. Selling your coins and having the IRA buy metal means paying a dealer spread on both sides.",
        learnMoreLabel: "Gold IRA Contributions in 2027: The $7,500 Limit Didn\u2019t Change",
        learnMoreHref: "/blog/gold-ira-contribution-limit-2027",
      },
      {
        question: "Should I move money into a gold IRA by transfer or rollover?",
        answer: "A direct trustee-to-trustee transfer (or a direct rollover from a 401(k)) is usually simpler and safer: no tax is withheld and it doesn\u2019t count toward the one-rollover-per-12-months limit. A 60-day rollover pays you first, with 20% mandatory withholding from employer plans and 10% from IRAs unless you opt out, and you have to deposit the full amount within 60 days. A second IRA-to-IRA rollover within 12 months becomes a taxable distribution.",
        learnMoreLabel: "Moving an IRA Into Gold: Direct Transfer vs. 60-Day Rollover",
        learnMoreHref: "/blog/gold-ira-transfer-vs-rollover-60-day-rule",
      },
    ],
  },
  {
    id: "geopolitics",
    title: "Gold, Geopolitics & Central Banks",
    items: [
      {
        question: "Why do central banks buy gold?",
        answer: "Central banks hold gold as a reserve asset for several reasons: it has no counterparty risk (unlike bonds or foreign currency deposits, gold cannot default), it cannot be frozen by sanctions or seized by another government, it maintains purchasing power over long periods, and it provides diversification away from dollar-denominated reserves. Since 2022, central bank gold buying has run at historically elevated levels \u2014 over 1,000 tonnes in both 2022 and 2023, roughly double the historical average, and a net 863 tonnes in 2025 \u2014 driven largely by the freezing of Russia\u2019s $300 billion in Western-held reserves, which demonstrated that dollar reserves can be weaponized.",
        learnMoreLabel: "Central Bank Gold Buying: What It Is, Who’s Doing It, and Why It Matters to You",
        learnMoreHref: "/blog/central-bank-gold-buying",
      },
      {
        question: "Which central banks are buying the most gold?",
        answer: "China has been the largest buyer, growing official reserves from roughly 1,054 tonnes in 2015 to over 2,260 tonnes by late 2025 (with actual holdings likely higher). Poland has added over 130 tonnes since 2018 and publicly targets 20% of reserves in gold. India added over 70 tonnes in 2024 alone. Turkey, Singapore, Czech Republic, Qatar, Iraq, and Uzbekistan have also been consistent buyers. The trend is concentrated among emerging market and non-aligned nations diversifying away from dollar reserves.",
        learnMoreLabel: "Central Bank Gold Buying: What It Is, Who’s Doing It, and Why It Matters to You",
        learnMoreHref: "/blog/central-bank-gold-buying",
      },
      {
        question: "How does central bank buying affect the gold price?",
        answer: "Central bank purchases have represented roughly 20\u201325% of annual global mine production in recent years. This gold goes into sovereign vaults and typically stays there for decades, effectively removing it from the market. This creates persistent upward pressure on prices by reducing available supply for all other buyers \u2014 retail investors, jewelers, ETFs, and institutions. Central banks also tend to buy on dips rather than chase momentum, which creates persistent demand, though it does not guarantee that prices will keep rising. When the most conservative, longest-horizon financial institutions in the world are aggressively accumulating an asset, it also sends a signal to other market participants.",
        learnMoreLabel: "Central Bank Gold Buying: What It Is, Who’s Doing It, and Why It Matters to You",
        learnMoreHref: "/blog/central-bank-gold-buying",
      },
      {
        question: "Does gold go up during wars?",
        answer: "The historical pattern is more nuanced than \u201Cgold goes up during wars.\u201D Gold sometimes spikes at the onset of a conflict, but the larger and more persistent price moves come from the monetary consequences of war \u2014 deficit spending, money printing, currency debasement, and inflation. Gold rose more than 2,000% in the decade after the U.S. ended dollar convertibility in 1971, a period shaped by Vietnam-era deficits and inflation. Gold rose from about $271 in 2001 to $1,895 in 2011, through the War on Terror and the 2008 financial crisis. After Western governments froze Russia\u2019s central bank reserves in 2022, central bank gold buying accelerated, and gold reached a record intraday high of $5,589 in January 2026 before pulling back. The pattern is historical, not a rule: wars are expensive, deficit spending and inflation have often followed, and gold has tended to benefit, but the timing and size of any move vary and gold can fall during a conflict.",
        learnMoreLabel: "Gold and Wars: 125 Years as a Geopolitical Risk Hedge",
        learnMoreHref: "/blog/gold-and-wars-geopolitical-risk-hedge",
      },
      {
        question: "What is de-dollarization and how does it affect gold?",
        answer: "De-dollarization refers to the gradual shift by nations away from holding U.S. dollars as their primary reserve currency. The dollar\u2019s share of global foreign exchange reserves has declined from roughly 72% in 2000 to approximately 58% by 2025, according to IMF data. As central banks diversify out of dollars, gold is the primary beneficiary because it is the only reserve asset that carries no counterparty risk and no political alignment. The trend has accelerated since 2022, when Western sanctions demonstrated that dollar reserves can be frozen. This structural shift is one of the key drivers of sustained gold demand at the sovereign level.",
        learnMoreLabel: "Central Bank Gold Buying: What It Is, Who’s Doing It, and Why It Matters to You",
        learnMoreHref: "/blog/central-bank-gold-buying",
      },
      {
        question: "How much of my portfolio should be in gold?",
        answer: "This is a personal financial decision that depends on your goals, risk tolerance, and overall portfolio. We don\u2019t provide investment advice. What we can share is that most financial advisors who recommend gold suggest a 5\u201315% allocation as portfolio insurance \u2014 not a speculative position. The goal is typically to own an asset that holds its value during periods when stocks, bonds, and currencies decline simultaneously. Gold does not pay dividends or generate earnings, so it functions as insurance rather than a growth investment. Consult a fee-only financial advisor for guidance specific to your situation.",
        learnMoreLabel: "Gold and Wars: 125 Years as a Geopolitical Risk Hedge",
        learnMoreHref: "/blog/gold-and-wars-geopolitical-risk-hedge",
        links: [
          { label: "Gold vs. Bitcoin: Which Actually Protects Your Money?", href: "/blog/gold-vs-bitcoin-2026" },
        ],
      },
      {
        question: "Why did silver\u2019s price rise and then fall so sharply in 2026?",
        answer: "Silver crossed $100 an ounce for the first time in January 2026 and set a record high of $121.65 on January 26, then fell to $52 by November 4, down 27% since the start of the year, according to the Silver Institute\u2019s November 12, 2026 release. That release attributes the decline to shifting U.S. interest-rate expectations, dollar strength and rising bond yields, which weighed on all precious metals. The January surge came while the market stayed in a supply deficit even as industrial demand fell: the April 2026 World Silver Survey (Metals Focus for the Silver Institute) reports industrial demand down 3% in 2025 and forecast to fall another 3% in 2026, while global coin and bar investment demand rose 14% in 2025. Solar is a large industrial user, but the April 2026 World Silver Survey (Metals Focus for the Silver Institute) shows photovoltaic demand easing: 186.6 million ounces in 2025, with a forecast of 151.0 million in 2026. AI data centers, electric vehicles, and other electronics remain sources of silver demand. Meanwhile, about 70% of silver is mined as a byproduct of copper, zinc, lead, and gold \u2014 meaning silver supply cannot respond quickly to price increases. The Silver Institute\u2019s November 2026 estimate still puts 2026 in a sixth consecutive annual deficit, with demand exceeding supply by about 35 million ounces.",
        learnMoreLabel: "Silver’s Industrial Demand: Why It Behaves Differently Than Gold",
        learnMoreHref: "/blog/silver-industrial-demand",
        links: [
          { label: "Silver at $64: Why Silver\u2019s Volatility Is Different From Gold\u2019s", href: "/blog/silver-volatility-different-from-gold" },
          { label: "Solar, AI Data Centers, EVs: What the 2026 Numbers Say About Silver Demand", href: "/blog/silver-demand-solar-ai-ev-2026" },
        ],
      },
      {
        question: "Is bitcoin \u201Cdigital gold\u201D \u2014 does it work as a safe haven?",
        answer: "The data so far does not support that label during crises. In every major stress event since bitcoin\u2019s creation \u2014 the 2020 COVID crash (down 35% in one day), the 2022 crypto crash (down 77%), and the 2026 market stress (down 47% from its all-time high) \u2014 bitcoin has fallen alongside equities, often more sharply. During those same periods, gold fell less and recovered faster (its drawdowns were about 12% in March 2020 and about 22% in 2022), and it rose during the 2026 stress. Bitcoin has performed as a risk-on asset correlated with tech stocks, not as a safe haven. This could change as the asset matures and its holder base shifts, but the current evidence points to bitcoin as a growth asset, not a crisis hedge. Both assets can have a place in a portfolio \u2014 they just solve different problems.",
        learnMoreLabel: "Gold vs. Bitcoin in 2026: Full Comparison",
        learnMoreHref: "/blog/gold-vs-bitcoin-2026",
      },
      {
        question: "Why did gold prices rise so dramatically in 2025 and 2026?",
        answer: "Several forces converged. Central banks \u2014 particularly China, India, Turkey, and other emerging market nations \u2014 bought gold at near-record pace as they reduced reliance on US dollar reserves. Geopolitical tensions in the Middle East drove safe-haven demand. Inflation remained elevated in the US and globally, supporting gold\u2019s role as an inflation hedge. And retail buying surged dramatically \u2014 spurred partly by major retailers like Costco making gold accessible and partly by concerns about dollar stability. Gold hit $5,589/oz in January 2026 before pulling back.",
        learnMoreLabel: "Why Gold Surged: What Drove the 2025\u20132026 Rally",
        learnMoreHref: "/blog/why-gold-surged-2025-2026",
      },
      {
        question: "Does gold always go up during inflation?",
        answer: "Not reliably in the short term. Gold\u2019s most consistent driver is real interest rates \u2014 nominal rates minus inflation. When real rates are negative (inflation exceeds bond yields), gold becomes relatively attractive. When real rates rise sharply (as they did in 2022), gold can fall even when inflation is high. The relationship between gold and inflation exists but it\u2019s not direct or immediate. Over very long periods (decades), gold has preserved purchasing power. Over shorter periods (months, years), prices can diverge significantly from inflation trends.",
        learnMoreLabel: "Why Gold Surged: What Drove the 2025\u20132026 Rally",
        learnMoreHref: "/blog/why-gold-surged-2025-2026",
      },
      {
        question: "Why is central bank gold buying important to individual investors?",
        answer: "Central bank purchases represent structural, price-insensitive demand that doesn\u2019t fluctuate with retail sentiment. When central banks are buying hundreds of tonnes per year, they\u2019re absorbing meaningful annual production at whatever price the market clears. This provides a demand floor that has historically supported prices. Central banks have been net buyers for 15 consecutive years. That\u2019s a significant shift from the 1990s and 2000s when central bank selling was a major gold market headwind.",
        learnMoreLabel: "Central Bank Gold Buying: What It Is, Who’s Doing It, and Why It Matters to You",
        learnMoreHref: "/blog/central-bank-gold-buying",
      },
      {
        question: "Is silver being tariffed now that it\u2019s a critical mineral?",
        answer: "Not as of November 2026, as far as we have found. Silver joined the USGS critical minerals list in November 2025. A Section 232 investigation found imports of processed critical minerals threaten national security, but Proclamation 11001 (January 14, 2026) ordered negotiations rather than a tariff and left future remedies open, including minimum import prices. How any future measure would treat coins and bars isn\u2019t settled.",
        learnMoreLabel: "Silver Is a U.S. Critical Mineral. Does That Mean Tariffs on Silver Bullion?",
        learnMoreHref: "/blog/silver-critical-mineral-section-232-tariff-status",
      },
    ],
  },
  {
    id: "getting-started",
    title: "Getting Started & Allocation",
    items: [
      {
        question: "How much of my portfolio should be in gold and silver?",
        answer: "A range of 5\u201310% of investable assets is the most commonly cited institutional recommendation for precious metals as a portfolio diversifier. This provides inflation hedge and diversification benefit without meaningfully reducing long-term expected returns from other assets. Higher allocations (10\u201320%+) are held by investors specifically positioning for financial system risk or dollar devaluation scenarios \u2014 a deliberate strategy with its own tradeoffs. Starting smaller is fine if you\u2019re new to the asset class.",
        learnMoreLabel: "How Much Gold and Silver Should You Own?",
        learnMoreHref: "/blog/how-much-gold-silver-to-own",
      },
      {
        question: "Should I buy more gold or more silver?",
        answer: "Gold is more stable and functions better as portfolio insurance \u2014 lower volatility, higher liquidity, universally recognized. Silver is more volatile with industrial demand as an additional return driver (solar panels, EVs, electronics) \u2014 higher upside potential and higher downside risk. A common approach is gold-heavy within a precious metals allocation (70\u201380% gold, 20\u201330% silver) for stability-focused buyers. Buyers specifically interested in silver\u2019s industrial demand story go higher in silver. Neither is wrong \u2014 depends on your purpose.",
        learnMoreLabel: "How Much Gold and Silver Should You Own?",
        learnMoreHref: "/blog/how-much-gold-silver-to-own",
      },
      {
        question: "Can I buy gold with $500?",
        answer: "Yes. A one-tenth-ounce gold coin, such as a 1/10 oz American Gold Eagle, costs one-tenth of the gold spot price plus a dealer premium, so check the live ticker and a dealer\u2019s quote to see whether it fits $500 today. Silver lets you buy several one-ounce coins or rounds for the same money. Fractional gold (one-tenth, one-quarter, one-half ounce) carries higher premiums than full-ounce coins on a percentage basis. Starting with silver in smaller amounts and building toward a gold position over time is a practical approach for buyers with limited initial capital.",
        learnMoreLabel: "How Much Gold and Silver Should You Own?",
        learnMoreHref: "/blog/how-much-gold-silver-to-own",
      },
      {
        question: "Do state legal tender laws for gold and silver change how I buy or sell?",
        answer: "Usually not by much. Several states, including Utah, Texas, and Florida, have recognized gold and silver coins as legal tender or built related infrastructure, such as the Texas Bullion Depository. No state law requires merchants to accept precious metals as payment, and state legal tender status does not remove federal capital gains tax. Some states pair the designation with state-level tax exemptions, so check the rules in your own state.",
        learnMoreLabel: "Constitutional Money: The States That Recognized Gold and Silver as Legal Tender by 2026",
        learnMoreHref: "/blog/constitutional-money-legal-tender-states-2026",
      },
    ],
  },
];
