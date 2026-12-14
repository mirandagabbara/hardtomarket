// Every article on the site. This list drives the article pages, the Articles page, topic pages,
// sitemap, RSS feed, llms.txt and related-reading blocks. Add new articles here.
// Body markup: blank line = new paragraph, "- " = bullet, [text](/path) = link.
// updated: real content-change date (YYYY-MM-DD). Change it only when the article meaningfully changes.

export const topics = [
  { slug: "paid-ads", name: "Paid ads", title: "Peptide advertising guides", blurb: "What Meta, TikTok and Google allow, how to keep accounts running and how to test creative on a small budget." },
  { slug: "email-and-sms", name: "Email and SMS", title: "Email and SMS for peptide brands", blurb: "Choosing a provider, the flows that earn, sender authentication and consent-first texting." },
  { slug: "affiliate", name: "Affiliate", title: "Peptide affiliate programs", blurb: "Tracking, commission models, partner content rules and fraud checks." },
  { slug: "compliance", name: "Compliance", title: "Compliant peptide marketing", blurb: "Research-use-only copy, landing page checks and the tactics that get brands banned." },
  { slug: "telehealth", name: "Telehealth", title: "Telehealth marketing", blurb: "LegitScript certification and marketing GLP-1 and peptide programs without crossing the line." },
] as const;

