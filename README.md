# diability-initiative

Thrive Disability Initiative's public website and authenticated administration workspace.

Built with Next.js, React, TypeScript, MongoDB, and Cloudinary. Includes an admin-managed hero carousel, leadership profiles, publishing, team-account management, contact and donation enquiries, accessible dialogs, and light/dark themes.

## Local development

Install dependencies with `npm install`, configure the server environment, then run `npm run dev`. Open http://localhost:3000. Team login is at `/admin/login`.

Required environment variables: `MONGODB_URI`, `MONGODB_DB`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET` (at least 32 characters), and `NEXT_PUBLIC_SITE_URL`.

Environment files and temporary artifacts are excluded from Git. Never commit credentials.

## Checks

- `npm run build`
- `npm test`
- `npx playwright test tests/e2e/thrive.spec.ts tests/e2e/thrive-admin.spec.ts`

See [the implementation guide](docs/thrive.md) for storage, permissions, content editing, source verification, and donation limitations. Donations currently create an enquiry; live payment collection requires the organization's verified payment-provider setup.


## Leadership content

The nine named profiles and portraits were verified against [Thrive's official website](https://www.thrivedisabilityinitiative.org/) on 11 November 2026. The site loads its current team data asynchronously; its initial fallback contains only two founders and placeholder images. The directory uses the current named portraits, stored in Cloudinary, and groups roles by responsibility. It does not assert individual reporting relationships.

Profile copy is in `src/data/leadership-profiles.json`; portrait provenance is in `src/data/leadership-media.json`. Published MongoDB settings take precedence over defaults. Super administrators can edit profiles, roles, tiers, portraits, and hero slide order in the workspace.

For an existing installation, `node scripts/sync-thrive-team.mjs` previews the content update. Add `--apply` to save it. This fills the original two empty-portrait profiles with the verified team, sets Ibrahim Tukur's portrait on the first existing hero slide, adds the official Facebook and LinkedIn links when absent, and records portrait metadata. It preserves later profile edits and uses a concurrency guard before writing settings. New installations use the same team and hero defaults automatically.

Small-screen login uses a centred form. Contact and donation dialogs stay centred, lock background scrolling, and retain internal scrolling when the viewport, keyboard, or enlarged text requires it. Card motion respects system and saved reduced-motion preferences.


## Projects and field stories

The home page shows two project cards per page, with category filters, two-image controls, a project dialog, and a prefilled partnership enquiry. The starter stories summarize documented Hadejia mentorship, Niamey career guidance, and Nigerian Sign Language Convention participation from [Thrive's official updates](https://www.linkedin.com/company/e2einitiative/). The classroom image comes from the old website's activity gallery. Captions distinguish this archive image from team portraits; neither is presented as an event-specific photograph.

Signed-in publishing administrators and the super administrator can manage projects under **Projects**. Saves are authenticated, validated, and stored in MongoDB platform settings. Image uploads use Cloudinary. Source defaults live in `src/lib/projects.ts`; saved projects take precedence, including an empty list when all projects are unpublished.


Hero portraits fill their frames. Ibrahim Tukur is the first slide and Mutari Liman is the second in the verified starter sequence. The headline has a short writing effect with a complete accessible name throughout. Text and photo motion respects device and saved reduced-motion preferences.
