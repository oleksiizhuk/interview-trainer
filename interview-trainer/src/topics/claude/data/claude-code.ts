import type { Lecture } from "../types";

const lecture: Lecture = {
  domain: "claude-code",
  emoji: "⌨️",
  idea: {
    ru: "Инструкции (`CLAUDE.md`, skills) **подсказывают** модели, что делать. Права (permissions) и hooks (ваши скрипты-проверки) **решают** за неё. Если правило нельзя нарушать, ему место в настройках, а не в тексте.",
    en: "Instructions (`CLAUDE.md`, skills) **advise** the model. Permissions and hooks (your own check scripts) **decide** for it. If a rule must never be broken, it belongs in the configuration, not in prose.",
  },
  map: {
    nodes: [
      { id: "dev", x: 110, y: 90, icon: "user", name: { ru: "Разработчик", en: "Developer" }, text: { ru: "Ставит задачу и отвечает на запросы разрешений. Личные настройки держит в `.claude/settings.local.json`.", en: "Sets the task and answers permission prompts. Keeps personal settings in `.claude/settings.local.json`." } },
      { id: "ci", x: 110, y: 250, icon: "clock", name: { ru: "CI", en: "CI" }, text: { ru: "Запускает `claude -p` без человека. Ответить на запрос разрешения здесь некому.", en: "Runs `claude -p` with no human around. Nobody is there to answer a permission prompt." } },
      { id: "repo", x: 110, y: 420, icon: "archive", name: { ru: "Репозиторий", en: "Repository" }, text: { ru: "Общее для команды лежит в git: `CLAUDE.md`, `.claude/settings.json`, `.claude/skills/`, `.claude/agents/`, `.mcp.json`.", en: "What the team shares lives in git: `CLAUDE.md`, `.claude/settings.json`, `.claude/skills/`, `.claude/agents/`, `.mcp.json`." } },
      { id: "cc", x: 420, y: 220, icon: "claude", name: { ru: "Claude Code", en: "Claude Code" }, text: { ru: "Главная сессия: читает инструкции, планирует и просит вызвать tools.", en: "The main session: reads the instructions, plans, and asks for tool calls." } },
      { id: "guard", x: 680, y: 80, icon: "guard", name: { ru: "Охрана", en: "Guard" }, text: { ru: "Проверка до вызова tool: права и hooks. Сначала срабатывает PreToolUse hook, затем правила: **deny → ask → allow**. Это выполняет программа, а не модель.", en: "The check before a tool call: permission rules and hooks. The PreToolUse hook runs first, then the rules: **deny → ask → allow**. The program does this, not the model." } },
      { id: "files", x: 905, y: 260, icon: "database", name: { ru: "Файлы", en: "Files" }, text: { ru: "Здесь действие становится реальным: файл изменён, команда выполнена.", en: "This is where an action becomes real: a file is changed, a command has run." } },
      { id: "sub", x: 420, y: 430, icon: "robot", name: { ru: "Subagent", en: "Subagent" }, text: { ru: "Работает в своём контексте, со своим prompt и списком tools. В главную сессию возвращает только итог.", en: "Works in its own context with its own prompt and tool list. Only the result returns to the main session." } },
      { id: "mcp", x: 780, y: 430, icon: "tower", name: { ru: "MCP-сервер", en: "MCP server" }, text: { ru: "Подключает Claude Code к внешнему сервису, например к трекеру задач. Адрес у команды общий, token у каждого свой.", en: "Connects Claude Code to an external service, such as an issue tracker. The team shares the address; everyone has their own token." } },
    ],
    roads: [
      { from: "dev", to: "cc" },
      { from: "ci", to: "cc" },
      { from: "repo", to: "cc" },
      { from: "cc", to: "guard" },
      { from: "guard", to: "files" },
      { from: "cc", to: "files" },
      { from: "cc", to: "sub" },
      { from: "cc", to: "mcp" },
    ],
    scenes: [
      {
        id: "session",
        name: { ru: "Обычная задача", en: "An ordinary task" },
        steps: [
          { from: "repo", to: "cc", cargo: { ru: "CLAUDE.md", en: "CLAUDE.md" }, text: { ru: "На старте сессии загружается `CLAUDE.md`. От skills — инструкций для отдельных задач — пока видно только `description`.", en: "`CLAUDE.md` loads at session start. Of the skills, which are instructions for specific tasks, only the `description` is visible so far." } },
          { from: "dev", to: "cc", cargo: { ru: "задача", en: "task" }, text: { ru: "«Добавь endpoint `/orders` по нашим правилам API».", en: "“Add an `/orders` endpoint following our API rules.”" } },
          { from: "repo", to: "cc", cargo: { ru: "SKILL.md", en: "SKILL.md" }, text: { ru: "Описание skill подошло к задаче, и только теперь загружается его полный текст.", en: "The skill description matches the task, and only now does its full text load." } },
          { from: "cc", to: "sub", cargo: { ru: "найди примеры", en: "find examples" }, text: { ru: "Поиск по десяткам файлов уходит в subagent, чтобы не засорять главный контекст.", en: "A search across dozens of files goes to a subagent to keep the main context clean." } },
          { from: "sub", to: "cc", cargo: { ru: "итог: 3 файла", en: "result: 3 files" }, text: { ru: "Назад приходит короткий итог, а не содержимое всех файлов.", en: "A short result comes back, not the contents of every file." } },
          { from: "cc", to: "guard", cargo: { ru: "Edit orders.ts", en: "Edit orders.ts" }, text: { ru: "Перед правкой Claude Code проверяет hooks и правила.", en: "Before the edit, Claude Code checks the hooks and rules." } },
          { from: "guard", to: "files", cargo: { ru: "можно", en: "OK" }, text: { ru: "Запретов нет, правка разрешена, и файл меняется.", en: "Nothing forbids it, the edit is allowed, and the file changes." } },
        ],
      },
      {
        id: "block",
        name: { ru: "Правило нарушено", en: "A broken rule" },
        steps: [
          { from: "repo", to: "cc", cargo: { ru: "«не трогай»", en: "“do not touch”" }, text: { ru: "В `CLAUDE.md` написано: не менять файлы в `migrations/`. Это просьба.", en: "`CLAUDE.md` says not to change files in `migrations/`. That is a request." } },
          { from: "cc", to: "files", cargo: { ru: "Edit 001.sql", en: "Edit 001.sql" }, text: { ru: "Обычно модель слушается, но не всегда. Запрета в настройках нет, и правка проходит.", en: "The model usually complies, but not always. No setting forbids the edit, so it goes through." } },
          { from: "files", to: "cc", cargo: { ru: "PostToolUse", en: "PostToolUse" }, text: { ru: "PostToolUse hook заметил проблему, но файл **уже изменён**.", en: "A PostToolUse hook notices the problem, but the file has **already changed**." } },
          { from: "cc", to: "guard", cargo: { ru: "Edit 001.sql", en: "Edit 001.sql" }, text: { ru: "Команда добавила PreToolUse hook. Та же попытка теперь сначала попадает на проверку.", en: "The team adds a PreToolUse hook. The same attempt now has to pass the check first." } },
          { from: "guard", to: "cc", cargo: { ru: "exit 2", en: "exit 2" }, text: { ru: "Hook завершился с кодом 2: вызов отменён, а модель видит причину из stderr.", en: "The hook exits with code 2: the call is cancelled, and the model sees the reason from stderr." } },
          { from: "cc", to: "dev", cargo: { ru: "новая миграция", en: "a new migration" }, text: { ru: "Claude понял причину и предлагает создать новый файл миграции.", en: "Claude understands the reason and suggests creating a new migration file." } },
        ],
      },
      {
        id: "mcp",
        name: { ru: "Общий MCP", en: "Shared MCP" },
        steps: [
          { from: "repo", to: "cc", cargo: { ru: ".mcp.json", en: ".mcp.json" }, text: { ru: "Адрес сервера берётся из git. Вместо token там ссылка `${TRACKER_TOKEN}`.", en: "The server address comes from git. In place of a token there is a `${TRACKER_TOKEN}` reference." } },
          { from: "cc", to: "mcp", cargo: { ru: "token не задан", en: "token not set" }, text: { ru: "У нового разработчика нет этой переменной, и вместо token уходит текст `${TRACKER_TOKEN}`.", en: "A new developer has not set the variable, so the literal text `${TRACKER_TOKEN}` is sent." } },
          { from: "mcp", to: "cc", cargo: { ru: "401", en: "401" }, text: { ru: "Сервер отказал. `claude mcp list` подскажет, какой переменной не хватает.", en: "The server refuses. `claude mcp list` names the missing variable." } },
          { from: "dev", to: "cc", cargo: { ru: "свой token", en: "own token" }, text: { ru: "Разработчик задаёт переменную у себя и перезапускает Claude Code. В git token не попадает.", en: "The developer sets the variable locally and restarts Claude Code. The token never reaches git." } },
          { from: "cc", to: "mcp", cargo: { ru: "запрос с token", en: "request + token" }, text: { ru: "Теперь подставляется настоящее значение.", en: "Now the real value is substituted." } },
          { from: "mcp", to: "cc", cargo: { ru: "список tools", en: "tool list" }, text: { ru: "Сервер подключён. У всей команды одна конфигурация.", en: "The server is connected. The whole team has one configuration." } },
        ],
      },
      {
        id: "ci",
        name: { ru: "CI без человека", en: "CI with no human" },
        steps: [
          { from: "ci", to: "cc", cargo: { ru: "claude -p + diff", en: "claude -p + diff" }, text: { ru: "Флаг `-p` запускает Claude Code без интерфейса. Diff приходит через stdin.", en: "The `-p` flag runs Claude Code without the interactive UI. The diff arrives on stdin." } },
          { from: "cc", to: "guard", cargo: { ru: "npm publish", en: "npm publish" }, text: { ru: "Модель решила выполнить команду, которую никто не разрешал.", en: "The model decides to run a command that nobody allowed." } },
          { from: "guard", to: "cc", cargo: { ru: "отказ", en: "denied" }, text: { ru: "Режим `dontAsk` отклоняет всё, о чём пришлось бы спросить человека.", en: "`dontAsk` mode denies anything that would have needed a prompt." } },
          { from: "cc", to: "files", cargo: { ru: "Read", en: "Read" }, text: { ru: "Читать файлы проекта можно без разрешения, поэтому review продолжается.", en: "Reading project files needs no approval, so the review goes on." } },
          { from: "files", to: "cc", cargo: { ru: "код", en: "code" }, text: { ru: "Claude сверяет diff с кодом вокруг него.", en: "Claude checks the diff against the code around it." } },
          { from: "cc", to: "ci", cargo: { ru: "JSON по схеме", en: "JSON by schema" }, text: { ru: "Скрипт читает поле `structured_output`, а не ищет слова в тексте.", en: "The script reads the `structured_output` field instead of searching the text for words." } },
        ],
      },
    ],
  },
  sections: [
    {
      title: { ru: "Что куда положить", en: "What goes where" },
      points: [
        { ru: "**CLAUDE.md** — то, что нужно в каждой сессии: команды, структура, стиль. До 200 строк: длинный файл модель соблюдает хуже.", en: "**CLAUDE.md** holds what every session needs: commands, structure, style. Stay under 200 lines: a longer file is followed less reliably." },
        { ru: "**Skill** — процедура с инструкциями, справочными файлами и скриптами. Полный текст загружается, только когда он нужен.", en: "A **skill** is a procedure with instructions, reference files and scripts. Its full text loads only when needed." },
        { ru: "**Subagent** — отдельный контекст для шумной работы: поиск, логи, review. Обратно приходит только итог.", en: "A **subagent** is a separate context for noisy work: search, logs, review. Only the result comes back." },
        { ru: "**Hook** — ваш код, который запускается на событии всегда, а не когда модель о нём вспомнит.", en: "A **hook** is your code that runs on an event every time, not when the model remembers it." },
      ],
    },
    {
      title: { ru: "Права: deny → ask → allow", en: "Permissions: deny → ask → allow" },
      points: [
        { ru: "Срабатывает первое совпадение в этом порядке, а точность правила неважна. Если запрещено `Bash(aws *)`, то `allow` для `Bash(aws s3 ls)` не поможет.", en: "The first match in that order wins, however specific the other rules are. If `Bash(aws *)` is denied, allowing `Bash(aws s3 ls)` does not help." },
        { ru: "Hook, который вернул `allow`, тоже не отменяет deny.", en: "A hook that returns `allow` does not override a deny either." },
      ],
    },
    {
      title: { ru: "Чьи настройки главнее", en: "Whose settings win" },
      points: [
        { ru: "От сильных к слабым: managed (организация) → флаги запуска → `.claude/settings.local.json` → `.claude/settings.json` → `~/.claude/settings.json`.", en: "From strongest to weakest: managed (organization) → command-line flags → `.claude/settings.local.json` → `.claude/settings.json` → `~/.claude/settings.json`." },
        { ru: "Файлы `CLAUDE.md` работают иначе: они не заменяют друг друга, а складываются в один контекст.", en: "`CLAUDE.md` files work differently: they do not replace each other, they all add up in the context." },
      ],
    },
    {
      title: { ru: "Запуск без интерфейса", en: "Running without the UI" },
      points: [
        { ru: "`claude -p` выполняет задачу и завершается. Для скрипта добавьте `--output-format json`, а для точной формы ответа — `--json-schema`.", en: "`claude -p` does the task and exits. For scripts add `--output-format json`, and `--json-schema` for an exact answer shape." },
        { ru: "`--bare` не загружает `CLAUDE.md`, skills, hooks и `.mcp.json`. Запуск быстрый и одинаковый везде, но **защитные hooks тоже не сработают**.", en: "`--bare` skips `CLAUDE.md`, skills, hooks and `.mcp.json`. Runs are fast and the same everywhere, but **your protective hooks do not run either**." },
        { ru: "Без `--bare` команда `claude -p` запускает hooks и MCP-серверы проекта и не спрашивает. Для чужого кода это риск.", en: "Without `--bare`, `claude -p` runs the project's hooks and MCP servers without asking. With untrusted code, that is a risk." },
      ],
    },
  ],
  examples: [
    {
      title: { ru: "`.claude/settings.json`: запреты в настройках", en: "`.claude/settings.json`: bans in the configuration" },
      bad: {
        ru: `# CLAUDE.md
НИКОГДА не меняй файлы в migrations/!!!
НИКОГДА не делай git push!!!`,
        en: `# CLAUDE.md
NEVER change files in migrations/!!!
NEVER run git push!!!`,
      },
      code: {
        ru: `{
  "permissions": {
    "allow": ["Bash(npm test *)", "Bash(git *)"],
    "ask": ["Bash(git commit *)"],
    "deny": ["Bash(git push *)", "Read(./.env)"]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "\${CLAUDE_PROJECT_DIR}/.claude/hooks/protect-migrations.sh",
            "args": []
          }
        ]
      }
    ]
  }
}`,
        en: `{
  "permissions": {
    "allow": ["Bash(npm test *)", "Bash(git *)"],
    "ask": ["Bash(git commit *)"],
    "deny": ["Bash(git push *)", "Read(./.env)"]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "\${CLAUDE_PROJECT_DIR}/.claude/hooks/protect-migrations.sh",
            "args": []
          }
        ]
      }
    ]
  }
}`,
      },
      note: { ru: "`git push` запрещён, хотя `Bash(git *)` разрешён: deny проверяется первым. Но правило сверяет **текст** команды: `git -C . push` под deny не попадёт и пройдёт. Поэтому ветку защищайте ещё и на git-сервере.", en: "`git push` is blocked even though `Bash(git *)` is allowed: deny is checked first. But a rule matches the command **text**: `git -C . push` slips past the deny and runs. So protect the branch on the git server too." },
    },
    {
      title: { ru: "`.claude/hooks/protect-migrations.sh`: сам hook", en: "`.claude/hooks/protect-migrations.sh`: the hook itself" },
      code: {
        ru: `#!/bin/bash
# Claude Code передаёт вызов tool в stdin как JSON.
# Не смогли прочитать путь — блокируем, а не пропускаем.
path=$(jq -er '.tool_input.file_path') || { echo "Нет пути к файлу" >&2; exit 2; }

if [[ "/$path" == */migrations/* ]]; then
  echo "migrations/ менять нельзя. Создай новую миграцию: npm run migration:new" >&2
  exit 2   # 2 = заблокировать вызов; stderr прочитает модель
fi

exit 0     # решения нет, дальше действуют обычные правила`,
        en: `#!/bin/bash
# Claude Code passes the tool call to stdin as JSON.
# If the path cannot be read, block the call instead of letting it through.
path=$(jq -er '.tool_input.file_path') || { echo "No file path" >&2; exit 2; }

if [[ "/$path" == */migrations/* ]]; then
  echo "Do not change migrations/. Create a new one: npm run migration:new" >&2
  exit 2   # 2 = block the call; the model reads stderr
fi

exit 0     # no decision, the usual rules apply`,
      },
      note: { ru: "Нужны `jq` и `chmod +x`. Hook видит только Edit и Write: скрипт через Bash может изменить файл в обход. Включите sandbox (ограничивает Bash на уровне ОС) и добавьте deny `Edit(/migrations/**)`: сам по себе sandbox разрешает запись в папку проекта.", en: "Needs `jq` and `chmod +x`. The hook sees only Edit and Write: a script run through Bash can still change the file. Turn on the sandbox (it restricts Bash at the OS level) and add a deny for `Edit(/migrations/**)`: on its own, the sandbox allows writes in the project folder." },
    },
    {
      title: { ru: "`.mcp.json`: сервер общий, token личный", en: "`.mcp.json`: shared server, personal token" },
      bad: {
        ru: `"headers": { "Authorization": "Bearer trk_live_8f2a..." }`,
        en: `"headers": { "Authorization": "Bearer trk_live_8f2a..." }`,
      },
      code: {
        ru: `{
  "mcpServers": {
    "tracker": {
      "type": "http",
      "url": "\${TRACKER_URL:-https://tracker.example.com}/mcp",
      "headers": {
        "Authorization": "Bearer \${TRACKER_TOKEN}"
      }
    }
  }
}`,
        en: `{
  "mcpServers": {
    "tracker": {
      "type": "http",
      "url": "\${TRACKER_URL:-https://tracker.example.com}/mcp",
      "headers": {
        "Authorization": "Bearer \${TRACKER_TOKEN}"
      }
    }
  }
}`,
      },
      note: { ru: "Файл лежит в корне проекта и хранится в git. После `:-` стоит значение по умолчанию. В обычной сессии Claude Code один раз попросит одобрить сервер.", en: "The file sits in the project root and is committed. The value after `:-` is the default. In an interactive session, Claude Code asks you to approve the server once." },
    },
    {
      title: { ru: "Review в CI с ответом по схеме", en: "A CI review with a schema-checked answer" },
      bad: {
        ru: `# интерактивный режим, а решение — по слову в тексте
claude "Проверь diff" | grep -q "всё хорошо"`,
        en: `# interactive mode, and the verdict depends on a word in the text
claude "Check the diff" | grep -q "looks good"`,
      },
      code: {
        ru: `#!/bin/bash
set -euo pipefail   # нужны ANTHROPIC_API_KEY и загруженная ветка origin/main

SCHEMA='{
  "type": "object",
  "properties": {
    "ok": { "type": "boolean" },
    "problems": { "type": "array", "items": { "type": "string" } }
  },
  "required": ["ok", "problems"]
}'

git diff origin/main...HEAD |
  claude --bare -p "Найди ошибки в этом diff. ok = false, если они есть." \\
  --permission-mode dontAsk \\
  --max-turns 15 \\
  --output-format json \\
  --json-schema "$SCHEMA" > review.json

jq '.structured_output.problems' review.json
jq -e '.is_error == false and .structured_output.ok == true' review.json`,
        en: `#!/bin/bash
set -euo pipefail   # needs ANTHROPIC_API_KEY and a fetched origin/main

SCHEMA='{
  "type": "object",
  "properties": {
    "ok": { "type": "boolean" },
    "problems": { "type": "array", "items": { "type": "string" } }
  },
  "required": ["ok", "problems"]
}'

git diff origin/main...HEAD |
  claude --bare -p "Find bugs in this diff. Set ok = false if there are any." \\
  --permission-mode dontAsk \\
  --max-turns 15 \\
  --output-format json \\
  --json-schema "$SCHEMA" > review.json

jq '.structured_output.problems' review.json
jq -e '.is_error == false and .structured_output.ok == true' review.json`,
      },
      note: { ru: "`jq -e` завершится с ошибкой, если `ok` не `true` или ответа по схеме нет. Так сбой не сойдёт за успешную проверку.", en: "`jq -e` fails if `ok` is not `true` or the structured answer is missing. So a crash cannot pass for a successful check." },
    },
  ],
  traps: [
    { wrong: { ru: "Написать запрет в `CLAUDE.md` заглавными буквами, чтобы он точно сработал.", en: "Write the ban in `CLAUDE.md` in capital letters so that it definitely works." }, right: { ru: "Это всё ещё текст для модели. Правку останавливает deny-правило `Edit(...)` или PreToolUse hook.", en: "It is still text for the model. An `Edit(...)` deny rule or a PreToolUse hook stops the edit." } },
    { wrong: { ru: "Заблокировать правку через PostToolUse hook.", en: "Block an edit with a PostToolUse hook." }, right: { ru: "PostToolUse запускается после действия. Он годится для форматирования и проверок, но не для запрета.", en: "PostToolUse runs after the action. It suits formatting and checks, not bans." } },
    { wrong: { ru: "Сложить все инструкции команды в один большой `CLAUDE.md`.", en: "Put every team procedure into one big `CLAUDE.md`." }, right: { ru: "Он занимает контекст в каждой сессии. Процедуры для отдельных задач вынесите в skills.", en: "It takes up context in every session. Move task-specific procedures into skills." } },
  ],
  check: [
    { q: { ru: "Разрешено `Bash(npm *)`, запрещено `Bash(npm publish *)`. Что будет с `npm publish`?", en: "`Bash(npm *)` is allowed and `Bash(npm publish *)` is denied. What happens to `npm publish`?" }, a: { ru: "Команда заблокирована: deny проверяется раньше ask и allow.", en: "The command is blocked: deny is checked before ask and allow." } },
    { q: { ru: "Инструкция по релизу: 300 строк, шаблон и скрипт. Нужна раз в две недели. Куда её положить?", en: "A release guide: 300 lines, a template and a script, needed every two weeks. Where does it go?" }, a: { ru: "В **skill**. В контексте постоянно будет только описание, а текст и файлы загрузятся при релизе.", en: "Into a **skill**. Only its description stays in the context; the text and files load at release time." } },
    { q: { ru: "Что нужно, чтобы скрипт в CI надёжно разобрал ответ Claude Code?", en: "What does a CI script need to parse a Claude Code answer reliably?" }, a: { ru: "Режим `-p`, `--output-format json` и `--json-schema`. Перед чтением ответа проверьте `is_error` и наличие `structured_output`.", en: "`-p` mode, `--output-format json` and `--json-schema`. Before reading the answer, check `is_error` and that `structured_output` is there." } },
  ],
  links: [
    { title: "CLAUDE.md and memory", url: "https://code.claude.com/docs/en/memory" },
    { title: "Permissions", url: "https://code.claude.com/docs/en/permissions" },
    { title: "Hooks reference", url: "https://code.claude.com/docs/en/hooks" },
    { title: "Skills", url: "https://code.claude.com/docs/en/skills" },
    { title: "Subagents", url: "https://code.claude.com/docs/en/sub-agents" },
    { title: "MCP in Claude Code", url: "https://code.claude.com/docs/en/mcp" },
    { title: "Run Claude Code programmatically", url: "https://code.claude.com/docs/en/headless" },
  ],
};

export default lecture;
