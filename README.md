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

- **Demo (default).** Use sample details. The form validates input and saves the latest successful inquiry to `sessionStorage` on the current origin in this browser tab. Reloading the tab retains the record. Closing the tab ends the session. The acknowledgement appears only after a successful storage write. Demo sends no email or network request and requires no account or environment variable.
- **Live.** Set the build variable `VITE_FORM_MODE=netlify` on a Netlify site with form detection enabled. The static blueprint in `index.html` lets Netlify register the form during deployment. The client checks for the registered form and sends a URL-encoded POST. View inquiries in the Netlify dashboard under **Forms → project-inquiry**. A preferred date is a request. The studio confirms availability separately.

The mode is baked into the build. Use `.env.example` as a reference. No API keys or additional form provider are required. Live mode deliberately reports an error when the compiled app is served without Netlify form registration, including in a local Vite preview.

## Deploy on Netlify Free

1. Sign in to a free Netlify account and push this project directory to a Git repository you control. Keep the Netlify team on its Free plan.
2. In Netlify, choose **Add new project → Import an existing project**, connect the repository and choose the branch. If this directory is nested in the repo, use its repository-relative path as the base directory.
3. Deploy with `npm run build` as the build command and `dist` as the publish directory. These settings and Node 22 are in `netlify.toml`. The page uses anchor navigation, so no redirect rules are needed. This first deploy can run in demo mode.
4. In the project dashboard, open **Forms** and enable form detection if it is off. Redeploy so Netlify can scan the static HTML. Confirm the dashboard lists `project-inquiry`.
5. Add `VITE_FORM_MODE=netlify` in the project’s environment variables for the build and trigger a new deploy. Submit a sample inquiry on the assigned `.netlify.app` URL and confirm the record appears in the Forms dashboard. Check spam if the record appears there instead. Configure a submission notification in Netlify if you want email alerts.

Netlify Forms is included on the credit-based Free plan. Hosting and production deployments use that plan’s included credits. No custom domain, premium assets or paid service is required.

- [Netlify form setup](https://docs.netlify.com/manage/forms/setup/)
- [Netlify credit-based Free plan](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)

## Screening checklist

- Responsive header, CSS hero, service cards, fictional Forma concept, process, inquiry form and footer
- Mobile navigation, section anchors, skip link, keyboard focus and reduced-motion support
- Required fields, email and phone checks, submission lock, loading feedback and recoverable errors
- Browser-only demo storage and Netlify Forms configuration
- Semantic headings, metadata, custom favicon and dependency lockfile

Live submission must be verified on the deployed Netlify site. This project has not been deployed.
