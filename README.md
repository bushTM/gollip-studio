# Gollip Studio — Astro website

A responsive Astro website using the supplied Gollip Studio design reference and brand assets.

## Run locally

Requirements: Node.js 20.3 or newer and npm.

```bash
npm install
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:4321`.

## Production build

```bash
npm run build
npm run preview
```

The finished site is written to `dist/`.

## Pages

- `/` — Home
- `/services/` — Website design, development and redesign
- `/services/web-design/` — Website design
- `/services/web-development/` — Website development
- `/services/website-redesign/` — Website redesign
- `/website-types/` — Visual examples of website categories
- `/work/` — Selected work
- `/work/slow-mornings/` — Clearly labelled fictional concept project
- `/about/` — About Gollip Studio
- `/process/` — How projects work
- `/contact/` — Project inquiry form preview
- `/privacy-policy/` — Draft placeholder, not ready to publish
- `/terms/` — Draft placeholder, not ready to publish
- Custom 404 page

## Notes

- Golly appears only as part of the logo in the top navigation. The mascot is not used as a page illustration.
- The homepage hero follows the supplied reference: centered headline, yellow highlight, small decorative shapes and a blue call-to-action.
- Website Types uses image cards for portfolio, personal, business, agency, restaurant, healthcare, photography, education, event, landing-page, starter and custom websites. These are examples of possible website types, not claims of completed client work.
- Current advertised services are website design, website development and website redesign. E-commerce, backend, database, full-stack and app development are not advertised.
- The portfolio only includes verified content currently available in the project. `Slow Mornings` is a fictional concept, not client work.
- The contact form is a front-end preview only. It does not send or store submissions. Connect and test a real form service before publishing it as an active inquiry form.
- Privacy Policy and Terms are draft placeholders. Complete and review them before launch.
- Replace `https://example.com` in `astro.config.mjs` with the confirmed domain before deployment.
- Website-type photos load from Unsplash. A connection is needed to load these remote images.
- Astro generates static pages. No React or animation library is required.
