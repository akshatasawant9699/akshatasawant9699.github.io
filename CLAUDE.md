# Notes for Claude

- Custom domain: **akshatasawant.dev**, bought on Cloudflare (Cloudflare Registrar, Nov 2026). DNS is on Cloudflare; records must be "DNS only" (grey cloud). Hosted on GitHub Pages from this repo (`public/CNAME`).
- The old address https://akshatasawant9699.github.io redirects to the custom domain.
- Never publish Akshata's email address or phone number, and never put the email in this repo. Contact is via /contact (Web3Forms access key in CONTACT.web3formsKey) or LinkedIn.
- Videos made for Salesforce or MuleSoft link to the official copies (`source: external`), never re-uploaded.
- Content workflow and file locations: see README.md.
- Open to-dos for the site are in TODO.md; check it at the start of a session and tick items off when done.
- Pronouns aren't stated: speaker bios are written without pronouns.
- The Salesforce corporate network blocks akshatasawant.dev (connection reset). When checking the live site from a Salesforce machine, a failure is the network, not the site; ask Akshata to check off that network.
- Links: every link inside blog posts opens in a new tab (`src/lib/links-new-tab.mjs`, a Sätteri hast plugin set in `astro.config.mjs`; Astro 7 ignores `rehypePlugins`). Links to other sites anywhere on the site also open in a new tab (script at the end of `src/layouts/Base.astro`), and figure images open full size in a new tab. Site menu, footer and in-page `#` links stay in the same tab. Keep this for new pages and components.
- Share links on blog posts: LinkedIn and X only (no Bluesky). Both open a composer pre-filled with the post title, description and link (`src/pages/blog/[slug].astro`). LinkedIn's `share-offsite` URL can't pre-fill text, so use `linkedin.com/feed/?shareActive=true&text=`. Keep title + description + 24 under X's 280 characters.
