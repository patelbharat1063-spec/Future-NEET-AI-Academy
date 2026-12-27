# Future NEET AI Academy — Parallel Implementation Plan

## Confirmed scope
All major systems are in scope and will be developed in parallel: Biology, Physics and Chemistry; AI Professor; narrated visual classroom; curriculum; practice and examinations; student progress; study planning; and academy operations.

## Implementation lanes
1. **Academic content:** class 11, class 12 and dropper curriculum maps, chapter/topic metadata, NCERT alignment and academic review.
2. **Classroom:** narrated lessons, browser speech synthesis, visual/animated board, diagrams, notes and lesson completion.
3. **Assessment:** question bank schema, practice mode, timed tests, NEET marking, explanations, review and local score history.
4. **Student coaching:** study planner, progress metrics, weak-topic analysis and recommendations.
5. **AI infrastructure:** static AI Professor frontend plus an optional free-tier hosted inference gateway. No paid API key is assumed.
6. **Student campus:** mobile-first dashboard and local-first records with export/import.

## Free architecture
- GitHub repository: source code, public learning materials and version history.
- GitHub Pages: static hosting.
- Browser APIs: speech synthesis, canvas, local storage and downloadable backups.
- Optional hosted AI: only a provider/model with a currently available free allowance. Quotas, model availability, latency and regional restrictions may change.
- No Supabase, paid API, paid hosting or hidden subscription dependency.

## Privacy and storage
This repository is public. Never commit student names, contact details, marks, private notes, authentication secrets or identifiable performance records. Local browser storage is device/browser-specific and is not cloud synchronised. Exported backup files should be kept privately by the student. Do not use a public Git repository as a student database.

## Current delivery
- Existing homepage, AI Professor frontend, Cloudflare Worker source, Human Reproduction lessons and Student Campus are preserved.
- New curriculum explorer, exam centre, study planner and narrated visual classroom are starter implementations.
- The question set and curriculum maps are intentionally labelled as starter material; they are not a complete official NEET syllabus or full-length mock bank.
- The AI Professor remains dependent on deployment and configuration of its hosted gateway. It must not be described as active until tested end-to-end.

## Acceptance gates
- Test all pages on mobile and desktop.
- Check navigation and browser console errors.
- Validate answer keys, explanations and NEET marking.
- Check current official NTA syllabus and NCERT edition before publishing each chapter's final content.
- Test local persistence, export/import and quota/error handling.
- Keep existing lesson URLs and data untouched.

## Next parallel work
Expand chapter/topic lesson content and tagged MCQ bank for all three subjects; connect exam results to the student dashboard through a versioned local data format; add an AI coach prompt/context adapter that uses only a configured free endpoint; add PWA/offline support after core flows are stable.
