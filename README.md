# Prajwal Gunjal — Quality Engineering Portfolio

Personalized React + TypeScript + Three.js portfolio based on the supplied MIT-licensed template. Original license retained.

## Run locally (Windows PowerShell)

Install Node.js 22 LTS or newer. Open PowerShell in the extracted folder (the folder containing package.json), then run:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:5173/ (or the Local URL printed by Vite). To build: `npm.cmd run build`. To preview the build: `npm.cmd run preview`.

Content: `src/config.ts`. Resume: `public/resume.pdf` (original supplied resume). The 3D character is the template asset, not a photograph. The site does not require an API key. Project descriptions are based on the resume; private work projects do not link to proprietary code. The shipment tracker link points to the user's GitHub repository, not a verified finished demo.

Before public deployment, review the email and phone number shown on the site and resume. The original template license remains in LICENSE.

## Responsive layout revision
The animated 3D portrait is now contained within the hero section rather than fixed across the page. Projects are shown in a responsive grid, and the section text no longer uses layout-changing scroll or text-splitting animations. All project visuals are illustrative, not screenshots of employer systems. Extract this archive to a new folder and run START-PORTFOLIO.bat. If an earlier local Vite server is running, stop it with Ctrl+C first. TypeScript was checked; full Vite/browser verification was not possible in the source-editing environment because the native Linux Rollup/esbuild dependencies were unavailable.

## Certificate gallery
Ten supplied original certificates are displayed in responsive cards, with local previews and links to the original images or PDFs. The official Cognizant designation is Analyst Trainee (Quality Engineering), 14 Feb–19 Oct 2026. The employment letter is intentionally excluded because it contains private information and is designated for visa purposes only. The existing resume PDF is unchanged. Review the certificate credential codes and contact details before publishing the website.

## Professional experience record
The separate blue Cognizant experience card is a self-authored portfolio summary, not a company-issued certificate. It uses the official role and dates from the employment letter but does not publish the letter, employee ID, signature or employer verification details. All ten certificate previews remain original supplied documents.

## Interactive certificate descriptions
Every certificate has an individual plain-language description, skill highlights, category filters and an original-document link. The Cognizant card is a separate, clearly labeled personal experience record. No unofficial company certificate is presented as genuine.

## Public deployment
For a Vite build, import this public GitHub repository into Vercel, select your personal Hobby scope, keep the repository root and Vite defaults, and deploy. The Windows publishing bundle contains a helper to push the portfolio and run a production deployment. Production URL is assigned by Vercel; verify the public URL without signing in.

## GitHub Pages publishing (updated)
Extract the whole archive and run `PUBLISH-PORTFOLIO.bat`. The helper clones the repository, including when it is empty, and pushes the source and assets without force-pushing. Review the public contact details, resume and certificates before typing YES. In the Pages settings opened by the helper, select GitHub Actions as the publishing source, then run the included deployment workflow from the Actions tab. The workflow builds with `npm run build -- --mode pages`, copies an SPA fallback and deploys the generated dist folder. The normal development and Vercel build keep their root base. The expected GitHub Pages URL is https://prajya934.github.io/prajwal-gunjal-portfolio/ after a successful workflow run.
