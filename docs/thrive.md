# Thrive Disability Initiative

This checkout is the Thrive website and authenticated team workspace. Run `npm run dev` and open http://localhost:3000. The workspace remains at `/admin`, using the configured administrator credentials.

The public site includes the organization profile, programs, leadership and impact figures supplied by the organization, values, coverage, partnerships, FAQs, a community gallery, accessibility preferences, WhatsApp contact, and donation enquiries. The logo remains `/public/image.png`.

## Storage

Set `MONGODB_URI`, `MONGODB_DB`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and an `AUTH_SECRET` of at least 32 characters in the server environment. Set `NEXT_PUBLIC_SITE_URL` to the actual deployed domain. Never commit environment files.

MongoDB stores posts, contact/donation enquiries, manager accounts, settings, and media metadata. Images and uploaded documents are stored in Cloudinary. Nine organization-supplied Drive portraits were uploaded to Cloudinary, with their source IDs retained in `src/data/thrive-media.json` and the MongoDB `media` collection. The JSON is the bundled gallery manifest; it contains public image URLs, no credentials. No names or roles have been assigned to the portraits.

The publishing workspace supports Program, News, Event, and Impact story categories, with the previous categories retained for compatibility. Published posts appear on the home page and have individual detail pages. Drafts remain private. The inherited scholarship catalogue no longer populates the public site or workspace.

## Donations

The animated donation panel submits a donation enquiry to the MongoDB-backed team inbox, or opens a prefilled WhatsApp conversation. It clearly states that no payment has been collected. Live payment collection requires the organization's verified payment-provider account and webhook configuration; no payment success is simulated.

## Verification

`npm run build`, `npm test`, and `npx playwright test tests/e2e/thrive.spec.ts tests/e2e/thrive-admin.spec.ts`.

The Thrive browser suite covers donation enquiry feedback, gallery navigation, FAQs, persistent accessibility preferences, mobile navigation and overflow, an axe WCAG A/AA scan, and authenticated admin access. Older browser suites describe the previous scholarship site's interface and are retained as historical coverage.

## Hero carousel and administrators

Use **Team workspace ? Hero carousel** to add (up to eight), reorder, edit, or remove slides. Each slide has an eyebrow, headline, highlighted word, description, accessible image description, Cloudinary upload, and CTA label/destination. Saving updates MongoDB and publishes on the next home-page load; no deployment is required. The carousel has manual controls and pause/play, pauses during hover or keyboard interaction, and disables autoplay for reduced-motion preferences.

The environment-configured primary administrator is the **super administrator**. In **Publishing admins**, they can create, rename, disable/enable, remove, and reset passwords for publishing accounts. Publishing admins can manage posts, images, and hero slides. Account management, the inbox, and platform settings remain restricted to the super administrator. Disabling or removing an account immediately blocks its authenticated requests; password resets revoke its existing sessions. The super administrator cannot remove their own primary account through this interface.

## Discoverability and public features

The public site has persisted light/dark mode, keyboard and hover subnavigation, gallery lightboxes, volunteering/partnership/accessibility enquiries, and motion controls. The favicon uses a simplified book-and-star motif based on Thrive's supplied identity, with SVG, ICO, PNG, Apple, and manifest sizes.

SEO includes canonical URLs, organization/website/FAQ structured data, article metadata, Open Graph/Twitter previews, a sitemap, robots directives, and the RSS feed at `/feed.xml`. Set `NEXT_PUBLIC_SITE_URL` to the actual public origin before production deployment. These technical improvements support indexing and sharing; search ranking is not guaranteed.

The administrator integration suite temporarily changes a hero slide, creates a publishing account, checks permissions and session revocation, restores the original slides, and removes the verification account.

## Verified leadership and editorial refresh

The organization's current site, https://www.thrivedisabilityinitiative.org/, was reviewed on 9 November 2026. It names Muntari Liman and Ibrahim Tukur as co-founders. They are displayed at the same founding-leadership tier. The public site does not establish a CEO/director reporting chain; no such titles or reporting relationships have been added. Its founder images resolve to generic Picsum placeholders. The new profiles therefore use initials until the organization supplies confirmed portraits.

The super administrator can manage public profiles under **Leadership**: names, roles, tiers, focus areas, biographies, order, and Cloudinary portraits. Profiles in a shared tier render at the same level; tiers follow their first appearance in the configured list. Saving persists to MongoDB and appears on the next public page load.

The editorial refresh uses local Inter fonts, an immersive photographic hero, clickable program-detail dialogs, leadership profiles, and centered donation/contact dialogs. The design reference at https://www.ericayamba.com/ informed the composition, measured motion, and restrained carousel controls. The hero remains editable through the existing Hero carousel workspace.
