# hardtomarket.com

Static site for Hard to Market. Plain HTML, CSS and a small `site.js`, hosted on Vercel.

- Pages: `index.html` and folders map to clean URLs (`cleanUrls` in `vercel.json`).
- Forms post to `/api/lead`, which emails team@hardtomarket.com through Resend. Set `RESEND_API_KEY` in Vercel to turn it on.
- SEO files: `sitemap.xml`, `robots.txt`, `llms.txt`.
- Calendly: replace the box marked in `book-a-call.html` with the inline embed.
