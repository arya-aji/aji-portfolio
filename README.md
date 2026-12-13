# aryaaji.com

Portfolio and lead-generation site of Arya Aji Kusuma: Chrome extensions, internal tools and automation.

- **Stack:** SvelteKit 2 + Svelte 5, prerendered with `adapter-static`, served by a Cloudflare Worker (`wrangler.jsonc`, `worker/index.js`). Cloudflare Workers Builds is connected to this repo: every push to `main` runs `npm run build` then `npx wrangler deploy`.
- **Design:** Monochrome editorial (white, black, Archivo 900 + Inter), modelled on noorrehman.me. Product context lives in `PRODUCT.md`; visual system in `DESIGN.md`.
- **Content:** projects in `src/lib/data/work.ts` (`featured: true` = the three case studies on the home page), testimonials in `src/lib/data/testimonials.ts`, booking link and audit price in `src/lib/site.ts`, services and process in `src/lib/data/services.ts`, notes in `src/lib/data/notes.ts` plus one route per note under `src/routes/notes/`.

## Develop

```sh
npm install
npm run dev
npm run build   # outputs to build/
npx wrangler dev   # serve build/ the way the Worker does
```

The contact form posts to `/api/contact` on the same Worker (`worker/contact.js`), which checks it and emails it through Cloudflare Email Routing. No third-party form service or key is needed; the destination address in `wrangler.jsonc` must be verified in Email Routing.

## Design tooling

[Impeccable](https://impeccable.style) is installed as a project skill in `.claude/skills/impeccable` (Claude Code: `/impeccable critique`, `/impeccable audit`, …).
