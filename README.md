# Future NEET AI Academy

A GitHub Pages NEET learning workspace with an AI tutor and on-demand generation modes for Biology, Physics, Chemistry and full-NEET preparation.

## Open the academy
https://patelbharat1063-spec.github.io/Future-NEET-AI-Academy/

## Available generation modes
- Conversational AI tutor
- Structured written classroom lecture scripts
- Exam-oriented revision notes
- Labelled diagram specifications and process-flow descriptions
- Scene-by-scene animation storyboards
- NEET-style MCQ sets with explanations
- Practice mock tests with answer keys
- Personalised study plans

The diagram and animation modes currently generate specifications/storyboards as text. They do not yet render image files or playable videos. Actual media generation requires a separate compatible generation service and may have separate quotas.

## AI service
The website connects to a Cloudflare Worker at `https://future-neet-ai.future-neet-ai-academy.workers.dev`, using a Workers AI binding. Cloudflare free usage is quota-limited and capacity is not guaranteed; it is not unlimited. No OpenAI API key or Supabase is used by this project.

## Roadmap
The complete institute roadmap includes student/faculty/admin portals, Class 11/Class 12/Dropper pathways, syllabus tracking, batch and timetable tools, question banks, examinations, attendance and longitudinal performance analytics. These are planned modules; do not assume they are all live yet.

## Deployment and safety
The frontend is hosted on GitHub Pages. The AI gateway source and Wrangler configuration are in `cloudflare-ai/`. Never commit account credentials or API secrets. Do not store confidential student records in this public repository.

AI-generated educational content can be wrong. Verify against the current NCERT syllabus and official NTA materials.
