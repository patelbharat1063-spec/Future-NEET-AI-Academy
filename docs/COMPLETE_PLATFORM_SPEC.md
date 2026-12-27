# Complete Future NEET AI Academy Platform Specification

## Product direction
A separate, integrated NEET learning platform inspired by the capabilities requested from NEET Smart Board and Bio Pro, with narrated video lessons. Existing NEET Smart Board, Bio Pro, AlloMate repositories, Supabase projects, student accounts and records must remain untouched.

## Learning scope
- Classes: 11, 12 and Dropper.
- Subjects: Biology (Botany and Zoology), Physics, Chemistry.
- Languages: English, Hindi, Gujarati, with multilingual lesson support.
- Curriculum: chapter and topic mapping to the applicable official NEET syllabus and NCERT edition.

## Smart Board classroom
- Full-screen digital board with pen, highlighter, eraser, colour and stroke-width controls.
- Text, shapes, diagrams, image/PDF display, page navigation and board clear/undo.
- Teacher-led lesson mode with slide/board sequence and narration.
- Save/export board notes locally in the first offline prototype; cloud sharing requires a secure backend.

## Video lecture studio and library
- Narrated slide lessons with scientific illustrations, diagrams and animations.
- Chapter/topic video library with language, subject and class filters.
- Playback speed, captions/transcripts, bookmarks and lesson completion.
- Real human footage or photorealistic AI presenter videos require licensed video assets or an external video-generation provider; a slide narrator is not the same as filmed footage.

## Bio Pro learning and practice
- Topic-wise NCERT notes and concept explanations.
- Chapter-wise and topic-wise MCQs with explanations.
- Practice mode, timed tests, mock tests, review of incorrect/marked questions.
- Question bank tags: subject, chapter, topic, difficulty, source and review status.
- Score, accuracy, attempts, time spent and topic mastery.
- Lifetime performance history and improvement trends, not weekly-only resets.

## Student workspace
- Student dashboard, course enrolment, study plan, lesson history and bookmarks.
- Attendance and learning activity where an authenticated backend exists.
- Subject/chapter/topic progress and test history.
- Student privacy and account-level access controls.

## Teacher and academic administration
- Content authoring and review workflow.
- Class/batch management, assignments, test creation and result review.
- Student progress monitoring and academic intervention flags.
- Human academic review before AI-generated content or answer keys are published.

## Technical boundaries and rollout
- GitHub remains source control and public static hosting; it is not a secure database, authentication service, private file store or live AI inference server.
- Public GitHub may contain source code and approved public learning content only. Never commit student identities, passwords, private records, performance histories, API keys or service credentials.
- A browser-only prototype can store demonstration progress locally on one device. It cannot provide secure multi-student accounts, cross-device lifetime records, attendance sync or real-time classrooms.
- Production student accounts and synchronized lifetime records require a separate secure backend, authentication, database, storage, backup and access-control design. Do not connect or modify any existing Supabase project without a separate explicit instruction.
- AI voice and video generation require a configured provider/API and budget. Never expose provider keys in frontend code.
- Deploy modules incrementally and preserve all existing academy lesson pages.

## Delivery phases
1. Integrated responsive student dashboard and offline Smart Board / practice prototype.
2. Complete Biology, Physics and Chemistry content structures and question-bank workflows.
3. Video lesson library, transcripts, playback controls and multilingual content.
4. Secure backend architecture decision and student/teacher/admin accounts.
5. Cloud lifetime analytics, attendance, assignments, synchronized board notes and production QA.
