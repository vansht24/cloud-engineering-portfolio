# Vansh Tandon | Engineering portfolio

I use this site to document the systems I build and the deployment work that goes with them. PantryPal is the main case study. The case study follows a checkout request and explains how stock reservations work.

## Local setup

Use Node.js 22 or later and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Before pushing changes, run:

```sh
npm run lint
npm run typecheck
npm run build
```

The production build generates the portfolio in `.next/`. Run `npx next start` after building to preview it locally.

## Structure

| Location | Purpose |
| --- | --- |
| `src/app` | App Router layouts, pages, metadata, sitemap and robots rules |
| `src/components` | Navigation, theme switch, project list and contact links |
| `src/data/profile.ts` | Public bio, education, contact links and résumé path |
| `src/data/projects.ts` | Case studies and source links |
| `src/data/certifications.ts` | Certificate records and badge URLs |
| `src/data/skills.ts` | Editable qualitative skill groups |
| `public` | Résumé, masked certificate previews, favicon and Open Graph artwork |

The site uses Next.js App Router, React, TypeScript and component-oriented CSS. Each route is pre-rendered. Client components handle the interactive controls. The contact page opens the visitor’s email app using a mailto link.

## Review

Resolve every visible TODO before publishing. Check mobile and desktop in light and dark mode.

## Deploying to Vercel

1. Import the GitHub repository in Vercel and use the Next.js framework preset.
2. Set `SITE_URL` to the final HTTPS origin in the production environment. It activates the sitemap, crawl permissions and Open Graph image URL.
3. Deploy. If you add or change the production domain after the first deploy, update `SITE_URL` and redeploy.
4. Check the home page, project case study, résumé PDF and 404 at the deployed origin.

## Details to review before publishing

- Confirm the GitHub, LinkedIn and email copied from the supplied résumé.
- The site serves the updated résumé, which includes a phone number. Review the PDF before publishing. To replace it, update the PDF in `public/resume/` or change the configured path.
- The AWS and Oracle certificate previews omit verification identifiers. Add public verification URLs when available. The training badges link to the supplied Credly URLs.
- Evidence is still needed for AWS Academy Cloud Foundations, Red Hat System Administration I, and any additional Linux or database credentials. Add them to the gallery after confirming title, issuer and status.
- Add a license if you want others to reuse the source under explicit terms.
