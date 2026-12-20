// «Как пройти ассессмент» — стратегия для панели из 3 интервьюеров.
// Структура опирается на лист оценки интервьюера (~/Downloads/temp.xlsx):
// Submitted/Proposed level, оценка по темам, Green/Red flags, Overall impression.
import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, L } from "../InterviewBlocks";
import { useLang } from "../../LangContext";
import { Points, Terms } from "../../glossary/Terms";

type Bi = { ru: string; en: string };

function BiList({ items, ordered = false }: { items: Bi[]; ordered?: boolean }) {
  const lang = useLang();
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag style={{ margin: "6px 0", paddingLeft: 22 }}>
      {items.map((it, i) => (
        <li key={i} style={{ margin: "4px 0" }}><Terms text={lang === "en" ? it.en : it.ru} /></li>
      ))}
    </Tag>
  );
}

type Ask = { q: Bi; a: Bi };

type Persona = {
  icon: string;
  role: Bi;
  checks: Bi;
  asks: Ask[];
  win: Bi;
};

const PERSONAS: Persona[] = [
  {
    icon: "🛠️",
    role: { ru: "Технический эксперт (RN / mobile)", en: "Technical expert (RN / mobile)" },
    checks: {
      ru: "Глубину: понимаешь ли ты, КАК работает платформа, а не только как ею пользоваться.",
      en: "Depth: do you understand HOW the platform works, not just how to use it.",
    },
    asks: [
      {
        q: { ru: "New Architecture: JSI, Fabric, TurboModules, Hermes — что изменилось и зачем?", en: "New Architecture: JSI, Fabric, TurboModules, Hermes — what changed and why?" },
        a: {
          ru: "Асинхронный bridge с JSON-сериализацией заменили на JSI — C++-интерфейс, через который JS напрямую держит ссылки на нативные объекты, вызовы могут быть синхронными. Fabric — новый рендерер: C++ shadow tree, синхронный layout, поддержка concurrent-фич React. TurboModules грузятся лениво и типизируются через Codegen из TS-спеки. Hermes исполняет заранее скомпилированный bytecode — быстрее старт и меньше памяти. С RN 0.76 всё это включено по умолчанию, старые модули работают через interop layer.",
          en: "The asynchronous bridge with JSON serialization was replaced by JSI — a C++ interface through which JS holds direct references to native objects; calls can be synchronous. Fabric is the new renderer: a C++ shadow tree, synchronous layout, support for React concurrent features. TurboModules load lazily and are typed via Codegen from a TS spec. Hermes runs precompiled bytecode — faster startup and less memory. Since RN 0.76 all of this is on by default; legacy modules work via the interop layer.",
        },
      },
      {
        q: { ru: "Приложение тормозит / долго стартует — как будешь искать причину?", en: "The app is janky / starts slowly — how do you find the cause?" },
        a: {
          ru: "Сначала измеряю, а не угадываю. Для тормозов — Perf Monitor: проседает JS FPS (лишние ре-рендеры, тяжёлый JS) или UI FPS (тяжёлые view, анимации), плюс React DevTools profiler. Для старта — замер TTI по фазам: нативная инициализация, загрузка бандла, первый рендер. Типичные фиксы: memo и стабильные пропсы, FlashList, анимации на Reanimated, Hermes, lazy-экраны, отложенная инициализация SDK. В конце снова меряю, чтобы подтвердить эффект цифрами.",
          en: "I measure first instead of guessing. For jank — the Perf Monitor: is it JS FPS (extra re-renders, heavy JS) or UI FPS (heavy views, animations), plus the React DevTools profiler. For startup — TTI measured by phase: native init, bundle load, first render. Typical fixes: memo and stable props, FlashList, animations on Reanimated, Hermes, lazy screens, deferred SDK init. Finally I measure again to confirm the effect with numbers.",
        },
      },
      {
        q: { ru: "Нативные модули, OS-specific код, навигация, списки, анимации.", en: "Native modules, OS-specific code, navigation, lists, animations." },
        a: {
          ru: "Нативный модуль — когда нет JS API (вендорский SDK, Bluetooth, фоновые задачи): сначала ищу готовый, свой пишу через Expo Modules API или TurboModule. Различия платформ — Platform.select и файлы .ios/.android: разрешения, Back на Android, safe area, клавиатура, тени. Навигация — условные стеки для auth, типизированные маршруты, валидация deep links. Длинные списки — FlashList или настроенный FlatList, никогда ScrollView. Анимации — на UI-потоке через Reanimated.",
          en: "A native module — when there's no JS API (a vendor SDK, Bluetooth, background work): first I look for an existing one, my own goes via the Expo Modules API or a TurboModule. Platform differences — Platform.select and .ios/.android files: permissions, Android Back, safe area, keyboard, shadows. Navigation — conditional stacks for auth, typed routes, deep-link validation. Long lists — FlashList or a tuned FlatList, never a ScrollView. Animations — on the UI thread via Reanimated.",
        },
      },
      {
        q: { ru: "JS Core и React под капотом: event loop, closures, reconciliation, хуки.", en: "JS Core and React internals: event loop, closures, reconciliation, hooks." },
        a: {
          ru: "Event loop: сначала синхронный код, потом вся очередь microtasks (Promise.then, await), потом следующая macrotask (setTimeout). Closure — функция помнит переменные места, где создана; отсюда «устаревшие замыкания» в хуках. Reconciliation сравнивает дерево по типу и key и обновляет только изменившееся; поэтому key в списках — стабильный id, а не индекс. Хуки вызываются в одном и том же порядке на каждом рендере, поэтому их нельзя ставить в условия и циклы. Подробно — в разделах JS Core и React раздела «Собес».",
          en: "Event loop: synchronous code first, then the whole microtask queue (Promise.then, await), then the next macrotask (setTimeout). A closure — a function remembers the variables of where it was created; hence 'stale closures' in hooks. Reconciliation compares the tree by type and key and updates only what changed; that's why list keys are stable ids, not indexes. Hooks are called in the same order on every render, so they can't go inside conditions or loops. Details — in the JS Core and React sections of the Interview area.",
        },
      },
    ],
    win: {
      ru: "Отвечай слоями: суть за 20–30 секунд → механизм → когда применяю и когда НЕТ → пример из проекта. Он будет копать «почему?» — это нормально, это проверка глубины, а не придирка.",
      en: "Answer in layers: the gist in 20–30 seconds → the mechanism → when I use it and when NOT → an example from a project. They will keep asking 'why?' — that's a depth check, not nitpicking.",
    },
  },
  {
    icon: "🏛️",
    role: { ru: "Архитектор / EnginX-эксперт", en: "Architect / engineering-practices expert" },
    checks: {
      ru: "Инженерную зрелость: решения, компромиссы, качество, процессы, AI-практики.",
      en: "Engineering maturity: decisions, trade-offs, quality, processes, AI practices.",
    },
    asks: [
      {
        q: { ru: "Как структурируешь большое RN-приложение? Где живёт server state, где client state?", en: "How do you structure a large RN app? Where does server state live vs client state?" },
        a: {
          ru: "По фичам (вертикальные слайсы) с публичным API у каждой фичи; внутри — UI, хуки/view-model, domain и data-слой. Общее — в shared или пакетах монорепо, границы закрепляю линтером, решения — в ADR. Server state — в TanStack Query или RTK Query (кэш, инвалидация, ретраи), client state — локально или в Zustand/Redux, Context — для редко меняющегося. Не копирую ответы API в Redux вручную.",
          en: "By feature (vertical slices) with a public API per feature; inside — UI, hooks/view-model, domain and a data layer. Shared code goes to shared or monorepo packages, boundaries are enforced by lint, decisions recorded in ADRs. Server state — in TanStack Query or RTK Query (cache, invalidation, retries), client state — local or in Zustand/Redux, Context — for rarely changing values. I don't manually copy API responses into Redux.",
        },
      },
      {
        q: { ru: "Design patterns / antipatterns, SOLID, testing pyramid, static analysis.", en: "Design patterns / antipatterns, SOLID, the testing pyramid, static analysis." },
        a: {
          ru: "Паттерны: Adapter/Facade над SDK, Repository для данных, Observer, Strategy, DI через Provider, композиция хуками. Антипаттерны: god component, prop drilling, useEffect как обработчик событий, server state в Redux — убираю постепенно, под тестами. SOLID в React: один компонент — одна ответственность, расширение через props и children, зависимость от абстракций. Пирамида: много unit (Jest), меньше компонентных (RNTL), немного e2e (Detox/Maestro). Статанализ: TypeScript strict, ESLint, Prettier — обязательные проверки в CI.",
          en: "Patterns: Adapter/Facade over SDKs, Repository for data, Observer, Strategy, DI via Provider, composition with hooks. Antipatterns: god components, prop drilling, useEffect as an event handler, server state in Redux — removed gradually, under tests. SOLID in React: one component — one responsibility, extension via props and children, depend on abstractions. The pyramid: lots of unit tests (Jest), fewer component tests (RNTL), a few e2e (Detox/Maestro). Static analysis: TypeScript strict, ESLint, Prettier — required checks in CI.",
        },
      },
      {
        q: { ru: "CI/CD для мобайла, релизы, OTA, feature flags, мониторинг.", en: "Mobile CI/CD, releases, OTA, feature flags, monitoring." },
        a: {
          ru: "На PR — линт, tsc и тесты как обязательные проверки. Сборка через Fastlane или EAS, подпись — секреты в CI. Дистрибуция: TestFlight и internal track → staged rollout в сторах. OTA (EAS Update) — только JS и ассеты, совместимость по runtimeVersion. Feature flags и kill switch — чтобы выключить проблемную фичу без релиза. Мониторинг: Sentry или Crashlytics с source maps, crash-free rate, ANR, время старта.",
          en: "On PRs — lint, tsc and tests as required checks. Builds via Fastlane or EAS, signing — secrets in CI. Distribution: TestFlight and the internal track → staged rollout in the stores. OTA (EAS Update) — JS and assets only, compatibility via runtimeVersion. Feature flags and a kill switch — to turn off a broken feature without a release. Monitoring: Sentry or Crashlytics with source maps, crash-free rate, ANR, startup time.",
        },
      },
      {
        q: { ru: "Безопасность: OWASP, хранение токенов, pinning.", en: "Security: OWASP, token storage, pinning." },
        a: {
          ru: "Ориентируюсь на OWASP MASVS и Mobile Top 10. Токены — только в Keychain/Keystore: короткий access, ротируемый refresh, отзыв при логауте. Секретов в бандле нет — он извлекается, секреты на бэкенде. Только HTTPS; certificate pinning — для чувствительных приложений и обязательно с резервным пином, иначе ротация сертификата сломает приложение. Плюс валидация deep links, логи без персональных данных, App Attest / Play Integrity как дополнительный слой.",
          en: "I follow OWASP MASVS and the Mobile Top 10. Tokens — only in the Keychain/Keystore: a short-lived access token, a rotating refresh token, revocation at logout. No secrets in the bundle — it can be extracted; secrets live on the backend. HTTPS only; certificate pinning — for sensitive apps and always with a backup pin, otherwise certificate rotation breaks the app. Plus deep-link validation, logs without personal data, App Attest / Play Integrity as an extra layer.",
        },
      },
      {
        q: { ru: "Как используешь AI в разработке и как контролируешь качество AI-кода?", en: "How do you use AI in development and how do you control the quality of AI code?" },
        a: {
          ru: "Workflow: даю контекст и правила проекта → прошу план → генерирую маленькими шагами → ревьюю каждую строку как чужой PR → тесты. Где помогает: boilerplate, тесты, миграции, скрипты, разбор legacy. Где слаб: новая архитектура, нативные нюансы RN, свежие API библиотек. Риски: выдуманные API и пакеты, устаревший код, утечка секретов — поэтому проверяю пакеты и документацию и не отправляю код под NDA в публичные инструменты. Принцип: я отвечаю за код, который коммичу.",
          en: "Workflow: give context and project rules → ask for a plan → generate in small steps → review every line like someone else's PR → tests. Where it helps: boilerplate, tests, migrations, scripts, understanding legacy code. Where it's weak: novel architecture, RN native quirks, fresh library APIs. Risks: hallucinated APIs and packages, outdated code, leaked secrets — so I verify packages and docs and never send NDA code to public tools. The principle: I own the code I commit.",
        },
      },
      {
        q: { ru: "System design: «спроектируй чат / ленту с offline-режимом».", en: "System design: 'design a chat / feed with offline support'." },
        a: {
          ru: "Сначала требования: объёмы, real-time, offline, медиа, платформы, нефункциональные — батарея и трафик. Потом схема: клиент, API (REST или GraphQL, cursor-пагинация), push, CDN. Клиент: локальная БД как источник для UI, outbox-очередь с idempotency key, optimistic updates, ретраи с backoff, разрешение конфликтов. Real-time — WebSocket с переподключением при возврате на передний план, в фоне — пуши. В конце — мониторинг, аналитика, безопасность и как это масштабировать.",
          en: "Requirements first: volume, real time, offline, media, platforms, non-functional — battery and data usage. Then a diagram: client, API (REST or GraphQL, cursor pagination), push, CDN. Client: a local DB as the UI's source, an outbox queue with idempotency keys, optimistic updates, retries with backoff, conflict resolution. Real time — a WebSocket reconnecting on foreground, push in the background. Finally — monitoring, analytics, security and how it scales.",
        },
      },
    ],
    win: {
      ru: "Ключевое слово — trade-off. На любое «что выберешь?» отвечай: «зависит от X и Y; при X — вот это, потому что…, цена — вот такая». Называй критерии выбора, а не любимую библиотеку.",
      en: "The keyword is trade-off. For any 'what would you choose?' answer: 'it depends on X and Y; with X I'd pick this, because…, and the cost is…'. Name the selection criteria, not your favourite library.",
    },
  },
  {
    icon: "🤝",
    role: { ru: "People / Delivery (менеджер, RM, лид)", en: "People / Delivery (manager, RM, lead)" },
    checks: {
      ru: "Поведение senior: ответственность, влияние на команду, коммуникация, работа с бизнесом.",
      en: "Senior behaviour: ownership, influence on the team, communication, working with the business.",
    },
    asks: [
      {
        q: { ru: "Расскажи о самой сложной проблеме на проекте и как ты её решил.", en: "Tell me about the hardest problem on your project and how you solved it." },
        a: {
          ru: "STAR за 2 минуты: ситуация и ставки коротко, задача — что требовалось от тебя, основное время — на твои действия (гипотезы, замеры, почему такое решение), результат в цифрах и вывод — что изменил, чтобы не повторилось. Говори «я», а не «мы». Шаблоны технических историй — на странице «Проблемы и как я их решал», свою историю заполни в «Мои истории».",
          en: "STAR in 2 minutes: the situation and stakes briefly, the task — what was required of you, most of the time on your actions (hypotheses, measurements, why that solution), the result in numbers and the lesson — what you changed so it won't recur. Say 'I', not 'we'. Technical story templates are on 'Problems I solved'; fill in your own in 'My stories'.",
        },
      },
      {
        q: { ru: "Конфликт с коллегой / несогласие с лидом или PM — как разрулил?", en: "A conflict with a colleague / disagreement with a lead or PM — how did you handle it?" },
        a: {
          ru: "Сначала выслушать и понять контекст другой стороны — часто у неё есть информация, которой нет у тебя. Перейти от эмоций к фактам и общей цели, разговор один на один, а не в комментариях к PR. Принести аргументы и данные, при сомнениях — PoC, риски зафиксировать письменно. Если решение принято не в твою пользу — disagree and commit. В истории обязательно результат и то, какими стали рабочие отношения; никого не обвинять.",
          en: "First listen and understand the other side's context — they often have information you don't. Move from emotions to facts and the shared goal, a one-on-one rather than PR comments. Bring arguments and data, a PoC when in doubt, write the risks down. If the decision doesn't go your way — disagree and commit. The story must include the result and how the working relationship turned out; blame no one.",
        },
      },
      {
        q: { ru: "Сорванный дедлайн, ошибка в проде — что сделал и чему научился?", en: "A missed deadline, a production bug — what did you do and what did you learn?" },
        a: {
          ru: "Реальная своя ситуация, без перекладывания ответственности. Как быстро сообщил команде и стейкхолдерам, как снизил ущерб — остановил rollout, флаг, OTA-фикс, урезанный объём к сроку. Потом root cause и blameless postmortem. Главное — что изменилось в процессе: тест, чек-лист релиза, алерт, буфер в оценках. Ответ «ошибок не было» — red flag.",
          en: "A real situation of your own, no shifting blame. How quickly you told the team and stakeholders, how you limited the damage — halted the rollout, a flag, an OTA fix, reduced scope for the deadline. Then the root cause and a blameless postmortem. The key part — what changed in the process: a test, a release checklist, an alert, a buffer in estimates. 'I've made no mistakes' is a red flag.",
        },
      },
      {
        q: { ru: "Менторство, онбординг, code review, как поднимаешь планку команды.", en: "Mentoring, onboarding, code review, how you raise the team's bar." },
        a: {
          ru: "Онбординг: план на первые недели, buddy, задачи нарастающей сложности. Менторство: работа в паре, регулярный фидбек, постепенная передача ownership. Code review как обучение: объясняю «почему», хвалю хорошие решения, крупное обсуждаю голосом. Планку поднимаю системно: стандарты и линт-правила, обязательные проверки в CI, шаблоны PR, внутренние доклады и документация. Результат — в цифрах: когда новичок стал самостоятельным, меньше замечаний на ревью.",
          en: "Onboarding: a plan for the first weeks, a buddy, tasks of growing complexity. Mentoring: pairing, regular feedback, gradually handing over ownership. Code review as teaching: I explain 'why', praise good solutions, discuss big things by voice. I raise the bar systematically: standards and lint rules, required CI checks, PR templates, internal talks and docs. The result in numbers: when the newcomer became independent, fewer review comments.",
        },
      },
      {
        q: { ru: "Оценки, «нет» бизнесу, техдолг, приоритеты.", en: "Estimates, saying 'no' to the business, tech debt, priorities." },
        a: {
          ru: "Оценки даю диапазоном с допущениями, неизвестное снимаю spike-ом и переоцениваю, когда узнаю больше. «Нет» звучит как варианты: урезанный MVP, поэтапно, за feature flag — с рисками каждого; качество тихо не жертвую. Техдолг перевожу на язык бизнеса — скорость фич, крэши, время релиза — и гашу маленькими шагами рядом с фичами. Приоритеты обсуждаю с PM через влияние и стоимость, а договорённости фиксирую письменно.",
          en: "I give estimates as a range with assumptions, remove unknowns with a spike and re-estimate as I learn more. 'No' sounds like options: a cut-down MVP, phased delivery, behind a feature flag — each with its risks; I never quietly sacrifice quality. I translate tech debt into business terms — feature speed, crashes, release time — and pay it down in small steps alongside features. I discuss priorities with the PM through impact and cost and put agreements in writing.",
        },
      },
      {
        q: { ru: "Как AI изменил твою работу и работу команды?", en: "How has AI changed your work and your team's work?" },
        a: {
          ru: "Конкретно и честно: какие задачи ускорились — тесты, миграции, boilerplate, разбор чужого кода — и примерно насколько. Командные договорённости: какие инструменты разрешены, что нельзя отправлять (секреты, NDA, персональные данные), AI-код проходит ту же планку ревью, общий контекст и правила проекта для AI. И пример, где AI подвёл — несуществующий API или устаревший подход — и как это поймали на ревью или тестах.",
          en: "Concretely and honestly: which tasks got faster — tests, migrations, boilerplate, understanding unfamiliar code — and roughly by how much. Team agreements: which tools are allowed, what must not be sent (secrets, NDA code, personal data), AI code meets the same review bar, shared context and project rules for AI. And an example where AI failed — a non-existent API or an outdated approach — and how it was caught in review or tests.",
        },
      },
    ],
    win: {
      ru: "Только STAR и только конкретика: «Я сделал…», цифры результата, вывод «что сделал бы иначе». Готовые истории — во вкладке «Мои истории». Одна история может закрыть несколько вопросов.",
      en: "STAR and specifics only: 'I did…', numbers in the result, a lesson 'what I'd do differently'. Prepared stories live in 'My stories'. One story can cover several questions.",
    },
  },
];

