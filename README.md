# Ayush Rathi — Cloudflare Pages Portfolio

Pre-configured for **Cloudflare Pages** + **Cloudflare Pages Functions**.

## Deploy in 30 Seconds
### Option 1 — Direct Upload (No Git Required)
1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Direct Upload**.
2. Drag and drop this ZIP (or the unzipped folder) and click **Deploy site**.

### Option 2 — GitHub Integration (Recommended for Full Pages Functions)
1. Push this folder to a GitHub repo (e.g., `ayush-rathi-portfolio`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the repo.
3. Leave **Framework preset** as `None`, **Build command** empty, and **Build output directory** as `/` (root), then click **Save and Deploy**.

*(Note: Cloudflare Pages automatically activates `functions/api/github-stats.js`, `functions/api/contact.js`, and `functions/api/og.js` when deployed via Git or Wrangler CLI: `npx wrangler pages deploy . --project-name ayush-rathi-portfolio`.)*
