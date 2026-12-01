# FlowFreight website

Website for FlowFreight Carrier Compliance Services: compliance, bookkeeping and tax solutions for trucking companies.

## How it's built

- Plain HTML pages in the project root (`index.html`, `about.html`, `services.html`, ...).
- One shared stylesheet: `site.css`.
- `site.js` runs the phone menu button on every page.
- Images live in `Assets/`.
- [Vite](https://vite.dev) serves the site locally and builds it for publishing. Every `.html` file in the root is published automatically.

## Working on it

```sh
npm install      # first time only
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Adding a page

1. Copy an existing page (for example `about.html`) and rename it.
2. Add a link to it in the header `<nav>` and the footer "Quick Links" on **every** page.

## Contact form

The form on `contact.html` is sent by [FormSubmit](https://formsubmit.co) to `contact@flowfreight.ca`.
The first time the form is used, FormSubmit sends an activation email to that address; click the link in it,
or no messages will be delivered. After sending, visitors land on `thank-you.html` on the same site.

## Publishing

Deployed on Vercel using `vercel.json` (`npm run build`, output in `dist/`).
