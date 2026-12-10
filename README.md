# Studio North

A responsive landing page and consultation intake for a fictional independent digital studio. Built with React, Vite, JavaScript, Tailwind CSS and Lucide React. The hero illustration is rendered in CSS. Fonts are system fonts.

## Run locally

Use Node.js 22.12+ and npm. From this project directory:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and inspect the production output:

```sh
npm run build
npm run preview
```

Vite builds to `dist/`.

## Inquiry modes

- **Demo (default in development).** Use sample details. The form validates input and saves the latest successful inquiry to `sessionStorage` on the current origin in this browser tab. Reloading the tab retains the record. Closing the tab ends the session. The acknowledgement appears only after a successful storage write. Demo sends no email or network request and requires no account or environment variable.
- **Live (default in production).** Vite reads `VITE_FORM_MODE=netlify` from `.env.production` when you run `npm run build`. The static blueprint in `index.html` lets Netlify register the form during deployment. The client checks for the registered form and sends a URL-encoded POST. View inquiries in the Netlify dashboard under **Forms → project-inquiry**. A preferred date is a request. The studio confirms availability separately.

The mode is baked into the build. Use `.env.example` as a reference. No API keys or additional form provider are required. Live mode deliberately reports an error when the compiled app is served without Netlify form registration, including in a local Vite preview.

## Deploy on Netlify Free

1. Sign in to a free Netlify account and push this project directory to a Git repository you control. Keep the Netlify team on its Free plan.
2. In Netlify, choose **Add new project → Import an existing project**, connect the repository and choose the branch. If this directory is nested in the repo, use its repository-relative path as the base directory.
3. Deploy with `npm run build` as the build command and `dist` as the publish directory. These settings and Node 22 are in `netlify.toml`. The page uses anchor navigation, so no redirect rules are needed.
4. In the project dashboard, open **Forms** and enable form detection if it is off. Redeploy so Netlify can scan the static HTML. Confirm the dashboard lists `project-inquiry`.
5. Submit a sample inquiry on the assigned `.netlify.app` URL and confirm the record appears in the Forms dashboard. Check spam if needed. Configure a submission notification in Netlify if you want email alerts.

### Update an existing manual deploy

1. Open the existing project in Netlify. In **Forms**, enable form detection if it is off.
2. From this project directory, build and preview the production site:

   ```powershell
   npm ci
   npm run build
   npm run preview
   ```

3. Open the preview URL printed by Vite and confirm the full page renders. Stop the preview with Ctrl+C. Live submission requires Netlify form detection, so local preview can verify the layout but cannot deliver an inquiry.
4. Open **Deploys** on the existing Netlify project and drop the complete `dist` folder into the deploy zone. The folder should contain `index.html` and `assets/` at its top level. Netlify serves these prebuilt files, so dashboard environment variables cannot change the build you just uploaded.
5. Once the deploy is published, open the production URL. Confirm that **Forms** lists `project-inquiry`, then submit a sample inquiry and locate its record in the dashboard.

If the production page appears blank, test the same URL in a private window. Capture the Console and Network panels if it persists. In Network, inspect the document and the exact module URL referenced by its HTML, including status, content type and response. A successful HTTP status alone cannot show that React mounted.

Netlify Forms is included on the credit-based Free plan. Hosting and production deployments use that plan’s included credits. No custom domain, premium assets or paid service is required.

- [Netlify form setup](https://docs.netlify.com/manage/forms/setup/)
- [Netlify manual deploys](https://docs.netlify.com/deploy/create-deploys/)
- [Netlify credit-based Free plan](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)

## Screening checklist

- Responsive header, CSS hero, service cards, fictional Forma concept, process, inquiry form and footer
- Mobile navigation, section anchors, skip link, keyboard focus and reduced-motion support
- Required fields, email and phone checks, submission lock, loading feedback and recoverable errors
- Browser-only demo storage and Netlify Forms configuration
- Semantic headings, metadata, custom favicon and dependency lockfile

Live submission must be verified on the deployed Netlify site. This project has not been deployed.
