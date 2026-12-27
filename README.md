# Future NEET AI Academy

A free, public GitHub Pages learning platform with a conversational NEET UG AI tutor for Biology, Physics and Chemistry.

## Open the academy
https://patelbharat1063-spec.github.io/Future-NEET-AI-Academy/

## AI service
The website connects to a Cloudflare Worker at `https://future-neet-ai.future-neet-ai-academy.workers.dev`, using a Workers AI binding and the multilingual `@cf/zai-org/glm-4.7-flash` model. No OpenAI API key, paid API, or Supabase is used. Cloudflare's free usage is quota-limited and capacity is not guaranteed; it is not unlimited.

## Project scope
The academy roadmap includes an AI tutor, NCERT-aligned Biology/Physics/Chemistry learning, Class 11/Class 12/Dropper pathways, lesson and lecture modules, Smart Board, MCQ practice, tests, study plans and progress tools. Features are added in stages; do not assume every roadmap module is already live.

## Deployment
The frontend is hosted on GitHub Pages. The AI gateway source and Wrangler configuration are in `cloudflare-ai/`. The deployed Worker uses an AI binding and permits requests only from the GitHub Pages origin. Do not commit account credentials or secrets.

## Accuracy and privacy
AI answers can be wrong. Verify Biology against NCERT and check calculations and current exam information independently. Do not enter confidential or sensitive student information. The chat does not provide a secure student database.