const SCORECARD: Bi[] = [
  { ru: "Submitted level → Proposed level: заявленный уровень vs тот, который тебе поставят по итогу.", en: "Submitted level → Proposed level: the level you applied for vs the one you end up with." },
  { ru: "Tech skills check: по каждой теме (JS Core, React, Redux, Native, GraphQL, TS, EnginX) — уровень + Good points / Bad points.", en: "Tech skills check: per topic (JS Core, React, Redux, Native, GraphQL, TS, EnginX) — a level + good points / bad points." },
  { ru: "Green flags / Red flags: короткие пометки по ходу. Каждый ответ добавляет либо зелёный, либо красный флаг.", en: "Green flags / red flags: short notes during the interview. Every answer adds either a green or a red flag." },
  { ru: "Overall impression + Proceed: итоговое впечатление, ради которого и стоит работать над подачей.", en: "Overall impression + proceed: the final impression — the reason delivery matters as much as knowledge." },
];

const SENIOR_VS_MIDDLE: { topic: Bi; middle: Bi; senior: Bi }[] = [
  {
    topic: { ru: "Технический вопрос", en: "Technical question" },
    middle: { ru: "Даёт определение и пример API.", en: "Gives a definition and an API example." },
    senior: { ru: "Механизм + когда НЕ использовать + цена решения + случай из практики.", en: "Mechanism + when NOT to use it + the cost + a real case." },
  },
  {
    topic: { ru: "Выбор технологии", en: "Choosing a technology" },
    middle: { ru: "«Мы используем Redux, он хороший».", en: "'We use Redux, it's good.'" },
    senior: { ru: "Критерии, альтернативы, почему отказались от них, как откатиться.", en: "Criteria, alternatives, why they were rejected, how to roll back." },
  },
  {
    topic: { ru: "Проблема на проекте", en: "A problem on the project" },
    middle: { ru: "«Был баг, я его пофиксил».", en: "'There was a bug, I fixed it.'" },
    senior: { ru: "Измерил → нашёл root cause → исправил → предотвратил повтор (тест, линт, процесс).", en: "Measured → found the root cause → fixed → prevented recurrence (test, lint, process)." },
  },
  {
    topic: { ru: "Масштаб влияния", en: "Scope of impact" },
    middle: { ru: "Свои задачи.", en: "Own tasks." },
    senior: { ru: "Фича целиком, команда, процесс, бизнес-метрика.", en: "The whole feature, the team, the process, a business metric." },
  },
  {
    topic: { ru: "Неопределённость", en: "Ambiguity" },
    middle: { ru: "Ждёт уточнённую задачу.", en: "Waits for a clarified task." },
    senior: { ru: "Сам задаёт вопросы, предлагает варианты, делает spike, фиксирует допущения.", en: "Asks the questions, proposes options, runs a spike, writes down the assumptions." },
  },
];

