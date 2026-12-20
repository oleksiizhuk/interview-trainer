# Interview prep (React/JS)

The user is preparing for an interview following the checklist in
`~/Downloads/temp.xlsx` (sections: JS Core, React, Redux, Native, GraphQL,
TypeScript, Live coding).
**Communicate in Russian**; technical terms in English. Docs, skills and
commit bodies may be in either language (commit subjects — in Russian, see
the git-workflow skill).

## Structure

- `interview-trainer/` — the Vite + React + **TypeScript (strict)** "interview
  trainer": topic pages with
  live demos, a quiz (10/20/50 questions, bank in `src/quiz/sections/*.ts`),
  live coding (`src/livecoding/`: in-browser editor, code runs via
  new Function; rules in the livecoding-task skill), the code review trainer
  (`src/codereview/`; rules in the codereview-exercise skill), and
  why-did-you-render. The "i18n / i18next" page uses REAL
  i18next (a separate createInstance just for the demo — the trainer's
  global RU/EN toggle stays hand-rolled `<L>`, a deliberate trade-off).
  The "English" section (`src/english/`): a vocabulary trainer for the user's
  English course — `units.ts` holds sections of word cards + an original
  story with `[[key]]` markers; modes: text, cards, spaced review, gaps,
  grammar (`grammar.ts`: C1 constructions from the unit text, keyed by unit
  id — quote with `**highlight**`, rule, pattern, examples, trap, task with
  a hidden answer; ru + en fields on every point). The ENG tab always renders
  the English UI (the RU/EN toggle lives in the RN and ASSESS tabs).
  New word lists → the english-words skill; guard: `english.test.tsx`.
  The ASSESS tab (`src/topics/assessment/`): senior-assessment prep for a
  panel of 3 interviewers — how to pass it (HowToPass), the assessment test
  (Quiz limited to assessment sections + oral mock panel with a timer,
  open questions in `mockQuestions.ts`), My stories (STAR builder,
  localStorage), Soft skills, AI, Senior RN pages. Quiz banks: `soft.ts`,
  `ai.ts`, `senior-arch.ts`, `senior-ops.ts` (prefixes `Soft`, `AI`,
  `Senior`). Sections pick their tab via `mode` in SECTIONS.
  The Claude AI section (`mode: "claude"`): Claude certification — the CCDV-F
  mock exam (`src/topics/assessment/ccdvf/`, topic id `as-ccdvf` is linked
  from outside — never rename; logic in `exam.ts`, questions English-only, ≥70
  offline covering the domain weights); guard: `ccdvf.test.ts`. Plus the
  Claude API / Claude Code / MCP pages built from the user's course notes,
  repo github.com/oleksiizhuk/AI — link back to its folders. Mini lectures
  (`src/topics/claude/`): one data file per exam domain in `data/*.ts`
  (contract in `types.ts`), rendered by `LecturePage.tsx` with an animated
  pixel map (`PixelMap.tsx`; sprites come from the mail-hub project). Keep
  them short; guard: `claude-lectures.test.tsx` (map geometry, text limits).
- `interview-trainer/exercises/` — standalone JS Core scripts from earlier study
  rounds, run with `node exercises/<dir>/<file>.ts`. Deliberately CommonJS
  (own package.json) and outside the app's tsc — `this` puzzles need sloppy
  mode.

- The PATH tab (`src/learnpath/`): a shared Learn Path for the user and a
  friend — tracks RN / Health / Career (`data/*.ts`, contract in
  `types.ts`; step/habit ids are server progress keys — never rename),
  task checklists + a habit week grid. The RN track is project-driven,
  bare RN CLI (no Expo): one shop app built feature by feature, each step's
  `questions` close the senior-assessment topics where the feature raises
  them (answer first, then reveal; "got it" ticks count in progress). Progress lives on the NEST backend
  (`../NEST`, module `learn-path`: name+password register, optional
  `LEARN_PATH_INVITE`); the app reads `VITE_LEARN_PATH_API` (default: the
  NEST Vercel URL), polls the board every 20 s. Guards:
  `learnpath-data.test.ts`, `learnpath.test.ts`.

- Profiles + quiz stats (`src/account/`, a name in localStorage, no
  password); "📚 Read more" links (`src/quiz/readMore.ts`, official docs only).
- Glossary (`src/glossary/`): new term = one entry in `glossary.ts`, aliases
  unambiguous (guard: `glossary.test.ts`); `data-no-terms` opts a subtree
  out. Never add `terms.ts` next to `Terms.tsx` (case-insensitive FS).

- AI chat (`src/ai/AiChat.tsx`, floating "🤖" button on every tab): Claude
  (`@anthropic-ai/sdk`, streaming) with the current page title and the
  selected text as context. Key handling: in `npm run dev` the key comes from
  `interview-trainer/.env` (`ANTHROPIC_API_KEY`, gitignored; template
  `.env.example`) and is injected by the Vite dev proxy `/api/anthropic` —
  never a `VITE_` var, never in the bundle. On GitHub Pages there is no server,
  so the user enters their own key in the chat (stored in localStorage only).

## Deployment

Push to `main` = production deploy to GitHub Pages
(https://oleksiizhuk.github.io/interview-trainer/) via `.github/workflows/deploy.yml`.
Details and git rules — in the git-workflow skill.

## Skills (MANDATORY to use)

Invoke the matching project skill BEFORE the task, every time: `interview-topic`
(any topic page in `src/topics/`), `quiz-questions`, `livecoding-task`,
`codereview-exercise`, `english-words` (the user pastes course words),
`git-workflow` (any commit, push or deploy-affecting change).

## Project rules

- Register new topics in `interview-trainer/src/App.tsx` (SECTIONS), section
  order: JS Core → React → Redux → ... → Тренировка → Разное. The sidebar has
  five top buttons with full names (Собес = `rn`, Английский = `eng`, Learn
  Path = `path`, Ассессмент = `assess`, Claude AI = `claude`; a section's button is its `mode`
  field; never short codes like ENG — they read as a language switch) and section headers
  are accordions (the current topic's section opens automatically).
- Add 2–3 questions for every new topic to `src/quiz/questions.ts`
  ({ t, q, o[4], a, e }), keeping the topic order in the bank.
- Always show example code ON the page (`pre.code`) — the user reads from
  the site.
- ALL content is BILINGUAL (the RU/EN toggle switches everything): pages —
  via `<L ru en>` / `<CodeBlock ru en>` / the en props of Demo/Gotchas (see
  the interview-topic skill); quiz — an `en` field on every question (en.o
  order = o!); live coding and code review — en fields on tasks/exercises.
  New content without its EN version is not considered done. Guard:
  `src/__tests__/translations.test.ts` + `npm test` after any change.
- TypeScript rules: strict mode, real types — no `any` (except the `UserFn`
  alias for user-written live-coding functions), no `@ts-ignore` /
  `@ts-expect-error`, no `as unknown as`. Imports are extension-less,
  except the two aggregators (`quiz/questions.ts`, `codereview/exercises.ts`)
  which keep `.ts` so the skills' Node check scripts can load them.
- No `eval` in demos — only `new Function("...")()`.
- StrictMode in `main.tsx` is intentionally off (lifecycle demos).
- Learning format: the user predicts the answer first, then checks it with
  a breakdown of mistakes.
