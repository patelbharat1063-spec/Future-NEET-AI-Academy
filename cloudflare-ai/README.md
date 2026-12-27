# Future NEET AI Agent — setup

The public GitHub Pages site is static. This project uses a separate Cloudflare Worker as a server-side gateway to Cloudflare Workers AI, so no model runs in a student's phone and no API secret is exposed in browser code.

## Deploy the free-tier AI gateway

1. Create/sign in to a Cloudflare account and open Workers & Pages.
2. Install Wrangler locally: `npm install -g wrangler`, then `wrangler login`.
3. From this folder run: `wrangler deploy`.
4. Confirm the AI binding is enabled for the Worker. The included `wrangler.toml` declares binding `AI`.
5. Copy the deployed `https://...workers.dev` URL.
6. Edit `ai-agent-config.js` in this GitHub repository and set `endpoint` to that URL. Commit the change.
7. Wait for GitHub Pages to publish, then open the Academy and test Biology, Physics and Chemistry.

## Cost and limitations

- The site and source are hosted by GitHub Pages. Cloudflare Workers AI may offer a free daily allowance, but quotas, model availability and account eligibility can change. This is not guaranteed unlimited free inference.
- No OpenAI/ChatGPT API key is used. A ChatGPT subscription is not embedded in this student website.
- The Worker limits request size and message count. For a public production launch, add Cloudflare rate limiting/Turnstile and monitor usage; a public endpoint can be abused.
- The browser only stores the current conversation in memory. No student profile or personal data is saved. Do not send private student information.
- Verify model availability in Cloudflare's current Workers AI catalogue. If the configured model is retired, update the model ID in `worker.js`.

## Test

Open the Pages site, choose a subject professor and ask: "Explain the structure of the human heart for NEET, then give me 3 MCQs." If the endpoint is not configured, the page explains that setup is required.
