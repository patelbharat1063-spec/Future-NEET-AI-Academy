# Future NEET AI Academy — free setup guide

The student campus runs on GitHub Pages. The lessons, starter MCQs, smart board, browser voice and progress tracker work without an AI API. The AI Professor needs a separately hosted inference gateway.

## Open the student campus

https://patelbharat1063-spec.github.io/Future-NEET-AI-Academy/student-campus.html

## Activate the AI Professor (phone-friendly dashboard method)

1. Sign in to a Cloudflare account and open **Workers & Pages**.
2. Create a Worker and choose the option to start with a basic/hello-world Worker.
3. Open **Edit code** for that Worker.
4. In this repository, open `cloudflare-ai/worker.js`, copy the complete source and replace the Worker editor contents with it. Save/deploy.
5. In the Worker settings, open **Bindings** and add a **Workers AI** binding. Set its variable name to exactly `AI`. Save and deploy again.
6. Open **Variables and Secrets**. Add a text variable named `ALLOWED_ORIGIN` with value `https://patelbharat1063-spec.github.io`. Save and deploy. (If the dashboard does not require this variable, the Worker defaults to permissive CORS; keep the exact origin configured for the public site.)
7. Copy the Worker URL ending in `.workers.dev`.
8. In GitHub, open `ai-agent-config.js`, choose Edit, and set the empty endpoint to your Worker URL, for example:
   `endpoint: "https://your-worker.your-account.workers.dev"`
   Commit the change. Do not paste any API key into this file.
9. Wait for GitHub Pages to publish, open the AI Professor and ask a Biology question.

The alternative developer deployment is available with Wrangler using the included `wrangler.toml`.

## Free plan and important limits

- GitHub Pages and the public source repository are free for this public project.
- Cloudflare Workers AI has usage limits and model/account availability rules that can change. Check the current Cloudflare dashboard and pricing before enabling it. Free use is quota-limited, not unlimited or guaranteed forever.
- No OpenAI/ChatGPT API key is used. A ChatGPT subscription is not embedded in this student website.
- If a model becomes unavailable or the free allowance is exhausted, the AI Professor may temporarily stop responding. The local lessons, MCQs, smart board and browser-based progress features remain available.
- No student profile, password or private performance record is written to GitHub. Progress and notes are stored in the student's browser and can be exported/imported as a JSON backup. They do not sync across devices.
- The Worker is a public endpoint. Before inviting large numbers of students, configure Cloudflare rate limiting and abuse protection. Never enter confidential student information.
- The included model ID is `@cf/meta/llama-3.1-8b-instruct`. Verify that it remains available in the current Workers AI model catalogue; update `worker.js` if Cloudflare retires it.

## Current working features

- Responsive student dashboard and study checklist.
- Starter lessons for Human Reproduction, Laws of Motion and Atomic Structure.
- Starter MCQ practice with instant feedback and explanations.
- Browser speech synthesis for reading lesson text aloud.
- Canvas smart board with pen colours, widths, undo and clear.
- Local progress totals, notes and JSON backup/import.
- Separate AI Professor interface for Biology, Physics, Chemistry and NEET coaching, once the hosted endpoint is configured.

The starter lessons and question bank are not the complete NEET syllabus. Expand and academically review the full chapter-wise content before treating the platform as a complete course.
