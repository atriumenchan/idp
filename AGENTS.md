# Agent notes

## Commands
- Dev server: `npm run dev` (add `-- -p <port>` for another port)
- Typecheck: `npx tsc --noEmit`
- Production build (also runs lint + `prisma generate`): `npm run build`
- Do not run `npm run build` while the dev server is running; both write to `.next`.

## Design conventions
- Shared styles live in `app/globals.css` under `@layer components`: `.shell` (page container), `.section`, `.card`,
  `.btn` (+ `.btn-lg`, `.btn-ink`, `.btn-line`, `.btn-light`, `.btn-ghost`), `.kicker`, `.display`, `.h1`, `.h2`, `.h3`,
  `.lead`, `.label`, `.link`, `.notice-*`, `.prose-legal`.
- Use the Tailwind colour tokens (`brand`, `tint`, `ink`, `soft`, `mute`, `line`, `paper`, `navy`) instead of hex values.
- Radii: buttons and inputs 10px, cards `rounded-2xl`, photos `rounded-3xl`.
- Inner pages use `components/marketing/PageHeader.tsx`; policy pages use `components/marketing/LegalPage.tsx`.
- Homepage sections are separate components in `components/home/`.
- Copy rules are in `.cursor/rules/project.mdc` and apply to every file, including metadata.
