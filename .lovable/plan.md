# M1 Precisions marketing website

## Goal
Turn the imported Datum manufacturing template into a professional, responsive M1 Precisions website for B2B buyers. Preserve its industrial visual language, major section layouts, typography feel, grid lines, and subtle motion while replacing all Datum-specific branding and unsupported claims.

## Existing template: retain, modify, remove
- **Retain:** the existing light industrial design system, responsive section patterns, image-led CNC hero, capability and application grids, machinery/quality content layout, process sequence, enquiry-focused CTA, and understated motion where it remains useful.
- **Modify:** the logo/name, navigation, headings, descriptions, cards, CTA destinations, footer and page structure for M1 Precisions and the six requested pages. Reuse the template's visual patterns, not its business claims.
- **Remove:** Datum/Framer branding, template attribution, invented company history, rates, machine inventory, certifications, tolerances, testimonials, customer identities, US contact details, unsupported news/careers content, and any other facts not supplied for M1 Precisions.
- **Images:** use the uploaded screenshots only to guide composition and spacing. Do not place those screenshots or copied screenshot content on the site. Create original manufacturing imagery for the M1 pages.

## Pages and experience
1. **Home (`/`)** — industrial hero with a clear M1 Precisions message and prominent Request a Quote; capabilities overview; industries served; machinery and quality preview; enquiry-to-dispatch process; CTA band; Hyderabad contact placeholders in the footer.
2. **About Us (`/about`)** — company introduction and operating approach using `[PLACEHOLDER]` wherever company facts are needed.
3. **CNC Capabilities (`/capabilities`)** — CNC turning, CNC milling, precision component manufacturing, custom machined components, and engineering/manufacturing solutions.
4. **Machinery & Quality (`/machinery-quality`)** — equipment and inspection sections without invented machine models, capacities, tolerances, or certifications.
5. **Industries & Applications (`/industries-applications`)** — relevant B2B industry/application groupings without claiming unprovided customers or qualifications.
6. **Contact / Request a Quote (`/contact`)** — Hyderabad address, phone, email, and business-hours placeholders plus a clearly marked visual-only RFQ form. It must not imply that a request was sent; no backend or submission behavior is included.

All six pages get distinct page titles and descriptions. Primary navigation and quote CTAs stay within the local site. The mobile experience includes an accessible menu, a fixed bottom Request a Quote / Call bar, and no horizontal overflow; contact details remain visibly marked `[PLACEHOLDER]` until supplied.

## Content and implementation
- Centralize all M1 page copy, navigation labels, service/application lists, process steps, and unknown business details in one editable content data file.
- Use reusable shared page-shell/navigation/footer patterns and separate TanStack route files for all six pages, preserving the current routing setup.
- Keep the imported stylesheet/design tokens as the base; make only focused M1 brand and responsive adjustments rather than replacing the visual system.
- Generate original, relevant CNC/manufacturing imagery for use in the site; do not reuse the uploaded reference screenshots.
- Add a one-line architecture rule to `AGENTS.md` documenting the centralized content and shared page-shell approach.
- Leave any unknown factual details as literal `[PLACEHOLDER]` text. Do not invent certifications, tolerances, machine models, customer names, contact details, or statistics.

## Verification
- Check every page at desktop, tablet, and phone widths for visible sections, navigation, quote links, tap-target sizing, and horizontal overflow.
- Confirm the RFQ form is visual-only and does not submit, and that unknown company facts remain placeholders.
- Run the project's existing routing tests and verify the preview build.
