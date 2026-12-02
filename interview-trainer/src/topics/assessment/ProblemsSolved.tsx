import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, L } from "../InterviewBlocks";

// «Какие проблемы были на проекте и как ты их решал?» —
// структура ответа + 7 STAR-шаблонов из реальных RN-проблем с follow-up-ами.
// ВАЖНО: это шаблоны; пользователь подставляет свои реальные цифры.

type Bi = { ru: string; en: string };

type Story = {
  title: Bi;
  s: Bi;
  t: Bi;
  a: Bi[]; // шаги Action — списком, это самая важная часть
  r: Bi;
  followUps: { q: Bi; a: Bi }[];
};

const STORIES: Story[] = [
  {
    title: { ru: "A. Тормозящий длинный список (лента / каталог)", en: "A. A janky long list (feed / catalogue)" },
    s: { ru: "Лента на ~1000 карточек с картинками; на средних Android скролл проседал до 25–35 FPS, пустые белые области при быстром скролле.", en: "A feed of ~1000 cards with images; on mid-range Android scrolling dropped to 25–35 FPS, with blank areas on fast scroll." },
    t: { ru: "Я взял задачу: стабильные 55+ FPS на референсном устройстве без изменения дизайна.", en: "I took it on: a stable 55+ FPS on a reference device without changing the design." },
    a: [
      { ru: "Замерил: Perf Monitor (JS vs UI FPS), React DevTools Profiler — выяснил, что падает JS-поток: каждый item ре-рендерился при любом изменении ленты.", en: "Measured: Perf Monitor (JS vs UI FPS) and the React DevTools Profiler — it was the JS thread: every item re-rendered on any feed change." },
      { ru: "Стабильный keyExtractor по id (был index), React.memo на item, useCallback для renderItem/обработчиков, вынес инлайн-объекты стилей.", en: "Stable keyExtractor by id (it used index), React.memo on items, useCallback for renderItem and handlers, hoisted inline style objects." },
      { ru: "Перевёл FlatList на FlashList (recycling) с estimatedItemSize; где высота фиксирована — getItemLayout.", en: "Moved from FlatList to FlashList (view recycling) with estimatedItemSize; getItemLayout where the height is fixed." },
      { ru: "Картинки: CDN отдаёт превью под размер вью (было 2000px), expo-image / FastImage с кэшем.", en: "Images: the CDN serves thumbnails sized to the view (they were 2000px), expo-image / FastImage with caching." },
    ],
    r: { ru: "FPS 30 → 57 на Redmi Note, память на экране −40%, исчезли жалобы на лаги. Добавил чек «список: memo + keyExtractor» в PR template.", en: "FPS went from 30 to 57 on a Redmi Note, screen memory dropped 40%, lag complaints disappeared. I added a 'list: memo + keyExtractor' item to the PR template." },
    followUps: [
      { q: { ru: "Как ты понял, что проблема в JS-потоке, а не в UI?", en: "How did you know it was the JS thread and not the UI thread?" }, a: { ru: "Perf Monitor показывает два FPS: JS проседал до 20, UI держал ~55. Значит — рендеры/вычисления в JS, а не тяжёлые нативные вью.", en: "Perf Monitor shows two FPS numbers: JS dropped to 20 while UI held ~55. So it was renders/computation in JS, not heavy native views." } },
      { q: { ru: "Почему FlashList, а не просто тюнинг FlatList?", en: "Why FlashList and not just tuning FlatList?" }, a: { ru: "Сначала тюнинг (windowSize, memo) дал ~45 FPS. FlashList переиспользует вью вместо mount/unmount — это убрало пустые области; миграция почти drop-in.", en: "Tuning first (windowSize, memo) got us to ~45 FPS. FlashList recycles views instead of mounting/unmounting — that removed the blank areas, and the migration was nearly drop-in." } },
      { q: { ru: "Как проверил, что не стало хуже на iOS?", en: "How did you check iOS didn't get worse?" }, a: { ru: "Тот же сценарий скролла на старом iPhone до/после + ручная регрессия QA; на iOS FPS и так был высокий, выросла только плавность быстрого скролла.", en: "The same scroll scenario on an old iPhone before/after plus manual QA regression; iOS FPS was already high, only fast-scroll smoothness improved." } },
    ],
  },
  {
    title: { ru: "B. Всплеск крашей после релиза", en: "B. A crash spike after a release" },
    s: { ru: "После релиза crash-free sessions упали с 99.7% до 98.1% в первые часы staged rollout.", en: "After a release, crash-free sessions fell from 99.7% to 98.1% in the first hours of a staged rollout." },
    t: { ru: "Я был владельцем релиза: остановить ущерб, найти причину, не допустить повторения.", en: "I owned the release: stop the damage, find the cause, prevent a repeat." },
    a: [
      { ru: "Поставил rollout на паузу (Play Console / App Store phased release) на 10%.", en: "Paused the rollout at 10% (Play Console / App Store phased release)." },
      { ru: "Sentry + загруженные в CI source maps: краш в одном месте — новая версия библиотеки камеры, только Android 10–11.", en: "Sentry with source maps uploaded in CI: one crash signature — a new camera library version, Android 10–11 only." },
      { ru: "Mitigation: выключил фичу remote feature flag-ом; JS-фикс с guard-ом — через OTA (EAS Update / CodePush), нативный — hotfix-релизом.", en: "Mitigation: disabled the feature with a remote feature flag; the JS guard went out via OTA (EAS Update / CodePush), the native fix as a hotfix release." },
      { ru: "Blameless postmortem: почему не поймали — на тестовых устройствах не было Android 10.", en: "Blameless postmortem: why we missed it — no Android 10 among our test devices." },
    ],
    r: { ru: "Crash-free вернулся к 99.7% за ~4 часа; затронуто ~10% аудитории вместо 100%. Ввёл алерт на crash-free < 99.5% и матрицу устройств в QA.", en: "Crash-free recovered to 99.7% in ~4 hours; ~10% of users were affected instead of 100%. I added an alert on crash-free < 99.5% and a device matrix for QA." },
    followUps: [
      { q: { ru: "Что можно чинить через OTA, а что нет?", en: "What can you fix via OTA and what can't you?" }, a: { ru: "OTA обновляет только JS-бандл и ассеты. Изменение нативного кода или нативной зависимости — только релиз в стор; плюс правила сторов на скоуп OTA-изменений.", en: "OTA updates only the JS bundle and assets. Native code or native dependency changes need a store release; plus the store rules on what OTA may change." } },
      { q: { ru: "Почему стеки были читаемыми?", en: "Why were the stack traces readable?" }, a: { ru: "CI загружает source maps (и dSYM / mapping.txt для натива) в Sentry на каждый билд с тем же release/dist — без этого Hermes-стеки нечитаемы.", en: "CI uploads source maps (plus dSYM / mapping.txt for native) to Sentry on every build with the same release/dist — without that, Hermes stacks are unreadable." } },
      { q: { ru: "Почему не откатили релиз целиком?", en: "Why not roll back the whole release?" }, a: { ru: "В сторах «откат» = новый релиз с прошлым кодом и новым build number, это часы ревью. Флаг и пауза rollout быстрее и точечнее.", en: "In the stores a 'rollback' means a new release with old code and a new build number — hours of review. A flag plus pausing the rollout is faster and more targeted." } },
    ],
  },
  {
    title: { ru: "C. Утечка памяти", en: "C. A memory leak" },
    s: { ru: "Через 15–20 минут использования приложение падало по OOM на Android, память росла с каждым открытием экрана чата.", en: "After 15–20 minutes of use the app crashed with OOM on Android; memory grew every time the chat screen was opened." },
    t: { ru: "Найти источник роста памяти и устранить краши.", en: "Find the source of the memory growth and eliminate the crashes." },
    a: [
      { ru: "Воспроизвёл сценарий «открыть/закрыть чат ×20», смотрел Android Studio Profiler и Xcode Instruments (Allocations / Leaks), heap snapshot в Hermes.", en: "Reproduced 'open/close chat ×20', watched the Android Studio Profiler and Xcode Instruments (Allocations / Leaks), took Hermes heap snapshots." },
      { ru: "Нашёл: WebSocket-подписка и setInterval в useEffect без cleanup, AppState/Keyboard listeners без remove — замыкания держали весь экран.", en: "Found: a WebSocket subscription and setInterval in useEffect with no cleanup, AppState/Keyboard listeners never removed — the closures retained the whole screen." },
      { ru: "Навигация: каждый переход делал push нового чата в стек вместо navigate/replace — стек рос до десятков экранов.", en: "Navigation: each transition pushed a new chat onto the stack instead of navigate/replace — the stack grew to dozens of screens." },
      { ru: "Картинки в чате декодировались в полном разрешении — добавил ресайз и лимит кэша.", en: "Chat images were decoded at full resolution — I added resizing and a cache limit." },
    ],
    r: { ru: "Память стабилизировалась (~180MB вместо роста до 600MB+), OOM-краши ушли из топа Sentry. Добавил ESLint-правило и чек в review: «каждая подписка в эффекте возвращает cleanup».", en: "Memory stabilised (~180MB instead of growing past 600MB), OOM crashes left Sentry's top list. I added a lint rule and a review check: 'every subscription in an effect returns a cleanup'." },
    followUps: [
      { q: { ru: "Как отличить утечку от просто большого потребления?", en: "How do you tell a leak from just high usage?" }, a: { ru: "Утечка — память не возвращается к baseline после ухода с экрана и GC; растёт линейно с числом повторов сценария.", en: "A leak means memory doesn't return to baseline after leaving the screen and GC; it grows linearly with the number of repetitions." } },
      { q: { ru: "Как предотвратить в будущем?", en: "How do you prevent this in the future?" }, a: { ru: "Cleanup в эффектах (lint + review), кастомные хуки-обёртки над подписками, периодический memory-тест сценария в e2e.", en: "Cleanup in effects (lint + review), custom hooks wrapping subscriptions, a periodic memory check of the scenario in e2e." } },
    ],
  },
  {
    title: { ru: "D. Медленный cold start / TTI", en: "D. Slow cold start / TTI" },
    s: { ru: "Cold start ~4.5 с на средних Android, бизнес видел отток на онбординге.", en: "Cold start was ~4.5s on mid-range Android, and the business saw drop-off during onboarding." },
    t: { ru: "Сократить время до интерактивного главного экрана, цель < 2.5 с.", en: "Cut time to an interactive home screen, target under 2.5s." },
    a: [
      { ru: "Измерил: маркеры старта (native init → JS bundle loaded → first render → TTI) в проде через performance-мониторинг, а не только локально.", en: "Measured: startup markers (native init → JS bundle loaded → first render → TTI) in production via performance monitoring, not just locally." },
      { ru: "Включил Hermes (bytecode precompilation, быстрее парсинг) — самый большой выигрыш.", en: "Enabled Hermes (bytecode precompilation, faster parsing) — the single biggest win." },
      { ru: "Lazy-загрузка экранов, которых нет на старте; inline requires для тяжёлых модулей; убрал тяжёлые импорты из корня (moment → date-fns, полный lodash).", en: "Lazy-loaded screens not needed at startup; inline requires for heavy modules; removed heavy root imports (moment → date-fns, full lodash)." },
      { ru: "Отложил инициализацию SDK (аналитика, чат-виджет) до после первого рендера (InteractionManager / после TTI); сократил синхронные чтения storage на старте.", en: "Deferred SDK init (analytics, chat widget) until after first render (InteractionManager / post-TTI); cut synchronous storage reads at startup." },
    ],
    r: { ru: "Cold start 4.5 → 2.2 с (p50), бандл −30%. Метрика старта — на дашборде и в релизном чеклисте как регрессионный гейт.", en: "Cold start went from 4.5s to 2.2s (p50), the bundle shrank by 30%. The startup metric is on a dashboard and in the release checklist as a regression gate." },
    followUps: [
      { q: { ru: "Что даёт Hermes и есть ли минусы?", en: "What does Hermes give you, and are there downsides?" }, a: { ru: "Байткод компилируется на этапе сборки — нет парсинга JS на старте, меньше память. Минусы были в неполной поддержке некоторых API (Intl раньше), сейчас — дефолтный движок.", en: "Bytecode is compiled at build time — no JS parsing at startup, lower memory. Downsides used to be incomplete API support (Intl, historically); today it's the default engine." } },
      { q: { ru: "p50 или p90?", en: "p50 or p90?" }, a: { ru: "Смотрел оба: p50 для типичного пользователя, p90 — для слабых устройств, где боль больше всего.", en: "I tracked both: p50 for the typical user, p90 for low-end devices where the pain is greatest." } },
    ],
  },
  {
    title: { ru: "E. Апгрейд RN / миграция на New Architecture", en: "E. RN upgrade / New Architecture migration" },
    s: { ru: "Большое приложение на RN, отставшем на 6 минорных версий; 60+ нативных зависимостей; стор требовал новый target SDK.", en: "A large app on an RN version 6 minors behind; 60+ native dependencies; the store required a new target SDK." },
    t: { ru: "Я вёл апгрейд и переход на New Architecture (Fabric, TurboModules) без заморозки фич.", en: "I led the upgrade and the move to the New Architecture (Fabric, TurboModules) without freezing feature work." },
    a: [
      { ru: "Аудит библиотек: таблица «поддерживает New Arch / есть замена / нужен форк / удалить»; лишние зависимости убрал.", en: "A library audit: a table of 'supports New Arch / has a replacement / needs a fork / remove'; dropped unnecessary dependencies." },
      { ru: "Инкрементально: апгрейд по одной-двум минорным версиям с React Native Upgrade Helper, каждая — отдельный PR с регрессией.", en: "Incrementally: upgrading one or two minor versions at a time using the React Native Upgrade Helper, each as a separate PR with regression testing." },
      { ru: "New Architecture включил за флагом сборки; interop layer позволил старым модулям работать, пока их мигрируют.", en: "Enabled the New Architecture behind a build flag; the interop layer let legacy modules keep working while they were migrated." },
      { ru: "Ветка жила коротко: rebase ежедневно, e2e критичных путей на обеих платформах, staged rollout.", en: "Kept the branch short-lived: daily rebases, e2e on critical paths for both platforms, a staged rollout." },
    ],
    r: { ru: "Миграция за ~6 недель параллельно с фичами, без роста крашей; сборка быстрее, ушло 12 зависимостей. Описал процесс в ADR для следующих апгрейдов.", en: "Migrated in ~6 weeks alongside feature work with no crash increase; builds got faster and 12 dependencies went away. I documented the process in an ADR for future upgrades." },
    followUps: [
      { q: { ru: "Что делали с библиотекой без поддержки New Arch?", en: "What did you do with a library that didn't support the New Arch?" }, a: { ru: "Варианты по порядку: interop layer → альтернатива → патч через patch-package / форк → своя обёртка через Expo Modules API.", en: "In order: the interop layer → an alternative → a patch via patch-package or a fork → our own wrapper with the Expo Modules API." } },
      { q: { ru: "Почему не одним большим PR?", en: "Why not one big PR?" }, a: { ru: "Большой PR невозможно отревьюить и откатить, конфликтует с фичами; маленькие шаги локализуют регрессии.", en: "A huge PR can't be reviewed or rolled back and conflicts with feature work; small steps localise regressions." } },
    ],
  },
  {
    title: { ru: "F. Медленный и нестабильный CI / e2e", en: "F. Slow and flaky CI / e2e" },
    s: { ru: "Пайплайн 50+ минут, e2e падали в ~30% прогонов без реальных багов; разработчики начали игнорировать красный CI.", en: "The pipeline took 50+ minutes and e2e failed in ~30% of runs without real bugs; developers had started ignoring red CI." },
    t: { ru: "Вернуть доверие к CI: быстрее и стабильнее.", en: "Restore trust in CI: make it faster and more stable." },
    a: [
      { ru: "Кэш: node_modules, Gradle, CocoaPods, ccache; сборка нативной части только при изменении нативного кода (fingerprint).", en: "Caching: node_modules, Gradle, CocoaPods, ccache; rebuild native only when native code changes (fingerprinting)." },
      { ru: "Параллелизация: lint / typecheck / unit / сборки iOS и Android — отдельными job-ами; e2e шардированы.", en: "Parallelization: lint / typecheck / unit / iOS and Android builds as separate jobs; e2e sharded." },
      { ru: "Флаки: собрал статистику падений по тестам; заменил sleep на ожидание элементов, testID вместо текста, мок сети, отключил анимации в тестовой сборке; часть сценариев перевёл на Maestro.", en: "Flakiness: collected failure stats per test; replaced sleeps with waiting for elements, testIDs instead of text, mocked the network, disabled animations in the test build; moved some scenarios to Maestro." },
      { ru: "Карантин: нестабильный тест уходит в quarantine с тикетом и владельцем, а не блокирует всех.", en: "Quarantine: a flaky test goes into quarantine with a ticket and an owner instead of blocking everyone." },
    ],
    r: { ru: "Пайплайн 50 → 18 минут, флаки 30% → < 3%; красный CI снова означает реальную проблему.", en: "The pipeline went from 50 to 18 minutes, flakiness from 30% to under 3%; red CI means a real problem again." },
    followUps: [
      { q: { ru: "Maestro или Detox — почему?", en: "Maestro or Detox — why?" }, a: { ru: "Detox — grey-box, синхронизируется с RN, но сложнее в настройке; Maestro — black-box YAML-флоу, быстро писать и меньше флаков на простых сценариях. Выбор по сценарию.", en: "Detox is grey-box and syncs with RN but is harder to set up; Maestro is black-box YAML flows, quick to write and less flaky for simple scenarios. Pick per scenario." } },
      { q: { ru: "Как ты измерял флакость?", en: "How did you measure flakiness?" }, a: { ru: "Процент падений теста на main без изменений кода за 2 недели; топ-10 флаки чинили первыми.", en: "The failure rate of each test on main with no code changes over two weeks; we fixed the top 10 flaky tests first." } },
    ],
  },
  {
    title: { ru: "G. Нетехническая: сорванный дедлайн / конфликт приоритетов", en: "G. Non-technical: a missed deadline / conflicting priorities" },
    s: { ru: "Две команды (продукт и партнёрства) одновременно ставили мобильной команде «приоритет №1»; фича для партнёра сорвала первую дату.", en: "Two teams (product and partnerships) both gave the mobile team their 'priority #1'; the partner feature missed its first date." },
    t: { ru: "Как senior мобильной команды — восстановить предсказуемость и доверие.", en: "As the mobile team's senior — restore predictability and trust." },
    a: [
      { ru: "Признал срыв перед стейкхолдерами без оправданий, дал новую дату диапазоном с рисками.", en: "Owned the slip with stakeholders without excuses and gave a new date as a range, with the risks." },
      { ru: "Собрал обоих владельцев приоритетов и PM: на одной странице — все запросы, оценки, ёмкость команды; попросил их выбрать порядок, а не решать за них.", en: "Brought both priority owners and the PM together: one page with all requests, estimates and team capacity; asked them to choose the order instead of deciding for them." },
      { ru: "Ввёл единую очередь входящих запросов и еженедельный 15-минутный sync по приоритетам.", en: "Introduced a single intake queue and a weekly 15-minute priorities sync." },
    ],
    r: { ru: "Новую дату выполнили; за следующий квартал не сорвали ни одного обязательства. Урок: сигналить о конфликте приоритетов сразу, а не пытаться сделать всё.", en: "We hit the new date; the next quarter we didn't miss a single commitment. Lesson: flag priority conflicts immediately instead of trying to do everything." },
    followUps: [
      { q: { ru: "Что бы ты сделал иначе?", en: "What would you do differently?" }, a: { ru: "Поднял бы конфликт приоритетов в первый же день, когда пришёл второй «срочный» запрос, а не через две недели.", en: "Raise the priority conflict on the very day the second 'urgent' request came in, not two weeks later." } },
      { q: { ru: "А если стейкхолдеры не договорились?", en: "What if the stakeholders couldn't agree?" }, a: { ru: "Эскалация к общему руководителю с фактами и вариантами: «вот ёмкость, вот два порядка, нужно решение до пятницы».", en: "Escalate to their common manager with facts and options: 'here's our capacity, here are two possible orders, we need a decision by Friday'." } },
    ],
  },
];

