import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, CodeBlock, L } from "../InterviewBlocks";

// Senior RN · производительность: методология «замерь → найди категорию → почини → перезамерь».
// Базовые FlatList-пропсы — на странице native/Lists; здесь — диагностика и senior-уровень.

export default function RnPerformance() {
  return (
    <>
      <InterviewQuestion en="Users say the app is slow. How do you find the cause and fix it?">
        Пользователи жалуются, что приложение тормозит. Как ты найдёшь причину и исправишь?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "First I make 'slow' concrete: is it <b>startup</b>, a specific screen,
            scrolling, an animation, or memory growing until a crash — and on which
            devices. Then I <b>measure before touching code</b>, always on a
            <b> release build</b> and a weak Android device: the Perf Monitor tells
            me whether the <b>JS thread or the UI thread</b> drops frames, the
            profiler in React Native DevTools shows which components re-render and
            why, and native tools — Xcode Instruments, Android Studio Profiler,
            Perfetto — cover the UI thread, memory and startup; in production I
            rely on Sentry performance traces and TTI metrics. Then I fix by
            category: for <b>startup</b> — Hermes, inline requires, lazy screens,
            deferring non-critical init; for the <b>JS thread</b> — removing
            unnecessary re-renders with memo, stable callbacks, narrow selectors and
            split contexts, and moving heavy work off the critical path; for
            <b> lists</b> — FlashList or a tuned FlatList with memoized rows; for
            <b> animations</b> — Reanimated worklets or the native driver so they
            run on the UI thread; plus correctly sized and cached <b>images</b> and
            fixing <b>leaks</b>. After each fix I measure again against the
            baseline and add the metric to monitoring so the regression doesn't
            come back — performance work without numbers is guessing."
          </>
        }
      >
        «Сначала я делаю «тормозит» конкретным: это <b>старт</b>, отдельный
        экран, скролл, анимация или память, растущая до крэша, — и на каких
        устройствах. Дальше я <b>измеряю до того, как трогать код</b>, всегда на
        <b> release-сборке</b> и слабом Android: Perf Monitor показывает, кто
        роняет кадры — <b>JS-поток или UI-поток</b>, профайлер в React Native
        DevTools — какие компоненты ре-рендерятся и почему, а нативные
        инструменты — Xcode Instruments, Android Studio Profiler, Perfetto —
        покрывают UI-поток, память и старт; в проде опираюсь на Sentry
        performance-трейсы и метрики TTI. Потом чиню по категориям: для
        <b> старта</b> — Hermes, inline requires, ленивые экраны, отложенная
        некритичная инициализация; для <b>JS-потока</b> — убираю лишние
        ре-рендеры через memo, стабильные колбэки, узкие селекторы и разделённые
        контексты, а тяжёлую работу убираю с критического пути; для
        <b> списков</b> — FlashList или настроенный FlatList с мемоизированными
        строками; для <b>анимаций</b> — worklets Reanimated или native driver,
        чтобы они жили на UI-потоке; плюс правильно отмасштабированные и
        закэшированные <b>картинки</b> и устранение <b>утечек</b>. После каждого
        фикса снова меряю против baseline и добавляю метрику в мониторинг, чтобы
        регрессия не вернулась, — оптимизация без цифр это гадание.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="Шаг 1: измерить — какой инструмент на какой вопрос" en="Step 1: measure — which tool answers which question" /></h3>
        <CodeBlock
          ru={`ВОПРОС                                   ИНСТРУМЕНТ
Кто роняет кадры — JS или UI?            Perf Monitor (Dev Menu): JS FPS vs UI FPS
Какие компоненты рендерятся и зачем?     React Native DevTools → Profiler
                                         («why did this render»), highlight updates
Что жрёт CPU в JS?                       Hermes sampling profiler → flame chart
UI-поток, layout, отрисовка (iOS)        Xcode Instruments: Time Profiler,
                                         Animation Hitches, Allocations, Leaks
UI-поток, память, CPU (Android)          Android Studio Profiler, Perfetto
                                         (системный трейс; бывший Systrace)
Оценка плавности на Android, CI          Flashlight (score, FPS, CPU по потокам)
Холодный старт / TTI                     нативные маркеры + Perfetto/Instruments
                                         App Launch; в проде — Sentry/Firebase
Что у реальных пользователей?            Sentry Performance (трейсы, slow/frozen
                                         frames, TTID/TTFD), Crashlytics ANR

// Правила замера:
// • только RELEASE-сборка (dev-режим React в разы медленнее)
// • слабое Android-устройство — там проблемы видны первыми
// • одна метрика, 3–5 прогонов, медиана → только потом фикс`}
          en={`QUESTION                                 TOOL
Who drops frames — JS or UI?             Perf Monitor (Dev Menu): JS FPS vs UI FPS
Which components render, and why?        React Native DevTools → Profiler
                                         ("why did this render"), highlight updates
What eats CPU in JS?                     Hermes sampling profiler → flame chart
UI thread, layout, drawing (iOS)         Xcode Instruments: Time Profiler,
                                         Animation Hitches, Allocations, Leaks
UI thread, memory, CPU (Android)         Android Studio Profiler, Perfetto
                                         (system trace; formerly Systrace)
Smoothness score on Android, CI          Flashlight (score, FPS, CPU per thread)
Cold start / TTI                         native markers + Perfetto/Instruments
                                         App Launch; in prod — Sentry/Firebase
What do real users experience?           Sentry Performance (traces, slow/frozen
                                         frames, TTID/TTFD), Crashlytics ANRs

// Measurement rules:
// • RELEASE builds only (React dev mode is several times slower)
// • a low-end Android device — problems show up there first
// • one metric, 3–5 runs, the median → only then the fix`}
        />
        <p className="hint">
          <L
            ru="Чтение Perf Monitor: JS FPS падает, UI держится → тяжёлый JS (ре-рендеры, вычисления), тапы отвечают с задержкой. UI FPS падает, JS в порядке → нативная сторона: overdraw, тени, огромные картинки, сложная вложенность, layout. Падают оба → часто большой список с тяжёлыми строками."
            en="Reading the Perf Monitor: JS FPS drops while UI holds → heavy JS (re-renders, computation), taps respond late. UI FPS drops while JS is fine → the native side: overdraw, shadows, huge images, deep nesting, layout. Both drop → often a big list with heavy rows."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="Старт и TTI" en="Startup and TTI" /></h3>
        <CodeBlock
          ru={`// 1. Hermes — байткод вместо парсинга JS на устройстве (дефолт)
// 2. inline requires — модуль исполняется при первом использовании,
//    а не при старте (metro.config.js; в новых шаблонах включено)
transformer: { getTransformOptions: async () => ({
  transform: { inlineRequires: true },
}) },

// 3. Ленивые экраны и тяжёлые модули
const Charts = React.lazy(() => import("./features/charts/ChartsScreen"));

// 4. Меньше работы до первого кадра
//    ❌ на старте: 15 SDK init, синхронное чтение больших данных,
//       прогрев всех запросов, регистрация всех push-категорий
//    ✅ критическое (сессия, тема) — до первого экрана;
//       аналитика, remote config, prefetch — после первого кадра
//    TurboModules и так лениво грузятся — не трогайте модуль до момента,
//    когда он реально нужен

// 5. Splash держим, пока не готово то, что нужно первому экрану
SplashScreen.preventAutoHideAsync();          // expo-splash-screen
// ... восстановили сессию и тему
SplashScreen.hideAsync();

// Метрики: TTID (первый кадр) и TTFD/TTI (экран реально интерактивен).
// Рост бандла и числа нативных библиотек = рост старта — следить в CI.`}
          en={`// 1. Hermes — bytecode instead of parsing JS on the device (default)
// 2. inline requires — a module executes on first use, not at startup
//    (metro.config.js; enabled in newer templates)
transformer: { getTransformOptions: async () => ({
  transform: { inlineRequires: true },
}) },

// 3. Lazy screens and heavy modules
const Charts = React.lazy(() => import("./features/charts/ChartsScreen"));

// 4. Less work before the first frame
//    ❌ at startup: 15 SDK inits, synchronous reads of big data,
//       warming every request, registering every push category
//    ✅ critical things (session, theme) — before the first screen;
//       analytics, remote config, prefetch — after the first frame
//    TurboModules already load lazily — don't touch a module until
//    you actually need it

// 5. Keep the splash until what the first screen needs is ready
SplashScreen.preventAutoHideAsync();          // expo-splash-screen
// ... session and theme restored
SplashScreen.hideAsync();

// Metrics: TTID (first frame) and TTFD/TTI (screen is actually interactive).
// Bundle growth and the number of native libraries = slower startup — track in CI.`}
        />
      </div>

      <div className="card">
        <h3><L ru="JS-поток: ре-рендеры и тяжёлая работа" en="JS thread: re-renders and heavy work" /></h3>
        <CodeBlock
          ru={`// ❌ подписка на весь стор → любой экшен ре-рендерит экран
const state = useSelector((s: RootState) => s);
// ✅ узкий селектор, примитив или мемоизированный (createSelector)
const unread = useSelector((s: RootState) => s.inbox.unreadCount);
// Zustand: useStore((s) => s.cart.total) — та же идея

// ❌ один Context { user, theme, cart } → смена cart ре-рендерит всех
// ✅ разделить контексты / state и dispatch в разных контекстах

// memo/useCallback — там, где это ИЗМЕРИМО помогает:
//   строки списков, тяжёлые поддеревья, props в memo-детей.
// React Compiler (в свежих версиях RN/Expo можно включить) мемоизирует
// автоматически — но это не замена правильной структуре state.

// Тяжёлое вычисление не на критическом пути:
const sorted = useMemo(() => sortAndGroup(items), [items]);   // не каждый рендер
// сотни мс работы → пагинация/бэкенд, чанки, или отдельный поток
// (worklets/нативный модуль) — в JS-рантайме RN нет Web Workers`}
          en={`// ❌ subscribing to the whole store → any action re-renders the screen
const state = useSelector((s: RootState) => s);
// ✅ a narrow selector, a primitive or a memoized one (createSelector)
const unread = useSelector((s: RootState) => s.inbox.unreadCount);
// Zustand: useStore((s) => s.cart.total) — same idea

// ❌ one Context { user, theme, cart } → a cart change re-renders everyone
// ✅ split contexts / put state and dispatch in separate contexts

// memo/useCallback — where it MEASURABLY helps:
//   list rows, heavy subtrees, props passed to memoized children.
// React Compiler (can be enabled in recent RN/Expo versions) memoizes
// automatically — but it doesn't replace a sound state structure.

// Heavy computation off the critical path:
const sorted = useMemo(() => sortAndGroup(items), [items]);   // not on every render
// hundreds of ms of work → paginate/move to backend, chunk it, or another thread
// (worklets/a native module) — the RN JS runtime has no Web Workers`}
        />
      </div>

      <div className="card">
        <h3><L ru="Списки: FlashList + мемоизированная строка" en="Lists: FlashList + a memoized row" /></h3>
        <CodeBlock
          ru={`import { FlashList } from "@shopify/flash-list";

type Message = { id: string; author: string; text: string; avatarUrl: string };

// строка: memo + примитивные props + обработчик получает id
const MessageRow = memo(function MessageRow({
  item, onOpen,
}: { item: Message; onOpen: (id: string) => void }) {
  return (
    <Pressable onPress={() => onOpen(item.id)} style={styles.row}>
      <Image source={{ uri: item.avatarUrl }} style={styles.avatar} />  {/* фикс. размер */}
      <Text numberOfLines={2}>{item.text}</Text>
    </Pressable>
  );
});

function Inbox({ messages }: { messages: Message[] }) {
  const navigation = useNavigation();
  const onOpen = useCallback(                       // стабильная ссылка → memo работает
    (id: string) => navigation.navigate("Message", { id }), [navigation]);
  const renderItem = useCallback(
    ({ item }: { item: Message }) => <MessageRow item={item} onOpen={onOpen} />,
    [onOpen]);

  return (
    <FlashList
      data={messages}
      renderItem={renderItem}
      keyExtractor={(m) => m.id}
      // FlashList v1 требовал estimatedItemSize; v2 (под New Arch) — нет
      getItemType={(m) => (m.avatarUrl ? "withAvatar" : "plain")} // разные пулы
    />
  );
}

// FlashList ПЕРЕИСПОЛЬЗУЕТ вью (recycling) вместо mount/unmount:
// ⚠️ локальный state в строке «переедет» к другому item → держите state снаружи
// FlatList-альтернатива: getItemLayout (фикс. высота), windowSize,
// maxToRenderPerBatch, removeClippedSubviews (осторожно на iOS)`}
          en={`import { FlashList } from "@shopify/flash-list";

type Message = { id: string; author: string; text: string; avatarUrl: string };

// row: memo + primitive props + the handler receives an id
const MessageRow = memo(function MessageRow({
  item, onOpen,
}: { item: Message; onOpen: (id: string) => void }) {
  return (
    <Pressable onPress={() => onOpen(item.id)} style={styles.row}>
      <Image source={{ uri: item.avatarUrl }} style={styles.avatar} />  {/* fixed size */}
      <Text numberOfLines={2}>{item.text}</Text>
    </Pressable>
  );
});

function Inbox({ messages }: { messages: Message[] }) {
  const navigation = useNavigation();
  const onOpen = useCallback(                       // stable reference → memo works
    (id: string) => navigation.navigate("Message", { id }), [navigation]);
  const renderItem = useCallback(
    ({ item }: { item: Message }) => <MessageRow item={item} onOpen={onOpen} />,
    [onOpen]);

  return (
    <FlashList
      data={messages}
      renderItem={renderItem}
      keyExtractor={(m) => m.id}
      // FlashList v1 required estimatedItemSize; v2 (New Arch) doesn't
      getItemType={(m) => (m.avatarUrl ? "withAvatar" : "plain")} // separate pools
    />
  );
}

// FlashList RECYCLES views instead of mount/unmount:
// ⚠️ local state inside a row "moves" to another item → keep state outside
// FlatList alternative: getItemLayout (fixed height), windowSize,
// maxToRenderPerBatch, removeClippedSubviews (careful on iOS)`}
        />
      </div>

      <div className="card">
        <h3><L ru="Анимации и жесты на UI-потоке" en="Animations and gestures on the UI thread" /></h3>
        <CodeBlock
          ru={`import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

function DraggableCard() {
  const x = useSharedValue(0);                  // живёт на UI-потоке

  const pan = Gesture.Pan()
    .onUpdate((e) => { x.value = e.translationX; })   // worklet: UI-поток, 0 JS
    .onEnd(() => { x.value = withSpring(0); });

  const style = useAnimatedStyle(() => ({       // тоже worklet
    transform: [{ translateX: x.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, style]} />
    </GestureDetector>
  );
}
// JS-поток может быть занят рендером — карточка всё равно едет за пальцем.
// Вызвать JS из worklet (аналитика, setState): runOnJS(fn)(arg)
// (в Reanimated 4 worklets вынесены в react-native-worklets — API уточняйте).

// Старый Animated: useNativeDriver: true → анимация уходит в натив,
// но только transform/opacity (не width/height/layout-свойства).`}
          en={`import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

function DraggableCard() {
  const x = useSharedValue(0);                  // lives on the UI thread

  const pan = Gesture.Pan()
    .onUpdate((e) => { x.value = e.translationX; })   // worklet: UI thread, zero JS
    .onEnd(() => { x.value = withSpring(0); });

  const style = useAnimatedStyle(() => ({       // also a worklet
    transform: [{ translateX: x.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, style]} />
    </GestureDetector>
  );
}
// The JS thread can be busy rendering — the card still follows the finger.
// Calling JS from a worklet (analytics, setState): runOnJS(fn)(arg)
// (in Reanimated 4 worklets moved to react-native-worklets — check the API).

// Old Animated: useNativeDriver: true → the animation runs natively,
// but only transform/opacity (not width/height/layout properties).`}
        />
      </div>

      <div className="card">
        <h3><L ru="Отложить работу после перехода; картинки, память, сеть" en="Deferring work after a transition; images, memory, network" /></h3>
        <CodeBlock
          ru={`// Тяжёлый экран: сначала анимация перехода, потом тяжёлый контент
function ReportScreen() {
  const [ready, setReady] = useState(false);
  const [, startTransition] = useTransition();

  useEffect(() => {
    // классика: InteractionManager.runAfterInteractions(() => setReady(true));
    // (в новых версиях RN помечен deprecated → requestIdleCallback / transitions)
    const unsub = navigation.addListener("transitionEnd", () => {
      startTransition(() => setReady(true));   // несрочное обновление (Fabric + concurrent)
    });
    return unsub;
  }, [navigation]);

  return ready ? <HeavyCharts /> : <Skeleton />;
}

// КАРТИНКИ: декодируется полный bitmap (4000×3000 ≈ 48 МБ RAM!)
//   • просить у CDN размер под экран (w × PixelRatio.get())
//   • expo-image (кэш диск+память, blurhash, prefetch, cachePolicy);
//     react-native-fast-image — популярен, но проверьте статус поддержки
//   • Image.prefetch / ExpoImage.prefetch для следующего экрана

// ПАМЯТЬ — утечки почти всегда: не снятые подписки и таймеры, замыкания,
// держащие большие данные, глобальные кэши без лимита
useEffect(() => {
  const sub = AppState.addEventListener("change", onChange);
  const id = setInterval(poll, 5000);
  return () => { sub.remove(); clearInterval(id); };   // ✅ cleanup
}, []);
// искать: Instruments (Leaks/Allocations), Android Studio Memory Profiler,
// LeakCanary для нативных утечек, heap snapshot в RN DevTools для JS

// СЕТЬ: пагинация вместо «всё сразу», кэш (TanStack Query staleTime),
// батчинг запросов, сжатие, отмена при уходе с экрана (AbortController)

// БАНДЛ: анализ (react-native-bundle-visualizer / source-map-explorer),
// убрать moment/lodash целиком, tree-shaking импортов, assets → CDN`}
          en={`// Heavy screen: the transition animation first, heavy content after
function ReportScreen() {
  const [ready, setReady] = useState(false);
  const [, startTransition] = useTransition();

  useEffect(() => {
    // classic: InteractionManager.runAfterInteractions(() => setReady(true));
    // (marked deprecated in newer RN versions → requestIdleCallback / transitions)
    const unsub = navigation.addListener("transitionEnd", () => {
      startTransition(() => setReady(true));   // non-urgent update (Fabric + concurrent)
    });
    return unsub;
  }, [navigation]);

  return ready ? <HeavyCharts /> : <Skeleton />;
}

// IMAGES: the full bitmap gets decoded (4000×3000 ≈ 48 MB of RAM!)
//   • ask the CDN for a screen-sized image (w × PixelRatio.get())
//   • expo-image (disk+memory cache, blurhash, prefetch, cachePolicy);
//     react-native-fast-image — popular, but check its maintenance status
//   • Image.prefetch / ExpoImage.prefetch for the next screen

// MEMORY — leaks are almost always: listeners and timers not removed, closures
// holding large data, global caches with no limit
useEffect(() => {
  const sub = AppState.addEventListener("change", onChange);
  const id = setInterval(poll, 5000);
  return () => { sub.remove(); clearInterval(id); };   // ✅ cleanup
}, []);
// find them with: Instruments (Leaks/Allocations), Android Studio Memory Profiler,
// LeakCanary for native leaks, heap snapshots in RN DevTools for JS

// NETWORK: pagination instead of "everything at once", caching (TanStack Query
// staleTime), request batching, compression, cancel on leaving the screen (AbortController)

// BUNDLE: analyze (react-native-bundle-visualizer / source-map-explorer),
// drop whole moment/lodash imports, tree-shake imports, assets → CDN`}
        />
      </div>

      <Gotchas
        items={[
          {
            title: "«Оптимизирую на debug-сборке с открытым дебаггером»",
            code: `// dev-режим: проверки PropTypes/StrictMode-предупреждения, без минификации
// → «лагает» то, что в release летает, и наоборот`,
            text: "Первое, что спросят: на какой сборке и каком устройстве мерил. Правильно — release, слабый Android, медиана нескольких прогонов.",
            en: {
              title: "\"I optimize on a debug build with the debugger attached\"",
              code: `// dev mode: extra checks and warnings, no minification
// → things "lag" that fly in release, and vice versa`,
              text: "The first thing they'll ask: which build and which device did you measure on. Correct — release, a low-end Android, the median of several runs.",
            },
          },
          {
            title: "JS FPS 60, UI FPS проседает при скролле",
            code: `// JS свободен → лишние ре-рендеры НЕ причина, memo не поможет
// смотреть натив: огромные картинки, тени/прозрачность (overdraw),
// глубокая вложенность вью, тяжёлый layout строк`,
            text: "Классический диагностический вопрос: по тому, какой поток роняет кадры, выбирают и инструмент, и фикс.",
            en: {
              title: "JS FPS is 60, UI FPS drops while scrolling",
              code: `// JS is idle → extra re-renders are NOT the cause, memo won't help
// look at native: huge images, shadows/transparency (overdraw),
// deeply nested views, heavy row layout`,
              text: "The classic diagnostic question: which thread drops frames determines both the tool and the fix.",
            },
          },
          {
            title: "console.log в проде",
            code: `console.log(JSON.stringify(hugeState));   // в release тоже выполняется!
// ✅ babel-plugin-transform-remove-console или logger с уровнями`,
            text: "В RN console.* не вырезается сам по себе — сериализация больших объектов на каждом рендере заметно грузит JS-поток.",
            en: {
              title: "console.log in production",
              code: `console.log(JSON.stringify(hugeState));   // runs in release too!
// ✅ babel-plugin-transform-remove-console or a leveled logger`,
              text: "In RN console.* isn't stripped automatically — serializing large objects on every render noticeably loads the JS thread.",
            },
          },
          {
            title: "Локальный state в строке FlashList",
            code: `function Row({ item }) {
  const [expanded, setExpanded] = useState(false);  // ⚠️ recycling:
  // вью строки переиспользуется для ДРУГОГО item → expanded «прилипает»
}`,
            text: "Проверяют, понимаешь ли разницу recycling (FlashList) и virtualization (FlatList). Ответ: state по id снаружи или сброс по смене item.",
            en: {
              title: "Local state inside a FlashList row",
              code: `function Row({ item }) {
  const [expanded, setExpanded] = useState(false);  // ⚠️ recycling:
  // the row view is reused for ANOTHER item → expanded "sticks"
}`,
              text: "Tests whether you get the difference between recycling (FlashList) and virtualization (FlatList). Answer: keep state by id outside the row, or reset it when the item changes.",
            },
          },
          {
            title: "«Обернул всё в memo — стало быстрее?»",
            code: `<Row item={item} style={{ margin: 8 }} onPress={() => open(item.id)} />
// новые объект и функция каждый рендер → memo сравнивает и всё равно рендерит`,
            text: "memo без стабильных props — это только лишнее сравнение. Сначала профайлер, потом точечная мемоизация (или React Compiler).",
            en: {
              title: "\"I wrapped everything in memo — is it faster now?\"",
              code: `<Row item={item} style={{ margin: 8 }} onPress={() => open(item.id)} />
// a new object and function every render → memo compares and renders anyway`,
              text: "memo without stable props is just an extra comparison. Profiler first, then targeted memoization (or the React Compiler).",
            },
          },
        ]}
      />

      <div className="redflag">
        <L
          ru={<>
            <b>⚠️ Red flag: «Сразу поставлю useMemo/useCallback везде и перейду на FlashList».</b>
            <br />Почему: это фиксы без диагноза. Если тормозит UI-поток из-за
            картинок 4000px или старт из-за 15 SDK — мемоизация ничего не даст, а
            код станет сложнее. Интервьюер хочет услышать методологию, а не список
            приёмов.
            <br /><b>Правильно:</b> «Уточняю симптом → меряю на release и слабом
            устройстве → определяю поток и категорию → чиню одно → перемеряю против
            baseline → закрепляю метрикой в мониторинге».
          </>}
          en={<>
            <b>⚠️ Red flag: "I'll just add useMemo/useCallback everywhere and switch to FlashList."</b>
            <br />Why: those are fixes without a diagnosis. If the UI thread is slow
            because of 4000px images, or startup is slow because of 15 SDKs, memoization
            won't help and the code gets more complex. The interviewer wants a
            methodology, not a list of tricks.
            <br /><b>Better:</b> "I clarify the symptom → measure on a release build and
            a low-end device → identify the thread and the category → fix one thing →
            re-measure against the baseline → lock it in with a monitoring metric."
          </>}
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="Симптом → замер на release → какой поток (JS или UI) → категория (старт, ре-рендеры, списки, анимации, картинки, память, сеть) → один фикс → перезамер против baseline → метрика в проде."
          en="Symptom → measure on release → which thread (JS or UI) → category (startup, re-renders, lists, animations, images, memory, network) → one fix → re-measure against the baseline → a metric in production."
        />
      </div>
    </>
  );
}
