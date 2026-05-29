## Learned User Preferences

- Prefer demo-focused CTAs and copy ("Get a Demo", "Contact for Demo", "Request a demo") over generic waitlist or "Contact us" wording.
- Contact/demo lead form should collect name, email, optional phone, and message.
- Keep submitting leads to the existing Google Apps Script endpoint when changing form fields or layout.
- Use Georgia serif as the only site font; do not load Geist or other web fonts.
- In the footer social section, show the LinkedIn logo icon rather than the text "LinkedIn".
- When asked to remove specific UI blocks or copy, remove them entirely (including related i18n strings) rather than hiding only.

## Learned Workspace Facts

- Next.js static export (`output: 'export'`) with `basePath: '/page'` and trailing slashes, deployed for Cloudflare Pages under `/page` on onbreak.ai.
- Next.js middleware/proxy cannot be used with static export; locale routing uses client-side redirect in `app/page.tsx` via `getPreferredLocale` and `withBasePath`.
- Site locales are `ja` and `en`; UI strings live in `lib/i18n.ts` under `app/[locale]/`.
- Demo/contact submissions POST JSON to an external Google Apps Script web app (in `components/cta-actions-section.tsx`); there is no in-repo API or database for leads.
- Dedicated contact page at `app/[locale]/contact/page.tsx` renders the demo request form (`CtaActionsSection` with `variant="page"`).
- Primary header CTA is "Get a Demo" linking to `/{locale}/contact`.
- Shared landing styles use utilities in `app/globals.css` (e.g. `landing-label`, `landing-card`, mesh/grid patterns).
