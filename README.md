# hardtomarket.com

Static site for Hard to Market. Plain HTML, CSS and a small `site.js`, hosted on Vercel.

- Pages: `index.html` and folders map to clean URLs (`cleanUrls` in `vercel.json`).
- Forms post to `/api/lead`. Until `RESEND_API_KEY` is set in Vercel, they open the visitor's email app addressed to team@hardtomarket.com instead.
- SEO files: `sitemap.xml`, `robots.txt`, `llms.txt`.
- Booking: Calendly inline embed on `book-a-call.html` (calendly.com/team-hardtomarket/30min).
