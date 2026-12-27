# NEET Mentor AI — activate the free AI gateway

The public website is hosted by GitHub Pages. Its chat interface is ready, but AI replies require a separately deployed model gateway. This gateway uses Cloudflare Workers AI; it does not use your ChatGPT subscription or an OpenAI API key.

## Deploy from a phone

1. Open https://dash.cloudflare.com/ and sign in (create a free account if needed).
2. Open **Workers & Pages** and create a Worker.
3. Choose the basic/Hello World starter, open **Edit code**, and replace its code with the complete contents of this repository file: `cloudflare-ai/worker.js`.
4. Save and deploy the Worker.
5. In the Worker settings, open **Bindings** and add a **Workers AI** binding. Set the variable name to exactly `AI`. Save and deploy.
6. Under **Settings → Variables and Secrets**, add a text variable:
   - Name: `ALLOWED_ORIGIN`
   - Value: `https://patelbharat1063-spec.github.io`
   Save and deploy again.
7. Copy the Worker URL ending in `.workers.dev`.
8. Open this GitHub file: https://github.com/patelbharat1063-spec/Future-NEET-AI-Academy/blob/main/ai-agent-config.js
9. Tap the pencil (Edit), and replace the empty endpoint with your exact Worker URL, for example:
   `endpoint: "https://YOUR-WORKER.YOUR-ACCOUNT.workers.dev"`
10. Commit the change, wait for GitHub Pages to publish, then open the website and ask a test question.

Do not add API keys or account secrets to GitHub. The Worker URL is an endpoint, not a secret.

## Test the website

https://patelbhar1063-spec.github.io/Future-NEET-AI-Academy/

Try: “Explain meiosis step by step for NEET UG.”

## Free-tier and accuracy notes

- GitHub Pages is free for this public repository.
- Cloudflare Workers AI usage is quota-limited; free capacity, model availability and terms can change. It is not unlimited or guaranteed to remain free.
- The configured model ID is `@cf/meta/llama-3.1-8b-instruct`. Confirm it is currently available to your Cloudflare account. If Cloudflare reports that it is unavailable, select a currently supported Workers AI chat model and update the model ID in `worker.js`.
- The Worker is a public endpoint. Apply rate limiting/abuse protection before wider student use.
- Do not submit confidential student or personal information. AI responses can be wrong; verify Biology against NCERT and check calculations and current exam information independently.

## Developer deployment

The included `wrangler.toml` declares the Workers AI binding and allowed website origin. With Wrangler installed and authenticated, deploy from this directory using `wrangler deploy`.