const TECH_FORMULA: Bi[] = [
  { ru: "Суть одной фразой (20–30 сек) — интервьюер сразу видит, что ты знаешь ответ.", en: "The gist in one sentence (20–30 s) — the interviewer immediately sees you know it." },
  { ru: "Как это работает под капотом — 2–3 предложения механизма.", en: "How it works under the hood — 2–3 sentences of mechanism." },
  { ru: "Когда применяю и когда НЕ применяю — trade-offs, альтернативы.", en: "When I use it and when I DON'T — trade-offs, alternatives." },
  { ru: "Пример из своего проекта (лучше с цифрой).", en: "An example from my own project (ideally with a number)." },
  { ru: "Подводный камень, на котором обычно ошибаются — это сильный green flag.", en: "A pitfall people usually miss — a strong green flag." },
  { ru: "Стоп и «Раскрыть подробнее какой-то аспект?» — не монолог больше 2–3 минут.", en: "Stop and ask 'Shall I go deeper into any part?' — no monologues over 2–3 minutes." },
];

const DONT_KNOW: Bi[] = [
  { ru: "«С этим я на практике не сталкивался, но рассуждал бы так: …» — и логика от первых принципов.", en: "'I haven't dealt with this in practice, but I'd reason like this: …' — then logic from first principles." },
  { ru: "«Точный API не вспомню, но идея такая: … В работе я бы сверился с документацией».", en: "'I don't remember the exact API, but the idea is: … At work I'd check the docs.'" },
  { ru: "«Ближайшее, с чем я работал, — X; думаю, здесь похожий механизм, потому что…»", en: "'The closest thing I've worked with is X; I'd expect a similar mechanism here, because…'" },
  { ru: "НЕ выдумывать. Уверенный неверный ответ — red flag хуже, чем честное «не знаю, но…».", en: "Do NOT make things up. A confident wrong answer is a worse red flag than an honest 'I don't know, but…'." },
];

