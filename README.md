# Sulav Baral — portfolio

A Next.js 14 portfolio with selected work, project detail pages, background, writing, photography, and a contact form.

## Run

```sh
npm ci
cp .env.example .env.local
npm run dev
```

The site works without third-party credentials. The contact section provides direct email, and photography uses an optimized local collection of the photographs already on the live portfolio.

```sh
npm run lint
npx tsc --noEmit
npm test
npm run build
npm start
```

The application and tests require Node 18.17+ as supported by this Next.js version. Tests use Node's built-in test runner and the existing TypeScript dependency.

## Content

- `src/content/projects.ts`: project summaries, screenshots, features, live links and public source links. Details for Khata are based on its public repository. MeroUniversität's description covers its public site; an unconfirmed technology stack is intentionally omitted.
- `src/content/writing.ts`: practical articles. No fictional client feedback or personal anecdotes are published.
- `src/components/sections/experience-section.tsx`: employment history.
- `src/components/sections/education-section.tsx`: education.
- `public/images/featured/`: website screenshots, including public previews of MeroUniversität and Khata. Khata's preview is its sign-in screen, not a fabricated dashboard.

The former demonstration visitors board redirects to the homepage contact section. It is excluded from navigation and the sitemap.

## Contact

Set `GMAIL_USER` and a Gmail app password in `GMAIL_APP_PASSWORD` on the deployment. The recipient defaults to `sulavbaral58@gmail.com` and can be changed with `CONTACT_EMAIL`.

The form validates bounded inputs on the client and server, rejects cross-origin browser submissions, uses a honeypot, and limits requests per IP per running server instance. Email is plain text with the visitor's validated address as `replyTo`. A success response is returned only after Nodemailer accepts the owner's message. No visitor auto-reply is sent.

The in-memory limiter is bounded but **does not coordinate across serverless instances**. Configure deployment-level rate limiting for `/api/contact` when exposing the form publicly at scale. The availability endpoint only reports whether the form is configured; it does not prove credentials are valid or that mail reaches an inbox. Verify real delivery once production credentials are configured. Local verification must use a mock mail transport rather than send unsolicited messages.

## Photography

Set the three Cloudinary variables in `.env.example`. Upload photographs under `uploaded/Portfolio/`; optional Cloudinary context fields `alt` and `caption` appear in the gallery. The gallery loads up to 36 remote images and the photography page revalidates hourly. Missing credentials, empty results, and provider errors use the local collection in `src/content/photography.ts` instead of crashing the page. The local copies are in `public/photography/`. A deployment with newly added credentials needs a redeploy or cache revalidation.

The viewer supports keyboard arrows, Escape, a native dialog focus boundary, and returning focus to its thumbnail.

## Deployment checks

1. Run the checks above and a production build.
2. Verify the contact form with an address you control and confirm inbox receipt.
3. Check Cloudinary photographs if configured, or confirm that the local collection loads.
4. Check desktop/mobile light and dark modes, sidebar keyboard navigation, and reduced-motion behaviour.
5. Confirm the production domain in metadata, sitemap, robots, and the social preview.

No secrets belong in the repository. `.env.local` is ignored; `.env.example` contains empty placeholders only.

## Brand illustration

`public/brand/sb-wireframe.svg` is an original extrusion of the portfolio’s own Averta bold `sb.` lettering. It is a static vector asset with a small pointer tilt in the hero; no WebGL or 3D library is loaded. Pointer movement is disabled for touch and reduced-motion preferences.

The favicon stays a solid, readable monogram at tab sizes. To regenerate the larger wireframe, install Python `fonttools` and run `python scripts/generate-brand-wireframe.py` from the repository root. Python is not required to build or run the site.
