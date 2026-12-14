# hardtomarket.com

Marketing site for Hard to Market. Next.js 15 (App Router), hosted on Vercel. Every page is pre-rendered as static HTML.
There is no database or admin panel. All content lives in the code.

## Run it locally

```bash
npm install
npm run dev
```

## How deploys work

- Push or merge to `main` → Vercel deploys to production (hardtomarket.com).
- Any other branch or pull request → Vercel builds a preview link (previews are kept out of search).
- After a deploy that adds or changes articles, run `npm run indexnow` to ping Bing and the other IndexNow engines.

## Where things live

- `src/content/articles.ts`: every article. It drives article pages, the Articles page, topic pages, sitemap, RSS, llms.txt and related reading.
- `src/views/*.tsx`: page bodies, converted from the Claude Design canvas. Edit text and styles here.
- `src/app/**/page.tsx`: routes, page titles, descriptions and structured data.
- `src/components/`: nav, footer, mobile menu, booking flow, article layout and list.
- `src/app/globals.css`: shared styles, including the phone layout rules.
- `src/lib/site.ts`: site-wide settings (name, email, Calendly link).
- `src/app/api/lead/route.ts`: booking and pricing form → email.

### Adding an article

1. Add it to `src/content/articles.ts` with `topic`, `published`, `updated`, `sections`, `faqs` and `related`.
2. That's it: the page, topic list, sitemap, RSS feed, llms.txt and llms-full.txt update on the next deploy.
3. After it's live, run `npm run indexnow`.

## SEO, AEO and GEO built in

- Per-page titles, descriptions, canonical URLs, Open Graph and generated social images (`/og`)
- JSON-LD: Organization, WebSite, WebPage, Service, BreadcrumbList, Article, FAQPage, DefinedTermSet, ItemList
- `sitemap.xml` with real content dates, `robots.txt` that welcomes search and AI crawlers, `/feed.xml`
- `llms.txt` and `llms-full.txt` for AI assistants, generated from the article data
- Self-hosted fonts, AVIF/WebP images, inlined CSS, lowercase URL redirects, Vercel Analytics, Speed Insights and AI-referral tracking

## Form leads (Web3Forms is live)

The booking form works without any setup: if lead email isn't configured, "Book a call" still opens Calendly with the
visitor's name and email filled in, and "Just send pricing" opens their email app. To get every submission emailed to
team@hardtomarket.com automatically, set one of these in Vercel → Settings → Environment Variables:

- `WEB3FORMS_ACCESS_KEY` (free at web3forms.com), or
- `RESEND_API_KEY`

## Content rules

- No personal names or author pages. Articles are credited to "the Hard to Market team".
- Plain research-use framing: no health or benefit claims about peptides anywhere.
- Contact email: team@hardtomarket.com. Booking: calendly.com/team-hardtomarket/30min.
