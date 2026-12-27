# NEET Mentor AI

A GitHub Pages front end for a conversational NEET UG tutor covering Biology, Physics and Chemistry.

## Live site
https://patelbharat1063-spec.github.io/Future-NEET-AI-Academy/

## AI connection
GitHub Pages hosts the static interface. It does not run a language model. To enable answers, deploy the Cloudflare Workers AI gateway in `cloudflare-ai/` and set the worker URL in `ai-agent-config.js`. The worker uses the Workers AI binding and the `@cf/meta/llama-3.1-8b-instruct` model. Free quotas and availability are controlled by Cloudflare and are not unlimited.

## Configure
1. Open `cloudflare-ai/README.md` and follow its deployment instructions.
2. Set `ALLOWED_ORIGIN` to `https://patelbharat1063-spec.github.io`.
3. Copy the deployed worker URL into `window.NEET_AI_CONFIG.endpoint` in `ai-agent-config.js`.
4. Commit the change. GitHub Pages will publish the updated site.

The chat UI keeps conversation context in the current browser session only. Do not enter personal or sensitive information. This project does not provide a private student database or guarantee answer accuracy; verify learning material against current NCERT and official NTA sources.
