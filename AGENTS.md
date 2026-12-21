# Agent notes

## Commands
- Dev server: `npm run dev` (add `-- -p <port>` for another port)
- Typecheck: `npx tsc --noEmit`
- Production build (also runs lint + `prisma generate`): `npm run build`
- Do not run `npm run build` while the dev server is running; both write to `.next`.

## "Host" (local payment demo)
- When the user says "host", run `bash /c/Users/ADMEXO/Downloads/e2e-scratch/host.sh`, then open a browser preview of `http://localhost:3000/apply`.
- The script starts the embedded test Postgres, `stripe listen` (test mode) and the dev server, skipping what is already running.
- Test mode only: refuse to run if `STRIPE_SECRET_KEY` does not start with `sk_test_`. Never print keys.
- Test cards: `4242 4242 4242 4242` pays, `4000 0000 0000 0002` declines, `4000 0025 0000 3155` asks for 3D Secure.
- `.env.local`, `.data/` and the scratch folder are not committed.

## Design conventions
- Shared styles live in `app/globals.css` under `@layer components`: `.shell` (page container), `.section`, `.card`,
  `.btn` (+ `.btn-lg`, `.btn-ink`, `.btn-line`, `.btn-light`, `.btn-ghost`), `.kicker`, `.display`, `.h1`, `.h2`, `.h3`,
  `.lead`, `.label`, `.link`, `.notice-*`, `.prose-legal`.
- Use the Tailwind colour tokens (`brand`, `tint`, `ink`, `soft`, `mute`, `line`, `paper`, `navy`) instead of hex values.
- Radii: buttons and inputs 10px, cards `rounded-2xl`, photos `rounded-3xl`.
- Inner pages use `components/marketing/PageHeader.tsx`; policy pages use `components/marketing/LegalPage.tsx`.
- Homepage sections are separate components in `components/home/`.
- Copy rules are in `.cursor/rules/project.mdc` and apply to every file, including metadata.