const GREEN: Bi[] = [
  { ru: "Говорит о trade-offs и называет цену своих решений.", en: "Talks about trade-offs and names the cost of their decisions." },
  { ru: "Начинает с измерений («сначала профилирую»), а не с догадок.", en: "Starts with measurement ('first I profile'), not guesses." },
  { ru: "Истории с «я», цифрами и выводами.", en: "Stories with 'I', numbers and lessons learned." },
  { ru: "Думает о команде: ревью, менторство, стандарты, документация.", en: "Thinks about the team: reviews, mentoring, standards, documentation." },
  { ru: "Связывает технику с бизнесом: метрики, пользователи, сроки, риски.", en: "Connects tech with business: metrics, users, deadlines, risks." },
  { ru: "Осознанно использует AI и проверяет его результат.", en: "Uses AI deliberately and verifies its output." },
  { ru: "Задаёт уточняющие вопросы перед ответом на открытую задачу.", en: "Asks clarifying questions before answering an open-ended task." },
];

const RED: Bi[] = [
  { ru: "«Мы сделали…» без единого «я» — непонятен твой вклад.", en: "'We did…' without a single 'I' — your contribution is unclear." },
  { ru: "Обвинять команду, PM, бэкенд, прошлую компанию.", en: "Blaming the team, the PM, the backend, the previous company." },
  { ru: "Одна «любимая» технология на все случаи, без альтернатив.", en: "One 'favourite' technology for everything, no alternatives." },
  { ru: "Уверенный ответ, который оказывается неверным.", en: "A confident answer that turns out to be wrong." },
  { ru: "Монолог на 5 минут не по вопросу.", en: "A 5-minute monologue that misses the question." },
  { ru: "«AI пишет за меня весь код» или «AI не пользуюсь вообще».", en: "'AI writes all my code' or 'I don't use AI at all'." },
  { ru: "Нет результата в истории — проблема была, а чем закончилось, неясно.", en: "No result in the story — there was a problem, but how it ended is unclear." },
  { ru: "Спорить с интервьюером ради победы вместо обсуждения.", en: "Arguing with the interviewer to win instead of discussing." },
];

