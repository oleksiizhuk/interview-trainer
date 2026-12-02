import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, CodeBlock, L } from "../InterviewBlocks";

// Assessment · AI: «Как ты используешь AI в ежедневной разработке?»
// Вопрос №1 на senior-собеседованиях про AI. Интеграция LLM в продукт —
// на странице ClaudeAi.tsx и AiFeatures.tsx; здесь — AI как инструмент инженера.

export default function AiInDev() {
  return (
    <>
      <InterviewQuestion en="How do you use AI in your day-to-day development work?">
        Как ты используешь AI в ежедневной разработке?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "I use AI every day, but as a <b>tool with a process</b>, not as
            autopilot. I have three layers: <b>inline completion</b> for
            routine code, an <b>agentic tool</b> in the IDE/terminal for
            multi-file tasks, and a chat for discussing design and trade-offs.
            My workflow is <b>context → plan → small steps → review</b>: I give
            the agent the spec and project rules (we keep a context file in the
            repo — architecture, conventions, commands), ask it for a plan
            first, then let it generate in small reviewable diffs, and I read
            <b> every line</b> before committing — tests and types are the
            safety net. It really speeds up boilerplate, tests, migrations,
            scripts and making sense of legacy code; where it's weak is novel
            architecture, subtle concurrency and fresh React Native library
            APIs and native platform quirks, so there I verify against the
            docs and the source. On security, I only use company-approved
            tools with <b>enterprise / zero-retention</b> terms and never paste
            secrets, PII or client code into public chats. The principle I
            hold myself and the team to: <b>you own the code you commit</b> —
            an AI-generated PR clears the same bar as any other."
          </>
        }
      >
        «Использую AI каждый день, но как <b>инструмент с процессом</b>, а не
        автопилот. У меня три слоя: <b>inline completion</b> для рутинного
        кода, <b>agentic-инструмент</b> в IDE/терминале для задач на несколько
        файлов и чат для обсуждения дизайна и trade-off'ов. Workflow —
        <b> контекст → план → маленькие шаги → ревью</b>: даю агенту спеку и
        правила проекта (у нас в репо лежит context-файл — архитектура,
        конвенции, команды), сначала прошу план, потом генерацию маленькими
        диффами, которые реально прочитать, и читаю <b>каждую строку</b> перед
        коммитом — тесты и типы страхуют. Реально ускоряет boilerplate, тесты,
        миграции, скрипты и разбор legacy-кода; слабо — новая архитектура,
        тонкая конкурентность, свежие API RN-библиотек и нативные особенности
        платформ, там сверяюсь с докой и исходниками. По безопасности —
        только одобренные компанией инструменты с <b>enterprise /
        zero-retention</b> условиями, никаких секретов, PII и клиентского кода
        в публичных чатах. Принцип, который держу для себя и команды:
        <b> ты владеешь кодом, который коммитишь</b> — AI-шный PR проходит ту
        же планку, что и любой другой.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3>
          <L ru="Ландшафт инструментов: что для чего" en="The tool landscape: what each is for" />
        </h3>
        <CodeBlock
          ru={`Слой              Примеры                          Для чего
----------------- -------------------------------- --------------------------------
Inline completion Copilot, автокомплит в Cursor/   дописать строку/функцию по
                  JetBrains AI                     контексту файла; рутина, типы
Agentic IDE/CLI   Cursor Agent, Claude Code,       задача на N файлов: читает репо,
                  Copilot agent mode и др.         правит, гоняет тесты/линтер, итерирует
Chat              Claude, ChatGPT, Gemini          обсудить дизайн, trade-off'ы,
                                                   разобрать ошибку, «объясни этот код»
AI в ревью        AI-review боты в PR              первый проход: очевидные баги,
                                                   стиль; НЕ замена человеческого ревью

Инструменты меняются каждые полгода — на собесе важно не «какой»,
а «как»: процесс, проверка, безопасность.`}
          en={`Layer             Examples                         What for
----------------- -------------------------------- --------------------------------
Inline completion Copilot, autocomplete in Cursor/ finish a line/function from the
                  JetBrains AI                     file's context; routine, types
Agentic IDE/CLI   Cursor Agent, Claude Code,       an N-file task: reads the repo,
                  Copilot agent mode, etc.         edits, runs tests/linter, iterates
Chat              Claude, ChatGPT, Gemini          discuss design, trade-offs,
                                                   debug an error, "explain this code"
AI in review      AI review bots on PRs            first pass: obvious bugs, style;
                                                   NOT a replacement for human review

Tools change every six months — in an interview what matters is not
"which one" but "how": process, verification, security.`}
        />
        <p className="hint">
          <L
            ru="Называй 1–2 инструмента, которыми реально пользуешься, и тут же переходи к процессу. Перечисление десяти брендов звучит как «читал Twitter», а не как опыт."
            en="Name the 1–2 tools you actually use and move straight to process. Listing ten brands sounds like 'I read Twitter', not like experience."
          />
        </p>
      </div>

      <div className="card">
        <h3>
          <L ru="Конкретный workflow: 6 шагов" en="A concrete workflow: 6 steps" />
        </h3>
        <CodeBlock
          ru={`1. Контекст   спека/тикет, затронутые файлы, правила проекта,
               критерии готовности. Без контекста модель угадывает.
2. План       «сначала план, код не пиши» → ревьюю план, правлю подход.
               Дешевле поправить план, чем 400 строк кода.
3. Генерация  маленькими шагами: один шаг = один ревьюемый дифф.
               Агенту — команды проверки (tsc, lint, test), чтобы он сам итерировал.
4. Ревью      читаю КАЖДУЮ строку как PR джуна: импорты, пограничные
               случаи, ошибки, лишние зависимости, «магические» API.
5. Тесты      тесты пишу/проверяю сам или прошу AI, но сверяю, что они
               реально падают на баге (а не тестируют мок).
6. Коммит     осмысленный коммит, PR по обычным правилам команды.
               Автор PR — я, ответственность — моя.`}
          en={`1. Context   spec/ticket, affected files, project rules,
               acceptance criteria. Without context the model guesses.
2. Plan      "plan first, no code yet" → I review the plan, fix the approach.
               Fixing a plan is cheaper than fixing 400 lines of code.
3. Generate  in small steps: one step = one reviewable diff.
               Give the agent check commands (tsc, lint, test) so it iterates itself.
4. Review    I read EVERY line like a junior's PR: imports, edge
               cases, errors, extra dependencies, "magic" APIs.
5. Tests     I write/verify tests myself or ask the AI, but I check they
               actually fail on the bug (not just test the mock).
6. Commit    a meaningful commit, a PR under the team's normal rules.
               I'm the PR author — the responsibility is mine.`}
        />
        <p className="hint">
          <L
            ru={<>Ключевая мысль: <b>AI ускоряет написание, но не ревью</b>. Если сгенерировал за 5 минут то, что ревьюить 2 часа, — шаг был слишком большим.</>}
            en={<>The key idea: <b>AI speeds up writing, not reviewing</b>. If you generated in 5 minutes what takes 2 hours to review, the step was too big.</>}
          />
        </p>
      </div>

      <div className="card">
        <h3>
          <L ru="Контекст проекта: context-файлы, skills, MCP, агенты" en="Project context: context files, skills, MCP, agents" />
        </h3>
        <L
          ru={
            <>
              <p>
                <b>Context-файлы</b> (CLAUDE.md, AGENTS.md, rules-файлы в
                Cursor, copilot-instructions) лежат в репо и автоматически
                подгружаются агентом: стек, архитектура, конвенции, команды
                сборки/тестов, «чего не делать». Это как онбординг-документ для
                нового разработчика, только для AI — и его так же ревьюят в PR.
              </p>
              <p>
                <b>Skills / custom commands</b> — переиспользуемые инструкции
                под типовую задачу («как добавить экран», «как писать миграцию
                стора»): команда получает одинаковый результат, а не каждый
                свой промпт.
              </p>
              <p>
                <b>MCP</b> (Model Context Protocol) — стандартный способ дать
                агенту инструменты: трекер задач, документацию, Figma, логи,
                БД. Агент сам забирает нужный контекст вместо копипаста.
                Риск: каждый MCP-сервер — доступ к данным, значит его
                подключают осознанно, с минимальными правами.
              </p>
              <p>
                <b>Агенты и sub-agents</b> — модель в цикле «подумал → вызвал
                инструмент → посмотрел результат». Чем больше автономии, тем
                важнее ограничители: права на команды, sandbox, review перед
                merge.
              </p>
            </>
          }
          en={
            <>
              <p>
                <b>Context files</b> (CLAUDE.md, AGENTS.md, Cursor rules files,
                copilot-instructions) live in the repo and are loaded by the
                agent automatically: stack, architecture, conventions,
                build/test commands, "don'ts". It's an onboarding doc for a new
                developer, only for the AI — and it gets reviewed in PRs the
                same way.
              </p>
              <p>
                <b>Skills / custom commands</b> — reusable instructions for a
                recurring task ("how to add a screen", "how to write a store
                migration"): the team gets consistent output instead of
                everyone using their own prompt.
              </p>
              <p>
                <b>MCP</b> (Model Context Protocol) — a standard way to give an
                agent tools: the issue tracker, docs, Figma, logs, a database.
                The agent pulls the context it needs instead of you pasting it.
                The risk: every MCP server is data access, so you connect them
                deliberately, with least privilege.
              </p>
              <p>
                <b>Agents and sub-agents</b> — a model in a loop of "think →
                call a tool → look at the result". The more autonomy, the more
                guardrails matter: command permissions, a sandbox, review
                before merge.
              </p>
            </>
          }
        />
        <CodeBlock
          ru={`# CLAUDE.md / AGENTS.md (фрагмент для RN-проекта)
## Stack
React Native 0.8x (New Architecture), TypeScript strict, Expo Router,
Zustand + TanStack Query, Reanimated, Jest + RNTL, Detox для e2e.
## Rules
- Никаких новых зависимостей без согласования (спроси в плане).
- Стили — только через theme-токены, никаких хардкод-цветов.
- Списки — FlashList; никаких ScrollView + map для длинных списков.
- Нативный код (ios/, android/) не трогать без явной просьбы.
## Commands
yarn tsc --noEmit · yarn lint · yarn test <path>`}
          en={`# CLAUDE.md / AGENTS.md (excerpt for an RN project)
## Stack
React Native 0.8x (New Architecture), TypeScript strict, Expo Router,
Zustand + TanStack Query, Reanimated, Jest + RNTL, Detox for e2e.
## Rules
- No new dependencies without sign-off (ask in the plan).
- Styles only via theme tokens, no hard-coded colors.
- Lists use FlashList; no ScrollView + map for long lists.
- Don't touch native code (ios/, android/) unless explicitly asked.
## Commands
yarn tsc --noEmit · yarn lint · yarn test <path>`}
        />
      </div>

      <div className="card">
        <h3>
          <L ru="Хороший промпт vs плохой (RN-задача)" en="A good prompt vs a bad one (an RN task)" />
        </h3>
        <CodeBlock
          ru={`// ❌ ПЛОХО
"Сделай экран списка заказов с пагинацией"
// → модель выдумает стек, стиль, API; возможно ScrollView + map,
//   useEffect-fetch без отмены, новую библиотеку и хардкод-цвета.

// ✅ ХОРОШО
Задача: экран OrdersScreen — список заказов с бесконечной прокруткой.
Контекст:
- API: GET /orders?cursor= → { items: Order[], nextCursor: string | null }
  (тип Order — src/api/types.ts). Клиент — src/api/client.ts.
- Данные — TanStack Query useInfiniteQuery (как в src/features/products).
- Список — FlashList, карточка — существующий <OrderCard />.
Требования:
- состояния: loading (skeleton), error + retry, empty, pull-to-refresh;
- без новых зависимостей; стили — theme-токены;
- доступность: accessibilityLabel на карточках.
Проверка: yarn tsc --noEmit, yarn test src/features/orders.
Сначала дай план и список файлов, код — после моего ОК.`}
          en={`// ❌ BAD
"Build an orders list screen with pagination"
// → the model invents the stack, style, API; maybe ScrollView + map,
//   a useEffect fetch without cancellation, a new library, hard-coded colors.

// ✅ GOOD
Task: OrdersScreen — an orders list with infinite scroll.
Context:
- API: GET /orders?cursor= → { items: Order[], nextCursor: string | null }
  (the Order type is in src/api/types.ts). Client: src/api/client.ts.
- Data: TanStack Query useInfiniteQuery (same as src/features/products).
- List: FlashList; the card is the existing <OrderCard />.
Requirements:
- states: loading (skeleton), error + retry, empty, pull-to-refresh;
- no new dependencies; styles via theme tokens;
- accessibility: accessibilityLabel on cards.
Verify: yarn tsc --noEmit, yarn test src/features/orders.
Give me the plan and the file list first; code after my OK.`}
        />
        <p className="hint">
          <L
            ru="Структура хорошего промпта: задача → контекст (файлы, типы, образец в коде) → ограничения → критерии готовности → как проверить → «сначала план». То же, что хороший тикет для человека."
            en="The anatomy of a good prompt: task → context (files, types, an existing example in the code) → constraints → acceptance criteria → how to verify → 'plan first'. The same as a good ticket for a human."
          />
        </p>
      </div>

      <div className="card">
        <h3>
          <L ru="Где AI реально помогает, а где слаб" en="Where AI really helps, and where it's weak" />
        </h3>
        <CodeBlock
          ru={`✅ Сильно помогает                     ⚠️ Слабо / нужна двойная проверка
-------------------------------------  -------------------------------------
boilerplate: экраны, формы, типы       новая архитектура, нестандартные
тесты по существующему образцу         trade-off'ы под твой продукт
механические миграции (class → hooks,  тонкая конкурентность: race conditions,
  JS → TS, смена API библиотеки)         порядок async, stale closures
regex, bash/node-скрипты, codemods     свежие API RN-библиотек (знания модели
разбор legacy-кода: «что делает это»     отстают от релизов, путает версии)
первый проход code review              нативные особенности iOS/Android:
документация, JSDoc, README, ADR         Gradle, CocoaPods, permissions, билды
перевод ошибки/стектрейса в гипотезы   перформанс без замеров (советует
                                         useMemo «везде»)`}
          en={`✅ Helps a lot                          ⚠️ Weak / needs double-checking
-------------------------------------  -------------------------------------
boilerplate: screens, forms, types     novel architecture, product-specific
tests that follow an existing pattern    trade-offs
mechanical migrations (class → hooks,  subtle concurrency: race conditions,
  JS → TS, a library API change)         async ordering, stale closures
regex, bash/node scripts, codemods     fresh RN library APIs (the model's
explaining legacy: "what does this do"   knowledge lags releases, mixes versions)
a first pass of code review            iOS/Android native quirks:
docs, JSDoc, READMEs, ADRs               Gradle, CocoaPods, permissions, builds
turning an error/stack into hypotheses performance without measuring (it
                                         suggests useMemo "everywhere")`}
        />
        <p className="hint">
          <L
            ru="Сеньорский нюанс для RN: экосистема быстро меняется (New Architecture, Expo SDK раз в несколько месяцев, переименования пакетов) — модель уверенно предлагает API из старой версии. Поэтому для RN-специфики проверяю changelog и версию в package.json, а не доверяю ответу."
            en="The senior nuance for RN: the ecosystem moves fast (New Architecture, an Expo SDK every few months, renamed packages) — the model confidently suggests APIs from an older version. So for RN specifics I check the changelog and the version in package.json rather than trusting the answer."
          />
        </p>
      </div>

      <div className="card">
        <h3>
          <L ru="Проверка AI-кода: что ищу на ревью" en="Verifying AI output: what I look for in review" />
        </h3>
        <CodeBlock
          ru={`Галлюцинации API   метод/проп, которого нет в этой версии библиотеки
                   → tsc ловит часть; остальное — дока + исходник
Slopsquatting      модель выдумывает имя пакета, злоумышленник регистрирует
                   его в npm с вредоносным кодом → НИКОГДА не ставлю пакет
                   «потому что AI импортировал»: npm view, автор, загрузки, репо
Устаревшее         deprecated API, старый lifecycle, старые паттерны навигации
Безопасность       токены в AsyncStorage вместо Keychain/Keystore, логирование
                   PII, отключённая проверка SSL, injection в WebView
Тихие ошибки       проглоченный catch, нет отмены запроса, нет пограничных
                   случаев (пустой список, offline, двойной тап)
Лицензии           крупные фрагменты, похожие на чужой код с GPL и т.п.;
                   enterprise-тарифы дают фильтры дубликатов/indemnity
Тесты-пустышки     тест мокает всё и проверяет мок → зелёный, но бесполезный`}
          en={`Hallucinated APIs  a method/prop that doesn't exist in this library version
                   → tsc catches some; the rest — docs + source
Slopsquatting      the model invents a package name, an attacker registers
                   it on npm with malicious code → I NEVER install a package
                   "because the AI imported it": npm view, author, downloads, repo
Outdated           deprecated APIs, old lifecycles, old navigation patterns
Security           tokens in AsyncStorage instead of Keychain/Keystore, logging
                   PII, disabled SSL checks, injection into a WebView
Silent failures    swallowed catch, no request cancellation, missing edge
                   cases (empty list, offline, double tap)
Licensing          large chunks resembling someone's GPL code, etc.;
                   enterprise plans offer duplicate filters/indemnity
Hollow tests       the test mocks everything and asserts the mock → green but useless`}
        />
      </div>

      <div className="card">
        <h3>
          <L ru="Безопасность и приватность" en="Security and privacy" />
        </h3>
        <L
          ru={
            <ul>
              <li>
                <b>Политика компании и NDA первичны.</b> Если клиент запрещает
                AI на его коде — не использую, точка. Если не знаю политику —
                спрашиваю до, а не после.
              </li>
              <li>
                <b>Только одобренные инструменты</b> на enterprise/business
                аккаунтах: данные не идут в обучение, есть{" "}
                <b>zero data retention</b> или короткое хранение, SSO, аудит.
                Личный бесплатный аккаунт на рабочем коде — нарушение.
              </li>
              <li>
                <b>Никогда в промпт:</b> секреты (.env, ключи, сертификаты
                подписи), PII пользователей, прод-дампы, клиентский код в
                публичных чатах. Агенту закрываю доступ к .env через
                ignore/permissions.
              </li>
              <li>
                <b>Агенты исполняют команды</b> — разрешения по минимуму,
                деструктивные команды (push, удаление, миграции БД) — только
                с подтверждением. Prompt injection через README/issue/веб-страницу
                — реальный вектор атаки на агента.
              </li>
            </ul>
          }
          en={
            <ul>
              <li>
                <b>Company policy and the NDA come first.</b> If a client
                forbids AI on their code, I don't use it, full stop. If I don't
                know the policy, I ask before, not after.
              </li>
              <li>
                <b>Approved tools only</b>, on enterprise/business accounts:
                data isn't used for training, there's{" "}
                <b>zero data retention</b> or short retention, SSO, audit logs.
                A personal free account on work code is a violation.
              </li>
              <li>
                <b>Never in a prompt:</b> secrets (.env, keys, signing
                certificates), user PII, production dumps, client code in
                public chats. I block the agent's access to .env via
                ignore/permission settings.
              </li>
              <li>
                <b>Agents run commands</b> — least-privilege permissions;
                destructive commands (push, deletes, DB migrations) only with
                confirmation. Prompt injection via a README/issue/web page is a
                real attack vector against an agent.
              </li>
            </ul>
          }
        />
      </div>

      <div className="card">
        <h3>
          <L ru="Как честно измерять эффект" en="Measuring the impact honestly" />
        </h3>
        <L
          ru={
            <>
              <p>
                «Пишу в 10 раз быстрее» — красный флаг: исследования дают
                разные результаты, и субъективное ощущение ускорения часто не
                совпадает с измеренным. Сеньор говорит о метриках потока, а не
                о строках кода:
              </p>
              <ul>
                <li>lead time / cycle time задач, время от PR до merge;</li>
                <li>доля откатов, баги после релиза, crash-free rate — качество не должно падать;</li>
                <li>время ревью: не выросло ли оно из-за больших AI-диффов;</li>
                <li>где именно выигрыш: тесты, миграции, онбординг в legacy — по типам задач.</li>
              </ul>
              <p>
                Честная формулировка: «на рутине — заметно быстрее, на сложных
                задачах выигрыш меньше и уходит в ревью; поэтому мерили по
                командным метрикам, а не по ощущениям».
              </p>
            </>
          }
          en={
            <>
              <p>
                "I code 10× faster" is a red flag: studies show mixed results,
                and the perceived speed-up often doesn't match the measured
                one. A senior talks about flow metrics, not lines of code:
              </p>
              <ul>
                <li>lead time / cycle time, time from PR to merge;</li>
                <li>revert rate, post-release bugs, crash-free rate — quality must not drop;</li>
                <li>review time: has it grown because of large AI diffs?</li>
                <li>where exactly the gain is: tests, migrations, onboarding into legacy — by task type.</li>
              </ul>
              <p>
                The honest phrasing: "on routine work it's noticeably faster;
                on hard tasks the gain is smaller and shifts into review — so
                we measured with team metrics, not gut feeling."
              </p>
            </>
          }
        />
      </div>

      <div className="card">
        <h3>
          <L ru="Как сеньор внедряет AI в команде" en="How a senior drives AI adoption in a team" />
        </h3>
        <CodeBlock
          ru={`1. Гайдлайн     какие инструменты одобрены, что можно/нельзя отправлять,
                 как помечать (или не помечать) AI-код — согласовано с security/legal
2. Общий контекст context-файл в репо + skills/шаблоны промптов под типовые
                 задачи; ревьюится в PR, как код
3. Планка ревью  «ты владеешь кодом, который коммитишь»: AI-PR — та же
                 планка, автор обязан объяснить каждую строку; большие
                 диффы режем на части
4. Ограждения    CI: tsc, lint, тесты, проверка новых зависимостей
                 (lockfile diff, audit), secret scanning
5. Обучение      парные сессии, разбор удачных/неудачных кейсов; джунам —
                 сначала понимание, потом скорость
6. Метрики       пилот на 1–2 командах → метрики потока и качества →
                 решение о расширении`}
          en={`1. Guidelines   which tools are approved, what may/may not be sent,
                 how to mark (or not mark) AI code — agreed with security/legal
2. Shared context a context file in the repo + skills/prompt templates for
                 recurring tasks; reviewed in PRs like code
3. Review bar    "you own the code you commit": an AI PR clears the same
                 bar, the author must be able to explain every line; large
                 diffs get split up
4. Guardrails    CI: tsc, lint, tests, new-dependency checks
                 (lockfile diff, audit), secret scanning
5. Training      pairing sessions, reviewing good/bad cases; for juniors —
                 understanding first, speed second
6. Metrics       pilot with 1–2 teams → flow and quality metrics →
                 decide whether to expand`}
        />
        <p className="hint">
          <L
            ru="Про джунов: риск — «код работает, но автор не понимает почему». Прошу объяснить решение на ревью или в паре; если не может — PR возвращается, это обучающий момент, а не наказание."
            en="About juniors: the risk is 'the code works but the author doesn't know why'. I ask them to explain the solution in review or while pairing; if they can't, the PR goes back — it's a teaching moment, not a punishment."
          />
        </p>
      </div>

      <Gotchas
        items={[
          {
            title: "«AI написал — значит, ответственность на AI?»",
            code: `// Нет. git blame покажет тебя.
// Прод упал → разбираешь ты, а не модель.`,
            text: "Проверяют ownership. Правильно: «я автор PR, я отвечаю за каждую строку; если не могу объяснить код — я его не коммичу».",
            en: {
              title: "\"The AI wrote it, so the AI is responsible?\"",
              code: `// No. git blame shows your name.
// Prod goes down → you debug it, not the model.`,
              text: "Tests ownership. The right answer: \"I'm the PR author, I'm accountable for every line; if I can't explain the code, I don't commit it.\"",
            },
          },
          {
            title: "Импорт пакета, которого не существует",
            code: `import { useSmartCache } from "react-native-smart-cache"; // 404 в npm?
// Или хуже — пакет ЕСТЬ, но зарегистрирован неделю назад
// анонимом с postinstall-скриптом (slopsquatting)`,
            text: "Ответ: не ставить вслепую; проверить npm (автор, возраст, загрузки, репозиторий), чаще всего — заменить на известную библиотеку или свой код. В команде — CI-проверка новых зависимостей.",
            en: {
              title: "An import of a package that doesn't exist",
              code: `import { useSmartCache } from "react-native-smart-cache"; // 404 on npm?
// Or worse — the package DOES exist, but was registered a week ago
// by an anonymous author with a postinstall script (slopsquatting)`,
              text: "Answer: never install blindly; check npm (author, age, downloads, repo), usually replace it with a known library or your own code. At team level — a CI check for new dependencies.",
            },
          },
          {
            title: "«Можно скинуть стектрейс с прода в ChatGPT?»",
            code: `// В стектрейсе/логах: email, токены, id пользователей, URL с query
// → сначала редактирую (redaction), и только в одобренный инструмент`,
            text: "Ловят на приватности. Правильно: только одобренный инструмент + вычищенные данные; если сомневаюсь — спрашиваю security.",
            en: {
              title: "\"Can I paste a production stack trace into ChatGPT?\"",
              code: `// Stack traces/logs contain: emails, tokens, user ids, URLs with query strings
// → redact first, and only into an approved tool`,
              text: "A privacy trap. The right answer: approved tool only + scrubbed data; when in doubt, ask security.",
            },
          },
          {
            title: "«Тесты тоже AI написал — значит, покрыто»",
            code: `jest.mock("../api");            // замокано всё
expect(api.fetch).toHaveBeenCalled(); // проверяем мок, а не поведение`,
            text: "AI легко пишет тесты, которые подтверждают его же баг. Проверка: сломай код намеренно — тест должен упасть.",
            en: {
              title: "\"The AI wrote the tests too, so it's covered\"",
              code: `jest.mock("../api");            // everything is mocked
expect(api.fetch).toHaveBeenCalled(); // asserts the mock, not the behavior`,
              text: "AI readily writes tests that confirm its own bug. The check: break the code on purpose — the test must fail.",
            },
          },
          {
            title: "«Насколько AI тебя ускорил?»",
            code: `// ❌ «в 10 раз»
// ✅ «на рутине — заметно; на сложном — меньше, часть времени
//    уходит в ревью; смотрели на cycle time и баги, а не на ощущения»`,
            text: "Проверяют трезвость. Завышенные цифры без метрик звучат как хайп.",
            en: {
              title: "\"How much has AI sped you up?\"",
              code: `// ❌ "10×"
// ✅ "noticeably on routine work; less on hard problems, part of the
//    time moves into review; we tracked cycle time and bugs, not feelings"`,
              text: "Tests level-headedness. Inflated numbers without metrics sound like hype.",
            },
          },
        ]}
      />

      <div className="redflag">
        <b>
          <L
            ru="⚠️ Red flag: «Я не использую AI» — или наоборот: «AI пишет за меня почти весь код»."
            en={`⚠️ Red flag: "I don't use AI" — or the opposite: "AI writes almost all my code".`}
          />
        </b>
        <br />
        <L
          ru={
            <>
              Почему: первое звучит как отставание от индустрии и нежелание
              учиться (а команда ждёт от сеньора, что он задаст практику);
              второе — как потеря контроля над качеством и ответственностью.
              Даже если на проекте AI запрещён, ответ — «на этом проекте
              политика клиента запрещает, поэтому не использую; в остальном
              — вот мой процесс». Правильная формулировка: «AI — часть моего
              workflow: контекст, план, маленькие шаги, ревью каждой строки;
              использую там, где он силён, проверяю там, где слаб, и только в
              рамках политики безопасности».
            </>
          }
          en={
            <>
              Why: the first sounds like falling behind the industry and an
              unwillingness to learn (and a team expects a senior to set the
              practice); the second sounds like losing control over quality
              and accountability. Even if AI is banned on your project, the
              answer is "the client's policy forbids it there, so I don't use
              it on that code; otherwise — here's my process." The right
              phrasing: "AI is part of my workflow: context, plan, small steps,
              reviewing every line; I use it where it's strong, verify where
              it's weak, and only within the security policy."
            </>
          }
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="AI — ускоритель с процессом: контекст → план → маленькие диффы → ревью каждой строки → тесты; одобренные инструменты, никаких секретов; ты владеешь кодом, который коммитишь."
          en="AI is an accelerator with a process: context → plan → small diffs → review every line → tests; approved tools, no secrets; you own the code you commit."
        />
      </div>
    </>
  );
}
