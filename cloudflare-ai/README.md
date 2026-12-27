# Future NEET AI Academy — Cloudflare AI gateway

## Deployed service

Worker name: `future-neet-ai`

Public endpoint: `https://future-neet-ai.future-neet-ai-academy.workers.dev`

The Worker is deployed in the connected Cloudflare account. It has a Workers AI binding named `AI`, restricts browser requests to `https://patelbharat1063-spec.github.io`, and uses `@cf/zai-org/glm-4.7-flash` for multilingual NEET tutoring.

## Redeploy after editing

From this directory, authenticate Wrangler and run:

```sh
npx wrangler deploy
```

The included `wrangler.toml` declares the AI binding and allowed website origin. Keep the Worker name and binding name unchanged unless the frontend and Cloudflare configuration are updated together.

## Free-tier notes

Cloudflare Workers AI has usage quotas and capacity limits. Free use is not unlimited or guaranteed. Model availability and terms can change. Never add API keys or account secrets to GitHub. The Worker is a public endpoint restricted by browser origin, but Origin checks are not authentication and do not prevent non-browser abuse; apply rate limiting before broad student use.

## Test

Open the GitHub Pages site and ask: “Explain meiosis step by step for NEET UG.” Verify the returned content against NCERT.