const PANEL_TIPS: Bi[] = [
  { ru: "В начале запомни имена и роли всех троих — по роли понятно, какие вопросы будут дальше.", en: "At the start, note the names and roles of all three — the role tells you what's coming." },
  { ru: "Отвечай тому, кто спросил, но периодически смотри на всех (в онлайне — в камеру).", en: "Answer the person who asked, but look at everyone from time to time (online — into the camera)." },
  { ru: "Если вопрос размытый — уточни: «Вы имеете в виду X или Y?». Это плюс, а не слабость.", en: "If a question is vague, clarify: 'Do you mean X or Y?'. It's a plus, not a weakness." },
  { ru: "Пауза 3–5 секунд на обдумывание — нормально. Можно сказать «Дайте секунду подумать».", en: "A 3–5 second pause to think is fine. You can say 'Give me a second to think'." },
  { ru: "После длинного ответа: «Ответил на вопрос или раскрыть подробнее?»", en: "After a long answer: 'Did that answer your question, or shall I go deeper?'" },
  { ru: "Перебили — значит, услышали достаточно. Не обижайся, переходи к их вопросу.", en: "If they interrupt, they've heard enough. Don't take offence — move to their question." },
  { ru: "Вопросы будут прыгать между темами и людьми — это специально. Сбросил контекст, ответил.", en: "Questions will jump between topics and people — on purpose. Reset context, answer." },
  { ru: "Можно держать перед собой лист с 5–6 ключевыми историями (заголовки, не текст).", en: "You may keep a sheet with 5–6 key stories in front of you (headlines, not scripts)." },
];

