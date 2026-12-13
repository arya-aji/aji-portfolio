# aryaaji.com

Portfolio and lead-generation site of Arya Aji Kusuma: Chrome extensions, internal tools and automation.

- **Stack:** SvelteKit 2 + Svelte 5, prerendered with `adapter-static`, served as static assets by a Cloudflare Worker (`wrangler.jsonc`). `.github/workflows/deploy.yml` builds every push and deploys `main` with Wrangler; it needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.
- **Design:** Monochrome editorial (white, black, Archivo 900 + Inter), modelled on noorrehman.me. Product context lives in `PRODUCT.md`; visual system in `DESIGN.md`.
- **Content:** projects in `src/lib/data/work.ts` (`featured: true` = the three case studies on the home page), testimonials in `src/lib/data/testimonials.ts`, booking link and audit price in `src/lib/site.ts`, services and process in `src/lib/data/services.ts`, notes in `src/lib/data/notes.ts` plus one route per note under `src/routes/notes/`.

## Develop

```sh
npm install
npm run dev
npm run build   # outputs to build/
npx wrangler dev   # serve build/ the way the Worker does
```

The contact form posts to Web3Forms. Set `PUBLIC_WEB3FORMS_KEY` in `.env` locally and as a repository secret for the deploy workflow.

## Design tooling

[Impeccable](https://impeccable.style) is installed as a project skill in `.claude/skills/impeccable` (Claude Code: `/impeccable critique`, `/impeccable audit`, …).
