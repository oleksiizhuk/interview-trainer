// Банк открытых вопросов для «устной тренировки» (mock panel).
// Персоны — как на странице «Как пройти ассессмент»: tech / arch / people.
// points — ключевые тезисы, которые должны прозвучать в ответе.

export type Persona = "tech" | "arch" | "people";
type Bi = { ru: string; en: string };
export type MockQuestion = { p: Persona; q: Bi; points: Bi[] };

const b = (ru: string, en: string): Bi => ({ ru, en });

export const MOCK_QUESTIONS: MockQuestion[] = [
  // ═══ TECH: технический эксперт RN ═══
  {
    p: "tech",
    q: b("Что происходит от JSX до пикселя на экране в React Native?", "What happens between JSX and a pixel on screen in React Native?"),
    points: [
      b("JS-поток: Hermes исполняет bundle, React строит дерево и делает reconciliation.", "JS thread: Hermes runs the bundle, React builds the tree and reconciles."),
      b("Fabric: C++ shadow tree, layout через Yoga (flexbox → абсолютные координаты).", "Fabric: a C++ shadow tree, layout via Yoga (flexbox → absolute frames)."),
      b("Commit/mount на UI-потоке: создание/обновление нативных view (UIView / android.view).", "Commit/mount on the UI thread: creating/updating native views (UIView / android.view)."),
      b("Связь JS ↔ native — через JSI (без JSON-сериализации старого bridge).", "JS ↔ native via JSI (no JSON serialization of the old bridge)."),
    ],
  },
  {
    p: "tech",
    q: b("Что такое New Architecture и что она даёт?", "What is the New Architecture and what does it give you?"),
    points: [
      b("JSI — прямые ссылки на C++/нативные объекты, возможны синхронные вызовы.", "JSI — direct references to C++/native objects, synchronous calls possible."),
      b("Fabric — новый рендерер, синхронный layout, поддержка concurrent-фич React.", "Fabric — the new renderer, synchronous layout, support for React concurrent features."),
      b("TurboModules — ленивая загрузка и типизация через Codegen; Bridgeless mode.", "TurboModules — lazy loading and typing via Codegen; Bridgeless mode."),
      b("Включена по умолчанию с RN 0.76; legacy-модули работают через interop layer.", "On by default since RN 0.76; legacy modules work through the interop layer."),
      b("Миграция: аудит библиотек → поэтапный апгрейд → замеры → rollout.", "Migration: audit libraries → incremental upgrade → measure → roll out."),
    ],
  },
  {
    p: "tech",
    q: b("Список из 5000 элементов тормозит при скролле. Твои действия?", "A list of 5,000 items janks while scrolling. What do you do?"),
    points: [
      b("Сначала измерить: Perf Monitor (JS FPS vs UI FPS), React profiler.", "Measure first: Perf Monitor (JS FPS vs UI FPS), the React profiler."),
      b("FlashList (переиспользование ячеек) или настройка FlatList: keyExtractor, getItemLayout, windowSize.", "FlashList (cell recycling) or tuning FlatList: keyExtractor, getItemLayout, windowSize."),
      b("memo для item, стабильный renderItem, без инлайн-объектов и функций в пропсах.", "memo on the item, a stable renderItem, no inline objects/functions in props."),
      b("Картинки нужного размера с кэшем; пагинация вместо загрузки всего.", "Correctly sized, cached images; pagination instead of loading everything."),
    ],
  },
  {
    p: "tech",
    q: b("Холодный старт приложения — 4 секунды. Как ускоришь?", "Cold start takes 4 seconds. How do you speed it up?"),
    points: [
      b("Замерить TTI и разложить старт на фазы (native init, загрузка bundle, первый рендер).", "Measure TTI and split startup into phases (native init, bundle load, first render)."),
      b("Hermes (bytecode), lazy-экраны / inline requires, меньше кода в первом экране.", "Hermes (bytecode), lazy screens / inline requires, less code on the first screen."),
      b("Отложить некритичную инициализацию SDK (аналитика, чаты) после первого рендера.", "Defer non-critical SDK init (analytics, chat) until after the first render."),
      b("Сократить bundle и число нативных модулей на старте; кэш данных для первого экрана.", "Shrink the bundle and native modules at startup; cache data for the first screen."),
    ],
  },
  {
    p: "tech",
    q: b("JS-поток и UI-поток: где должны жить анимации и почему?", "JS thread vs UI thread: where should animations run and why?"),
    points: [
      b("Если анимация считается в JS, любой тяжёлый JS-код даёт рывки.", "If animation is computed in JS, any heavy JS work causes stutter."),
      b("Reanimated: worklets исполняются на UI-потоке; shared values.", "Reanimated: worklets run on the UI thread; shared values."),
      b("Animated с useNativeDriver: true — только для transform/opacity.", "Animated with useNativeDriver: true — only for transform/opacity."),
      b("Жесты — react-native-gesture-handler, тоже на нативной стороне.", "Gestures — react-native-gesture-handler, also on the native side."),
    ],
  },
  {
    p: "tech",
    q: b("Когда нужен нативный модуль и как ты его напишешь?", "When do you need a native module and how would you write one?"),
    points: [
      b("Когда нет JS API: вендорский SDK, Bluetooth, HealthKit, фоновые задачи, тяжёлые вычисления.", "When there's no JS API: a vendor SDK, Bluetooth, HealthKit, background work, heavy computation."),
      b("Сначала поиск готового community-модуля; Expo Modules API — самый простой путь.", "First look for a community module; the Expo Modules API is the easiest path."),
      b("TurboModule: TS-спека → Codegen → реализация на Swift/Kotlin.", "TurboModule: a TS spec → Codegen → implementation in Swift/Kotlin."),
      b("Потоки (не блокировать main), ошибки через Promise reject, тесты и моки в Jest.", "Threading (don't block main), errors via Promise reject, tests and Jest mocks."),
    ],
  },
  {
    p: "tech",
    q: b("Откуда берутся утечки памяти в RN и как их искать?", "Where do memory leaks in RN come from and how do you find them?"),
    points: [
      b("Не отписанные listeners/subscriptions, таймеры без cleanup в useEffect.", "Unremoved listeners/subscriptions, timers without cleanup in useEffect."),
      b("Замыкания, держащие большие данные; огромные картинки; экраны, висящие в стеке навигации.", "Closures holding large data; huge images; screens kept alive in the navigation stack."),
      b("Инструменты: Xcode Instruments (Leaks/Allocations), Android Studio Profiler, LeakCanary, heap snapshot Hermes.", "Tools: Xcode Instruments (Leaks/Allocations), Android Studio Profiler, LeakCanary, Hermes heap snapshots."),
    ],
  },
  {
    p: "tech",
    q: b("Как устроить auth flow и deep links в навигации?", "How do you set up the auth flow and deep links in navigation?"),
    points: [
      b("Разные стеки по состоянию авторизации (рендер по условию), а не navigate() после логина.", "Separate stacks by auth state (conditional rendering), not navigate() after login."),
      b("Типизированные параметры маршрутов; linking config.", "Typed route params; a linking config."),
      b("Валидировать параметры deep link, проверять права; не доверять входу.", "Validate deep-link params and check permissions; never trust the input."),
      b("Отложенный deep link: запомнить, авторизовать, потом открыть нужный экран.", "Deferred deep link: remember it, authenticate, then open the target screen."),
    ],
  },
  {
    p: "tech",
    q: b("Объясни event loop: microtasks vs macrotasks. Что выведет Promise + setTimeout?", "Explain the event loop: microtasks vs macrotasks. What does Promise + setTimeout print?"),
    points: [
      b("Синхронный код → вся очередь microtasks (Promise.then, await) → следующий macrotask (setTimeout).", "Synchronous code → the whole microtask queue (Promise.then, await) → the next macrotask (setTimeout)."),
      b("Продолжение после await — microtask.", "The continuation after await is a microtask."),
      b("Бесконечные microtasks блокируют рендер и таймеры.", "Endless microtasks block rendering and timers."),
    ],
  },
  {
    p: "tech",
    q: b("Как React решает, что перерисовать, и как ты боролся с лишними ре-рендерами?", "How does React decide what to re-render, and how have you fought unnecessary re-renders?"),
    points: [
      b("Изменение state ре-рендерит компонент и поддерево; reconciliation сравнивает тип и key.", "A state change re-renders the component and its subtree; reconciliation compares type and key."),
      b("memo/useMemo/useCallback — точечно, после профилирования, а не везде.", "memo/useMemo/useCallback — targeted, after profiling, not everywhere."),
      b("Context ре-рендерит всех потребителей — разделять контексты, селекторы.", "Context re-renders all consumers — split contexts, use selectors."),
      b("React Compiler автоматизирует мемоизацию — знать, но понимать, что под капотом.", "The React Compiler automates memoisation — know it, but understand what's underneath."),
    ],
  },
  {
    p: "tech",
    q: b("AsyncStorage vs MMKV vs SQLite vs Keychain — что и когда?", "AsyncStorage vs MMKV vs SQLite vs Keychain — what and when?"),
    points: [
      b("AsyncStorage — простой async key-value, медленный, без шифрования.", "AsyncStorage — simple async key-value, slow, unencrypted."),
      b("MMKV — быстрый синхронный key-value (настройки, кэш).", "MMKV — fast synchronous key-value (settings, cache)."),
      b("SQLite / WatermelonDB — структурированные данные, запросы, offline-first.", "SQLite / WatermelonDB — structured data, queries, offline-first."),
      b("Токены и секреты — только Keychain / Keystore.", "Tokens and secrets — Keychain / Keystore only."),
    ],
  },
  {
    p: "tech",
    q: b("Какие различия iOS и Android ты учитываешь в коде?", "Which iOS vs Android differences do you handle in code?"),
    points: [
      b("Platform.select, файлы .ios.tsx / .android.tsx.", "Platform.select, .ios.tsx / .android.tsx files."),
      b("Разрешения и их формулировки, кнопка Back на Android, safe area, клавиатура.", "Permissions and their wording, Android Back button, safe area, keyboard."),
      b("Тени (shadow* vs elevation), шрифты, push (APNs vs FCM), фоновые ограничения.", "Shadows (shadow* vs elevation), fonts, push (APNs vs FCM), background limits."),
    ],
  },

  {
    p: "tech",
    q: b("Как сделать RN-приложение доступным (accessibility)?", "How do you make an RN app accessible?"),
    points: [
      b("accessibilityRole, accessibilityLabel, accessibilityState на всех интерактивных элементах.", "accessibilityRole, accessibilityLabel, accessibilityState on every interactive element."),
      b("Проверка реальными скринридерами: VoiceOver (iOS) и TalkBack (Android).", "Testing with real screen readers: VoiceOver (iOS) and TalkBack (Android)."),
      b("Зона нажатия от 44×44 pt (hitSlop), контраст, вёрстка не ломается при крупном шрифте.", "Touch targets of at least 44×44 pt (hitSlop), contrast, layout survives large font scaling."),
      b("Группировка через accessible, озвучка изменений через AccessibilityInfo.", "Grouping via accessible, announcing changes via AccessibilityInfo."),
      b("a11y в Definition of Done; в тестах — getByRole / getByLabelText.", "a11y in the Definition of Done; tests use getByRole / getByLabelText."),
    ],
  },
  {
    p: "tech",
    q: b("Как устроены push-уведомления в RN-приложении?", "How do push notifications work in an RN app?"),
    points: [
      b("APNs (iOS) и FCM (Android); device token уходит на бэкенд и привязывается к пользователю.", "APNs (iOS) and FCM (Android); the device token goes to the backend and is tied to the user."),
      b("Разрешение — в контексте, а не на первом экране; на Android 13+ тоже runtime permission.", "Ask for permission in context, not on the first screen; Android 13+ also needs a runtime permission."),
      b("Разная обработка в foreground, background и из закрытого приложения.", "Different handling in foreground, background and from a killed app."),
      b("Тап по пушу → deep link на нужный экран, но после auth flow.", "Tapping a push → a deep link to the right screen, but after the auth flow."),
      b("Обновление токена, отвязка при logout; data payload не гарантирован на iOS.", "Token refresh, unlinking on logout; a data payload isn't guaranteed on iOS."),
    ],
  },
  {
    p: "tech",
    q: b("Краш в проде не воспроизводится локально. Как ищешь причину?", "A production crash doesn't reproduce locally. How do you find the cause?"),
    points: [
      b("Читаемый стектрейс: source maps для JS, dSYM и mapping-файлы для native.", "A readable stack trace: source maps for JS, dSYM and mapping files for native."),
      b("Контекст: breadcrumbs, версия, OTA-канал, ОС, модель устройства.", "Context: breadcrumbs, app version, OTA channel, OS, device model."),
      b("Закономерность: одна версия / модель / экран / после конкретного релиза.", "A pattern: one version / model / screen / after a specific release."),
      b("Воспроизвожу условия: release-сборка, слабое устройство, плохая сеть, другая локаль.", "Reproduce the conditions: release build, low-end device, bad network, another locale."),
      b("Массовый краш — сначала kill switch или откат OTA, потом фикс, тест и алерт.", "A mass crash — kill switch or OTA rollback first, then the fix, a test and an alert."),
    ],
  },
  {
    p: "tech",
    q: b("useTransition, useDeferredValue, Suspense: когда они пригодятся в RN?", "useTransition, useDeferredValue, Suspense: when are they useful in RN?"),
    points: [
      b("Concurrent-фичи в RN работают только с New Architecture (Fabric).", "Concurrent features in RN work only with the New Architecture (Fabric)."),
      b("useTransition — тяжёлое обновление помечается несрочным, UI отзывчив.", "useTransition — a heavy update is marked non-urgent, the UI stays responsive."),
      b("useDeferredValue — ввод обновляется сразу, тяжёлый список — позже.", "useDeferredValue — the input updates immediately, the heavy list later."),
      b("Suspense — декларативная загрузка: React.lazy и data-библиотеки.", "Suspense — declarative loading: React.lazy and data libraries."),
      b("Не замена оптимизации: мемоизация и виртуализация всё равно нужны.", "Not a substitute for optimisation: memoisation and virtualisation are still needed."),
    ],
  },
  {
    p: "tech",
    q: b("Как устроишь сетевой слой: таймауты, ретраи, отмена, refresh token?", "How do you design the network layer: timeouts, retries, cancellation, refresh token?"),
    points: [
      b("Один API-клиент: базовый URL, заголовки, типизированные ответы и ошибки.", "One API client: base URL, headers, typed responses and errors."),
      b("Таймауты и отмена через AbortController (ушли с экрана, новый поиск).", "Timeouts and cancellation via AbortController (left the screen, new search)."),
      b("Ретраи только для идемпотентных запросов, с exponential backoff; для POST — idempotency key.", "Retries only for idempotent requests, with exponential backoff; idempotency key for POST."),
      b("401 → один refresh-запрос, остальные ждут в очереди; неудача → logout.", "401 → a single refresh request, the rest wait in a queue; failure → logout."),
      b("Кэш и server state — TanStack Query; офлайн — NetInfo; понятная ошибка с повтором.", "Caching and server state — TanStack Query; offline — NetInfo; a clear error with retry."),
    ],
  },

  {
    p: "tech",
    q: b("Universal Links и App Links: как настроить и чем они лучше custom scheme?", "Universal Links and App Links: how do you set them up and why are they better than a custom scheme?"),
    points: [
      b("Custom scheme (myapp://) может перехватить любое приложение; https-ссылки привязаны к домену.", "A custom scheme (myapp://) can be claimed by any app; https links are bound to your domain."),
      b("iOS: файл apple-app-site-association на домене + Associated Domains в entitlements.", "iOS: an apple-app-site-association file on the domain + Associated Domains in entitlements."),
      b("Android: assetlinks.json с SHA-256 подписи + intent-filter с autoVerify.", "Android: assetlinks.json with the signing SHA-256 + an intent-filter with autoVerify."),
      b("Нет приложения — ссылка открывает сайт (fallback), отложенный deep link — через сторонний сервис.", "No app installed — the link opens the website (fallback); deferred deep links need a third-party service."),
      b("Маршрутизация через linking config React Navigation, валидация параметров, проверка на реальном устройстве.", "Routing via the React Navigation linking config, param validation, testing on a real device."),
    ],
  },
  {
    p: "tech",
    q: b("Как сделать вход по Face ID / отпечатку пальца?", "How do you implement Face ID / fingerprint login?"),
    points: [
      b("Биометрия не заменяет логин: она разблокирует секрет (refresh token), сохранённый после обычного входа.", "Biometrics don't replace login: they unlock a secret (refresh token) saved after a normal sign-in."),
      b("Секрет — в Keychain / Keystore с флагом доступа по биометрии, а не флаг true в AsyncStorage.", "The secret lives in Keychain / Keystore with biometric access control, not a true flag in AsyncStorage."),
      b("Библиотеки: react-native-keychain, expo-local-authentication; NSFaceIDUsageDescription в Info.plist.", "Libraries: react-native-keychain, expo-local-authentication; NSFaceIDUsageDescription in Info.plist."),
      b("Fallback на пароль/PIN, обработка отмены, блокировки и смены набора отпечатков.", "Fallback to password/PIN, handling cancel, lockout and a changed set of enrolled fingerprints."),
      b("Включение — по явному согласию пользователя; при logout секрет удаляется.", "Enable only with the user's explicit opt-in; delete the secret on logout."),
    ],
  },
  {
    p: "tech",
    q: b("Как ты работаешь с разрешениями (камера, геолокация, уведомления)?", "How do you handle permissions (camera, location, notifications)?"),
    points: [
      b("Спрашивать в контексте действия, перед системным диалогом — свой экран с объяснением.", "Ask in the context of the action; show your own explanation screen before the system dialog."),
      b("Статусы: granted, denied, blocked (больше не спросить) — для blocked ведём в настройки.", "Statuses: granted, denied, blocked (can't ask again) — for blocked, link to Settings."),
      b("Тексты в Info.plist и записи в AndroidManifest; без них iOS падает или стор отклоняет сборку.", "Strings in Info.plist and entries in AndroidManifest; without them iOS crashes or the store rejects the build."),
      b("Минимум прав: геолокация «при использовании» вместо «всегда», если хватает.", "Least privilege: 'while using' location instead of 'always' when that's enough."),
      b("Перепроверять статус при возврате в приложение (AppState) — пользователь мог поменять его в настройках.", "Re-check the status when the app returns to the foreground (AppState) — the user may have changed it in Settings."),
    ],
  },
  {
    p: "tech",
    q: b("Как реализовать встроенные покупки и подписки?", "How do you implement in-app purchases and subscriptions?"),
    points: [
      b("Цифровой контент — только через StoreKit / Google Play Billing, иначе отказ в сторе.", "Digital content must go through StoreKit / Google Play Billing, or the store rejects the app."),
      b("Библиотеки: react-native-iap или RevenueCat (берёт на себя чеки и статусы подписок).", "Libraries: react-native-iap or RevenueCat (handles receipts and subscription status)."),
      b("Чек покупки проверяет сервер; доступ даёт бэкенд, а не флаг в приложении.", "The server validates the receipt; the backend grants access, not a flag in the app."),
      b("Restore purchases, продления, возвраты, grace period — через серверные уведомления сторов.", "Restore purchases, renewals, refunds, grace period — via the stores' server notifications."),
      b("Тест: sandbox-аккаунты и тестовые треки, недоделанные транзакции завершать (finishTransaction).", "Testing: sandbox accounts and test tracks; finish pending transactions (finishTransaction)."),
    ],
  },
  {
    p: "tech",
    q: b("Что можно делать в фоне на iOS и Android?", "What can you do in the background on iOS and Android?"),
    points: [
      b("JS в фоне не живёт постоянно: ОС усыпляет и убивает приложение.", "JS doesn't run continuously in the background: the OS suspends and kills the app."),
      b("Периодические задачи: BGTaskScheduler (iOS), WorkManager (Android); в Expo — expo-background-task.", "Periodic work: BGTaskScheduler (iOS), WorkManager (Android); expo-background-task in Expo."),
      b("iOS сам решает, когда и запустит ли задачу; время выполнения — секунды.", "iOS decides when and whether to run the task; execution time is seconds."),
      b("Долгие операции: фоновая загрузка файлов нативными API, foreground service на Android.", "Long operations: native background uploads/downloads, a foreground service on Android."),
      b("Тихий push для синхронизации — без гарантии доставки; критичное делаем при открытии приложения.", "A silent push for sync — delivery isn't guaranteed; critical work happens when the app opens."),
    ],
  },

  // ═══ ARCH: архитектор / EnginX ═══
  {
    p: "arch",
    q: b("Как ты структурируешь большое RN-приложение?", "How do you structure a large RN app?"),
    points: [
      b("Feature-based (вертикальные слайсы) с публичным API у каждой фичи.", "Feature-based (vertical slices) with a public API per feature."),
      b("Слои: UI → hooks/view-model → domain → data (API, repositories).", "Layers: UI → hooks/view-model → domain → data (API, repositories)."),
      b("Общие пакеты: design system, утилиты, API-клиент; при росте — monorepo.", "Shared packages: design system, utils, API client; monorepo as it grows."),
      b("Решения фиксирую в ADR; правила границ — линтером.", "Decisions recorded in ADRs; boundaries enforced by lint rules."),
    ],
  },
  {
    p: "arch",
    q: b("Server state vs client state — где что хранишь?", "Server state vs client state — where do you keep each?"),
    points: [
      b("Server state — TanStack Query / RTK Query: кэш, инвалидация, retries, refetch on focus.", "Server state — TanStack Query / RTK Query: cache, invalidation, retries, refetch on focus."),
      b("Client/UI state — локальный state, Zustand/Redux для глобального.", "Client/UI state — local state, Zustand/Redux for global."),
      b("Не копировать ответы API в Redux вручную — источник рассинхрона.", "Don't manually copy API responses into Redux — a source of drift."),
      b("Context — для редко меняющихся значений (тема, локаль, пользователь).", "Context — for rarely changing values (theme, locale, user)."),
    ],
  },
  {
    p: "arch",
    q: b("Когда Redux оправдан, а когда — лишний?", "When is Redux justified and when is it overkill?"),
    points: [
      b("Плюсы: предсказуемость, devtools, middleware, единые правила для большой команды.", "Pros: predictability, devtools, middleware, shared rules for a big team."),
      b("Минусы: церемонии (меньше с RTK), соблазн держать в нём server state.", "Cons: ceremony (less with RTK), the temptation to keep server state in it."),
      b("Мало глобального state → Zustand/Context + React Query достаточно.", "Little global state → Zustand/Context + React Query is enough."),
      b("Ответ через критерии и цену, а не «Redux хороший / плохой».", "Answer through criteria and cost, not 'Redux is good / bad'."),
    ],
  },
  {
    p: "arch",
    q: b("Опиши свой CI/CD для мобильного приложения.", "Describe your mobile CI/CD."),
    points: [
      b("PR: lint, tsc, unit/component тесты — обязательные проверки.", "PR: lint, tsc, unit/component tests — required checks."),
      b("Сборка: Fastlane или EAS Build; подписание — секреты в CI, а не в репо.", "Build: Fastlane or EAS Build; signing — secrets in CI, not in the repo."),
      b("Дистрибуция: TestFlight / internal track → staged rollout → мониторинг crash-free.", "Distribution: TestFlight / internal track → staged rollout → monitor crash-free."),
      b("OTA (EAS Update) для JS-фиксов с учётом runtimeVersion; версионирование.", "OTA (EAS Update) for JS fixes respecting runtimeVersion; versioning."),
    ],
  },
  {
    p: "arch",
    q: b("Какая у тебя стратегия тестирования RN-приложения?", "What's your testing strategy for a RN app?"),
    points: [
      b("Пирамида: много unit (Jest) на бизнес-логику, меньше component, мало e2e.", "Pyramid: many unit tests (Jest) on business logic, fewer component, few e2e."),
      b("RNTL — тестировать поведение, как пользователь, а не детали реализации.", "RNTL — test behaviour like a user, not implementation details."),
      b("E2E (Detox / Maestro) — только критичные флоу: логин, оплата.", "E2E (Detox / Maestro) — only critical flows: login, payment."),
      b("Моки нативных модулей; snapshot — точечно; coverage — сигнал, а не цель.", "Mock native modules; snapshots sparingly; coverage is a signal, not a goal."),
    ],
  },
  {
    p: "arch",
    q: b("Как ты защищаешь токены и данные пользователя в приложении?", "How do you protect tokens and user data in the app?"),
    points: [
      b("Токены — Keychain/Keystore; короткий access + refresh с ротацией.", "Tokens — Keychain/Keystore; short-lived access + rotating refresh."),
      b("Никаких секретов в bundle — он извлекается; секреты на бэкенде.", "No secrets in the bundle — it can be extracted; secrets live on the backend."),
      b("HTTPS/ATS, pinning — с учётом риска ротации сертификатов.", "HTTPS/ATS, pinning — weighing the certificate-rotation risk."),
      b("Логи без PII, валидация deep links, root/jailbreak-детект как defense in depth.", "No PII in logs, deep-link validation, root/jailbreak detection as defence in depth."),
    ],
  },
  {
    p: "arch",
    q: b("Спроектируй чат с offline-режимом.", "Design a chat with offline support."),
    points: [
      b("Сначала требования: объёмы, real-time, offline, медиа, платформы.", "Requirements first: volume, real-time, offline, media, platforms."),
      b("Локальная БД как источник для UI; outbox-очередь с idempotency key.", "A local DB as the UI's source; an outbox queue with idempotency keys."),
      b("Optimistic updates, retry с backoff, статусы отправки.", "Optimistic updates, retries with backoff, delivery statuses."),
      b("WebSocket + reconnect на foreground, push для фона, cursor-пагинация истории.", "WebSocket + reconnect on foreground, push in background, cursor pagination for history."),
    ],
  },
  {
    p: "arch",
    q: b("Какие design patterns ты применяешь в RN?", "Which design patterns do you use in RN?"),
    points: [
      b("Adapter/Facade — обёртки над SDK и API, чтобы легко заменить вендора.", "Adapter/Facade — wrappers over SDKs and APIs to swap vendors easily."),
      b("Repository — доступ к данным за интерфейсом; Observer — подписки, события.", "Repository — data access behind an interface; Observer — subscriptions, events."),
      b("Strategy — разные реализации (платформы, A/B); Provider/DI через context.", "Strategy — different implementations (platforms, A/B); Provider/DI via context."),
      b("Композиция через хуки вместо HOC там, где можно.", "Composition via hooks instead of HOCs where possible."),
    ],
  },
  {
    p: "arch",
    q: b("Какие антипаттерны ты встречал и как их убирал?", "Which antipatterns have you met and how did you remove them?"),
    points: [
      b("God component, бизнес-логика в UI, prop drilling на 5 уровней.", "God components, business logic in UI, prop drilling 5 levels deep."),
      b("useEffect как обработчик событий, дублирование server state в Redux.", "useEffect as an event handler, duplicating server state in Redux."),
      b("Как убирал: постепенный рефакторинг, тесты перед изменениями, правила линтера, договорённости в ревью.", "How: incremental refactoring, tests before changes, lint rules, review agreements."),
    ],
  },
  {
    p: "arch",
    q: b("Как ты используешь AI в разработке и как контролируешь качество?", "How do you use AI in development and how do you control quality?"),
    points: [
      b("Конкретный workflow: контекст → план → небольшие шаги → ревью каждой строки → тесты.", "A concrete workflow: context → plan → small steps → review every line → tests."),
      b("Где помогает (boilerplate, тесты, миграции) и где нет (новая архитектура, нативные нюансы).", "Where it helps (boilerplate, tests, migrations) and where it doesn't (novel architecture, native quirks)."),
      b("Риски: выдуманные API/пакеты, устаревшие API, секреты и NDA.", "Risks: hallucinated APIs/packages, outdated APIs, secrets and NDA."),
      b("«Я отвечаю за код, который коммичу», AI-PR проходят ту же планку ревью.", "'I own the code I commit'; AI PRs meet the same review bar."),
    ],
  },
  {
    p: "arch",
    q: b("Как в команде принимается архитектурное решение?", "How is an architectural decision made in your team?"),
    points: [
      b("Сформулировать проблему и критерии (производительность, сроки, поддержка, риски).", "Frame the problem and criteria (performance, time, maintainability, risk)."),
      b("2–3 варианта, при сомнениях — spike/PoC с замерами.", "2–3 options; when unsure, a spike/PoC with measurements."),
      b("RFC/ADR, обсуждение с командой, решение, срок пересмотра.", "An RFC/ADR, team discussion, decision, a review date."),
      b("Disagree and commit, если решение принято не в твою пользу.", "Disagree and commit if the decision doesn't go your way."),
    ],
  },
  {
    p: "arch",
    q: b("OTA-обновления и feature flags: что можно, а что нельзя?", "OTA updates and feature flags: what's allowed and what isn't?"),
    points: [
      b("OTA меняет только JS и ассеты; нативные изменения — только через стор.", "OTA changes only JS and assets; native changes need a store release."),
      b("runtimeVersion / совместимость с нативной частью, иначе краш.", "runtimeVersion / native compatibility, otherwise a crash."),
      b("Правила сторов: нельзя менять суть приложения в обход ревью.", "Store rules: you can't change the app's core purpose bypassing review."),
      b("Feature flags + kill switch, staged rollout, быстрый откат.", "Feature flags + a kill switch, staged rollout, fast rollback."),
    ],
  },

  {
    p: "arch",
    q: b("Как организовать общий код между web и mobile (monorepo)?", "How do you share code between web and mobile (monorepo)?"),
    points: [
      b("Monorepo: pnpm workspaces + Turborepo/Nx; apps/web, apps/mobile, packages/*.", "Monorepo: pnpm workspaces + Turborepo/Nx; apps/web, apps/mobile, packages/*."),
      b("Шарим платформенно-независимое: типы, API-клиент, валидацию, бизнес-логику, переводы.", "Share what's platform-independent: types, API client, validation, business logic, translations."),
      b("UI обычно разный; общий — через react-native-web или хотя бы design tokens.", "UI is usually different; shared UI via react-native-web or at least design tokens."),
      b("Границы пакетов — линтом; одна версия React и TypeScript.", "Package boundaries enforced by lint; one version of React and TypeScript."),
      b("CI собирает и тестирует только затронутые пакеты.", "CI builds and tests only the affected packages."),
    ],
  },
  {
    p: "arch",
    q: b("Как обновлять React Native на новую мажорную версию?", "How do you upgrade React Native to a new major version?"),
    points: [
      b("Регулярно: отставание на много версий превращает апгрейд в проект.", "Regularly: falling many versions behind turns the upgrade into a project."),
      b("Upgrade Helper (дифф нативных файлов) или обновление Expo SDK.", "Upgrade Helper (a diff of native files) or an Expo SDK upgrade."),
      b("Аудит зависимостей: совместимость с New Architecture, замена заброшенных библиотек.", "Dependency audit: New Architecture compatibility, replacing abandoned libraries."),
      b("Отдельная ветка, E2E и smoke-тесты, реальные устройства обеих платформ.", "A separate branch, E2E and smoke tests, real devices on both platforms."),
      b("Бета и staged rollout, crash-free rate; новый runtimeVersion для OTA.", "Beta and staged rollout, crash-free rate; a new runtimeVersion for OTA."),
    ],
  },
  {
    p: "arch",
    q: b("Как построить design system / UI kit для приложения?", "How do you build a design system / UI kit for an app?"),
    points: [
      b("Design tokens: цвета, отступы, типографика, радиусы — единый источник с Figma.", "Design tokens: colours, spacing, typography, radii — one source of truth with Figma."),
      b("Базовые компоненты (Text, Button, Input) с вариантами вместо копипасты стилей.", "Base components (Text, Button, Input) with variants instead of copy-pasted styles."),
      b("Тёмная тема — на уровне токенов, а не условием в каждом компоненте.", "Dark theme at the token level, not as a condition in every component."),
      b("Storybook как каталог и место ревью с дизайнером.", "Storybook as the catalogue and the place to review with the designer."),
      b("Доступность встроена в базовые компоненты; линт на хардкод цветов.", "Accessibility built into base components; lint against hard-coded colours."),
    ],
  },
  {
    p: "arch",
    q: b("Как понять, что релиз здоров? Какие метрики и алерты ты настроишь?", "How do you know a release is healthy? Which metrics and alerts do you set up?"),
    points: [
      b("Стабильность: crash-free users/sessions, ANR rate, нефатальные ошибки.", "Stability: crash-free users/sessions, ANR rate, non-fatal errors."),
      b("Производительность: cold start, TTI ключевых экранов, замороженные кадры, ошибки API.", "Performance: cold start, TTI of key screens, frozen frames, API errors."),
      b("Бизнес-воронка: логин, оплата, ключевые сценарии.", "Business funnel: login, payment, key flows."),
      b("Сравнение с прошлой версией на staged rollout; алерты по порогам.", "Compare with the previous version during the staged rollout; threshold alerts."),
      b("Ответственный за релиз и план отката: стоп раскатки, kill switch, откат OTA.", "A release owner and a rollback plan: halt rollout, kill switch, OTA rollback."),
    ],
  },
  {
    p: "arch",
    q: b("Как ты выстраиваешь code review и стандарты качества в команде?", "How do you set up code review and quality standards on a team?"),
    points: [
      b("Рутину ловит автоматика: TS strict, ESLint, Prettier, тесты в CI.", "Automation catches routine issues: TS strict, ESLint, Prettier, tests in CI."),
      b("Маленькие PR с описанием, для UI — скриншоты/видео; шаблон PR.", "Small PRs with a description, screenshots/video for UI; a PR template."),
      b("Ревью про корректность, архитектуру, читаемость, edge cases; метки nit / must.", "Review is about correctness, architecture, readability, edge cases; nit / must labels."),
      b("Ревью в течение дня, ротация ревьюеров — знание кода не в одной голове.", "Reviews within a day, rotating reviewers — code knowledge isn't in one head."),
      b("Правила фиксируем в документе или ADR и пересматриваем на ретро.", "Rules are written down in a doc or ADR and revisited in retros."),
    ],
  },

  // ═══ PEOPLE: soft skills / delivery ═══
  {
    p: "people",
    q: b("Расскажи о себе.", "Tell me about yourself."),
    points: [
      b("90 секунд: кто я, сколько лет в RN, масштаб проектов и команды.", "90 seconds: who I am, years in RN, scale of projects and team."),
      b("Зона ответственности и 1–2 достижения с цифрами.", "Scope and 1–2 achievements with numbers."),
      b("Как использую AI; почему уже работаю на уровне senior.", "How I use AI; why I already work at senior level."),
    ],
  },
  {
    p: "people",
    q: b("Расскажи о самой сложной проблеме на проекте и как ты её решил.", "Tell me about the hardest problem on your project and how you solved it."),
    points: [
      b("STAR: ситуация и ставки коротко, основное время — на твои действия.", "STAR: situation and stakes briefly, most of the time on your actions."),
      b("«Я», а не «мы»; технические детали и почему выбрал такой путь.", "'I', not 'we'; technical details and why you chose that path."),
      b("Результат в цифрах + что изменил, чтобы не повторилось.", "A numeric result + what you changed so it won't recur."),
    ],
  },
  {
    p: "people",
    q: b("Расскажи о конфликте с коллегой.", "Tell me about a conflict with a colleague."),
    points: [
      b("Понять позицию другой стороны, перейти от эмоций к фактам и общей цели.", "Understand the other side, move from emotions to facts and the shared goal."),
      b("Разговор один на один, варианты решения, компромисс или эскалация по делу.", "A one-on-one talk, options, a compromise or escalation on the merits."),
      b("Результат и отношения после — без обвинений в адрес коллеги.", "The result and the relationship afterwards — no blaming the colleague."),
    ],
  },
  {
    p: "people",
    q: b("Ты не согласен с решением лида или PM. Что делаешь?", "You disagree with your lead's or PM's decision. What do you do?"),
    points: [
      b("Аргументы и данные, альтернативы, риски — письменно.", "Arguments and data, alternatives, risks — in writing."),
      b("Выслушать контекст: возможно, у них есть информация, которой нет у тебя.", "Hear their context: they may have information you don't."),
      b("Если решение принято — disagree and commit, договориться о точке пересмотра.", "If decided — disagree and commit, agree on a checkpoint to revisit."),
    ],
  },
  {
    p: "people",
    q: b("Расскажи об ошибке, которую ты допустил.", "Tell me about a mistake you made."),
    points: [
      b("Реальная своя ошибка, без перекладывания ответственности.", "A real mistake of yours, no shifting blame."),
      b("Как быстро сообщил, как исправил, как минимизировал ущерб.", "How quickly you raised it, how you fixed it, how you limited the damage."),
      b("Что изменилось в процессе: тест, чек-лист, мониторинг, ревью.", "What changed in the process: a test, a checklist, monitoring, review."),
    ],
  },
  {
    p: "people",
    q: b("Как ты менторишь и онбордишь людей?", "How do you mentor and onboard people?"),
    points: [
      b("План онбординга, buddy, первые задачи с растущей сложностью.", "An onboarding plan, a buddy, first tasks of growing complexity."),
      b("Pairing, code review как обучение (объяснять «почему»), регулярный фидбек.", "Pairing, code review as teaching (explain 'why'), regular feedback."),
      b("Постепенная передача ownership; как понял, что сработало (метрики, результат).", "Gradually hand over ownership; how you knew it worked (metrics, outcome)."),
    ],
  },
  {
    p: "people",
    q: b("PM просит фичу к пятнице, а твоя оценка — две недели. Что делаешь?", "The PM wants a feature by Friday, your estimate is two weeks. What do you do?"),
    points: [
      b("Уточнить цель: зачем к пятнице, что минимально нужно.", "Clarify the goal: why Friday, what's the minimum needed."),
      b("Предложить варианты: урезанный MVP, поэтапно, за feature flag — с рисками.", "Offer options: a cut-down MVP, phased delivery, behind a feature flag — with risks."),
      b("Прозрачно: не молчать и не жертвовать качеством тихо.", "Be transparent: don't stay silent and don't quietly sacrifice quality."),
    ],
  },
  {
    p: "people",
    q: b("Как обосновать бизнесу время на технический долг?", "How do you justify time for tech debt to the business?"),
    points: [
      b("Переводить в бизнес-метрики: скорость фич, крэши, время релиза, инциденты.", "Translate into business metrics: feature speed, crashes, release time, incidents."),
      b("Маленькими шагами рядом с фичами, а не «стоп на месяц».", "In small steps alongside features, not a 'one-month freeze'."),
      b("Данные до и после, чтобы показать эффект.", "Before/after data to show the effect."),
    ],
  },
  {
    p: "people",
    q: b("Как ты даёшь сложный фидбек?", "How do you give difficult feedback?"),
    points: [
      b("Модель SBI: ситуация → поведение → влияние.", "The SBI model: situation → behaviour → impact."),
      b("Наедине, своевременно, конкретно, о поведении, а не о личности.", "In private, timely, specific, about behaviour, not personality."),
      b("Договориться о следующих шагах и проверить прогресс.", "Agree on next steps and check progress."),
    ],
  },
  {
    p: "people",
    q: b("Пятница вечер, в проде массово падает приложение. Твои действия?", "Friday evening, the app is crashing widely in production. What do you do?"),
    points: [
      b("Оценить масштаб (Sentry/Crashlytics), сообщить команде и стейкхолдерам.", "Assess the impact (Sentry/Crashlytics), inform the team and stakeholders."),
      b("Сначала mitigation: остановить rollout, откат, feature flag, OTA-фикс.", "Mitigate first: halt the rollout, roll back, flip a flag, ship an OTA fix."),
      b("Потом root cause и blameless postmortem с action items.", "Then the root cause and a blameless postmortem with action items."),
    ],
  },
  {
    p: "people",
    q: b("Как AI изменил твою работу и работу команды?", "How has AI changed your work and your team's work?"),
    points: [
      b("Конкретные примеры задач и честная оценка эффекта.", "Concrete task examples and an honest estimate of the impact."),
      b("Договорённости в команде: что можно отправлять в AI, стандарты ревью.", "Team agreements: what may be sent to AI, review standards."),
      b("Где AI подвёл и как это поймали.", "Where AI failed and how it was caught."),
    ],
  },
  {
    p: "people",
    q: b("Почему ты считаешь, что готов к уровню senior?", "Why do you think you're ready for the senior level?"),
    points: [
      b("Факты, а не желание: уже делаю работу senior — примеры.", "Facts, not wishes: I already do senior work — examples."),
      b("Масштаб: фичи целиком, архитектурные решения, релизы.", "Scope: whole features, architectural decisions, releases."),
      b("Влияние на команду: ревью, менторство, процессы.", "Team influence: reviews, mentoring, processes."),
    ],
  },
  {
    p: "people",
    q: b("Какие у тебя есть вопросы к нам?", "What questions do you have for us?"),
    points: [
      b("Что отличает сильного senior в этой команде?", "What makes a strong senior on this team?"),
      b("Главные технические вызовы проекта; ожидания на 3–6 месяцев.", "The project's main technical challenges; expectations for 3–6 months."),
      b("Будет ли фидбек по итогам ассессмента.", "Will there be feedback after the assessment."),
    ],
  },
  {
    p: "people",
    q: b("Всё срочно. Как ты приоритизируешь задачи?", "Everything is urgent. How do you prioritise?"),
    points: [
      b("Всё пришедшее — в один видимый список; оценка влияния и срочности.", "Everything that came in goes into one visible list; assess impact and urgency."),
      b("Инцидент в проде и блокеры команды — раньше личных задач.", "A production incident and team blockers come before personal tasks."),
      b("Конфликт бизнес-задач решает PM — я приношу варианты и trade-off.", "The PM resolves conflicts between business tasks — I bring options and the trade-off."),
      b("«Не сейчас» — с причиной и альтернативой (урезанная версия, срок).", "'Not now' — with a reason and an alternative (a reduced scope, a date)."),
      b("Итог письменно и предупредить всех, кого затронул сдвиг.", "Write down the outcome and warn everyone affected by the shift."),
    ],
  },
  {
    p: "people",
    q: b("Расскажи, как ты повлиял на решение, не имея формальной власти.", "Tell me how you influenced a decision without formal authority."),
    points: [
      b("STAR: ситуация, где решение было не за тобой.", "STAR: a situation where the decision wasn't yours."),
      b("Данные вместо мнений: цифры, стоимость текущего подхода, прототип.", "Data instead of opinions: numbers, the cost of the current approach, a prototype."),
      b("Разговор с ключевыми людьми заранее, учёт их опасений.", "Talk to key people in advance, address their concerns."),
      b("Маленький шаг или эксперимент вместо «всё переписать».", "A small step or experiment instead of 'rewrite everything'."),
      b("Результат в цифрах и вывод для себя.", "The result in numbers and a lesson for yourself."),
    ],
  },
  {
    p: "people",
    q: b("Как ты работаешь с коллегой, который не справляется?", "How do you work with a teammate who is underperforming?"),
    points: [
      b("Сначала причина: навыки, неясные ожидания, перегрузка, личные обстоятельства.", "Cause first: skills, unclear expectations, overload, personal circumstances."),
      b("Разговор наедине по фактам (SBI), без ярлыков.", "A private conversation with facts (SBI), no labels."),
      b("Ясные ожидания и план: небольшие задачи, парная работа, регулярные 1:1.", "Clear expectations and a plan: smaller tasks, pairing, regular 1:1s."),
      b("Отслеживать прогресс и отмечать улучшения.", "Track progress and acknowledge improvements."),
      b("Нет изменений — честно сказать и вовремя подключить менеджера.", "No change — say so honestly and involve the manager in time."),
    ],
  },
  {
    p: "people",
    q: b("Требования размыты, дизайна нет, а срок уже есть. Что делаешь?", "Requirements are vague, there's no design, but there's already a deadline. What do you do?"),
    points: [
      b("Неопределённость → список вопросов: цель, пользователь, критерий готовности.", "Uncertainty → a list of questions: goal, user, definition of done."),
      b("Допущения записываю и письменно согласовываю с PM.", "Write the assumptions down and agree them with the PM in writing."),
      b("Начинаю с того, что не изменится: API-контракт, каркас, рискованные части.", "Start with what won't change: the API contract, the skeleton, the risky parts."),
      b("Черновой UI или прототип — и фидбек как можно раньше.", "A rough UI or prototype — and feedback as early as possible."),
      b("Оценка диапазоном, уточняется по ходу; риски — сразу, а не накануне дедлайна.", "A range estimate refined along the way; risks raised immediately, not the day before."),
    ],
  },
  {
    p: "people",
    q: b("Как ты взаимодействуешь с дизайнерами, бэкендом и QA?", "How do you work with designers, backend and QA?"),
    points: [
      b("Дизайн: подключаюсь на макетах — реализуемость, состояния loading/empty/error, отличия платформ.", "Design: I join at the mock-up stage — feasibility, loading/empty/error states, platform differences."),
      b("Бэкенд: контракт API заранее (OpenAPI / GraphQL-схема), работа на моках параллельно.", "Backend: the API contract up front (OpenAPI / GraphQL schema), working on mocks in parallel."),
      b("QA: критерии приёмки до разработки, сборки с описанием, что проверить.", "QA: acceptance criteria before development, builds with notes on what to test."),
      b("Решения письменно, промежуточные результаты на коротких демо.", "Decisions in writing, progress shown in short demos."),
      b("Ответственность за фичу целиком, до пользователя.", "Ownership of the whole feature, all the way to the user."),
    ],
  },
];