const INTRO: Bi[] = [
  { ru: "Кто я: «React Native-разработчик, N лет в коммерческой разработке, из них M — на RN».", en: "Who I am: 'A React Native developer, N years in commercial development, M of them on RN.'" },
  { ru: "Масштаб: домены, размер приложений/аудитории, размер команды.", en: "Scale: domains, size of apps/audience, team size." },
  { ru: "Моя зона ответственности сейчас: фичи целиком, архитектура, релизы, ревью, менторство.", en: "My current scope: whole features, architecture, releases, reviews, mentoring." },
  { ru: "1–2 достижения с цифрами (ускорил старт на X%, снизил крэши до Y%).", en: "1–2 achievements with numbers (cut startup time by X%, brought crashes down to Y%)." },
  { ru: "Как использую AI в работе — одной фразой (это точно спросят).", en: "How I use AI at work — one sentence (they will ask)." },
  { ru: "Почему senior: «уже работаю на этом уровне — вот примеры» (не «хочу расти»).", en: "Why senior: 'I'm already working at this level — here are examples' (not 'I want to grow')." },
];

const ASK_THEM: Bi[] = [
  { ru: "Что для вас отличает сильного senior от middle в этой команде/проекте?", en: "What distinguishes a strong senior from a middle on this team/project for you?" },
  { ru: "Какие ожидания от senior через 3–6 месяцев?", en: "What would you expect from a senior after 3–6 months?" },
  { ru: "Какие главные технические вызовы сейчас у проекта?", en: "What are the main technical challenges on the project right now?" },
  { ru: "Как устроены релизы и code review в команде?", en: "How do releases and code review work in the team?" },
  { ru: "Как в компании относятся к AI-инструментам — есть политика, корпоративные аккаунты?", en: "What's the company stance on AI tools — is there a policy, enterprise accounts?" },
  { ru: "Будет ли фидбек по итогам ассессмента — и в каком формате?", en: "Will I get feedback after the assessment — and in what form?" },
];

const PLAN: { when: Bi; items: Bi[] }[] = [
  {
    when: { ru: "🌙 Сегодня вечером (2–3 часа, не больше)", en: "🌙 Tonight (2–3 hours, no more)" },
    items: [
      { ru: "30 мин — «Мои истории»: заполнить 5–6 STAR-историй своими цифрами. Это самое важное.", en: "30 min — 'My stories': fill in 5–6 STAR stories with your own numbers. This matters most." },
      { ru: "20 мин — самопрезентация на 90 секунд, проговорить вслух 2–3 раза (RU и EN).", en: "20 min — a 90-second self-intro, say it out loud 2–3 times (RU and EN)." },
      { ru: "40 мин — Senior RN: New Architecture, Performance, Release — пробежать эталонные ответы.", en: "40 min — Senior RN: New Architecture, Performance, Release — skim the model answers." },
      { ru: "20 мин — AI в разработке: сформулировать СВОЙ workflow и пример.", en: "20 min — AI in development: put YOUR workflow and an example into words." },
      { ru: "30 мин — тест ассессмента (средний), разобрать ошибки; устная тренировка — 5–6 вопросов вслух.", en: "30 min — the assessment test (medium), review mistakes; oral practice — 5–6 questions out loud." },
      { ru: "Лечь вовремя. Сон даёт больше баллов, чем ещё одна тема в 2 часа ночи.", en: "Go to bed on time. Sleep earns more points than one more topic at 2 a.m." },
    ],
  },
  {
    when: { ru: "☀️ Утром", en: "☀️ In the morning" },
    items: [
      { ru: "Перечитать заголовки историй и самопрезентацию — не учить новое.", en: "Re-read story headlines and the self-intro — don't learn anything new." },
      { ru: "Проверить камеру, микрофон, интернет и демонстрацию экрана.", en: "Check camera, mic, internet and screen sharing." },
      { ru: "Вода, тихое место, уведомления выключены, зарядка подключена.", en: "Water, a quiet place, notifications off, charger plugged in." },
    ],
  },
  {
    when: { ru: "⏱️ За 10 минут", en: "⏱️ 10 minutes before" },
    items: [
      { ru: "Пробежать «Где могут подловить» ниже и список red flags.", en: "Skim 'Common traps' below and the red-flags list." },
      { ru: "Проговорить вслух первую фразу самопрезентации — голос «разогрет».", en: "Say the first sentence of your intro out loud — warm up your voice." },
      { ru: "Установка: это разговор коллег о работе, а не экзамен.", en: "Mindset: this is a conversation between colleagues about work, not an exam." },
    ],
  },
  {
    when: { ru: "🏁 После", en: "🏁 Afterwards" },
    items: [
      { ru: "Сразу записать вопросы, где плавал, — пригодится для следующего раунда и для фидбека.", en: "Right away, write down the questions you struggled with — useful for the next round and feedback." },
      { ru: "Если дадут фидбек — спокойно принять, задать уточняющие вопросы, без споров.", en: "If you get feedback — accept it calmly, ask clarifying questions, don't argue." },
    ],
  },
];

