// Вопросы квиза: Senior RN — архитектура, New Architecture, производительность
// Формат и правила — см. скилл .claude/skills/quiz-questions/SKILL.md

import type { Question } from "../types";

export const SENIOR_ARCH_QUESTIONS: Question[] = [
  // ═══ Senior · Architecture ═══
  {
    t: "Senior · Architecture",
    q: "В проекте ответы API кладут в Redux через thunk, рядом флаги isLoading/error/lastFetched. Что предложит senior?",
    o: [
      "Перенести эти данные в общий Context приложения, чтобы не тянуть Redux-бойлерплейт",
      "Хранить ответы в AsyncStorage и читать их при каждом рендере экрана",
      "Server state — в TanStack/RTK Query, в Redux оставить только client state",
      "Оставить как есть, но обернуть все селекторы в createSelector",
    ],
    a: 2,
    e: "Ответ API — это server state: ему нужны кэш, дедупликация, инвалидация, retry и refetch. Query-библиотеки дают это из коробки; Redux/Zustand остаются для того, чего нет на сервере (сессия, флаги, UI).",
    en: {
      t: "Senior · Architecture",
      q: "In a project, API responses are put into Redux via thunks, with isLoading/error/lastFetched flags next to them. What would a senior suggest?",
      o: [
        "Move this data into a shared app-wide Context to avoid all the Redux boilerplate",
        "Store responses in AsyncStorage and read them on every screen render",
        "Server state → TanStack/RTK Query; keep only client state in Redux",
        "Leave it as is, but wrap every selector in createSelector",
      ],
      e: "An API response is server state: it needs caching, dedup, invalidation, retry and refetch. Query libraries provide this out of the box; Redux/Zustand stay for what doesn't live on the server (session, flags, UI).",
    },
  },
  {
    t: "Senior · Architecture",
    q: "Фича checkout импортирует @/features/cart/model/cartSlice напрямую. Как правильно закрепить границы в feature-based структуре?",
    o: [
      "Public API через features/cart/index.ts + ESLint-правило на глубокие импорты",
      "Скопировать cartSlice в checkout, чтобы фичи вообще не зависели друг от друга",
      "Перенести всю логику корзины в shared/, чтобы её мог импортировать кто угодно",
      "Объединить checkout и cart в одну большую фичу, раз они связаны",
    ],
    a: 0,
    e: "Фича отдаёт наружу маленький контракт через index.ts, внутренности скрыты; правило закрепляется линтером (eslint-plugin-boundaries / no-restricted-paths). shared не должен знать о бизнес-фичах, а копипаста ломает single source of truth.",
    en: {
      t: "Senior · Architecture",
      q: "The checkout feature imports @/features/cart/model/cartSlice directly. How do you properly enforce boundaries in a feature-based structure?",
      o: [
        "A public API via features/cart/index.ts + an ESLint rule against deep imports",
        "Copy cartSlice into checkout so features don't depend on each other at all",
        "Move all cart logic into shared/ so that anyone is allowed to import it",
        "Merge checkout and cart into one big feature, since they're related",
      ],
      e: "A feature exposes a small contract through index.ts and hides its internals; the rule is enforced by a linter (eslint-plugin-boundaries / no-restricted-paths). shared must not know about business features, and copy-paste breaks the single source of truth.",
    },
  },
  {
    t: "Senior · Architecture",
    q: "Что произойдёт?\n<AppContext.Provider value={{ user, theme, cartTotal }}>\n// cartTotal меняется каждую секунду (таймер скидки)\n// ThemeButton читает только theme через useContext(AppContext)",
    o: [
      "Ничего: React сравнит поле theme и пропустит ThemeButton",
      "ThemeButton обновится, только если сам компонент обёрнут в React.memo",
      "Ошибка: в value Context нельзя передавать объект",
      "ThemeButton ре-рендерится каждую секунду вместе со всеми потребителями",
    ],
    a: 3,
    e: "Каждый рендер провайдера создаёт новый объект value → все useContext-потребители ре-рендерятся; селекторов у Context нет, memo не помогает. Фикс: разделить контексты или брать store с селекторами (Zustand/Redux).",
    en: {
      t: "Senior · Architecture",
      q: "What happens?\n<AppContext.Provider value={{ user, theme, cartTotal }}>\n// cartTotal changes every second (a discount timer)\n// ThemeButton reads only theme via useContext(AppContext)",
      o: [
        "Nothing: React compares the theme field and skips ThemeButton",
        "ThemeButton updates only if the component itself is wrapped in React.memo",
        "An error: you can't pass an object as a Context value",
        "ThemeButton re-renders every second along with every consumer",
      ],
      e: "Every provider render creates a new value object → all useContext consumers re-render; Context has no selectors and memo doesn't help. Fix: split the contexts or use a store with selectors (Zustand/Redux).",
    },
  },
  {
    t: "Senior · Architecture",
    q: "Ключ платёжного API лежит в EXPO_PUBLIC_PAYMENT_SECRET (или в react-native-config). Насколько это безопасно?",
    o: [
      "Безопасно: переменные окружения шифруются ключом приложения при сборке release-бандла",
      "Небезопасно: значение попадает в JS-бандл, его легко извлечь из APK/IPA",
      "Безопасно, если включён Hermes — байткод невозможно прочитать",
      "Безопасно только на iOS, потому что IPA подписан сертификатом Apple",
    ],
    a: 1,
    e: "Всё, что попало в бандл, — публично (и байткод Hermes тоже разбирается). Секреты остаются на бэкенде (proxy-эндпоинт), на устройстве — только пользовательские токены в Keychain/Keystore.",
    en: {
      t: "Senior · Architecture",
      q: "A payment API secret is stored in EXPO_PUBLIC_PAYMENT_SECRET (or react-native-config). How safe is that?",
      o: [
        "Safe: environment variables are encrypted with the app key when the release bundle is built",
        "Not safe: the value ends up in the JS bundle and is easy to pull from an APK/IPA",
        "Safe if Hermes is enabled — the bytecode can't be read by anyone",
        "Safe only on iOS, because the IPA is signed with an Apple certificate",
      ],
      e: "Everything in the bundle is public (Hermes bytecode can be disassembled too). Secrets stay on the backend (a proxy endpoint); on the device — only user tokens in Keychain/Keystore.",
    },
  },
  {
    t: "Senior · Architecture",
    q: "Как рекомендуется строить auth flow в React Navigation?",
    o: [
      "После логина вызвать navigation.reset на Home, а при выходе — navigate('Login')",
      "Держать два NavigationContainer и переключать их через глобальную переменную",
      "Условно рендерить разные наборы экранов в зависимости от наличия сессии",
      "Проверять токен в useEffect каждого экрана и делать goBack при его отсутствии",
    ],
    a: 2,
    e: "Условный рендер стеков: нет сессии — существуют только auth-экраны, и на защищённый экран физически нельзя попасть (в т.ч. кнопкой «назад» или deep link). Ручные navigate/reset оставляют защищённые экраны в истории.",
    en: {
      t: "Senior · Architecture",
      q: "What is the recommended way to build an auth flow in React Navigation?",
      o: [
        "Call navigation.reset to Home after login, and navigate('Login') on logout",
        "Keep two NavigationContainers and switch them with a global variable",
        "Conditionally render different sets of screens depending on the session",
        "Check the token in each screen's useEffect and call goBack when it's missing",
      ],
      e: "Conditional rendering of stacks: with no session only auth screens exist, so a protected screen is physically unreachable (including via the back button or a deep link). Manual navigate/reset leaves protected screens in history.",
    },
  },

  // ═══ Senior · New Architecture ═══
  {
    t: "Senior · New Architecture",
    q: "Что означает Bridgeless mode?",
    o: [
      "Bridge вообще не создаётся — всё, что жило на нём, переведено на JSI",
      "Bridge остаётся, но сообщения кодируются в бинарный формат вместо JSON",
      "Нативные модули запрещены — приложение работает только на чистом JS",
      "JS исполняется прямо на UI-потоке, поэтому отдельный JS-поток не нужен",
    ],
    a: 0,
    e: "Bridgeless — финальный шаг новой архитектуры: таймеры, ошибки, события, модули работают через JSI, а bridge не инициализируется. Поэтому код, напрямую трогающий RCTBridge, ломается при миграции.",
    en: {
      t: "Senior · New Architecture",
      q: "What does Bridgeless mode mean?",
      o: [
        "The bridge isn't created at all — everything that lived on it moved to JSI",
        "The bridge stays, but messages are encoded in a binary format instead of JSON",
        "Native modules are forbidden — the app runs on pure JavaScript only",
        "JS runs directly on the UI thread, so a separate JS thread isn't needed",
      ],
      e: "Bridgeless is the final step of the new architecture: timers, errors, events and modules work via JSI, and the bridge is never initialized. That's why code touching RCTBridge directly breaks during migration.",
    },
  },
  {
    t: "Senior · New Architecture",
    q: "Что даёт interop layer при включении New Architecture?",
    o: [
      "Автоматически переписывает legacy-модули в TurboModules при сборке",
      "Ускоряет legacy-модули до скорости JSI за счёт кэширования их вызовов на стороне C++",
      "Позволяет держать в одном приложении две версии React Native",
      "Даёт многим legacy-модулям и вью работать без переписывания — но не всем",
    ],
    a: 3,
    e: "Interop — временная совместимость для миграции: многие старые NativeModules и Paper-компоненты работают, но прямые обращения к bridge/UIManager и экзотика могут сломаться, а прироста скорости нет. Свои модули всё равно переводят на спеки.",
    en: {
      t: "Senior · New Architecture",
      q: "What does the interop layer give you when the New Architecture is enabled?",
      o: [
        "It automatically rewrites legacy modules into TurboModules at build time",
        "It speeds legacy modules up to JSI speed by caching their calls on the C++ side",
        "It lets one app ship two different React Native versions side by side",
        "It lets many legacy modules and views run without a rewrite — not all",
      ],
      e: "Interop is temporary compatibility for the migration: many old NativeModules and Paper components work, but direct bridge/UIManager access and exotic cases may break, and there's no speed gain. You still move your own modules to specs.",
    },
  },
  {
    t: "Senior · New Architecture",
    q: "Что произойдёт?\n// Spec TurboModule\nreadLargeFile(path: string): string; // ~200 мс\n\nconst text = NativeFiles.readLargeFile(p);\nsetContent(text);",
    o: [
      "Codegen откажется генерировать код: синхронные методы в спеке запрещены",
      "Вызов работает, но JS-поток заблокирован ~200 мс — тапы и JS-анимации фризятся",
      "JSI сам переведёт вызов в фоновый поток и вернёт результат без блокировки JS-потока",
      "Ничего плохого: синхронные вызовы через JSI выполняются за наносекунды",
    ],
    a: 1,
    e: "JSI делает вызов дешёвым, но не делает дешёвой работу внутри него. Синхронный метод держит JS-поток всё время выполнения. I/O и тяжёлое — Promise; синхронно — только мгновенное (константы, MMKV).",
    en: {
      t: "Senior · New Architecture",
      q: "What happens?\n// TurboModule spec\nreadLargeFile(path: string): string; // ~200 ms\n\nconst text = NativeFiles.readLargeFile(p);\nsetContent(text);",
      o: [
        "Codegen refuses to generate code: synchronous spec methods are forbidden",
        "The call works, but the JS thread blocks ~200 ms — taps and JS animations freeze",
        "JSI automatically moves the call to a background thread and returns without blocking JS",
        "Nothing bad: synchronous calls through JSI complete within nanoseconds",
      ],
      e: "JSI makes the call cheap, not the work inside it. A synchronous method holds the JS thread for its whole duration. I/O and heavy work → Promise; synchronous only for instant things (constants, MMKV).",
    },
  },
  {
    t: "Senior · New Architecture",
    q: "В TS-спеке TurboModule метод возвращает Promise<number>, а нативная реализация — строку. Когда это обнаружится?",
    o: [
      "Только в рантайме, когда JS получит строку вместо числа и упадёт где-то дальше",
      "Никогда: JSI автоматически приводит типы между JS и нативом",
      "На этапе сборки: натив не реализует сгенерированный Codegen интерфейс",
      "При публикации в стор: Apple и Google проверяют типы модулей",
    ],
    a: 2,
    e: "Codegen генерирует из спеки C++/ObjC++/Java-интерфейсы, и нативный код обязан им соответствовать — несовпадение ломает компиляцию. В старой архитектуре такое всплывало только в рантайме.",
    en: {
      t: "Senior · New Architecture",
      q: "A TurboModule's TS spec says a method returns Promise<number>, but the native implementation returns a string. When is this caught?",
      o: [
        "Only at runtime, when JS receives a string instead of a number and fails later",
        "Never: JSI automatically coerces types between JS and native",
        "At build time: native doesn't implement the Codegen-generated interface",
        "At store submission: Apple and Google check the module types",
      ],
      e: "Codegen generates C++/ObjC++/Java interfaces from the spec, and native code must conform — a mismatch breaks compilation. In the old architecture this would only surface at runtime.",
    },
  },
  {
    t: "Senior · New Architecture",
    q: "Большое приложение на RN 0.68 с 40 нативными зависимостями. С чего правильно начать миграцию на New Architecture?",
    o: [
      "С baseline-метрик и аудита нативных зависимостей на совместимость",
      "С одного PR: апгрейд до последней версии RN и сразу newArchEnabled=true",
      "С переписывания всех экранов на Fabric-компоненты вручную",
      "С отключения Hermes, чтобы исключить его из возможных причин регрессий",
    ],
    a: 0,
    e: "Сначала baseline (старт, FPS, крэши) и аудит либ: заброшенные пакеты — самый длинный хвост. Дальше пошаговый апгрейд через Upgrade Helper, флаг отдельно от апгрейда, по платформам, staged rollout.",
    en: {
      t: "Senior · New Architecture",
      q: "A big app on RN 0.68 with 40 native dependencies. What's the right first step for migrating to the New Architecture?",
      o: [
        "Baseline metrics and an audit of native dependencies for compatibility",
        "A single PR: upgrade to the latest RN and set newArchEnabled=true at once",
        "Rewriting every screen by hand as Fabric components",
        "Disabling Hermes to rule it out as a possible cause of regressions",
      ],
      e: "First a baseline (startup, FPS, crashes) and a library audit: abandoned packages are the longest tail. Then a step-by-step upgrade with the Upgrade Helper, the flag separate from the upgrade, per platform, staged rollout.",
    },
  },
  {
    t: "Senior · New Architecture",
    q: "Баг воспроизводится в приложении, но пропадает в старом «Remote JS Debugging» через Chrome. Вероятная причина?",
    o: [
      "Chrome кэширует JS-бандл между перезагрузками и показывает его старую версию",
      "В этом режиме JS исполнялся в V8 браузера, а не в Hermes на устройстве",
      "Remote debugging отключает все нативные модули приложения",
      "Chrome DevTools принудительно включают StrictMode в приложении",
    ],
    a: 1,
    e: "Старый remote debugging гонял JS в браузере: другой движок, другие тайминги, синхронные JSI-вызовы не работали. React Native DevTools подключаются к Hermes на устройстве по CDP — отлаживается тот же рантайм, что в проде.",
    en: {
      t: "Senior · New Architecture",
      q: "A bug reproduces in the app but disappears under the old \"Remote JS Debugging\" in Chrome. The likely cause?",
      o: [
        "Chrome caches the JS bundle between reloads and shows an outdated version of it",
        "In that mode JS ran in the browser's V8, not in Hermes on the device",
        "Remote debugging disables all of the app's native modules",
        "Chrome DevTools force StrictMode on inside the app",
      ],
      e: "The old remote debugging ran JS in the browser: a different engine, different timing, and synchronous JSI calls didn't work. React Native DevTools attach to Hermes on the device via CDP — you debug the same runtime as production.",
    },
  },

  // ═══ Senior · Performance ═══
  {
    t: "Senior · Performance",
    q: "Perf Monitor: UI FPS стабильно 60, JS FPS падает до 10 при вводе в поиск, кнопки отвечают с задержкой. Куда смотреть?",
    o: [
      "В нативный слой: тени, overdraw и слишком большие картинки в списке",
      "В сеть: медленный API блокирует UI-поток до прихода ответа",
      "В JS: лишние ре-рендеры или тяжёлая фильтрация на каждый символ",
      "В Hermes: нужно переключиться на JSC, он быстрее на вводе текста",
    ],
    a: 2,
    e: "Проседает JS-поток → проблема в JS: ре-рендер всего экрана на каждый символ, фильтрация большого массива. Фиксы: профайлер, узкие селекторы/memo, debounce или useDeferredValue, фильтрация на бэкенде.",
    en: {
      t: "Senior · Performance",
      q: "Perf Monitor: UI FPS is a steady 60, JS FPS drops to 10 while typing into search, buttons respond late. Where do you look?",
      o: [
        "At the native layer: shadows, overdraw and oversized images in the list",
        "At the network: a slow API blocks the UI thread until it responds",
        "At JS: extra re-renders or heavy filtering on every keystroke",
        "At Hermes: switch to JSC, which is faster at handling text input",
      ],
      e: "The JS thread is dropping → the problem is in JS: the whole screen re-renders per keystroke, a big array is filtered. Fixes: profiler, narrow selectors/memo, debounce or useDeferredValue, backend filtering.",
    },
  },
  {
    t: "Senior · Performance",
    q: "В строке FlashList: const [expanded, setExpanded] = useState(false). Раскрыл 3-ю строку, проскроллил вниз — что можно увидеть?",
    o: [
      "Ничего особенного: каждая строка всегда монтируется заново со своим state",
      "Раскрытой окажется другая строка — вью переиспользуется вместе с state",
      "Ошибку рендера: в renderItem FlashList запрещено вызывать хуки",
      "Список перестанет скроллиться, пока строка не будет свёрнута обратно",
    ],
    a: 1,
    e: "FlashList делает recycling: компонент строки не размонтируется, а получает новый item — локальный state «переезжает». Хранить state по id снаружи (или сбрасывать при смене item.id).",
    en: {
      t: "Senior · Performance",
      q: "Inside a FlashList row: const [expanded, setExpanded] = useState(false). You expand row 3 and scroll down — what may you see?",
      o: [
        "Nothing special: each row always mounts from scratch with its own state",
        "A different row appears expanded — the view is reused along with its state",
        "A render error: FlashList forbids calling hooks inside renderItem",
        "The list stops scrolling until the row is collapsed back again",
      ],
      e: "FlashList recycles: the row component isn't unmounted, it receives a new item — local state \"moves\" with it. Keep state by id outside the row (or reset it when item.id changes).",
    },
  },
  {
    t: "Senior · Performance",
    q: "Row обёрнут в React.memo. Ре-рендерится ли он при ре-рендере списка?\n<Row item={item} style={{ margin: 8 }} onPress={() => open(item.id)} />",
    o: [
      "Да: style и onPress — новые ссылки на каждом рендере, memo их не пропустит",
      "Нет: memo сравнивает только item, остальные props игнорирует",
      "Нет: React Native сам кэширует инлайн-стили и стрелочные функции между рендерами",
      "Да, но только на Android — на iOS memo работает иначе",
    ],
    a: 0,
    e: "memo делает shallow-сравнение всех props; новый объект и новая функция каждый раз → сравнение есть, пользы нет. Вынести стиль в StyleSheet, обработчик — useCallback с id-аргументом (или React Compiler).",
    en: {
      t: "Senior · Performance",
      q: "Row is wrapped in React.memo. Does it re-render when the list re-renders?\n<Row item={item} style={{ margin: 8 }} onPress={() => open(item.id)} />",
      o: [
        "Yes: style and onPress are new references every render, memo won't skip",
        "No: memo compares only item and ignores the other props",
        "No: React Native caches inline styles and arrow functions between renders by itself",
        "Yes, but only on Android — memo works differently on iOS",
      ],
      e: "memo shallow-compares all props; a new object and a new function each time → you pay for the comparison with no benefit. Move the style to StyleSheet, the handler to a useCallback taking an id (or use the React Compiler).",
    },
  },
  {
    t: "Senior · Performance",
    q: "Холодный старт 4 секунды; при запуске синхронно инициализируются 15 SDK. Какой шаг правильный первым?",
    o: [
      "Убрать Hermes — без компиляции в байткод и mmap приложение запускается заметно быстрее",
      "Обернуть корневой компонент в React.memo, чтобы он не рендерился дважды",
      "Удлинить показ splash, чтобы пользователь не видел пустой экран",
      "Замерить старт (Perfetto/Instruments) и отложить некритичные SDK после первого кадра",
    ],
    a: 3,
    e: "Сначала профиль старта, чтобы увидеть, кто съедает время. Типичный фикс: до первого экрана — только критичное (сессия, тема), аналитика/remote config/prefetch — после; плюс inline requires и ленивые экраны.",
    en: {
      t: "Senior · Performance",
      q: "Cold start takes 4 seconds; 15 SDKs are initialized synchronously at launch. What's the right first step?",
      o: [
        "Drop Hermes — without bytecode compilation and mmap the app launches noticeably faster",
        "Wrap the root component in React.memo so it doesn't render twice",
        "Show the splash screen longer so the user never sees a blank screen",
        "Profile startup (Perfetto/Instruments) and defer non-critical SDKs past the first frame",
      ],
      e: "First a startup profile to see what eats the time. Typical fix: before the first screen — only critical things (session, theme); analytics/remote config/prefetch — afterwards; plus inline requires and lazy screens.",
    },
  },
  {
    t: "Senior · Performance",
    q: "Аватарки 48×48 в ленте грузятся из оригиналов 4000×3000. Что пострадает сильнее всего?",
    o: [
      "Только трафик — на рендер и потребление памяти размер исходника не влияет вообще",
      "Только время первой загрузки — после кэширования всё станет быстро",
      "Память и UI-поток: декодируется полный bitmap (~48 МБ) на каждую картинку",
      "JS-поток: Image парсит каждый файл в JavaScript перед показом",
    ],
    a: 2,
    e: "Картинка декодируется в bitmap исходного размера — память растёт, UI-поток тратит время на декод и даунскейл, вплоть до OOM. Фикс: размер с CDN под экран (× PixelRatio), expo-image с кэшем, prefetch.",
    en: {
      t: "Senior · Performance",
      q: "48×48 avatars in a feed are loaded from 4000×3000 originals. What suffers the most?",
      o: [
        "Only bandwidth — the source size has no effect on rendering or memory use at all",
        "Only the first load time — after caching everything becomes fast",
        "Memory and the UI thread: a full bitmap (~48 MB) is decoded per image",
        "The JS thread: Image parses every file in JavaScript before showing it",
      ],
      e: "The image is decoded into a full-size bitmap — memory grows and the UI thread spends time decoding and downscaling, up to OOM. Fix: a screen-sized image from the CDN (× PixelRatio), expo-image with caching, prefetch.",
    },
  },
];
