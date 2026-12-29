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

Check mobile and desktop in light and dark mode.

## Deploying to Vercel

The existing Vercel project is connected to [vansht24/cloud-engineering-portfolio](https://github.com/vansht24/cloud-engineering-portfolio). The production branch is `main`.

1. Push a feature branch and open a pull request against `main`.
2. Review the Vercel preview. Check the homepage, credentials, case studies and résumé.
3. Keep `SITE_URL=https://cloud-engineering-portfolio.vercel.app` in Production for the sitemap, robots rules and social image.
4. Merge the pull request to deploy to [the existing domain](https://cloud-engineering-portfolio.vercel.app/). Check the Vercel deployment status before sharing the link.

## Content maintenance

- The résumé at `/resume/vansh-tandon.pdf` includes a phone number. Review it before publishing.
- The homepage links to selected source files on GitHub. Check those paths when reorganizing project repositories.
- The PantryPal screenshots show demo data. The earlier AWS deployment is documented separately from the current Compose build. The NFCorpus comparison chart comes from `vansht24/nf-corpus/results/graphs/metric_comparison.png`. Other previews are illustrations.
- AWS and Oracle preview identifiers are masked. AWS Academy and Red Hat training links open Credly.
- Use Control+K or Command+K to search commands. The theme follows the operating system until a choice is saved.
