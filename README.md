# Kill Your AI Bill

Every AI subscription you can stop paying for. 49 guides on local LLMs, cheap coding plans, prompts and hardware, each with commands, repos and sources.

By [@starmexxx](https://x.com/starmexxx).

## Structure

- `kill-your-ai-bill.html` is the page source (all cards live in the `CARDS` array).
- `scripts/build.mjs` wraps it into `public/index.html` with favicons and social meta tags.
- `public/` is what Vercel serves: page, logo, icons, `og.png` preview image.

## Edit and deploy

```bash
node scripts/build.mjs
git commit -am "Update cards" && git push
```

Vercel redeploys on every push to `main`.