export type TopicSlug = (typeof topics)[number]["slug"];
export type Article = {
  slug: string; topic: TopicSlug; title: string; seoTitle: string; description: string; excerpt: string;
  answer: string; intro: string; mins: number; published: string; updated: string; featured: boolean;
  sections: { id: string; heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const articles: Article[] = [
 {
  "slug": "can-ruo-peptide-brands-run-paid-ads",
  "topic": "paid-ads",
  "title": "Can RUO peptide brands run paid ads? A plain-English guide",
  "seoTitle": "Can RUO Peptide Brands Run Paid Ads? A Plain-English Guide",
  "description": "What gets peptide ads rejected, what research-use framing looks like, which platforms to start with and how to lower account risk.",
  "excerpt": "What gets peptide ads rejected, what research-use framing looks like, which platforms to start with and how to lower account risk.",
  "answer": "Often yes, with limits. Ad platforms restrict health and pharmaceutical claims, so peptide ads that make benefit claims, show injections or imply human use are usually rejected. Brands that run successfully keep creative and landing pages to research-use framing, avoid claims entirely and spread risk across accounts. Platform rules change, so check each one's current policy before you launch.",
  "intro": "Every week we talk to a peptide brand that's been told it can't advertise. Usually that's not quite true. What's true is that the way most brands write ads gets them rejected, and the way most agencies run accounts gets them restricted.",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": true,
  "sections": [
   {
    "id": "why",
    "heading": "Why peptide ads get rejected",
    "body": "Review systems look at three things at once: the ad, the page it sends people to, and the account's history. Peptide ads tend to fail on all three.\n\n- Benefit claims about recovery, weight, muscle or anti-aging\n- Images of syringes, injections or people using products\n- Landing pages that contradict the research-use disclaimer\n- New accounts spending heavily on day one"
   },
   {
    "id": "framing",
    "heading": "What research-use framing looks like",
    "body": "[Research-use framing](/glossary) means the ad talks about the product the way a lab supplier would: purity, testing, documentation and shipping. It doesn't talk about what the product does to a person.\n\n\"Third-party tested, certificate of analysis with every batch\" is research framing. \"Recover faster\" is a health claim, and it will get the ad rejected."
   },
   {
    "id": "platforms",
    "heading": "Which platforms to start with",
    "body": "There's no single answer. It depends on your products, your site and your account history. We usually start with the platform where your landing pages are already closest to compliant, then add a second once the first is stable."
   },
   {
    "id": "risk",
    "heading": "How to lower account risk",
    "body": "- Fix the landing page before you write a single ad\n- Warm new accounts with small, steady spend\n- Keep backup accounts and assets ready\n- Build email and affiliate revenue so ads aren't your only channel\n\nIf you want a second opinion on your setup, [book a strategy call](/book-a-call) or read how we run [RUO ads](/services/peptide-ads)."
   }
  ],
  "faqs": [
   {
    "q": "Is it legal to advertise research peptides?",
    "a": "Advertising rules come from each platform, and laws vary by country. This article covers platform policies, not legal advice. Talk to a lawyer about your specific situation."
   },
   {
    "q": "Can I mention product names in ads?",
    "a": "Some platforms flag specific compound names. We test carefully and often lead with the brand and its testing standards instead."
   },
   {
    "q": "What happens if my account gets restricted?",
    "a": "You can usually request a review. In the meantime, backup accounts and owned channels like email keep revenue coming in."
   }
  ],
  "related": [
   "can-you-run-facebook-ads-for-peptides",
   "why-peptide-ad-accounts-get-restricted",
   "research-use-only-marketing-copy"
  ]
 },
 {
  "slug": "can-you-run-facebook-ads-for-peptides",
  "topic": "paid-ads",
  "title": "Can you run Facebook ads for peptides? What Meta allows",
  "seoTitle": "Facebook Ads for Peptides: What Meta Allows (2026 Guide)",
  "description": "How Meta reviews peptide ads, what triggers rejections, and how research peptide brands run Facebook and Instagram ads without losing their accounts.",
  "excerpt": "How Meta reviews peptide ads, what triggers rejections and how research brands keep running.",
  "answer": "Sometimes, and never the way supplement brands do it. Meta restricts ads that promote unsafe substances or prescription drugs, and most peptide rejections come from benefit claims, injection imagery or landing pages that read like a consumer health store. Brands that keep running treat Meta as a research-supply channel: plain product framing, a clean landing page, steady spend and a plan for when an ad gets flagged.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "review",
    "heading": "How Meta reviews a peptide ad",
    "body": "Meta doesn't review your ad in isolation. Its systems read the image, the text, the headline, the page the ad links to and the history of the account that's paying for it. A perfectly worded ad can still be rejected because the product page next to it promises fat loss.\n\nReviews also happen more than once. An ad that's approved today can be pulled next week after a policy update, a user report or a fresh scan of your site. That's why \"it got approved\" isn't the same as \"it's safe to scale.\"\n\nThe policies that matter most for peptide brands are the ones covering unsafe substances, prescription drugs, and health claims and personal attributes. Read them yourself in Meta's Advertising Standards, because the wording changes and nobody, including us, can promise how a specific compound will be treated."
   },
   {
    "id": "triggers",
    "heading": "What usually triggers a rejection",
    "body": "In the accounts we audit, the same few things cause most of the trouble:\n\n- Benefit language: recovery, weight loss, muscle, anti-aging, healing, sleep or anything that implies a result in a person\n- People and bodies: before-and-after photos, physiques, someone holding a vial like a supplement\n- Medical imagery: syringes, injection pens, needles, dosing charts\n- A landing page that contradicts the ad, such as a \"research use only\" ad that links to a page full of human-use reviews\n- Sudden behavior: a new account, a new page and a large budget all on day one\n\nMost of these come down to one question: does the ad describe a product, or does it promise an outcome? Meta is far stricter about outcomes."
   },
   {
    "id": "framing",
    "heading": "What a compliant peptide ad looks like",
    "body": "The ads that last read like a lab supplier's catalog, not a fitness brand. They talk about purity, third-party testing, certificates of analysis, batch consistency, shipping speed and customer service. The imagery is the vial, the packaging or the documentation, shown cleanly.\n\nThat sounds limiting, and it is. It also works. Buyers in this category already know what they're looking for. They respond to trust signals like a published [COA](/glossary) for every lot, not to promises. Our [guide to research-use framing](/articles/research-use-only-marketing-copy) goes deeper on the words themselves."
   },
   {
    "id": "account",
    "heading": "Setting up the account so it lasts",
    "body": "Account setup matters as much as the ad. A business that looks established, with a verified Business Manager, a real website, consistent business details and a page with some history, gets more benefit of the doubt than a brand-new profile spending heavily.\n\nWe won't publish our exact warm-up and account structure here, but the principles are simple:\n\n- Start small and increase spend gradually instead of jumping\n- Keep your page, pixel and domain tied to one consistent business identity\n- Never run ads you'd be uncomfortable defending in an appeal\n- Have a plan for restrictions before you need it\n\nThat last point is covered in [why peptide ad accounts get restricted](/articles/why-peptide-ad-accounts-get-restricted)."
   },
   {
    "id": "instead",
    "heading": "When Meta is the wrong first channel",
    "body": "For some catalogs Meta simply isn't worth the fight. If most of your products are compounds Meta's systems flag consistently, the time spent on appeals is better spent on channels you own: [email](/services/email-marketing), [SMS](/services/sms-marketing) and an [affiliate program](/services/affiliate-programs). Many of our clients run Meta as one channel among several, not as the whole business.\n\nIf you're not sure which camp you're in, a [strategy call](/book-a-call) is the fastest way to find out. We look at your catalog, site and account history before we say anything."
   }
  ],
  "faqs": [
   {
    "q": "Does Meta allow ads for research peptides?",
    "a": "Meta doesn't publish a list of approved peptides. Its unsafe substances and prescription drug policies apply, and enforcement varies by compound, wording and account history. Some research suppliers run ads successfully. Others can't, whatever they do."
   },
   {
    "q": "Can I use the product name in a Facebook ad?",
    "a": "Some compound names are flagged more often than others. Test carefully, keep the rest of the ad plain, and make sure the landing page matches the ad."
   },
   {
    "q": "Should I appeal a rejected peptide ad?",
    "a": "If the ad genuinely follows the policy, yes. If it doesn't, fix the ad and the page first. Repeated appeals on ads that break the rules can hurt the account."
   }
  ],
  "related": [
   "why-peptide-ad-accounts-get-restricted",
   "research-use-only-marketing-copy",
   "ruo-peptide-landing-page-checklist"
  ]
 },
 {
  "slug": "why-peptide-ad-accounts-get-restricted",
  "topic": "paid-ads",
  "title": "Why your peptide ad account keeps getting restricted",
  "seoTitle": "Why Peptide Ad Accounts Get Restricted (and What to Fix)",
  "description": "The common reasons peptide ad accounts get restricted on Meta, TikTok and Google, in the order we check them, plus what to fix first and how to appeal.",
  "excerpt": "The usual causes, in the order we check them, and what to fix first.",
  "answer": "Restrictions usually come from a pattern, not one bad ad: repeated rejections, a landing page that contradicts your ads, new accounts spending fast, or business details that don't match. Fix the site and the ads before you appeal, slow your spend down, and don't let paid ads be your only source of customers.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "pattern",
    "heading": "A restriction is usually a pattern",
    "body": "Platforms rarely restrict an account over a single ad. They restrict it when the account's history adds up to risk: several rejected ads, a few user reports, a spike in spend and a domain that's been flagged elsewhere.\n\nThat's good news, because patterns can be changed. It also means the fix is almost never \"just appeal.\" If you appeal without changing what caused the pattern, you'll be back in the same place within weeks."
   },
   {
    "id": "order",
    "heading": "What we check, in order",
    "body": "When a peptide brand comes to us with a restricted account, we work through the same list:\n\n- The landing page. Does it make claims, show human use or link to pages that do? This causes more restrictions than the ads themselves.\n- Rejected ad history. How many, how recent and for which policy?\n- Account and business details. Do the business name, website, payment method and page all point to the same company?\n- Spend behavior. Did budgets jump suddenly, or did a new account start large?\n- Shared assets. Is the pixel, domain or page connected to an account that was banned before?\n- Reports and feedback. Are users hiding or reporting the ads?\n\nThe first item matters most. A clean page with plain research framing solves more problems than any clever account setup."
   },
   {
    "id": "fix",
    "heading": "What to fix first",
    "body": "Fix things in this order: the site, the ads, then the account.\n\nStart by removing benefit claims, human-use reviews and medical imagery from every page an ad can reach, including the homepage and the menu. Then retire every ad that was rejected or that you wouldn't defend in an appeal. Only after that should you request a review.\n\nWhen you do appeal, keep it short and factual. Say what the business is, what the products are, and what you changed. Long, emotional appeals don't help."
   },
   {
    "id": "prevent",
    "heading": "Preventing the next one",
    "body": "You can't remove the risk entirely in this category, so plan for it:\n\n- Increase spend in steady steps instead of jumps\n- Keep creative plain and consistent with the landing page\n- Review new ads against platform policy before launch, not after rejection\n- Keep backup ad assets and verified business details ready\n- Build revenue you own through [email](/services/email-marketing), [SMS](/services/sms-marketing) and [affiliates](/services/affiliate-programs)\n\nWe don't publish the exact account structure we use for clients, because it only works while it isn't common knowledge. The principle is redundancy: no single account, page or channel should be able to take your revenue to zero."
   }
  ],
  "faqs": [
   {
    "q": "How long does an ad account review take?",
    "a": "It varies by platform and case, from a day to several weeks. Plan as if the account will be down for a while."
   },
   {
    "q": "Will a new ad account fix the problem?",
    "a": "Not if the cause is still there. Platforms connect accounts through business details, payment methods, domains and devices. Opening new accounts to get around a restriction can lead to a wider ban."
   },
   {
    "q": "Can you get a restricted account back?",
    "a": "Sometimes. The odds are much better when the site and ads were fixed before the appeal."
   }
  ],
  "related": [
   "can-you-run-facebook-ads-for-peptides",
   "ruo-peptide-landing-page-checklist",
   "cloaking-and-bridge-pages"
  ]
 },
 {
  "slug": "tiktok-ads-for-research-peptide-brands",
  "topic": "paid-ads",
  "title": "TikTok ads for research peptide brands: what works",
  "seoTitle": "TikTok Ads for Peptide Brands: What Works, What Gets Rejected",
  "description": "What TikTok allows for research peptide brands, why creator-style video works, which angles to avoid, and where TikTok fits next to Meta and Google.",
  "excerpt": "Creator-style video, research framing and the angles to avoid.",
  "answer": "TikTok is strict about drugs, health claims and weight loss, so peptide brands have less room there than on most platforms. What does work is short, plain video about the product as a research supply: unboxing, packaging, documentation and fulfillment, with no promises about what it does to a body.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "policy",
    "heading": "How strict TikTok is",
    "body": "TikTok's advertising policies restrict drugs, prescription products and many health and weight-management claims, and its review leans cautious. Expect more rejections than on Meta, and expect wording that passes on one platform to fail here.\n\nThe platform also judges ads by the account and landing page behind them. A clean ad that points to a site full of benefit claims won't last."
   },
   {
    "id": "works",
    "heading": "What tends to work",
    "body": "The ads that run well on TikTok for research suppliers share a few traits:\n\n- They look native: shot on a phone, with natural light and real hands and packaging\n- They show the process: a box being packed, a COA being pulled up, a lab label close up\n- They sell trust, not results: testing, consistency, shipping speed, support\n- They're short, and the first seconds show the product\n\nCreator-style video is usually the strongest format. That doesn't mean influencers making claims. It means people who can film a product well and talk about it plainly."
   },
   {
    "id": "avoid",
    "heading": "Angles to avoid",
    "body": "Some ideas look tempting and reliably cause trouble:\n\n- Gym, physique or transformation content\n- Anything about how a compound feels, works or what it did for someone\n- Injection, dosing or \"how to use\" content\n- Trending sounds paired with health claims in captions or on-screen text\n\nCaptions and on-screen text are reviewed too. A clean video with a claim in the caption is still a claim."
   },
   {
    "id": "fit",
    "heading": "Where TikTok fits",
    "body": "For most peptide brands TikTok is a supporting channel, not the main one. It's useful for reaching new buyers and for building creative you can test elsewhere. It's rarely the cheapest source of steady sales.\n\nOrganic TikTok and affiliate creators can matter more than paid ads here, as long as creators follow the same rules your ads do. Our [affiliate program guide](/articles/peptide-affiliate-program-guide) covers how to set content rules for partners. See how we run [RUO ads](/services/peptide-ads) across all three platforms."
   }
  ],
  "faqs": [
   {
    "q": "Can you advertise peptides on TikTok?",
    "a": "TikTok restricts drug and health-claim ads heavily, and many peptide ads are rejected. Some research suppliers run plain product and fulfillment content successfully. Check TikTok's current policies before you spend."
   },
   {
    "q": "Are Spark Ads safer for peptide brands?",
    "a": "No. Spark Ads promote an organic post, but the post is still reviewed as an ad and has to follow the same policies."
   },
   {
    "q": "Do I need a TikTok Shop for peptides?",
    "a": "Research peptides aren't a fit for TikTok Shop's product rules. Paid ads, if they run, should send people to your own site."
   }
  ],
  "related": [
   "creative-testing-on-a-small-budget",
   "can-you-run-facebook-ads-for-peptides",
   "research-use-only-marketing-copy"
  ]
 },
 {
  "slug": "google-ads-for-peptide-suppliers",
  "topic": "paid-ads",
  "title": "Google Ads for peptide suppliers: search, shopping and restrictions",
  "seoTitle": "Google Ads for Peptide Suppliers: Search, Shopping, Policy",
  "description": "Where Google draws the line on peptide ads, why Shopping is usually off the table, and how research peptide suppliers reach buyers who are already searching.",
  "excerpt": "Where Google draws the line and how suppliers reach buyers already searching.",
  "answer": "Google's healthcare and medicines policies, and its list of unapproved substances, rule out many peptide ads, and Shopping is usually off the table. What's left is careful search advertising for B2B and research buyers, plus organic search, which for many suppliers ends up being the stronger channel.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "policy",
    "heading": "Google's rules for peptides",
    "body": "Google restricts ads for prescription drugs, unapproved pharmaceuticals and supplements, and substances on its unapproved list. Some compounds sold as research peptides appear on that list or are treated like they do. Google also checks your landing pages and the rest of your site, not just the ad.\n\nPolicies differ by country, and Google updates them regularly. Before you build campaigns, read the healthcare and medicines policy for every country you plan to target."
   },
   {
    "id": "shopping",
    "heading": "Why Shopping is usually off the table",
    "body": "Google Shopping runs on product feeds, and Merchant Center reviews every product in it. Unapproved pharmaceuticals and supplements are disallowed, and feeds with flagged products can get the whole Merchant Center account suspended, not just the item.\n\nFor most peptide catalogs it isn't worth the risk. A suspended Merchant Center account can also affect free listings and other Google surfaces."
   },
   {
    "id": "search",
    "heading": "What search can still do",
    "body": "Search ads work best when they target buyers whose intent is already research or wholesale: labs, resellers, procurement and people comparing suppliers. Those searches use words like supplier, wholesale, COA, bulk and testing.\n\nWe keep the keyword lists and match strategies we use for clients to ourselves, but the principles are public:\n\n- Target intent about buying a research supply, not about outcomes\n- Keep ad copy plain, with trust signals instead of benefits\n- Send clicks to pages that match the ad exactly\n- Use strong negative keyword lists so you don't pay for consumer health searches"
   },
   {
    "id": "organic",
    "heading": "Don't skip organic search",
    "body": "For many suppliers, the best Google channel isn't paid at all. Useful content, clear product documentation, fast pages and a good [glossary](/glossary) bring in searchers that ads can't reach. Organic traffic also can't be switched off by an ad review.\n\nSearch engines and AI assistants increasingly answer questions directly, so plain, accurate pages that answer real buyer questions pay off twice. Read how we approach this in [our supplier work](/who-we-help/suppliers)."
   }
  ],
  "faqs": [
   {
    "q": "Can I run Google Ads for research peptides?",
    "a": "Some suppliers can run search ads, depending on the compounds, the countries and the site. Many peptides are restricted or on Google's unapproved list, so expect limits and check the current policy."
   },
   {
    "q": "Do I need certification to advertise on Google?",
    "a": "Certification such as LegitScript is required for some healthcare advertising, like online pharmacies and certain telehealth services. Research suppliers usually aren't eligible for those programs."
   },
   {
    "q": "Is Google Shopping allowed for peptides?",
    "a": "Usually not. Unapproved pharmaceuticals and supplements are disallowed in Merchant Center, and violations can suspend the whole account."
   }
  ],
  "related": [
   "ruo-peptide-landing-page-checklist",
   "why-peptide-ad-accounts-get-restricted",
   "research-use-only-marketing-copy"
  ]
 },
 {
  "slug": "creative-testing-on-a-small-budget",
  "topic": "paid-ads",
  "title": "Creative testing on a small budget: a four-week plan",
  "seoTitle": "Creative Testing on a Small Ad Budget: A Four-Week Plan",
  "description": "How peptide and other restricted brands can learn which ads work in four weeks without burning their first month of ad spend.",
  "excerpt": "How to learn which ads work without burning your first month of spend.",
  "answer": "Test fewer ideas, more clearly. In the first month, a small budget can only answer a few questions, so pick one variable at a time, give each test enough spend to mean something, and judge on the metric closest to revenue that you can actually measure.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "mistake",
    "heading": "The small-budget mistake",
    "body": "Most brands with a small budget launch too many ads at once. With ten ads splitting a modest budget, none of them gets enough data to tell you anything, and the platform makes the choice for you based on noise.\n\nThe fix is to ask fewer questions. A month of spend can reliably answer two or three. Choose them on purpose."
   },
   {
    "id": "plan",
    "heading": "The four weeks",
    "body": "Here's the shape of the plan. The exact budgets and thresholds depend on your prices and margins, so we set those per client.\n\n- Week 1: Format. Test a few clearly different formats, like a product photo, a short video and a carousel, with the same message. You're learning what people stop for.\n- Week 2: Message. Keep the winning format and test messages: testing and COAs, shipping and service, range and availability.\n- Week 3: Hook. Keep the winning message and test the first line or first seconds. Small changes here often matter most.\n- Week 4: Confirm. Run the best combination against a fresh variant, then decide what to scale.\n\nEach week answers one question and builds on the one before. By the end you know something real instead of having ten half-tested ads."
   },
   {
    "id": "judge",
    "heading": "How to judge a test",
    "body": "Judge on the metric closest to revenue that you can measure reliably. For most stores that's purchases or cost per purchase. Early on, when purchases are few, adds to cart or landing page views can show direction, but don't scale on them alone.\n\nGive tests time. Platforms need a few days to settle, and day-one results often reverse. Decide in advance how long a test runs and what counts as a winner, so you aren't tempted to call it early."
   },
   {
    "id": "restricted",
    "heading": "Extra rules for restricted brands",
    "body": "If you sell research peptides or anything else that's hard to advertise, add two rules:\n\n- Every variant has to be compliant on its own. Testing a riskier claim \"just to see\" can cost you the account.\n- Each rejection counts against the account. Review creative before launch, not after.\n\nThe [research-use framing guide](/articles/research-use-only-marketing-copy) covers what to keep out of every variant. If you'd rather we run the tests, see our [RUO ads service](/services/peptide-ads)."
   }
  ],
  "faqs": [
   {
    "q": "How many ads should I test at once on a small budget?",
    "a": "Fewer than you think. A few clearly different variants that each get meaningful spend beat many variants that each get a little."
   },
   {
    "q": "How long should a creative test run?",
    "a": "Long enough for the platform to settle and for results to steady. Usually that's several days to a week. Decide the length before you start."
   },
   {
    "q": "What should I test first?",
    "a": "Format, then message, then hook. Big differences first, small refinements later."
   }
  ],
  "related": [
   "tiktok-ads-for-research-peptide-brands",
   "can-you-run-facebook-ads-for-peptides",
   "why-peptide-ad-accounts-get-restricted"
  ]
 },
 {
  "slug": "email-providers-for-peptide-brands",
  "topic": "email-and-sms",
  "title": "Email providers for peptide brands: what to check before you migrate",
  "seoTitle": "Email Providers for Peptide Brands: Check Before You Migrate",
  "description": "Why mainstream email platforms shut down peptide brands, what to check in a provider's acceptable use policy, and how to migrate without losing your list or deliverability.",
  "excerpt": "Acceptable use policies, deliverability and how to avoid losing your list overnight.",
  "answer": "Many popular email platforms don't allow research peptides in their acceptable use policies, and they can close an account with little warning. Before you build on a provider, read its policy for your category, confirm in writing if you can, keep your own copy of your list, and move gradually so inbox providers learn to trust the new sending setup.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "why",
    "heading": "Why peptide brands lose email accounts",
    "body": "Email platforms share sending infrastructure across thousands of customers, so they're cautious about categories they see as risky. Many list drugs, pharmaceuticals, supplements with health claims or \"research chemicals\" as restricted or prohibited. Peptide brands often sign up, grow a list for months and then get shut down in a routine review.\n\nWhen that happens you can lose access to the account, the flows you built and sometimes an easy export of your list. That's the real cost, not the monthly fee."
   },
   {
    "id": "check",
    "heading": "What to check before you choose",
    "body": "Before you commit to a provider, check:\n\n- The acceptable use policy. Search it for words like pharmaceutical, drug, supplement, research chemical and peptide.\n- Whether they'll confirm in writing. A support reply saying your category is accepted is worth saving.\n- Export access. Can you export contacts, consent data and engagement history at any time?\n- Dedicated sending options. Do they offer your own sending domain and, at higher volume, your own IP?\n- Automation depth. Can it run the flows you need? See [the flows every store should run](/articles/email-flows-for-peptide-stores).\n- SMS support. One platform for email and SMS is simpler, as long as both accept your category.\n\nWe don't publish which providers we currently use for clients, because acceptance changes and a public list ages fast. We check the current policy for each client's catalog before we move anything."
   },
   {
    "id": "migrate",
    "heading": "How to migrate without losing deliverability",
    "body": "Inbox providers like Gmail and Outlook judge you by your sending history. A new platform or IP has no history, so moving your whole list overnight can push mail into spam.\n\n- Set up authentication first: [SPF, DKIM and DMARC](/articles/spf-dkim-dmarc-for-peptide-stores) on your own domain\n- Start with your most engaged subscribers and add the rest in stages\n- Rebuild your key flows before you switch off the old platform\n- Watch bounces, spam complaints and opens daily during the move\n- Keep an exported copy of your list and consent records outside any platform\n\nThe order matters more than the speed. A slow, careful move keeps your inbox placement. A rushed one can take months to recover."
   },
   {
    "id": "own",
    "heading": "Treat your list as yours",
    "body": "Your email list is the one marketing asset no ad platform can take away, but only if you keep control of it. Export it regularly, store consent records, and never let a single vendor be the only place it lives.\n\nIf you'd rather have us handle the move, our [email marketing service](/services/email-marketing) starts with exactly this migration."
   }
  ],
  "faqs": [
   {
    "q": "Does Klaviyo allow peptide brands?",
    "a": "Check the current acceptable use policy for your exact products and ask support to confirm in writing. Policies change, and we don't recommend relying on what another brand was told."
   },
   {
    "q": "Will I lose my subscribers if I switch email providers?",
    "a": "Not if you export your list and consent records first and warm the new setup gradually."
   },
   {
    "q": "How long does an email migration take?",
    "a": "Usually a few weeks, mostly for warming up sending and rebuilding flows. Rushing it is what causes deliverability problems."
   }
  ],
  "related": [
   "spf-dkim-dmarc-for-peptide-stores",
   "email-flows-for-peptide-stores",
   "sms-marketing-for-peptide-brands"
  ]
 },
 {
  "slug": "email-flows-for-peptide-stores",
  "topic": "email-and-sms",
  "title": "The 30+ email flows every peptide store should run",
  "seoTitle": "30+ Email Flows Every Peptide Store Should Run",
  "description": "The automated email flows that earn revenue for peptide stores, grouped by stage: welcome, browse and cart, post-purchase, reorder, engagement and win-back.",
  "excerpt": "From welcome to win-back: the automations that earn while you sleep.",
  "answer": "Most peptide stores run three or four automated emails and stop there. A complete program runs more than 30 flows across six stages: welcome, browse and cart, post-purchase, retention and reorder, engagement and education, and win-back. Each one fires on something a customer does, so it reaches them at the moment it's most useful.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "why",
    "heading": "Why flows beat campaigns",
    "body": "A campaign goes to everyone at a time you choose. A flow goes to one person at the moment they do something: sign up, browse, leave a cart, order, go quiet. That timing is why flows usually earn far more per email than broadcasts.\n\nFor peptide brands they matter even more. When paid ads are unreliable, revenue from people already on your list is what keeps a month steady."
   },
   {
    "id": "stages",
    "heading": "The six stages",
    "body": "We group flows into six stages. Here's what each stage covers. The full timing, splits and copy we use are the part we keep for clients.\n\n- Welcome and onboarding: welcome series, popup signup offer, first-order nudge, account created, preference center\n- Browse and cart: browse abandonment, cart abandonment, checkout abandonment, back-in-stock, low-stock alert, price drop\n- Post-purchase: order confirmation, shipping updates, delivery check-in, COA and documentation, cross-sell, review request\n- Retention and reorder: replenishment reminder, reorder prompt, VIP and loyalty, bulk order offer, subscription reminders\n- Engagement and education: research guide series, product education, monthly newsletter digest, birthday and anniversary\n- Win-back and list health: 60-day win-back, 90-day win-back, sunset unengaged, re-permission, bounce cleanup\n\nTogether that's more than 30 flows. You don't need them all on day one. Start with welcome, cart, checkout, post-purchase and reorder. Those usually earn the most."
   },
   {
    "id": "peptide",
    "heading": "What changes for peptide brands",
    "body": "The flows are the same ones any good store runs. What changes is the content:\n\n- Every email follows the same [research-use rules](/articles/research-use-only-marketing-copy) as your site: no benefit claims, no human-use language\n- Post-purchase flows are a natural place for COAs and batch documentation, which builds trust and cuts support tickets\n- Reorder timing should follow real purchase intervals from your own data, not a generic schedule\n- Your provider has to accept your category, or the whole program is at risk. See [choosing an email provider](/articles/email-providers-for-peptide-brands)."
   },
   {
    "id": "health",
    "heading": "Don't skip list health",
    "body": "The least exciting flows protect the rest. Sunset and cleanup flows remove people who never open, which keeps your engagement rates up and your mail in the inbox. Gmail and Yahoo now expect bulk senders to keep spam complaints very low, and a list full of inactive addresses makes that harder.\n\nWant the full library set up for you? That's what our [email marketing service](/services/email-marketing) does."
   }
  ],
  "faqs": [
   {
    "q": "Which email flows should a peptide store set up first?",
    "a": "Welcome, cart abandonment, checkout abandonment, post-purchase and reorder. They reach people closest to buying."
   },
   {
    "q": "How many emails should a welcome series have?",
    "a": "It depends on your catalog and offer. A few emails over the first week or two is common. Test it rather than copying a template."
   },
   {
    "q": "Can I include COAs in emails?",
    "a": "Yes. Linking to the certificate of analysis for the batch a customer received is one of the most useful post-purchase emails a research supplier can send."
   }
  ],
  "related": [
   "email-providers-for-peptide-brands",
   "spf-dkim-dmarc-for-peptide-stores",
   "sms-marketing-for-peptide-brands"
  ]
 },
 {
  "slug": "sms-marketing-for-peptide-brands",
  "topic": "email-and-sms",
  "title": "SMS for peptide brands: consent, carriers and what to send",
  "seoTitle": "SMS Marketing for Peptide Brands: Consent, Carriers, Content",
  "description": "How peptide brands collect SMS consent properly, why carriers filter texts, and which messages customers actually want: restocks, launches and order updates.",
  "excerpt": "How to collect opt-ins properly and which messages customers actually want.",
  "answer": "SMS works for peptide brands when it's used for things customers want to know right away: restocks, launches and order updates. It needs clear written consent, a provider that accepts your category, registered sending numbers, and texts that make no health claims. Send less than you think.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "consent",
    "heading": "Consent comes first",
    "body": "In the US, marketing texts need prior express written consent under the TCPA, and violations are expensive. In practice that means:\n\n- A clear opt-in form that says what you'll send and roughly how often\n- A checkbox or keyword that's never pre-checked and isn't required to buy\n- \"Msg and data rates may apply\" and how to opt out (reply STOP)\n- A stored record of when and how each person opted in\n\nKeep a copy of your [SMS terms](/sms-terms) linked from the opt-in, and honor STOP immediately. This isn't legal advice, so have your counsel review your setup."
   },
   {
    "id": "carriers",
    "heading": "Carriers and registration",
    "body": "Business texts in the US go through carrier rules. Most brands send from registered 10DLC numbers or toll-free numbers, and both require registering your business and describing what you'll send. Carriers can filter or block messages that don't match what you registered or that look risky.\n\nYour SMS provider also has its own acceptable use policy. As with email, confirm your category is accepted before you build a list on it."
   },
   {
    "id": "send",
    "heading": "What to send",
    "body": "The texts that earn opens and keep unsubscribes low:\n\n- Restock alerts for products someone asked to be notified about\n- New product launches, sent to people who opted into launches\n- Order, shipping and delivery updates\n- A rare, genuinely good offer\n\nAnd what to leave out:\n\n- Benefit claims or anything about effects\n- Daily promos or discounts that train people to wait\n- Texts outside reasonable hours in the customer's time zone\n- Links to pages that don't match your research-use framing"
   },
   {
    "id": "pair",
    "heading": "Pair it with email",
    "body": "SMS is strongest next to email, not instead of it. Use email for education, documentation and longer content, and use SMS for the moment something happens. Our [email flows guide](/articles/email-flows-for-peptide-stores) covers the email side.\n\nMost of our clients start with a handful of SMS flows, like back-in-stock, cart and shipping, and add campaigns later. Here's how our [SMS service](/services/sms-marketing) works."
   }
  ],
  "faqs": [
   {
    "q": "Is SMS marketing allowed for peptide brands?",
    "a": "Carriers and SMS providers set their own content rules. Many research peptide brands text successfully with proper consent and plain content, but confirm your provider accepts your category first."
   },
   {
    "q": "How many texts a month should we send?",
    "a": "Fewer than email. A few well-timed texts a month usually beats frequent promos. State the expected frequency at opt-in."
   },
   {
    "q": "Do I need 10DLC registration?",
    "a": "If you send marketing texts from a standard 10-digit number in the US, yes. Toll-free numbers have their own verification process."
   }
  ],
  "related": [
   "email-flows-for-peptide-stores",
   "email-providers-for-peptide-brands",
   "spf-dkim-dmarc-for-peptide-stores"
  ]
 },
 {
  "slug": "spf-dkim-dmarc-for-peptide-stores",
  "topic": "email-and-sms",
  "title": "SPF, DKIM and DMARC for peptide stores, explained simply",
  "seoTitle": "SPF, DKIM and DMARC Explained Simply (for Peptide Stores)",
  "description": "What SPF, DKIM and DMARC are, why Gmail and Yahoo require them for bulk senders, and how to check that your peptide store emails are authenticated.",
  "excerpt": "The three records that decide whether your emails reach the inbox.",
  "answer": "SPF, DKIM and DMARC are three DNS records that prove your emails really come from your domain. Gmail and Yahoo require them for bulk senders, and without them your mail is far more likely to land in spam. Set them up on your own domain before you send a single campaign.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "what",
    "heading": "The three records in one minute",
    "body": "Think of them as ID checks for your email:\n\n- SPF lists the services allowed to send email for your domain\n- DKIM adds a digital signature to each email so inboxes can tell it wasn't changed along the way\n- DMARC tells inboxes what to do when an email fails those checks, and sends you reports about it\n\nAll three live in your domain's DNS settings, the same place you point your website. You add them once, and your email provider tells you the exact values."
   },
   {
    "id": "why",
    "heading": "Why it matters now",
    "body": "Since 2024, Gmail and Yahoo have required bulk senders to authenticate their mail, publish a DMARC record, offer one-click unsubscribe and keep spam complaints low. Other inbox providers have followed. Senders that don't comply see more mail rejected or sent to spam.\n\nFor peptide brands this matters even more. You likely can't lean on paid ads, so email has to reach the inbox."
   },
   {
    "id": "setup",
    "heading": "How to set them up",
    "body": "The steps are the same for any store:\n\n- Send from your own domain, like news@yourbrand.com, not a shared provider address\n- Add the SPF and DKIM records your email provider gives you\n- Add a DMARC record, starting in monitoring mode (p=none) so nothing breaks\n- Check the DMARC reports for a few weeks to make sure every legitimate sender passes\n- Then tighten the policy step by step\n\nIf you use more than one service to send mail, such as your store platform, your email platform and your help desk, each one has to be included. That's the most common thing people miss."
   },
   {
    "id": "check",
    "heading": "How to check yours",
    "body": "Free DMARC and DNS checkers will show whether each record exists and is valid. You can also open an email you sent in Gmail, choose \"Show original\" and look for SPF, DKIM and DMARC all marked PASS.\n\nIf anything fails, fix it before your next campaign. Authentication is the first step of every [email migration](/articles/email-providers-for-peptide-brands) we run. It's also part of our [email marketing service](/services/email-marketing)."
   }
  ],
  "faqs": [
   {
    "q": "Do I need DMARC for a small store?",
    "a": "Yes. It costs nothing, and inbox providers increasingly expect it from any business that sends marketing email."
   },
   {
    "q": "Will DMARC break my email?",
    "a": "Not if you start with p=none, which only monitors. Tighten it once the reports show every legitimate sender passing."
   },
   {
    "q": "Where do I add these records?",
    "a": "In the DNS settings at your domain host, such as Porkbun, GoDaddy, Cloudflare or Vercel, wherever your domain's DNS is managed."
   }
  ],
  "related": [
   "email-providers-for-peptide-brands",
   "email-flows-for-peptide-stores",
   "sms-marketing-for-peptide-brands"
  ]
 },
 {
  "slug": "peptide-affiliate-program-guide",
  "topic": "affiliate",
  "title": "How to build a peptide affiliate program you can actually track",
  "seoTitle": "Peptide Affiliate Programs: Tracking, Commissions and Fraud",
  "description": "How to build a peptide affiliate program: tracking links and codes, flat vs tiered vs hybrid commissions, content rules for partners and the fraud checks most brands skip.",
  "excerpt": "Links, codes, commission models and the fraud checks most brands skip.",
  "answer": "A peptide affiliate program needs four things: tracking that credits the right partner, a commission model your margins can support, content rules every partner follows, and fraud checks before each payout. Get those right and affiliates can become a large, steady share of revenue that no ad platform can switch off.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "why",
    "heading": "Why affiliates matter for peptide brands",
    "body": "When ad platforms restrict your category, other people's audiences become your best way to reach new buyers. Creators, review sites, communities and newsletters already have the trust you'd otherwise pay ads to build.\n\nDone well, it's also efficient: you pay on results, not on impressions. For one of our clients, affiliates generate more than $10,000 a month and a meaningful share of total revenue. See the [results page](/results) for that case."
   },
   {
    "id": "tracking",
    "heading": "Tracking that holds up",
    "body": "Most affiliate disputes come from bad tracking. Use both:\n\n- Unique tracking links, so clicks from a partner's content are credited\n- Unique discount codes, so sales are credited when someone types the code instead of clicking\n\nUse affiliate software that records both, stores the click and order data, and lets partners see their own numbers. Decide upfront how long after a click a sale still counts, and what happens when two partners touch the same order. Write it down before the first dispute, not after."
   },
   {
    "id": "models",
    "heading": "Commission models compared",
    "body": "There's no single right rate. The model depends on your margins and the partners you want.\n\n- Flat rate: one percentage on every order. Simple to explain and run. Best for new programs and smaller catalogs.\n- Tiered: rates rise as monthly sales grow. Rewards your best partners and motivates growth, but needs clear thresholds and reporting.\n- Hybrid: a flat rate plus bonuses for launches, new customers or reaching targets. Flexible, but harder to explain.\n\nWhatever you choose, model it against your real margins first, including refunds and discounts. Commission on a code that already gives a discount costs you twice. We tune the exact rates and tiers per client, since copying another brand's numbers rarely fits your margins."
   },
   {
    "id": "rules",
    "heading": "Content rules and fraud checks",
    "body": "Partners speak for your brand, so they have to follow the same rules your ads do. Give every partner written guidelines: no benefit claims, no human-use content and no implied endorsements you couldn't defend. Under the FTC's Endorsement Guides, partners also need to disclose that they earn a commission.\n\nBefore each payout, check for:\n\n- Self-referrals: partners buying through their own links\n- Coupon leakage: codes posted on coupon sites that take credit for sales you'd have made anyway\n- Refunds and chargebacks that should be clawed back\n- Traffic spikes from sources the partner can't explain\n\nPay monthly, on time, with a statement. Reliable payouts are how you keep good partners. Our [affiliate service](/services/affiliate-programs) runs all of this end to end."
   }
  ],
  "faqs": [
   {
    "q": "What commission should a peptide affiliate program pay?",
    "a": "It depends on your margins and partner mix. Start from what your margins can support after discounts and refunds, then adjust by tier."
   },
   {
    "q": "Links or codes for affiliate tracking?",
    "a": "Both. Links credit clicks, and codes credit people who buy later or on another device."
   },
   {
    "q": "Do peptide affiliates need to disclose commissions?",
    "a": "Yes. The FTC's Endorsement Guides require partners to clearly disclose a material connection like a commission."
   }
  ],
  "related": [
   "research-use-only-marketing-copy",
   "email-flows-for-peptide-stores",
   "cloaking-and-bridge-pages"
  ]
 },
 {
  "slug": "research-use-only-marketing-copy",
  "topic": "compliance",
  "title": "What \"research use only\" means for your marketing copy",
  "seoTitle": "What \"Research Use Only\" Means for Peptide Marketing Copy",
  "description": "What research use only (RUO) labeling means for peptide marketing: the words, images and claims that turn a research product page into a problem, and what to write instead.",
  "excerpt": "The words, images and claims that turn a research product page into a problem.",
  "answer": "A research use only label only means something if everything around it agrees. If your product pages, ads and emails describe effects in people, a disclaimer at the bottom won't help. RUO copy describes the product the way a lab supplier would: what it is, how it's tested, how it ships. It never describes what it does to a body.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "means",
    "heading": "What the label is for",
    "body": "\"Research use only\" signals that a product is sold for laboratory research, not for human consumption or clinical use. Regulators, payment processors and ad platforms all look at the whole presentation, not just the label. A store that says RUO while selling outcomes is telling them two different stories, and they'll believe the outcomes.\n\nThis isn't legal advice. Rules depend on your products and where you sell, so talk to a regulatory lawyer about your situation. What follows is how we write marketing that's consistent with an RUO position."
   },
   {
    "id": "words",
    "heading": "Words that cause problems",
    "body": "Watch for these in product titles, descriptions, ads, emails, reviews and alt text:\n\n- Outcome words: heal, recover, burn, build, boost, repair, reverse, anti-aging, weight loss\n- Human-use words: dose, dosage, cycle, stack, inject, protocol, \"per day\"\n- Comparisons to approved drugs or brand-name medications\n- Testimonials describing personal results\n\nReviews count. A five-star review describing what a product did for someone is a claim on your page, even if you didn't write it."
   },
   {
    "id": "instead",
    "heading": "What to write instead",
    "body": "Good RUO copy is specific and factual:\n\n- What the compound is, its form and quantity\n- Purity and how it's verified, with the [COA](/glossary) for each lot\n- Storage and handling for research settings\n- Shipping, packaging and support\n- A clear research use only statement that matches everything else\n\nThat might sound dry, but in this category, documentation is what persuades buyers. Brands that publish real testing data consistently outperform brands that publish promises."
   },
   {
    "id": "images",
    "heading": "Images matter too",
    "body": "Platforms read images as well as text. Avoid bodies, physiques, before-and-after shots, syringes, pens and anything that looks like dosing. Show the vial, the label, the packaging, the documentation and the lab-supply context.\n\nOnce your copy is clean, run the whole site through the [landing page checklist](/articles/ruo-peptide-landing-page-checklist) before you spend on ads."
   }
  ],
  "faqs": [
   {
    "q": "Does a research use only disclaimer make any claims okay?",
    "a": "No. A disclaimer doesn't cancel out benefit claims, human-use instructions or testimonials elsewhere on the page."
   },
   {
    "q": "Can I show customer reviews on RUO product pages?",
    "a": "Reviews about shipping, packaging, documentation and service are generally safer than reviews describing effects. Moderate them like any other copy on the page."
   },
   {
    "q": "Is RUO marketing legal?",
    "a": "It depends on the products, the claims and the jurisdiction. Talk to a regulatory lawyer. Our role is making sure your marketing is consistent with the position you and your counsel take."
   }
  ],
  "related": [
   "ruo-peptide-landing-page-checklist",
   "cloaking-and-bridge-pages",
   "can-you-run-facebook-ads-for-peptides"
  ]
 },
 {
  "slug": "ruo-peptide-landing-page-checklist",
  "topic": "compliance",
  "title": "Landing page checklist for RUO peptide stores",
  "seoTitle": "Landing Page Checklist for RUO Peptide Stores (12 Checks)",
  "description": "Twelve things to check on your RUO peptide store before you send a single paid click: claims, images, reviews, disclaimers, documentation, policies and site basics.",
  "excerpt": "Twelve things to check before you send a single paid click to your site.",
  "answer": "Ad platforms review your site as well as your ad, so the landing page decides most approvals. Before you spend, check twelve things: claims, images, reviews, disclaimers, documentation, contact details, policies, checkout, speed, tracking consent, internal links and age gating.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "content",
    "heading": "Content checks",
    "body": "Start with what the page says and shows:\n\n- No benefit or outcome claims anywhere a visitor can reach, including the homepage, menus and blog\n- No images of bodies, injections, syringes, pens or dosing\n- Reviews moderated so none describe personal effects\n- A clear research use only statement that matches the rest of the copy\n- COAs or testing documentation linked from every product\n\nThese five cover most rejections we see. Our guide to [RUO copy](/articles/research-use-only-marketing-copy) has the detail."
   },
   {
    "id": "trust",
    "heading": "Trust checks",
    "body": "Platforms and buyers both look for signs of a real business:\n\n- A real business name, contact email and support details that match your ad account\n- Shipping, returns, privacy and terms pages that are written for your store, not copied templates\n- A checkout that works and shows clear pricing, taxes and shipping before payment\n\nMissing or mismatched business details are a common reason for account-level reviews, especially for new advertisers."
   },
   {
    "id": "tech",
    "heading": "Technical checks",
    "body": "Finally, the basics that affect both review and conversion:\n\n- Pages load quickly on a phone\n- Tracking and cookie consent are set up properly\n- Every link an ad sends traffic to stays on the same domain and matches the ad\n- Age gating where your products or jurisdictions call for it\n\nSend each ad to the most relevant page, not the homepage. A matching page converts better and reviews more cleanly."
   },
   {
    "id": "after",
    "heading": "After the checklist",
    "body": "Run the checklist again whenever you add products, change themes or install new apps. Review widgets, popups and \"related products\" blocks can quietly reintroduce problems you already fixed.\n\nWant a second pair of eyes? Every engagement we take on starts with this audit. [Book a strategy call](/book-a-call) and we'll review your store first."
   }
  ],
  "faqs": [
   {
    "q": "Do ad platforms really review my whole site?",
    "a": "They review the landing page and often more of the site, including linked pages. Treat every page reachable from an ad as part of the ad."
   },
   {
    "q": "Should I send ads to my homepage?",
    "a": "Usually not. Send each ad to the page that matches it most closely. It converts better and makes review simpler."
   },
   {
    "q": "How often should I re-check my site?",
    "a": "Whenever you add products, change your theme or install apps, and at least every few months."
   }
  ],
  "related": [
   "research-use-only-marketing-copy",
   "cloaking-and-bridge-pages",
   "why-peptide-ad-accounts-get-restricted"
  ]
 },
 {
  "slug": "cloaking-and-bridge-pages",
  "topic": "compliance",
  "title": "Cloaking and bridge pages: why they get peptide brands banned",
  "seoTitle": "Cloaking and Bridge Pages: Why They Get Peptide Brands Banned",
  "description": "What cloaking and bridge pages are, why ad platforms treat them as serious violations, why they fail for peptide brands, and what to do instead.",
  "excerpt": "What these tactics are, why they fail and what to do instead.",
  "answer": "Cloaking shows ad reviewers a different page than real visitors see. Bridge pages send ad traffic to an in-between page that redirects to the real store. Both break platform rules, both are detected more reliably every year, and both can get your business banned from a platform permanently. We don't use them, and we don't recommend anyone does.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "what",
    "heading": "What these tactics are",
    "body": "Cloaking means detecting whether a visitor is a reviewer or a real person and showing each a different page. The reviewer sees a harmless page. The customer sees the real store.\n\nA bridge page is a page that exists mainly to pass review, then forwards visitors to a different site, often through a button or redirect. Some are presented as blogs or \"advertorials\" that link to a store the platform would never approve.\n\nBoth are pitched to peptide brands constantly, usually as a way to \"scale through the restrictions.\""
   },
   {
    "id": "why",
    "heading": "Why platforms punish them so hard",
    "body": "Ad platforms treat cloaking as one of their most serious violations because it's deliberate deception, not a mistake. Google calls it \"circumventing systems,\" and its penalties can include suspending the account without warning and refusing future accounts. Meta enforces similar rules.\n\nPenalties often reach beyond the ad account. They can extend to the business, the people involved and anything connected through payment methods, domains or devices."
   },
   {
    "id": "fail",
    "heading": "Why they fail for peptide brands",
    "body": "Even setting the rules aside, these tactics are a bad business decision:\n\n- Detection improves constantly, so a setup that works this month can fail next month\n- When it fails, it usually takes down everything connected to it\n- You're building on traffic you can't keep, so there's no compounding value\n- Payment processors and other partners take a dim view of the same behavior\n\nWe've seen brands lose their ad accounts, their payment processing and their email provider in the same month after a cloaking setup was caught."
   },
   {
    "id": "instead",
    "heading": "What to do instead",
    "body": "The durable path is slower and it works:\n\n- Make your real site compliant, using the [landing page checklist](/articles/ruo-peptide-landing-page-checklist)\n- Write plain [research-use copy](/articles/research-use-only-marketing-copy) and run only ads you'd defend in an appeal\n- Accept that some platforms won't work for some products\n- Build channels you own: [email](/services/email-marketing), [SMS](/services/sms-marketing) and [affiliates](/services/affiliate-programs)\n\nThat's the whole approach behind [Hard to Market](/services): marketing that survives a review, because there's nothing to hide."
   }
  ],
  "faqs": [
   {
    "q": "Is cloaking illegal?",
    "a": "It breaks every major ad platform's rules and can lead to permanent bans. Depending on what's hidden, it can also create legal exposure. Either way, it isn't worth it."
   },
   {
    "q": "Are advertorials the same as bridge pages?",
    "a": "Not necessarily. An honest content page that matches the ad and the store is fine. It becomes a bridge page when it exists to hide the real destination from review."
   },
   {
    "q": "Will you set up cloaking for us?",
    "a": "No. We only run campaigns we'd be comfortable defending in a platform review."
   }
  ],
  "related": [
   "ruo-peptide-landing-page-checklist",
   "research-use-only-marketing-copy",
   "why-peptide-ad-accounts-get-restricted"
  ]
 },
 {
  "slug": "legitscript-certification-for-telehealth",
  "topic": "telehealth",
  "title": "LegitScript certification for telehealth: what to expect",
  "seoTitle": "LegitScript Certification for Telehealth: What to Expect",
  "description": "Who needs LegitScript certification, what the telehealth application reviews, how long it usually takes, and how it affects advertising on Google and Meta.",
  "excerpt": "Who needs it, what the application covers and how long it usually takes.",
  "answer": "Telehealth companies that want to advertise prescription treatments on Google or Meta are generally required to hold LegitScript certification or a similar approved certification. The review looks at licensing, prescribing practices, pharmacy partners, your website and your claims. Plan for weeks, not days, and get your site and claims right before you apply.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "who",
    "heading": "Who needs it",
    "body": "LegitScript certifies online pharmacies, telehealth platforms and other healthcare merchants. Google and Meta use certification as a requirement for some healthcare advertising, including many ads for prescription drugs and telemedicine services, depending on the country.\n\nIf you run a telehealth program that prescribes medication and you want to advertise it on major platforms, assume you'll need it. Research peptide suppliers are a different category and generally aren't eligible."
   },
   {
    "id": "review",
    "heading": "What the review covers",
    "body": "The exact requirements are LegitScript's to set, and they change, so read their current standards. In general the review looks at:\n\n- Licensing of the business, prescribers and pharmacies involved\n- How patients are evaluated before anything is prescribed\n- Which pharmacies fill prescriptions and whether they're properly licensed\n- Your website, product claims and marketing materials\n- Ownership, history and compliance record\n\nMarketing materials are part of the review. A site that makes unsupported claims or uses brand-name drugs misleadingly can slow or block approval."
   },
   {
    "id": "timeline",
    "heading": "How long it takes",
    "body": "Timelines vary with how complete your application is and how complex your business is. Weeks is common, and longer isn't unusual if reviewers ask for more information. There are also fees, and certification has to be maintained over time.\n\nThe fastest applications are the ones that arrive ready: licenses gathered, pharmacy partners documented and the website already clean."
   },
   {
    "id": "ads",
    "heading": "After certification",
    "body": "Certification makes you eligible to apply for platform approval. It isn't approval itself. You'll still apply with each ad platform, and every ad still has to follow their healthcare policies.\n\nCertification also doesn't change the rules about claims, privacy and tracking. Our guide to [marketing a GLP-1 program](/articles/marketing-glp-1-telehealth-programs) covers those. And see how we work with [telehealth programs](/who-we-help/telehealth)."
   }
  ],
  "faqs": [
   {
    "q": "Do I need LegitScript to run Google Ads for telehealth?",
    "a": "For many prescription and telemedicine ads, Google requires certification from LegitScript or another approved provider, depending on the country. Check Google's current healthcare policy for your market."
   },
   {
    "q": "How long does LegitScript certification take?",
    "a": "Usually several weeks, longer if the application is incomplete or reviewers need more information."
   },
   {
    "q": "Can research peptide stores get LegitScript certified?",
    "a": "Research-use suppliers generally fall outside the categories LegitScript certifies for advertising purposes."
   }
  ],
  "related": [
   "marketing-glp-1-telehealth-programs",
   "ruo-peptide-landing-page-checklist",
   "google-ads-for-peptide-suppliers"
  ]
 },
 {
  "slug": "marketing-glp-1-telehealth-programs",
  "topic": "telehealth",
  "title": "Marketing a GLP-1 telehealth program without crossing the line",
  "seoTitle": "How to Market a GLP-1 Telehealth Program Without Crossing the Line",
  "description": "How to market a GLP-1 weight-management telehealth program: claims, before-and-after content, privacy-aware tracking, landing pages and platform certification.",
  "excerpt": "Claims, tracking and landing pages for weight-management care.",
  "answer": "GLP-1 telehealth is one of the most scrutinized categories in advertising. Market the care, not the drug: the evaluation, the clinicians, access and support. Keep claims balanced, avoid implying compounded products are the same as approved brands, handle patient data carefully, and get certified before you advertise prescriptions.",
  "intro": "",
  "mins": 4,
  "published": "2026-12-14",
  "updated": "2026-12-14",
  "featured": false,
  "sections": [
   {
    "id": "scrutiny",
    "heading": "Why the scrutiny is high",
    "body": "Weight-management medication sits where several sets of rules meet: drug advertising, health claims, patient privacy, ad platform healthcare policies and consumer protection law. Regulators have also warned about how some compounded GLP-1 products are marketed.\n\nNone of this means you can't market a program. It means every page, ad and email needs to be written as if a regulator, a platform reviewer and a patient will all read it. This isn't legal advice, so have healthcare counsel review your materials."
   },
   {
    "id": "claims",
    "heading": "Claims and content",
    "body": "The safest marketing focuses on the care itself:\n\n- Market the service: evaluation by a licensed clinician, ongoing support, convenience and access\n- Make clear that treatment depends on a medical evaluation, and not everyone qualifies\n- Present results with balance, including that outcomes vary, alongside important safety information\n- Don't imply a compounded medication is the same as, or approved like, a brand-name drug\n- Be careful with before-and-after content and testimonials, which can imply typical results\n\nAd platforms add their own limits on weight-loss imagery and body-focused content, which are often stricter than the law."
   },
   {
    "id": "privacy",
    "heading": "Tracking and privacy",
    "body": "Health websites need extra care with tracking. Regulators have warned that ad pixels on health pages can share sensitive information, like which treatment page someone visited, with ad platforms.\n\n- Review which pixels and tags run on intake and treatment pages\n- Keep identifiable health information out of ad platform events\n- Get proper consent for tracking\n- Talk to counsel about HIPAA and state health privacy laws that apply to you\n\nPrivacy-aware tracking is less detailed, and that's a trade-off worth making."
   },
   {
    "id": "channels",
    "heading": "Channels and order of operations",
    "body": "Work in this order: certification, then site, then ads. Get [LegitScript certification](/articles/legitscript-certification-for-telehealth) or the equivalent your platforms require, make sure the site and intake flow are clean, and only then launch paid campaigns.\n\nEmail and SMS to people who opted in are often the strongest channels once the program is running, for reminders, education and refill support. Here's how we work with [telehealth programs](/who-we-help/telehealth)."
   }
  ],
  "faqs": [
   {
    "q": "Can you advertise GLP-1 medications on Facebook?",
    "a": "Ads for prescription drugs on Meta generally require certification and must follow its healthcare and weight-loss policies, which restrict claims and imagery. Check the current policy for your market."
   },
   {
    "q": "Can I use before-and-after photos for a weight-loss program?",
    "a": "Platforms restrict them heavily, and they can imply typical results. Most programs are better served by focusing on the care experience."
   },
   {
    "q": "Is the Meta pixel allowed on telehealth sites?",
    "a": "Regulators have warned that tracking on health pages can disclose sensitive information. Review what each pixel collects and get legal advice for your setup."
   }
  ],
  "related": [
   "legitscript-certification-for-telehealth",
   "research-use-only-marketing-copy",
   "sms-marketing-for-peptide-brands"
  ]
 }
];

export const articlePath = (slug: string) => `/articles/${slug}`;
export const topicPath = (slug: string) => `/articles/topic/${slug}`;
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const topicOf = (a: Article) => topics.find((t) => t.slug === a.topic)!;
export const byTitle = (title: string) => articles.find((a) => a.title.toLowerCase() === title.toLowerCase().trim());
