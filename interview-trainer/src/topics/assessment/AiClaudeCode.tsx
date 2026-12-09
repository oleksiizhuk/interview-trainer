import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, CodeBlock, L } from "../InterviewBlocks";

// Assessment · AI: «Как ты настраиваешь AI-агента (Claude Code) под проект?»
// Глубже, чем AiInDev.tsx (там — общий процесс работы с AI): здесь механика
// Claude Code — CLAUDE.md, workflow и контекст, hooks, skills, subagents.
// Источник — мои конспекты курсов Anthropic (repo oleksiizhuk/AI).

const NOTES = "https://github.com/oleksiizhuk/AI/tree/main";

export default function AiClaudeCode() {
  return (
    <>
      <InterviewQuestion en="How do you set up an AI agent (Claude Code) for a project: CLAUDE.md, skills, hooks, subagents?">
        Как ты настраиваешь AI-агента (Claude Code) под проект: CLAUDE.md, skills, hooks, subagents?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "I treat the agent setup as part of the repo and split it by
            <b> who enforces the rule</b>. <b>CLAUDE.md</b> is always-on
            context: stack, commands, conventions — short, specific,
            checkable, reviewed in PRs like code. <b>Skills</b> are
            on-demand procedures — a folder with a SKILL.md whose
            <b> description</b> is the only thing in context until a task
            matches it, so I can package every recurring workflow without
            bloating the context. Anything that must happen <b>every time</b>
            — lint after an edit, tests before the turn ends, a ban on
            touching .env or pushing to main — goes into <b>hooks</b>,
            because a hook is code that runs, not a request the model may
            forget. <b>Subagents</b> get their own context window: I use them
            for research and for a cold code review before a PR, where only
            the result matters, not the journey. And the workflow on top is
            <b> explore → plan → code → verify → commit</b>, keeping the
            context clean with /compact and /clear."
          </>
        }
      >
        «Я отношусь к настройке агента как к части репозитория и раскладываю
        правила по тому, <b>кто их обеспечивает</b>. <b>CLAUDE.md</b> —
        always-on контекст: стек, команды, конвенции; коротко, конкретно,
        проверяемо, ревьюится в PR как код. <b>Skills</b> — процедуры по
        требованию: папка с SKILL.md, где в контексте висит только
        <b> description</b>, пока задача с ним не совпадёт, — поэтому можно
        упаковать каждый повторяющийся workflow, не раздувая контекст. Всё, что
        должно происходить <b>каждый раз</b> — lint после правки, тесты перед
        концом хода, запрет трогать .env или пушить в main, — уходит в
        <b> hooks</b>, потому что hook — это код, который выполняется, а не
        просьба, которую модель может забыть. <b>Subagents</b> получают свой
        context window: использую их для research и холодного code review перед
        PR — там, где важен результат, а не путь. А сверху — workflow
        <b> explore → plan → code → verify → commit</b> и чистый контекст через
        /compact и /clear.»
      </ModelAnswer>

      <SectionTitle>Разбор с примерами</SectionTitle>

      {/* ─── 1. CLAUDE.md ─── */}
      <div className="card">
        <h3>
          <L ru="1. CLAUDE.md — постоянная память проекта" en="1. CLAUDE.md — the project's persistent memory" />
        </h3>
        <L
          ru={
            <p>
              CLAUDE.md загружается в <b>каждую</b> сессию целиком. Уровней
              несколько, и они <b>складываются</b>, а не перекрывают друг друга:
              managed policy (от платформенной команды, отключить нельзя) → user
              (<code>~/.claude/CLAUDE.md</code>, твои привычки во всех проектах) →
              project (<code>./CLAUDE.md</code>, в git, общий для команды) → local
              (<code>CLAUDE.local.md</code>, в .gitignore, личные заметки по
              этому репо). Длинный файл режут через импорты <code>@path</code> —
              но импорты <b>не экономят контекст</b>, это только организация.
              Стартовую версию генерирует <code>/init</code>.
            </p>
          }
          en={
            <p>
              CLAUDE.md is loaded in full into <b>every</b> session. There are
              several levels and they <b>stack</b> rather than override each
              other: managed policy (owned by the platform team, can't be
              excluded) → user (<code>~/.claude/CLAUDE.md</code>, your habits in
              every project) → project (<code>./CLAUDE.md</code>, in git, shared
              with the team) → local (<code>CLAUDE.local.md</code>, gitignored,
              your personal notes for this repo). A long file is split with
              <code> @path</code> imports — but imports <b>don't save context</b>,
              they're just organization. <code>/init</code> generates a starter
              version.
            </p>
          }
        />
        <CodeBlock
          ru={`# CLAUDE.md (фрагмент — по мотивам CLAUDE.md этого сайта)
## Project
Vite + React 19 + TypeScript (strict). Тренажёр к собеседованию.

## Commands
- Типы:  npx tsc --noEmit -p .
- Тесты: npm test            # включает guard переводов

## Rules
- Весь контент двуязычный: <L ru en>, <CodeBlock ru en>.
  Контент без EN-версии не считается готовым.
- Никакого any; вместо него — реальные типы или unknown + сужение.
- Именованные импорты без расширения (кроме двух агрегаторов).
- Новая тема страницы → скилл interview-topic (ОБЯЗАТЕЛЬНО).

## Docs
- Формат вопросов квиза: @.claude/skills/quiz-questions/SKILL.md`}
          en={`# CLAUDE.md (excerpt — modeled on this site's CLAUDE.md)
## Project
Vite + React 19 + TypeScript (strict). An interview trainer.

## Commands
- Types: npx tsc --noEmit -p .
- Tests: npm test            # includes the translation guard

## Rules
- All content is bilingual: <L ru en>, <CodeBlock ru en>.
  Content without its EN version is not done.
- No any; use real types or unknown + narrowing instead.
- Extension-less imports (except the two aggregators).
- New topic page → the interview-topic skill (MANDATORY).

## Docs
- Quiz question format: @.claude/skills/quiz-questions/SKILL.md`}
        />
        <CodeBlock
          ru={`КАК ФОРМУЛИРОВАТЬ, ЧТОБЫ ПРАВИЛО РАБОТАЛО
❌ «Следуй best practices для API»      → нельзя проверить
✅ «Новые API-роуты — в src/api/handlers, один на файл»

❌ «Не используй default export»        → а что тогда?
✅ «Используй named exports, не default» → назван заменитель

❌ IMPORTANT / YOU MUST на каждом правиле → если кричит всё, не слышно ничего
✅ акцент — бюджет: 2–3 правила, нарушение которых реально больно

Агент сделал не то → это баг-репорт на CLAUDE.md:
«добавь это правило в CLAUDE.md». Строку, которую не можешь
обосновать, — удаляй.`}
          en={`HOW TO PHRASE RULES SO THEY STICK
❌ "Follow best practices for API routes"  → can't be checked
✅ "Put new API routes in src/api/handlers, one per file"

❌ "Don't use default exports"            → then what?
✅ "Use named exports, not default"       → the replacement is named

❌ IMPORTANT / YOU MUST on every rule      → if everything shouts, nothing is heard
✅ emphasis is a budget: 2–3 rules that really hurt when broken

The agent did the wrong thing → that's a bug report against CLAUDE.md:
"add that rule to CLAUDE.md". A line you can't justify — delete it.`}
        />
      </div>

      {/* ─── 2. Workflow и контекст ─── */}
      <div className="card">
        <h3>
          <L ru="2. Workflow: explore → plan → code → verify → commit" en="2. Workflow: explore → plan → code → verify → commit" />
        </h3>
        <L
          ru={
            <p>
              Главная ошибка — сразу просить код. <b>Plan mode</b> (Shift+Tab)
              даёт агенту только read-only инструменты: он изучает код, задаёт
              уточняющие вопросы и возвращает план, который дешевле поправить,
              чем 400 строк диффа. Второй ресурс — <b>context window</b>: каждый
              прочитанный файл и вывод команды остаются в нём, и на длинной
              сессии агент начинает «забывать» начало и дрейфовать.
            </p>
          }
          en={
            <p>
              The main mistake is asking for code straight away. <b>Plan mode</b>
              (Shift+Tab) gives the agent read-only tools only: it studies the
              code, asks clarifying questions and returns a plan that's cheaper
              to fix than a 400-line diff. The second resource is the
              <b> context window</b>: every file read and command output stays in
              it, and in a long session the agent starts "forgetting" the
              beginning and drifting.
            </p>
          }
        />
        <CodeBlock
          ru={`1. EXPLORE  «изучи, как устроен auth, код не пиши» (или Explore-subagent)
2. PLAN     plan mode → ревьюю план, правлю подход, отвечаю на вопросы
3. CODE     маленькими шагами; агенту — команды проверки (tsc, lint, test)
4. VERIFY   тесты + чтение диффа (git diff), а не summary агента;
            перед PR — review-subagent со свежим контекстом
5. COMMIT   осмысленный коммит; автор и ответственный — я

КОНТЕКСТ
/context              сколько занято и чем (файлы, MCP-инструменты, история)
/compact <фокус>      сжать историю в summary: /compact оставь только API --version
/clear                начать с нуля — новая задача = новая сессия
subagent              тяжёлый поиск уходит в чужой контекст, назад — вывод

ПРАВА (permission modes)
default / accept edits / plan / auto / don't ask / bypass
bypass — только в изолированном контейнере/VM, никогда на рабочей машине`}
          en={`1. EXPLORE  "study how auth works, don't write code" (or the Explore subagent)
2. PLAN     plan mode → review the plan, fix the approach, answer questions
3. CODE     small steps; give the agent check commands (tsc, lint, test)
4. VERIFY   tests + reading the diff (git diff), not the agent's summary;
            before the PR — a review subagent with a fresh context
5. COMMIT   a meaningful commit; I'm the author and the one accountable

CONTEXT
/context              how much is used and by what (files, MCP tools, history)
/compact <focus>      squash history into a summary: /compact keep only the --version API
/clear                start from scratch — a new task = a new session
subagent              heavy searching happens in someone else's context, a conclusion comes back

PERMISSIONS (permission modes)
default / accept edits / plan / auto / don't ask / bypass
bypass — only inside an isolated container/VM, never on your work machine`}
        />
        <p className="hint">
          <L
            ru={<>Голый <code>/compact</code> рискует выкинуть важное — давай ему фокус. А если сессия уже ушла не туда, дешевле <code>/clear</code> и короткий новый бриф, чем чинить дрейф.</>}
            en={<>A bare <code>/compact</code> may drop what matters — give it a focus. And if a session has already gone off course, <code>/clear</code> plus a short new brief is cheaper than fixing the drift.</>}
          />
        </p>
      </div>

      {/* ─── 3. Hooks ─── */}
      <div className="card">
        <h3>
          <L ru="3. Hooks — детерминированные правила" en="3. Hooks — deterministic rules" />
        </h3>
        <L
          ru={
            <p>
              CLAUDE.md и skills — это <b>инструкции</b>: модель их выполняет «почти
              всегда». Hook — <b>код</b>, который harness запускает на событии
              жизненного цикла, и он выполнится всегда. События: <code>SessionStart</code>,
              <code> UserPromptSubmit</code>, <code>PreToolUse</code> (до вызова
              инструмента — единственный, кто может его <b>заблокировать</b>),
              <code> PostToolUse</code> (после успешного вызова — форматирование,
              lint), <code>Stop</code> / <code>SubagentStop</code> (агент хочет
              закончить ход — можно отказать), <code>PreCompact</code>,
              <code> Notification</code>. Hook получает JSON на stdin; exit 0 —
              продолжить, <b>exit 2 — заблокировать</b>, а stderr уходит агенту как
              объяснение, чтобы он скорректировался. Конфиг — в
              <code> .claude/settings.json</code>, коммитится в репо.
            </p>
          }
          en={
            <p>
              CLAUDE.md and skills are <b>instructions</b>: the model follows them
              "almost always". A hook is <b>code</b> the harness runs on a lifecycle
              event, and it runs every time. Events: <code>SessionStart</code>,
              <code> UserPromptSubmit</code>, <code>PreToolUse</code> (before a tool
              call — the only one that can <b>block</b> it), <code>PostToolUse</code>
              (after a successful call — formatting, lint), <code>Stop</code> /
              <code> SubagentStop</code> (the agent wants to end its turn — you can
              refuse), <code>PreCompact</code>, <code>Notification</code>. A hook
              receives JSON on stdin; exit 0 — proceed, <b>exit 2 — block</b>, and
              stderr goes back to the agent as the reason so it can adjust. The
              config lives in <code>.claude/settings.json</code> and is committed
              to the repo.
            </p>
          }
        />
        <CodeBlock
          ru={`// .claude/settings.json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command",
          "command": "\\"$CLAUDE_PROJECT_DIR\\"/.claude/hooks/protect-env.sh" }]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npx eslint --fix . --quiet" }]
      }
    ],
    "Stop": [
      {
        "hooks": [{ "type": "command",
          "command": "npm test --silent || { echo 'Тесты красные — не заканчивай' >&2; exit 2; }" }]
      }
    ]
  }
}`}
          en={`// .claude/settings.json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command",
          "command": "\\"$CLAUDE_PROJECT_DIR\\"/.claude/hooks/protect-env.sh" }]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npx eslint --fix . --quiet" }]
      }
    ],
    "Stop": [
      {
        "hooks": [{ "type": "command",
          "command": "npm test --silent || { echo 'Tests are red — do not stop' >&2; exit 2; }" }]
      }
    ]
  }
}`}
        />
        <CodeBlock
          ru={`#!/usr/bin/env bash
# .claude/hooks/protect-env.sh — запретить правку .env и секретов
file=$(jq -r '.tool_input.file_path // empty')   # JSON приходит на stdin

case "$file" in
  *.env|*.env.*|*/secrets/*)
    echo "Нельзя править $file: секреты меняются вручную" >&2
    exit 2 ;;   # 2 = блок, stderr увидит агент
esac
exit 0         # 0 = пропустить`}
          en={`#!/usr/bin/env bash
# .claude/hooks/protect-env.sh — block edits to .env and secrets
file=$(jq -r '.tool_input.file_path // empty')   # JSON arrives on stdin

case "$file" in
  *.env|*.env.*|*/secrets/*)
    echo "Can't edit $file: secrets are changed by hand" >&2
    exit 2 ;;   # 2 = block, the agent sees stderr
esac
exit 0         # 0 = allow`}
        />
        <p className="hint">
          <L
            ru={<>Правило выбора: <b>если пропуск недопустим — это hook, а не строка в промпте</b>. «Never push to main» в CLAUDE.md — вежливая просьба; PreToolUse на <code>Bash</code> с проверкой <code>git push.*main</code> — реальный запрет. Hooks выполняются с твоими правами, поэтому чужие hooks (в т.ч. из плагинов) читай до установки.</>}
            en={<>The rule of thumb: <b>if skipping it is unacceptable, it's a hook, not a line in a prompt</b>. "Never push to main" in CLAUDE.md is a polite request; a PreToolUse hook on <code>Bash</code> checking for <code>git push.*main</code> is a real ban. Hooks run with your privileges, so read other people's hooks (including from plugins) before installing them.</>}
          />
        </p>
      </div>

      {/* ─── 4. Skills ─── */}
      <div className="card">
        <h3>
          <L ru="4. Skills — процедуры по требованию" en="4. Skills — on-demand procedures" />
        </h3>
        <L
          ru={
            <p>
              Skill — это <b>папка</b> с файлом <code>SKILL.md</code>: frontmatter
              (<code>name</code>, <code>description</code>, опционально
              <code> allowed-tools</code>, <code>model</code>) + инструкции. На
              старте агент грузит <b>только name и description</b> всех skills;
              когда запрос семантически совпадает с description, подгружается
              полный SKILL.md. Это <b>progressive disclosure</b>: SKILL.md держат
              коротким (до ~500 строк), подробности — в соседних
              <code> reference.md</code>, которые читаются только при нужде, а
              скрипты из папки <b>выполняются</b>, не попадая в контекст (токены
              тратит только их вывод). Где лежат: <code>.claude/skills/</code> в
              репо (вся команда получает через git), <code>~/.claude/skills/</code>
              (личные), плагины, enterprise (высший приоритет при конфликте
              имён).
            </p>
          }
          en={
            <p>
              A skill is a <b>folder</b> with a <code>SKILL.md</code> file:
              frontmatter (<code>name</code>, <code>description</code>, optionally
              <code> allowed-tools</code>, <code>model</code>) + instructions. At
              startup the agent loads <b>only the name and description</b> of every
              skill; when a request semantically matches a description, the full
              SKILL.md is loaded. That's <b>progressive disclosure</b>: keep SKILL.md
              short (under ~500 lines), put the details in sibling
              <code> reference.md</code> files read only when needed, and scripts
              in the folder are <b>executed</b> without entering the context (only
              their output costs tokens). Where they live: <code>.claude/skills/</code>
              in the repo (the whole team gets them via git),
              <code> ~/.claude/skills/</code> (personal), plugins, enterprise
              (highest priority on a name clash).
            </p>
          }
        />
        <CodeBlock
          ru={`.claude/skills/verify-change/
├── SKILL.md          ← name + description + процедура
├── reference.md      ← детали; читается, только если нужно
└── check.sh          ← выполняется, содержимое в контекст не грузится

# SKILL.md
---
name: verify-change
description: Проверяет изменения после рефакторинга или фичи —
  tsc, тесты, чтение диффа. Use when the user says "проверь",
  "verify", "готово?", or after finishing a multi-file change.
allowed-tools: Bash, Read, Grep
---
1. Запусти ./check.sh (tsc + lint + test) и приложи вывод.
2. Прочитай git diff: нет ли ослабленных тестов (skip, удалённые expect).
3. Ответь PASS/FAIL с доказательствами. Подробности — в reference.md.`}
          en={`.claude/skills/verify-change/
├── SKILL.md          ← name + description + the procedure
├── reference.md      ← details; read only when needed
└── check.sh          ← executed, its contents never enter the context

# SKILL.md
---
name: verify-change
description: Verifies changes after a refactor or a feature —
  tsc, tests, reading the diff. Use when the user says "check it",
  "verify", "is it done?", or after finishing a multi-file change.
allowed-tools: Bash, Read, Grep
---
1. Run ./check.sh (tsc + lint + test) and attach the output.
2. Read git diff: were any tests weakened (skip, deleted expects)?
3. Answer PASS/FAIL with evidence. Details are in reference.md.`}
        />
        <CodeBlock
          ru={`КУДА ПОЛОЖИТЬ ПРАВИЛО
CLAUDE.md      нужно ВСЕГДА        «strict TS», «не трогай ios/»
Skill          нужно ИНОГДА        чек-лист ревью, формат PR, «как добавить экран»
Slash command  вызываю САМ явно    /commit-push-pr
Hook           нельзя ПРОПУСТИТЬ   lint после правки, блок .env, тесты на Stop
Subagent       нужен ДРУГОЙ        изолированный контекст, свои tools/промпт
               контекст
MCP            нужны ВНЕШНИЕ       Jira/Linear, Figma, docs, БД
               данные

Skill не срабатывает → почти всегда виновата description:
добавь фразы, которыми ты реально формулируешь запрос.`}
          en={`WHERE A RULE BELONGS
CLAUDE.md      needed ALWAYS        "strict TS", "don't touch ios/"
Skill          needed SOMETIMES     review checklist, PR format, "how to add a screen"
Slash command  I call it EXPLICITLY /commit-push-pr
Hook           must NOT be SKIPPED  lint after edits, block .env, tests on Stop
Subagent       needs a SEPARATE     isolated context, its own tools/prompt
               context
MCP            needs EXTERNAL       Jira/Linear, Figma, docs, a database
               data

A skill doesn't fire → it's almost always the description:
add the phrases you actually use when asking.`}
        />
        <p className="hint">
          <L
            ru={<>Живой пример — этот сайт: в <code>.claude/skills/</code> лежат <code>interview-topic</code>, <code>quiz-questions</code>, <code>livecoding-task</code>, <code>git-workflow</code>… CLAUDE.md только говорит «вызывай skill перед задачей», а сам формат страницы живёт в skill и не занимает контекст, когда я правлю, например, английский раздел.</>}
            en={<>A live example is this site: <code>.claude/skills/</code> holds <code>interview-topic</code>, <code>quiz-questions</code>, <code>livecoding-task</code>, <code>git-workflow</code>… CLAUDE.md only says "invoke the skill before the task", while the page format itself lives in the skill and takes no context when I'm, say, editing the English section.</>}
          />
        </p>
      </div>

      {/* ─── 5. Subagents ─── */}
      <div className="card">
        <h3>
          <L ru="5. Subagents — отдельный контекст за отдельную цену" en="5. Subagents — a separate context at a separate cost" />
        </h3>
        <L
          ru={
            <p>
              Subagent — экземпляр агента со <b>своим context window</b>. Он
              получает два входа: <b>system prompt</b> из своего файла и
              <b> task</b>, который пишет главный агент. Всё промежуточное
              (десятки прочитанных файлов) остаётся у него, назад приходит только
              summary. Встроенные: General-purpose, Explore (быстрый поиск),
              Plan (research в plan mode). Свои — markdown с YAML frontmatter в
              <code> .claude/agents/</code> (или <code>~/.claude/agents/</code>),
              удобнее всего создавать через <code>/agents</code>. Важно: subagent
              <b> не видит твои skills</b> — их надо явно перечислить в
              <code> skills:</code>, и тогда они грузятся целиком на старте.
            </p>
          }
          en={
            <p>
              A subagent is an agent instance with <b>its own context window</b>.
              It gets two inputs: the <b>system prompt</b> from its file and the
              <b> task</b> the main agent writes. Everything intermediate (dozens of
              files read) stays with it; only a summary comes back. Built-in ones:
              General-purpose, Explore (fast search), Plan (research in plan
              mode). Custom ones are markdown with YAML frontmatter in
              <code> .claude/agents/</code> (or <code>~/.claude/agents/</code>),
              easiest to create via <code>/agents</code>. Important: a subagent
              <b> doesn't see your skills</b> — you must list them explicitly in
              <code> skills:</code>, and then they load in full at startup.
            </p>
          }
        />
        <CodeBlock
          ru={`# .claude/agents/code-reviewer.md
---
name: code-reviewer
description: Use proactively after a feature is finished and before a PR.
  You MUST pass the exact list of changed files to review.
tools: Bash, Glob, Grep, Read        # без Edit/Write — ревьюер не правит
model: sonnet
skills: quiz-questions               # skills не наследуются — только явно
---
Ты ревьюишь код, который написал КТО-ТО ДРУГОЙ. Запусти git diff,
прочитай изменённые файлы, проверь по правилам из CLAUDE.md.

Формат ответа (заполнил все пункты — закончил):
1. Summary
2. Critical issues (баги, безопасность, потеря данных)
3. Major issues
4. Minor issues
5. Verdict: ready to merge / needs changes
6. Obstacles: что мешало (флаги команд, окружение, обходные пути)`}
          en={`# .claude/agents/code-reviewer.md
---
name: code-reviewer
description: Use proactively after a feature is finished and before a PR.
  You MUST pass the exact list of changed files to review.
tools: Bash, Glob, Grep, Read        # no Edit/Write — a reviewer doesn't edit
model: sonnet
skills: quiz-questions               # skills aren't inherited — list them explicitly
---
You are reviewing code written by SOMEONE ELSE. Run git diff,
read the changed files, check them against the rules in CLAUDE.md.

Output format (once every section is filled in — you're done):
1. Summary
2. Critical issues (bugs, security, data loss)
3. Major issues
4. Minor issues
5. Verdict: ready to merge / needs changes
6. Obstacles: what got in the way (command flags, environment, workarounds)`}
        />
        <CodeBlock
          ru={`ГЛАВНЫЙ ВОПРОС: важна ли промежуточная работа?
  нет  → subagent (нужен только вывод)
  да   → главный поток (надо видеть и реагировать по ходу)

✅ ХОРОШО                               ❌ ПЛОХО
research: «где валидируется JWT?»        «ты эксперт по Python» — модель и так
холодное code review перед PR              это знает, пользы ноль
нужен свой system prompt/tools            цепочка reproduce → debug → fix:
  (копирайтинг, дизайн-система)            каждый шаг зависит от предыдущего,
                                           контекст теряется на передаче
                                         test-runner: «тесты упали» вместо
                                           полного вывода, который нужен

ЦЕНА: ты не видишь его работу, вывод сжат в summary, а
параллельные subagents сжигают токены пачкой.`}
          en={`THE KEY QUESTION: does the intermediate work matter?
  no   → subagent (you only need the conclusion)
  yes  → main thread (you need to see it and react as it goes)

✅ GOOD                                  ❌ BAD
research: "where is the JWT validated?"  "you are a Python expert" — the model
a cold code review before a PR             already knows that, zero value
needs its own system prompt/tools        a reproduce → debug → fix chain:
  (copywriting, a design system)           each step depends on the last,
                                           context is lost in the handoff
                                         test runner: "tests failed" instead
                                           of the full output you need

THE COST: you don't see its work, its findings are squeezed into a
summary, and parallel subagents burn tokens in a burst.`}
        />
        <p className="hint">
          <L
            ru={<>Два улучшения, которые дают больше всего: <b>формат вывода</b> в system prompt (агент понимает, когда закончил, и не бродит бесконечно) и секция <b>Obstacles</b> (обходные пути не приходится открывать заново). Description управляет не только тем, <i>когда</i> вызвать subagent, но и тем, <i>какой task</i> напишет главный агент.</>}
            en={<>The two highest-value improvements: an <b>output format</b> in the system prompt (the agent knows when it's done and doesn't wander forever) and an <b>Obstacles</b> section (workarounds don't have to be rediscovered). The description controls not only <i>when</i> the subagent is called but also <i>what task</i> the main agent writes for it.</>}
          />
        </p>
      </div>

      <Gotchas
        items={[
          {
            title: "«Записал в CLAUDE.md „никогда не пушь в main“ — значит, защищено?»",
            code: `# CLAUDE.md: "NEVER push to main"     → просьба, выполняется «почти всегда»
# PreToolUse hook на Bash: grep 'git push.*main' → exit 2  → реальный запрет`,
            text: "Проверяют, понимаешь ли ты разницу между инструкцией и enforcement. Жёсткие правила — в hooks (и в branch protection на сервере), мягкие конвенции — в CLAUDE.md.",
            en: {
              title: "\"I wrote 'never push to main' in CLAUDE.md — so it's protected?\"",
              code: `# CLAUDE.md: "NEVER push to main"     → a request, followed "almost always"
# PreToolUse hook on Bash: grep 'git push.*main' → exit 2  → a real ban`,
              text: "Tests whether you understand instruction vs enforcement. Hard rules go into hooks (and branch protection on the server); soft conventions go into CLAUDE.md.",
            },
          },
          {
            title: "«Положу все процедуры в CLAUDE.md, так надёжнее»",
            code: `// CLAUDE.md на 2000 строк → грузится в КАЖДУЮ сессию,
// важные правила тонут в шуме, контекст занят до начала работы
// ✅ always-on — в CLAUDE.md, процедуры — в skills (в контексте только description)`,
            text: "Проверяют понимание стоимости контекста. CLAUDE.md — только то, что нужно всегда; @-импорты не помогают — они тоже грузятся целиком.",
            en: {
              title: "\"I'll put every procedure into CLAUDE.md, it's more reliable\"",
              code: `// a 2000-line CLAUDE.md → loaded into EVERY session,
// key rules drown in noise, context is used up before work starts
// ✅ always-on → CLAUDE.md, procedures → skills (only the description is in context)`,
              text: "Tests whether you understand context cost. CLAUDE.md holds only what's always needed; @imports don't help — they're loaded in full too.",
            },
          },
          {
            title: "«Свой subagent автоматически пользуется skills проекта?»",
            code: `# ❌ нет: subagent стартует с чистым контекстом
# ✅ skills: verify-change, quiz-questions   ← в frontmatter агента
#    (и грузятся целиком на старте, а не по требованию)`,
            text: "Ловушка из курса: skills не наследуются. Встроенные агенты (Explore, Plan) skills не видят вовсе; кастомным — перечисляешь явно.",
            en: {
              title: "\"Does my custom subagent use the project's skills automatically?\"",
              code: `# ❌ no: a subagent starts with a clean context
# ✅ skills: verify-change, quiz-questions   ← in the agent's frontmatter
#    (and they load in full at startup, not on demand)`,
              text: "A trap from the course: skills aren't inherited. Built-in agents (Explore, Plan) don't see skills at all; for custom ones you list them explicitly.",
            },
          },
          {
            title: "«Разобью починку бага на 3 subagent'а: reproduce → debug → fix»",
            code: `// каждый шаг зависит от находок предыдущего →
// детали теряются при сжатии в summary, fix-агент чинит вслепую
// ✅ зависимая цепочка — в главном потоке; subagent — для независимого research/review`,
            text: "Проверяют, знаешь ли ты цену subagent'ов, а не только плюсы. Правило: важна промежуточная работа — главный поток; нужен только вывод — subagent.",
            en: {
              title: "\"I'll split a bug fix across 3 subagents: reproduce → debug → fix\"",
              code: `// each step depends on what the previous one found →
// details are lost when squeezed into a summary, the fix agent works blind
// ✅ a dependent chain stays in the main thread; subagents for independent research/review`,
              text: "Tests whether you know the cost of subagents, not just the upsides. Rule: if the intermediate work matters — main thread; if only the conclusion — subagent.",
            },
          },
          {
            title: "«Агент написал „все тесты зелёные“ — мержим?»",
            code: `// summary ≠ доказательство: агент мог не запустить тесты
// или ослабить их (it.skip, удалённый expect)
// ✅ Stop-hook гоняет тесты и не даёт закончить ход на красном
// ✅ читаю git diff сам + холодное ревью subagent'ом`,
            text: "Проверяют зрелость при автономных запусках: тесты — гейт в hook, а не обещание в тексте; начинать с диффа, а не с summary.",
            en: {
              title: "\"The agent said 'all tests are green' — merge?\"",
              code: `// a summary ≠ proof: the agent may not have run the tests
// or may have weakened them (it.skip, a deleted expect)
// ✅ a Stop hook runs the tests and won't let the turn end on red
// ✅ I read git diff myself + a cold review by a subagent`,
              text: "Tests maturity with autonomous runs: tests are a gate in a hook, not a promise in text; start from the diff, not the summary.",
            },
          },
        ]}
      />

      <div className="redflag">
        <b>
          <L
            ru="⚠️ Red flag: «Я просто пишу промпт и включаю bypass permissions, чтобы не отвлекал»."
            en={`⚠️ Red flag: "I just write a prompt and turn on bypass permissions so it doesn't bother me."`}
          />
        </b>
        <br />
        <L
          ru="Почему: это агент с правами на всё и без ограничителей — один неверный шаг, и удалены файлы или утёк секрет. Правильная формулировка: «Даю агенту ровно нужные права: plan mode для исследования, accept edits или auto для итераций, bypass — только в изолированном контейнере. Жёсткие запреты — в hooks, проверка — тестами и чтением диффа»."
          en={`Why: that's an agent with every permission and no guardrails — one wrong step and files are deleted or a secret leaks. The right phrasing: "I give the agent exactly the permissions it needs: plan mode for research, accept edits or auto for iteration, bypass only inside an isolated container. Hard bans live in hooks; verification is tests and reading the diff."`}
        />
      </div>

      <p className="read-more">
        📚 <L ru="Мои заметки по курсам:" en="My course notes:" />{" "}
        <a href={`${NOTES}/Claude_Code_101`} target="_blank" rel="noopener noreferrer">
          Claude Code 101
        </a>
        {" · "}
        <a href={`${NOTES}/Claude_Code_in_Action`} target="_blank" rel="noopener noreferrer">
          Claude Code in Action
        </a>
        {" · "}
        <a href={`${NOTES}/Introduction_to_agent_skills`} target="_blank" rel="noopener noreferrer">
          Introduction to agent skills
        </a>
        {" · "}
        <a href={`${NOTES}/Introduction_to_subagents`} target="_blank" rel="noopener noreferrer">
          Introduction to subagents
        </a>
      </p>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="CLAUDE.md — что нужно всегда, skills — что нужно иногда, hooks — что нельзя пропустить, subagents — что требует отдельного контекста; сверху — explore → plan → code → verify → commit и чистый контекст."
          en="CLAUDE.md for what's always needed, skills for what's sometimes needed, hooks for what must never be skipped, subagents for what needs its own context; on top — explore → plan → code → verify → commit and a clean context."
        />
      </div>
    </>
  );
}
