# ATYU Technologies — Next.js Landing Page

A responsive, dark premium landing page for ATYU Technologies, built with Next.js App Router, React, TypeScript and custom CSS.

## Run locally

1. Install Node.js 20.9+.
2. Extract this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Production build

- `npm run build`
- `npm run start`

## Customize before publishing

- The contact CTA opens the visitor's default mail app with a blank recipient (`mailto:`). Add an address later if you want incoming enquiries pre-addressed.
- Update the metadata domain in `app/layout.tsx`.
- Add approved project names, product details and real project visuals when ready. The current in-house product section is intentionally high-level and does not disclose a product name or unconfirmed claims.
- Update the social links / company address when those details are finalized.
- The brand mark is a CSS-built placeholder and can later be replaced with your official logo.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Lucide React icons
- Custom responsive CSS (no component library)


Brand assets: the supplied official ATYU negative-space logo is stored at `public/atyu-logo.png` and is used in the navigation, About section, footer, browser favicon, and Apple touch icon. The favicon includes a light circular field so the dark lettering remains legible on dark taskbars. The interface accent palette is matched to the logo green.