export default function HowToPass() {
  const lang = useLang();
  const t = (b: Bi) => (lang === "en" ? b.en : b.ru);

  return (
    <>
      <InterviewQuestion en="How do you pass a senior React Native assessment with a panel of three interviewers?">
        Как пройти senior-ассессмент по React Native, если спрашивают три интервьюера?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "An assessment is not a memory test — it checks whether I <b>already work
            like a senior</b>. So every answer has to show three things: <b>depth</b>{" "}
            (I know how it works, not only how to use it), <b>judgement</b> (I see
            trade-offs and know when NOT to use something) and <b>impact</b> (I
            influence the team, the product and the process, not only my tickets).
            For technical questions I answer in layers: gist → mechanism → when I use
            it and when I don't → an example from my project. For behavioural ones I
            use <b>STAR</b> with 'I', numbers and a lesson learned. If I don't know
            something, I say so honestly and reason out loud instead of guessing. And
            I treat it as a conversation of colleagues: I clarify questions, check that
            I answered what was asked, and don't monologue."
          </>
        }
      >
        «Ассессмент — не проверка памяти, а проверка того, что я <b>уже работаю как
        senior</b>. Поэтому каждый ответ должен показать три вещи: <b>глубину</b>{" "}
        (понимаю, как это работает, а не только как пользоваться), <b>суждение</b>{" "}
        (вижу trade-offs и знаю, когда НЕ применять) и <b>влияние</b> (влияю на
        команду, продукт и процесс, а не только на свои тикеты). На технические
        вопросы отвечаю слоями: суть → механизм → когда применяю и когда нет →
        пример из проекта. На поведенческие — по <b>STAR</b>, с «я», цифрами и
        выводом. Если чего-то не знаю — честно говорю и рассуждаю вслух, а не
        угадываю. И веду это как разговор коллег: уточняю вопросы, проверяю, что
        ответил на то, что спросили, и не ухожу в монолог.»
      </ModelAnswer>

      <SectionTitle en="Who is on the panel and what each one checks">Кто в панели и что проверяет каждый</SectionTitle>
      <p className="hint">
        <L
          ru="Роли — типичная раскладка для senior-ассессмента; на практике они пересекаются, и спросить может любой о чём угодно. По представлению в начале поймёшь, кто есть кто."
          en="These roles are the typical split for a senior assessment; in practice they overlap and anyone can ask anything. You'll tell who is who from the introductions."
        />
      </p>
      {PERSONAS.map((p) => (
        <div className="card" key={p.role.en}>
          <h3>{p.icon} {t(p.role)}</h3>
          <p><b><L ru="Проверяет: " en="Checks: " /></b><Terms text={t(p.checks)} /></p>
          <p style={{ margin: "8px 0 0" }}><b><L ru="Типичные вопросы" en="Typical questions" /></b> <span className="hint"><L ru="(нажми — откроется ответ)" en="(click to open the answer)" /></span></p>
          <div>
            {p.asks.map((ask) => (
              <details key={ask.q.en} className="qa-item">
                <summary>{t(ask.q)}</summary>
                <div className="qa-body"><Points text={t(ask.a)} /></div>
              </details>
            ))}
          </div>
          <div className="explain"><b><L ru="Как выиграть: " en="How to win: " /></b><Terms text={t(p.win)} /></div>
        </div>
      ))}

      <SectionTitle en="How they score you">Как тебя оценивают</SectionTitle>
      <div className="card">
        <p>
          <L
            ru={<>У интервьюеров есть лист оценки (он же — твой чек-лист подготовки). В нём:</>}
            en={<>Interviewers fill in a scorecard (the same sheet as your prep checklist). It contains:</>}
          />
        </p>
        <BiList items={SCORECARD} />
        <div className="explain">
          <L
            ru={<>Вывод: важен не только правильный ответ, но и <b>как</b> он подан. Цель каждого ответа — заработать green flag, а не просто «не ошибиться».</>}
            en={<>Takeaway: not only the right answer matters, but <b>how</b> you deliver it. The goal of every answer is to earn a green flag, not just "not to be wrong".</>}
          />
        </div>
      </div>

      <div className="card">
        <h3><L ru="Middle vs Senior: как звучит разница" en="Middle vs Senior: what the difference sounds like" /></h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: 6 }}><L ru="Ситуация" en="Situation" /></th>
                <th style={{ textAlign: "left", padding: 6 }}>Middle</th>
                <th style={{ textAlign: "left", padding: 6 }}>Senior</th>
              </tr>
            </thead>
            <tbody>
              {SENIOR_VS_MIDDLE.map((r) => (
                <tr key={r.topic.en} style={{ borderTop: "1px solid #ddd" }}>
                  <td style={{ padding: 6, fontWeight: 600 }}>{t(r.topic)}</td>
                  <td style={{ padding: 6 }}><Terms text={t(r.middle)} /></td>
                  <td style={{ padding: 6 }}><Terms text={t(r.senior)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SectionTitle en="How to answer">Как отвечать</SectionTitle>
      <div className="card">
        <h3><L ru="🧩 Технический вопрос: формула ответа" en="🧩 Technical question: the answer formula" /></h3>
        <BiList items={TECH_FORMULA} ordered />
        <p className="hint">
          <L
            ru={<>Пример: «Что такое JSI?» → «Это C++-интерфейс, через который JS напрямую держит ссылки на нативные объекты — без сериализации через bridge (суть). Вызовы могут быть синхронными, на нём построены TurboModules и Fabric (механизм). Синхронный вызов тяжёлого нативного метода заблокирует JS-поток — поэтому тяжёлое оставляю async (подвох). На проекте при переходе на New Architecture это дало… (опыт)».</>}
            en={<>Example: "What is JSI?" → "It's a C++ interface that lets JS hold direct references to native objects — no serialization over the bridge (gist). Calls can be synchronous; TurboModules and Fabric are built on it (mechanism). A synchronous call into a heavy native method blocks the JS thread — so I keep heavy work async (pitfall). On my project, moving to the New Architecture gave us… (experience)".</>}
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="⭐ Поведенческий вопрос: STAR за 2 минуты" en="⭐ Behavioural question: STAR in 2 minutes" /></h3>
        <BiList
          ordered
          items={[
            { ru: "Situation (15 сек) — контекст: проект, команда, что было на кону.", en: "Situation (15 s) — context: project, team, what was at stake." },
            { ru: "Task (10 сек) — что требовалось именно от тебя.", en: "Task (10 s) — what was required from YOU." },
            { ru: "Action (60 сек) — что ТЫ сделал, по шагам, с техническими деталями и почему так.", en: "Action (60 s) — what YOU did, step by step, with technical details and why." },
            { ru: "Result (20 сек) — цифры, последствия для команды/бизнеса.", en: "Result (20 s) — numbers, the effect on the team/business." },
            { ru: "+ Lesson (10 сек) — что сделал бы иначе / что внедрил, чтобы не повторилось.", en: "+ Lesson (10 s) — what you'd do differently / what you put in place so it won't recur." },
          ]}
        />
        <p className="hint">
          <L
            ru="Подробности и банк вопросов — на странице «Behavioral и STAR», готовые шаблоны технических историй — «Проблемы и как я их решал», свои истории — «Мои истории»."
            en="Details and the question bank are on 'Behavioral & STAR', ready-made technical story templates are on 'Problems I solved', and your own stories go in 'My stories'."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="🤷 Если не знаешь ответ" en="🤷 If you don't know the answer" /></h3>
        <BiList items={DONT_KNOW} />
      </div>

      <div className="card">
        <h3><L ru="👥 Как вести себя с панелью из трёх человек" en="👥 How to handle a panel of three" /></h3>
        <BiList items={PANEL_TIPS} />
      </div>

      <div className="card">
        <h3><L ru="🎙️ «Расскажи о себе» — 90 секунд" en="🎙️ 'Tell me about yourself' — 90 seconds" /></h3>
        <BiList items={INTRO} ordered />
        <p className="hint">
          <L
            ru="Это первый вопрос почти всегда — и он задаёт тон. Подготовь его заранее и проговори вслух. Заканчивай фразой, которая приглашает к вопросам по твоей сильной стороне."
            en="This is almost always the first question — and it sets the tone. Prepare it and say it out loud beforehand. End with a sentence that invites questions about your strong side."
          />
        </p>
      </div>


      <SectionTitle en="Flags">Флаги</SectionTitle>
      <div className="card">
        <h3>🟢 Green flags</h3>
        <BiList items={GREEN} />
      </div>
      <div className="redflag">
        <b>🔴 Red flags</b>
        <BiList items={RED} />
      </div>

      <div className="card">
        <h3><L ru="❓ Вопросы, которые стоит задать в конце" en="❓ Questions worth asking at the end" /></h3>
        <BiList items={ASK_THEM} />
        <p className="hint">
          <L ru="«Вопросов нет» в конце — упущенный шанс показать интерес и зрелость. Задай 1–2." en="'No questions' at the end is a missed chance to show interest and maturity. Ask 1–2." />
        </p>
      </div>

      <SectionTitle en="Preparation plan">План подготовки</SectionTitle>
      {PLAN.map((p) => (
        <div className="card" key={p.when.en}>
          <h3>{t(p.when)}</h3>
          <BiList items={p.items} />
        </div>
      ))}

      <Gotchas
        items={[
          {
            title: "«Какой у тебя самый большой недостаток?»",
            text: "Проверяют самоосознанность. Назови реальный, но не критичный для роли недостаток + что ты с ним уже делаешь («раньше брал слишком много сам — теперь раньше делегирую и делаю design review до кода»). «Я перфекционист» — шаблон, его не любят.",
            en: {
              title: "'What's your biggest weakness?'",
              text: "They check self-awareness. Name a real weakness that isn't critical for the role + what you already do about it ('I used to take too much on myself — now I delegate earlier and do a design review before coding'). 'I'm a perfectionist' is a cliché they dislike.",
            },
          },
          {
            title: "«Почему ты считаешь, что готов к senior?»",
            text: "Не «хочу расти», а доказательства: «уже веду фичи от оценки до релиза, ревьюю, менторю X человек, принял решение Y — вот результат». Senior — это констатация факта, а не мечта.",
            en: {
              title: "'Why do you think you're ready for senior?'",
              text: "Not 'I want to grow' but evidence: 'I already own features from estimate to release, review code, mentor X people, made decision Y — here's the result'. Senior is a statement of fact, not a dream.",
            },
          },
          {
            title: "«А что бы ты выбрал: Redux или Zustand / FlatList или FlashList?»",
            text: "Ловушка — назвать одно и замолчать. Правильно: критерии («размер команды, объём server state, нужен ли devtools/middleware»), выбор при этих условиях и цена выбора.",
            en: {
              title: "'Which would you pick: Redux or Zustand / FlatList or FlashList?'",
              text: "The trap is naming one and stopping. Correct: criteria ('team size, amount of server state, need for devtools/middleware'), the choice under those conditions and its cost.",
            },
          },
          {
            title: "Уточняющий вопрос «А почему не …?» после твоего ответа",
            text: "Это не значит, что ответ неверный — проверяют, рассматривал ли ты альтернативы. Спокойно: «Рассматривал, отказался, потому что…» или «Хороший вариант при условии X».",
            en: {
              title: "A follow-up 'Why not …?' after your answer",
              text: "It doesn't mean your answer was wrong — they check whether you considered alternatives. Stay calm: 'I considered it and rejected it because…' or 'A good option if X holds'.",
            },
          },
          {
            title: "«Расскажи про ошибку, которую ты допустил»",
            text: "Не отвечай «не припомню» и не рассказывай про чужую ошибку. Нужна реальная своя ошибка, твои действия по исправлению и что изменилось в процессе после неё (тест, чек-лист, мониторинг).",
            en: {
              title: "'Tell me about a mistake you made'",
              text: "Don't say 'I can't recall' and don't tell someone else's mistake. You need a real mistake of yours, your actions to fix it and what changed in the process afterwards (a test, a checklist, monitoring).",
            },
          },
        ]}
      />

      <div className="explain">
        <L
          ru={<>Одной строкой: <b>глубина + trade-offs + влияние</b>, истории по STAR со своими цифрами, честное «не знаю, но рассуждаю так» — и разговор, а не экзамен.</>}
          en={<>In one line: <b>depth + trade-offs + impact</b>, STAR stories with your own numbers, an honest "I don't know, but here's my reasoning" — and a conversation, not an exam.</>}
        />
      </div>
    </>
  );
}
