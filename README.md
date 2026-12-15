# Prajwal Gunjal — Quality Engineering Portfolio

[Open the portfolio](https://prajya934.github.io/prajwal-gunjal-portfolio/) · [Download my résumé](https://prajya934.github.io/prajwal-gunjal-portfolio/resume.pdf?v=dbf77f9) · [Snapdeal framework](https://github.com/Prajya934/snapdeal-automation-framework)

React and TypeScript portfolio with scroll-controlled animation, recruiter mode, interactive QA simulations and source-linked ZORO answers. The Snapdeal report contains recorded results, while the latest commit comes from GitHub when available. The original template license is retained.

## Run locally (Windows PowerShell)

Install Node.js 22 LTS or newer. Open PowerShell in the extracted folder (the folder containing package.json), then run:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:5173/ (or the Local URL printed by Vite). To build: `npm.cmd run build`. To preview the build: `npm.cmd run preview`.

Edit the project data in `src/config.ts`. The homepage and lab live in `src/Portfolio.tsx` and `src/Lab.tsx`. Keep `public/resume.pdf` in sync with the two preview images. See ZORO.md for assistant sources.

Before public deployment, review the email and phone number shown on the site and resume. The original template license remains in LICENSE.

## Responsive layout revision
The animated 3D portrait is now contained within the hero section rather than fixed across the page. Projects are shown in a responsive grid, and the section text no longer uses layout-changing scroll or text-splitting animations. All project visuals are illustrative, not screenshots of employer systems. Extract this archive to a new folder and run START-PORTFOLIO.bat. If an earlier local Vite server is running, stop it with Ctrl+C first. TypeScript was checked; full Vite/browser verification was not possible in the source-editing environment because the native Linux Rollup/esbuild dependencies were unavailable.

## Certificate gallery
Ten supplied original certificates are displayed in responsive cards, with local previews and links to the original images or PDFs. The official Cognizant designation is Analyst Trainee (Quality Engineering), 14 Feb–19 Oct 2026. The employment letter is intentionally excluded because it contains private information and is designated for visa purposes only. The résumé links to the live portfolio and Snapdeal project. Review the certificate credential codes and contact details before publishing the website.

## Professional experience record
The separate blue Cognizant experience card is a self-authored portfolio summary, not a company-issued certificate. It uses the official role and dates from the employment letter but does not publish the letter, employee ID, signature or employer verification details. All ten certificate previews remain original supplied documents.

## Interactive certificate descriptions
Every certificate has an individual plain-language description, skill highlights, category filters and an original-document link. The Cognizant card is a separate, clearly labeled personal experience record. No unofficial company certificate is presented as genuine.

## Public deployment
For a Vite build, import this public GitHub repository into Vercel, select your personal Hobby scope, keep the repository root and Vite defaults, and deploy. The Windows publishing bundle contains a helper to push the portfolio and run a production deployment. Production URL is assigned by Vercel; verify the public URL without signing in.

## GitHub Pages publishing (updated)
Extract the whole archive and run `PUBLISH-PORTFOLIO.bat`. The helper clones the repository, including when it is empty, and pushes the source and assets without force-pushing. Review the public contact details, resume and certificates before typing YES. In the Pages settings opened by the helper, select GitHub Actions as the publishing source, then run the included deployment workflow from the Actions tab. The workflow builds with `npm run build -- --mode pages`, copies an SPA fallback and deploys the generated dist folder. The normal development and Vercel build keep their root base. The expected GitHub Pages URL is https://prajya934.github.io/prajwal-gunjal-portfolio/ after a successful workflow run.