export default function ProblemsSolved() {
  return (
    <>
      <InterviewQuestion en="What problems did you face on your project and how did you solve them?">
        С какими проблемами ты сталкивался на проекте и как их решал?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "I'll pick one or two problems that had <b>real impact</b> and tell
            each as a story. First, the context in one sentence: the app, the
            scale, the symptom — for example, the feed dropped to 30 FPS on
            mid-range Android. Then <b>how I diagnosed it</b>: what I measured
            and with which tools, because a senior starts with data, not
            guesses. Then the <b>options I considered</b> and why I chose this
            one — that's where the interviewer sees my engineering judgement.
            Then the result <b>in numbers</b>, before and after, and what I
            did so it <b>wouldn't happen again</b>: a lint rule, a CI check,
            an alert, a checklist. I finish with what I'd do differently now.
            I keep it to about two minutes and I'm ready for follow-ups on any
            detail."
          </>
        }
      >
        «Я выберу одну-две проблемы с <b>реальным impact</b> и расскажу каждую
        как историю. Сначала контекст одной фразой: приложение, масштаб,
        симптом — например, лента проседала до 30 FPS на средних Android.
        Потом <b>как я диагностировал</b>: что и чем замерил, потому что senior
        начинает с данных, а не с догадок. Затем — <b>какие варианты
        рассматривал</b> и почему выбрал этот: здесь интервьюер видит моё
        инженерное мышление. Дальше результат <b>в цифрах</b>, до и после, и
        что я сделал, чтобы это <b>не повторилось</b>: lint-правило,
        CI-проверка, алерт, чеклист. Заканчиваю тем, что сделал бы иначе
        сейчас. Укладываюсь примерно в две минуты и готов к follow-up по
        любой детали.»
      </ModelAnswer>

      <div className="redflag">
        <L
          ru={<><b>⚠ Это ШАБЛОНЫ, а не готовые истории.</b> Цифры, устройства и детали ниже — для примера структуры и уровня конкретики. Подставь <b>свои реальные</b> проблемы и <b>свои реальные</b> цифры. Никогда не выдумывай: панель из трёх интервьюеров копает follow-up-ами («что именно ты замерял?», «почему не X?», «какой был baseline?»), и выдуманная деталь разваливается за пару вопросов — вместе с доверием ко всему интервью. Нет точной цифры — честно скажи порядок: «примерно вдвое».</>}
          en={<><b>⚠ These are TEMPLATES, not ready-made stories.</b> The numbers, devices and details below illustrate the structure and the level of specificity. Substitute <b>your own real</b> problems and <b>your own real</b> numbers. Never invent: a three-person panel digs with follow-ups ('what exactly did you measure?', 'why not X?', 'what was the baseline?'), and an invented detail falls apart within a couple of questions — taking your credibility for the whole interview with it. No exact figure? Honestly give the magnitude: 'roughly halved'.</>}
        />
      </div>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="Скелет технической истории (6 шагов)" en="The skeleton of a technical story (6 steps)" /></h3>
        <ol>
          <li><L ru={<><b>Симптом и масштаб</b>: что видели пользователи/бизнес, сколько пользователей, какие метрики.</>} en={<><b>Symptom and scale</b>: what users/the business saw, how many users, which metrics.</>} /></li>
          <li><L ru={<><b>Моя роль</b>: почему это была моя задача (взял сам / назначили / on-call).</>} en={<><b>My role</b>: why it was mine (I picked it up / was assigned / was on call).</>} /></li>
          <li><L ru={<><b>Диагностика</b>: инструменты и данные (Profiler, Sentry, Instruments, логи), baseline.</>} en={<><b>Diagnosis</b>: tools and data (Profiler, Sentry, Instruments, logs), the baseline.</>} /></li>
          <li><L ru={<><b>Варианты и выбор</b>: 2–3 варианта, trade-off, почему этот.</>} en={<><b>Options and choice</b>: 2–3 options, the trade-off, why this one.</>} /></li>
          <li><L ru={<><b>Результат в цифрах</b>: до → после, влияние на пользователя/бизнес.</>} en={<><b>Result in numbers</b>: before → after, the impact on users/the business.</>} /></li>
          <li><L ru={<><b>Предотвращение + урок</b>: что изменил в процессе (lint, CI, алерт, чеклист) и что сделал бы иначе.</>} en={<><b>Prevention + lesson</b>: what changed in the process (lint, CI, alert, checklist) and what you'd do differently.</>} /></li>
        </ol>
        <p className="hint">
          <L
            ru="Шаг 6 отличает senior от middle: middle починил баг, senior починил процесс, который допустил баг."
            en="Step 6 is what separates a senior from a middle: a middle fixes the bug, a senior fixes the process that let the bug happen."
          />
        </p>
      </div>

      <SectionTitle en="7 STAR story templates from real RN problems">7 STAR-шаблонов на реальных RN-проблемах</SectionTitle>

      {STORIES.map((st, i) => (
        <div className="card" key={i}>
          <h3><L ru={st.title.ru} en={st.title.en} /></h3>
          <p><b>S</b> — <L ru={st.s.ru} en={st.s.en} /></p>
          <p><b>T</b> — <L ru={st.t.ru} en={st.t.en} /></p>
          <p style={{ marginBottom: 4 }}><b>A</b> —</p>
          <ul style={{ marginTop: 0 }}>
            {st.a.map((step, j) => (
              <li key={j}><L ru={step.ru} en={step.en} /></li>
            ))}
          </ul>
          <p><b>R</b> — <L ru={st.r.ru} en={st.r.en} /></p>
          <p style={{ marginBottom: 4 }}>
            <span className="badge"><L ru="Follow-up вопросы" en="Follow-up questions" /></span>
          </p>
          <ul className="hint" style={{ marginTop: 4 }}>
            {st.followUps.map((f, j) => (
              <li key={j}>
                <b><L ru={f.q.ru} en={f.q.en} /></b> — <L ru={f.a.ru} en={f.a.en} />
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="card">
        <h3><L ru="Как подготовить СВОИ истории за вечер" en="How to prepare YOUR stories in one evening" /></h3>
        <ol>
          <li><L ru="Пройдись по своим проектам за 2–3 года: релизы, инциденты, миграции, перф-задачи, конфликты." en="Walk through your projects of the last 2–3 years: releases, incidents, migrations, perf work, conflicts." /></li>
          <li><L ru="Выбери 5–6 историй, где роль была твоей, а результат измерим (или хотя бы наблюдаем)." en="Pick 5–6 stories where the role was yours and the result was measurable (or at least observable)." /></li>
          <li><L ru="Для каждой выпиши: baseline, инструменты, отвергнутые варианты и почему, итоговые цифры, урок." en="For each, write down: the baseline, the tools, the rejected options and why, the final numbers, the lesson." /></li>
          <li><L ru="Проговори вслух на английском с таймером — 2 минуты; затем сам себе задай 3 «почему не X?»." en="Say each one out loud in English with a 2-minute timer; then ask yourself three 'why not X?' questions." /></li>
        </ol>
      </div>

      <Gotchas
        items={[
          {
            title: "«Проблем особо не было»",
            text: "Худший ответ: звучит как отсутствие опыта или рефлексии. На любом проекте были инциденты, перф, легаси, сроки — выбери то, где ты что-то измеримо улучшил.",
            en: {
              title: "\"We didn't really have any problems\"",
              text: "The worst answer: it sounds like a lack of experience or reflection. Every project has incidents, perf issues, legacy and deadlines — pick one where you measurably improved something.",
            },
          },
          {
            title: "Проблема, которую решил кто-то другой",
            text: "Если главную работу делал не ты, на follow-up «а как именно?» будет пусто. Рассказывай про свою часть, честно обозначив, что делали другие.",
            en: {
              title: "A problem someone else solved",
              text: "If the main work wasn't yours, the follow-up 'how exactly?' will come up empty. Tell your part, honestly noting what others did.",
            },
          },
          {
            title: "Список технологий вместо истории",
            text: "«Использовал FlashList, memo, Hermes» — это не ответ. Нужна причинность: симптом → замер → гипотеза → решение → результат.",
            en: {
              title: "A list of technologies instead of a story",
              text: "'I used FlashList, memo and Hermes' isn't an answer. You need causality: symptom → measurement → hypothesis → fix → result.",
            },
          },
          {
            title: "«Почему не X?» → растерянность",
            text: "Панель проверяет, рассматривал ли ты альтернативы. Заготовь для каждой истории 1–2 отвергнутых варианта и причину: «рассматривал Y, но он требовал нативной пересборки, а нам нужен был OTA-фикс».",
            en: {
              title: "\"Why not X?\" → a blank look",
              text: "The panel is checking whether you considered alternatives. For each story, prepare 1–2 rejected options and the reason: 'I considered Y, but it needed a native rebuild and we needed an OTA fix'.",
            },
          },
        ]}
      />

      <div className="redflag">
        <L
          ru={<><b>Говорят:</b> «Приложение тормозило, я всё оптимизировал, стало быстро». <b>Почему red flag:</b> ни замеров, ни причины, ни цифр — звучит как пересказ чужой работы. <b>Правильно:</b> «Профайлер показал, что JS-поток проседал до 20 FPS из-за ре-рендеров всех item-ов; после memo и FlashList — 57 FPS на Redmi Note, и я добавил это в чеклист review».</>}
          en={<><b>They say:</b> "The app was slow, I optimized everything, and it got fast." <b>Why it's a red flag:</b> no measurements, no cause, no numbers — it sounds like retelling someone else's work. <b>Better:</b> "The profiler showed the JS thread dropping to 20 FPS because every item re-rendered; after memo and FlashList it was 57 FPS on a Redmi Note, and I added it to the review checklist."</>}
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="симптом → замер → варианты → решение → цифры → предотвращение; истории только свои и реальные, с заготовленными ответами на «почему не X?»."
          en="symptom → measurement → options → fix → numbers → prevention; only your own real stories, with prepared answers to 'why not X?'."
        />
      </div>
    </>
  );
}
