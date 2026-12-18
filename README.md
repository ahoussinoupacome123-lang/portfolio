# Ahoussinou Pacome — Portfolio

Personal portfolio of **Ahoussinou Pacome**, third-year Computer Science student at
EPITECH Benin (Cotonou). Built as a statically exported Next.js site and deployed to
GitHub Pages.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 ·
Framer Motion · Lucide React · Geist fonts (self-hosted).

---

## Running it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run check        # lint + type check + production build
npm run start        # serve the exported ./out directory
```

The production build writes a fully static site to `out/`.

---

## Where the content lives

Everything personal is centralised — no copy is hard-coded inside a component.

| File | Holds |
|---|---|
| `src/config/site.ts` | Name, headline, intro, SEO metadata, contact details, CV filename, nav items |
| `src/config/projects.ts` | The three case studies: descriptions, features, stack, contribution, metrics, screenshots |
| `src/config/skills.ts` | Skill groups |
| `src/config/experience.ts` | Leadership, education, and the "what I'm looking for" list |

### Adding your LinkedIn

`contact.linkedin` in `src/config/site.ts` is an empty string. Paste the full profile URL
there and the link activates in the contact section and the footer at once. While it is
empty the UI shows a clearly marked "Not linked yet" state rather than a broken link.

---

## The CV download

Put the PDF here:

```
public/documents/Ahoussinou-Pacome-CV.pdf
```

The filename is set by `cv.file` in `src/config/site.ts`. On the next build,
`src/lib/cv.ts` detects the file and **every "Download CV" control becomes a real
download** — in the navbar, the hero, the about panel, the contact section and the
mobile menu.

While the file is absent those controls degrade honestly: they read **"Request CV"** and
open a pre-filled email instead of linking to a missing file. Nothing fake is ever
generated.

---

## The contact form

With no backend configured, the form validates properly and then opens the visitor's own
email client with the message pre-filled. It never claims to have sent something it
hasn't.

To make it submit for real, set a POST endpoint (Formspree, Web3Forms, Getform, or your
own function):

```bash
# locally
echo 'NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx' >> .env.local
```

For deployments, add it in **Settings → Secrets and variables → Actions → Variables** as
`NEXT_PUBLIC_CONTACT_ENDPOINT`; the workflow already passes it through. The form then
shows real loading, success and error states.

---

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` lints, type-checks, builds and publishes on every push to
`main`.

One-time setup:

1. Push this repository to GitHub.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Push to `main` (or run the workflow manually from the Actions tab).

The workflow works out the base path itself: a repository named
`<user>.github.io` is served from the domain root, anything else from `/<repo-name>`.
Nothing needs editing by hand.

### Custom domain

Add a `CNAME` file to `public/` containing the domain, point the DNS at GitHub, and set
`NEXT_PUBLIC_SITE_URL` in the workflow (the base path should then be empty).

---

## Project screenshots

Every image under `public/projects/` is a real capture of the corresponding application
running locally — no stock imagery and no mock-ups. Where an application could not be
run in full (a model registry that was unreachable), the limitation is stated in that
project's "Scope & honesty" note inside its case study.

---

## Accessibility and performance notes

- Semantic landmarks, skip link, visible focus rings, full keyboard support
  (the project modal traps focus and supports `Esc` / `←` / `→`).
- `prefers-reduced-motion` disables animation globally.
- Dark theme by default, light theme remembered in `localStorage`, applied before first
  paint so there is no flash.
- Screenshots are pre-compressed WebP (13.8 MB of PNGs → 1.3 MB).
- No runtime image optimisation is needed, so the site works on static hosting.

---

## Previous site

Before this Next.js rewrite the portfolio was a hand-written static page. Those
files are still in this repository and still published, so no existing link
breaks:

| File | Published at |
|---|---|
| `index.html` | `/portfolio/legacy/` |
| `pacome-portfolio.html` | `/portfolio/legacy/pacome-portfolio.html` |
| `certificate-*.jpg` | `/portfolio/legacy/` |
| `pacome-ahoussinou-cv.pdf` | `/portfolio/pacome-ahoussinou-cv.pdf` (root, unchanged) |

`cv-source.html` and `cv-source-fr.html` are the sources of the two CV PDFs
(English and French). Re-render it with Playwright
(`page.pdf`, A4, print backgrounds on) and copy the results to
`public/documents/pacome-ahoussinou-cv.pdf` and
`public/documents/pacome-ahoussinou-cv-fr.pdf`. Each language's download control only
appears once its PDF is actually present.
