# Vansh Tandon | Engineering portfolio

I use this site to document the systems I build and the deployment work that goes with them. PantryPal is the main case study. The architecture diagram covers the application path, and the deployment timeline shows where the AWS experiments fit.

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

The production build creates a static site in `out/`. Serve it locally with `python3 -m http.server 3000 --directory out`. Static hosts should use `404.html` for unknown routes.

## Structure

| Location | Purpose |
| --- | --- |
| `src/app` | App Router layouts, pages, metadata, sitemap and robots rules |
| `src/components` | Navigation, project and credential filters, terminal and architecture explorer |
| `src/data/profile.ts` | Public bio, education, contact links and résumé path |
| `src/data/projects.ts` | Project cards, optional repository links, diagrams and deployment notes |
| `src/data/certifications.ts` | Credentials, optional proof URLs and the private-to-the-UI verification queue |
| `src/data/skills.ts` | Editable qualitative skill groups |
| `public` | Public résumé, favicon and Open Graph artwork |

The site uses Next.js App Router, React, TypeScript and component-oriented CSS. Each route is pre-rendered. Client components handle the interactive controls. The contact page opens the visitor’s email app using a mailto link.

## Screenshots

The home page opens with the PantryPal architecture and includes a terminal viewer farther down. The case study uses selectable architecture nodes and a deployment timeline. Capture updated desktop and mobile screenshots after changing the site’s presentation.

## Publishing to GitHub

Create an empty GitHub repository, then use the commands below from the source directory. Replace `YOUR_REPOSITORY_URL` with the remote GitHub provides.

```sh
git init -b main
git add .
git commit -m "Build cloud engineering portfolio"
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## Deploying to Vercel

1. Import the GitHub repository in Vercel and use the Next.js framework preset.
2. Set `SITE_URL` to the final HTTPS origin in the production environment. It activates the sitemap, crawl permissions and Open Graph image URL.
3. Deploy. If you add or change the production domain after the first deploy, update `SITE_URL` and redeploy.
4. Check the home page, project case study, résumé PDF and 404 at the deployed origin.

## Details to review before publishing

- Confirm the GitHub, LinkedIn and email copied from the supplied résumé.
- The site serves the original résumé, which includes a phone number. Review the PDF before publishing. To replace it, update the PDF in `public/resume/` or change the configured path.
- Add repository links for PantryPal, Research Paper Assistant, Banking Grievance and the GAN research project if you want them public. Add a current PantryPal demo only after confirming which deployment it represents.
- Add individual proof URLs or public-safe certificate files for AWS Cloud Practitioner and Oracle OCI Foundations Associate if you want to show supporting documents. The training badges link to the supplied Credly URLs.
- Evidence is still needed for AWS Academy Cloud Foundations, Red Hat System Administration I, and any additional Linux or database credentials. Add them to the gallery after confirming title, issuer and status.
- Add a license if you want others to reuse the source under explicit terms.
