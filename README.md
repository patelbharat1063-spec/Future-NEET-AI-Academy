# Future NEET AI Academy

A GitHub Pages NEET learning workspace with an AI tutor and on-demand generation modes for Biology, Physics, Chemistry and full-NEET preparation.

## Open the academy
https://patelbharat1063-spec.github.io/Future-NEET-AI-Academy/

## Available generation modes
- Conversational AI tutor
- Structured written classroom lecture scripts
- Exam-oriented revision notes
- Mermaid diagrams rendered visually in the chat when a valid diagram block is returned
- Scene-by-scene animation storyboards
- NEET-style MCQ sets with explanations
- Practice mock tests with answer keys
- Personalised study plans
- Student campus with subject course pathways, topic completion tracker, local progress dashboard and daily study targets
- AI-powered lesson classroom that generates structured topic lessons and revision notes through the Cloudflare Worker
- Starter MCQ practice sets with answer explanations and local score tracking
- Chapter-filtered timed subject tests with selectable subject/chapter, 5/10/15-minute timer, question navigation, NEET-style +4/−1/0 scoring, answer review and local result history; topic-wise practice/test accuracy and revision-priority analytics
- Expanded starter question bank: 123 chapter-linked MCQs plus 9 mixed starter questions (64 Biology, 34 Physics and 34 Chemistry in total); practice supports chapter, topic and Easy/Moderate filters. The bank is still being expanded toward a full-length mock.
- Grand NEET Mock beta: 90 distinct questions (30 per subject) selected from the expanded starter bank, with a configurable 45/60/90-minute timer, question palette, answer selection, clear response, mark-for-review, automatic/manual submission, +4/−1/0 scoring, subject-wise analysis and answer explanations. This is a 90-question simulation, not the full 180-question paper.

Diagram mode now renders Mermaid flowcharts/concept maps visually when the AI returns valid Mermaid syntax. Lecture scripts and revision notes are generated as text. Animation mode still creates a written storyboard, not a playable animation or video. Actual image/video generation requires a separate compatible service and may have separate quotas.

## AI service
The website connects to a Cloudflare Worker at `https://future-neet-ai.future-neet-ai-academy.workers.dev`, using a Workers AI binding. Cloudflare free usage is quota-limited and capacity is not guaranteed; it is not unlimited. No OpenAI API key or Supabase is used by this project.

## Student campus status
Open `academy.html` from the GitHub Pages site. The current foundation includes interactive course navigation, starter curriculum topic lists, a topic lesson generator, revision-note generation, topic completion, starter mixed MCQs plus 48 chapter-tagged questions with topic filters and Easy/Moderate difficulty levels, syllabus-to-practice links, chapter-filtered timed tests, the 90-question Grand Mock beta, topic-wise performance analytics, recent test history and study targets and browser-local progress. The chapter questions are an initial authored bank, not a complete chapter-wise question bank or official PYQs. Current counts are 64 Biology, 34 Physics and 34 Chemistry questions including mixed starters. The timed subject tests and 90-question Grand Mock are working prototypes, not a full-length NEET mock or readiness assessment. The Grand Mock requires 30 distinct questions in each subject and selects 90 total without repeating a question within one attempt. The question expansion is authored starter material, not official PYQs; all content requires academic review. The chapter lists and question bank are starter content, not yet a verified complete current NEET syllabus or full exam question bank. Progress uses this browser's local storage and does not sync between devices or students.

## Roadmap
The complete institute roadmap includes student/faculty/admin portals, Class 11/Class 12/Dropper pathways, syllabus tracking, batch and timetable tools, question banks, examinations, attendance and longitudinal performance analytics. These are planned modules; do not assume they are all live yet.

## Deployment and safety
The frontend is hosted on GitHub Pages. The AI gateway source and Wrangler configuration are in `cloudflare-ai/`. Never commit account credentials or API secrets. Do not store confidential student records in this public repository.

AI-generated educational content can be wrong. Verify against the current NCERT syllabus and official NTA materials.


## Supabase question-bank backup
The authored starter questions from the student campus were imported into the existing **NEET Smart Board Biology** Supabase project, table `public.neet_questions`. The original import processed 108 question records (56 Biology, 26 Physics, 26 Chemistry); 97 new rows were inserted and 11 were skipped because the table's unique key showed they already existed. Eight additional original practice questions (4 Physics, 4 Chemistry) were then added to both the bundled fallback bank and Supabase. The current Academy-labeled database totals are 105 rows: 54 Biology, 27 Chemistry and 24 Physics. Differences from the bundled bank reflect pre-existing duplicate records and the database uniqueness rule. Imported rows are labeled `Future NEET AI Academy — authored starter practice; teacher review recommended`, tagged as original practice, and marked pending academic review.


## Live Supabase question loading
The student campus requests the Future NEET AI Academy-labeled records from `public.neet_questions` at startup and merges non-duplicate rows into the bundled question bank. An RLS SELECT policy grants the `anon` role read access only to rows carrying the exact Academy source label; existing authenticated teacher/student policies and all other question rows remain unchanged. The publishable key is used client-side (not a service-role secret). SQL verification currently shows 54 Biology, 27 Chemistry and 24 Physics Academy-labeled rows. The bundled bank now contains at least 30 questions per subject, so the 90-question mock can start even if the Supabase request is unavailable. If the network request fails, the campus falls back to bundled questions. Browser/live page testing is still pending.
