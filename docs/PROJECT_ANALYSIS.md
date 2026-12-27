# Future NEET AI Academy — Feasibility and Architecture Analysis

**Prepared:** 27 December 2026  
**Constraint:** Build and manage the project using ChatGPT and GitHub only. Do not use Emergent or connect existing Supabase projects.

## 1. Executive assessment

A useful first version can be authored and maintained with ChatGPT plus GitHub: curriculum maps, lesson scripts, diagrams/visual instructions, MCQ banks, assessment blueprints, a static student-facing prototype and documentation can all live in the repository.

A complete operating online academy cannot run on ChatGPT and GitHub alone. GitHub is source control and file storage; it does not by itself provide a production application runtime, secure student accounts, database, media streaming, real-time voice rooms, notifications or persistent learner analytics. ChatGPT is an interactive AI assistant and development/authoring environment, not a continuously running backend service.

**Recommendation:** Start with a repository-first, no-backend learning prototype and lesson-content system. Add external infrastructure only if the owner later approves it. Do not claim that the academy is live or that students can create accounts until hosting and backend services exist.

## 2. What is feasible with ChatGPT + GitHub

| Capability | Feasibility under this constraint | Notes |
|---|---|---|
| Course and chapter planning | High | Store syllabus maps and lesson plans as Markdown/JSON |
| NCERT-aligned lesson scripts | High, with review | Check edition, syllabus and source accuracy |
| MCQ banks and explanations | High, with review | Include answer rationale and source/topic mapping |
| Visual teaching plans | High | Store diagram briefs, SVG assets and illustration prompts |
| Lesson slides/worksheets source | High | Store editable source files where practical |
| Static web prototype | High | HTML/CSS/JS can be committed to GitHub |
| Source control and change history | High | GitHub repository and commits |
| Student login and secure accounts | Not production-ready | Requires identity/authentication service |
| Persistent student progress | Not production-ready | Requires database/API and access controls |
| Live interactive voice classroom | Not as a complete hosted service | Requires runtime, audio/streaming and session orchestration |
| 24/7 AI doubt-solving for students | Not autonomously with repository alone | Requires deployed application and AI API/service integration |
| Automatic attendance and notifications | Not with GitHub alone | Requires running services and data store |
| Lifetime analytics | Not with GitHub alone | Requires durable database, backup and retention policy |

## 3. Recommended product scope

### Learners
- Class 11
- Class 12
- NEET droppers

### Subjects
- Biology: Botany and Zoology
- Physics
- Chemistry

### Languages
- English
- Hindi
- Gujarati

### Core learning journey
1. Choose learner level, subject and chapter.
2. Read learning objectives and prerequisite concepts.
3. Study a structured lesson with NCERT references and visual instructions.
4. Attempt topic-wise MCQs with explanations.
5. Complete chapter tests.
6. Review errors and recommended revision.
7. Track mastery after a persistent student data service is available.

## 4. Suggested repository architecture

```text
Future-NEET-AI-Academy/
├── README.md
├── index.html
├── assets/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── diagrams/
├── content/
│   ├── syllabus/
│   ├── biology/
│   │   ├── botany/
│   │   └── zoology/
│   ├── physics/
│   └── chemistry/
├── assessments/
│   ├── question-banks/
│   ├── chapter-tests/
│   └── answer-keys/
├── docs/
│   ├── PROJECT_ANALYSIS.md
│   ├── ROADMAP.md
│   ├── CONTENT_STANDARDS.md
│   └── SECURITY_AND_PRIVACY.md
└── .gitignore
```

This is a proposed structure, not a claim that these application files have already been implemented.

## 5. Phased implementation plan

### Phase 1 — Foundation
- Confirm official syllabus and NCERT edition references.
- Create curriculum maps for all three subjects and learner cohorts.
- Define lesson, diagram, question and assessment formats.
- Establish content review and versioning rules.

### Phase 2 — First learning prototype
- Build a responsive static web interface.
- Add sample chapter navigation and a sample lesson.
- Add a small reviewed MCQ set and client-side practice flow.
- Label the prototype clearly: no real accounts and no cloud-saved progress.

### Phase 3 — Academic content expansion
- Build content chapter by chapter.
- Add bilingual/trilingual lesson variants.
- Add topic-wise question banks, tests and explanations.
- Validate answers and calculations before publication.

### Phase 4 — Production readiness decision
Only after explicit approval, select hosting, authentication, database, AI inference, voice/media and backup services. Define data ownership, student consent, security, moderation, cost limits and disaster recovery before collecting student data.

## 6. Quality assurance requirements

Every lesson should include:
- Class/cohort, subject, chapter and topic identifiers.
- Learning objectives and prerequisite knowledge.
- NCERT chapter/section mapping and syllabus status.
- Clear concept explanation and worked examples.
- Diagram/visual instructions with labels and alt text.
- Common misconceptions.
- Practice questions with answer keys and explanations.
- Reviewer, review date and content version.

Every MCQ should be checked for:
- One unambiguous best answer unless explicitly multi-select.
- Correct scientific facts, units, diagrams and calculations.
- Explanation for the correct answer and relevant distractors.
- Difficulty and topic tags.
- Source and review status.

## 7. Risks and controls

| Risk | Control |
|---|---|
| AI-generated factual errors | Academic review and source mapping |
| Outdated syllabus | Version syllabus by exam year |
| Copyright infringement | Use original explanations and permitted references; do not upload pirated scans |
| Student data exposure | Do not store personal data in public repository or plain files |
| False claim of live teaching | Clearly distinguish authored lesson material from deployed live service |
| Unexpected API or hosting costs | Add explicit usage limits and budget approval before integration |
| Overreliance on AI | Retain human academic oversight and escalation process |

## 8. Cost and operational reality

Under the strict ChatGPT + GitHub-only constraint, repository development and content authoring can begin without provisioning a separate application backend. This does not make a student-facing production academy free: reliable hosting, identity, persistent data, AI usage and voice/video delivery generally introduce third-party costs and operational obligations. No cost estimate should be treated as final until usage, provider and student volume are specified.

## 9. Success criteria for the first milestone

- Repository contains approved project architecture and content standards.
- One sample chapter is complete and academically reviewed.
- Sample lesson and MCQ practice work in a local browser.
- No student personal data or secrets are committed.
- All prototype limitations are clearly disclosed.

## 10. Decision

Proceed with a GitHub-managed curriculum and static prototype using ChatGPT for development and content preparation. Do not connect or modify AlloMate, Bio Pro, NEET Smart Board or any existing database. Production features such as accounts, saved progress, always-on AI tutoring and live voice classrooms remain out of scope until the owner approves the required infrastructure.
