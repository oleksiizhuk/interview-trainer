// Трек «React Native: строим магазин» — проектный путь: вдвоём делаем ОДНО
// приложение (маленький маркетплейс) фича за фичей, а важные senior-вопросы
// закрываем там, где фича их поднимает (токены → Keychain vs MMKV, каталог →
// FlatList vs FlashList и т. д.). Этап = видимая пользователю фича, не технология.
// Чистый (bare) React Native на React Native Community CLI: ios/ и android/ живут
// в git и правятся руками. RN учим руками (kind: "learn"), web и backend
// вайбкодим с AI (kind: "vibe").
// id шагов/этапов — ключи прогресса на сервере: НЕ переименовывать после релиза.
import type { Bi, PathQuestion, PathTrack } from "../types";

const t = (ru: string, en: string): Bi => ({ ru, en });
const q = (qRu: string, qEn: string, aRu: string, aEn: string): PathQuestion => ({
  q: t(qRu, qEn),
  a: t(aRu, aEn),
});

export const RN_TRACK: PathTrack = {
  id: "rn",
  title: t("React Native: строим магазин от пустого репо до стора", "React Native: building a shop from an empty repo to the stores"),
  subtitle: t(
    "Вдвоём делаем одно настоящее приложение — маленький маркетплейс: вход, каталог, карточка, поиск, корзина, профиль, пуши. Каждая фича закрывает свои вопросы с собеса. Чистый RN (Community CLI), монорепо, свой API и веб — вайбкодим с AI.",
    "Together we build one real app — a small marketplace: login, catalog, product page, search, cart, profile, push. Every feature closes its own interview questions. Bare RN (Community CLI), a monorepo, our own API and web — vibe-coded with AI."
  ),
  emoji: "📱",
  accent: "#61dafb",
  stages: [
    /* ---------------- 0. Каркас приложения ---------------- */
    {
      id: "rn-s0-skeleton",
      title: t("Каркас приложения", "App skeleton"),
      emoji: "🧱",
      goal: t(
        "Минимум, чтобы начать: bare RN-магазин с env, навигацией и пустыми табами «Каталог / Корзина / Профиль» запускается у обоих на iOS и Android.",
        "The minimum to start: the bare RN shop with env, navigation and empty “Catalog / Cart / Profile” tabs runs on iOS and Android for both of us."
      ),
      steps: [
        {
          id: "rn-mobile-cli-init",
          title: t("Проект: Community CLI init и первый запуск", "Project: Community CLI init and the first run"),
          kind: "learn",
          why: t(
            "CLI создаёт bare-проект, где ios/ и android/ — обычный код в git. Начинаем с одного приложения и сразу пишем экраны; в монорепо разложим его на этапе качества.",
            "The CLI creates a bare project where ios/ and android/ are ordinary code in git. We start with a single app and write screens right away; we lay it out as a monorepo in the quality stage."
          ),
          tasks: [
            t(
              "`npx react-native doctor` — окружение (Xcode, CocoaPods, Android SDK, JDK 17) зелёное у обоих; версии записать в README",
              "`npx react-native doctor` — the environment (Xcode, CocoaPods, Android SDK, JDK 17) is green for both of us; write the versions into the README"
            ),
            t(
              "`npx @react-native-community/cli@latest init Shop` (TypeScript-шаблон), первый коммит",
              "`npx @react-native-community/cli@latest init Shop` (the TypeScript template), first commit"
            ),
            t(
              "`cd ios && bundle exec pod install` (CocoaPods через Gemfile шаблона, не глобально), затем `run-ios` и `run-android`",
              "`cd ios && bundle exec pod install` (CocoaPods via the template's Gemfile, not globally), then `run-ios` and `run-android`"
            ),
            t(
              "Поменять текст на главном экране и увидеть Fast Refresh на обеих платформах; открыть Dev Menu",
              "Change the text on the main screen and see Fast Refresh on both platforms; open the Dev Menu"
            ),
          ],

          done: t(
            "Приложение открывается на симуляторе и эмуляторе у обоих, правка видна сразу через Fast Refresh.",
            "The app opens on the simulator and emulator for both of us, and an edit shows up immediately via Fast Refresh."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["React Native CLI", "Metro", "CocoaPods", "Gradle"],
          links: [
            { label: "React Native: get started without a framework", url: "https://reactnative.dev/docs/getting-started-without-a-framework" },
            { label: "React Native Community CLI", url: "https://github.com/react-native-community/cli" },
            { label: "React Native: Metro", url: "https://reactnative.dev/docs/metro" },
            { label: "React Native: Hermes", url: "https://reactnative.dev/docs/hermes" },
          ],
          questions: [
            q(
              "Bare React Native или фреймворк поверх него — как выбираешь и что теряешь?",
              "Bare React Native or a framework on top of it — how do you choose and what do you give up?",
              "Фреймворк даёт готовые сборки, конфиг-плагины и OTA, но прячет нативный слой и добавляет вендорную зависимость. Bare даёт полный контроль над ios/ и android/: свой Turbo Module, любые SDK, свой CI — ценой того, что апгрейды, подпись, пуши и сборки целиком на вас. Выбирают bare, когда нативки много или нужна полная независимость; trade-off — больше времени на инфраструктуру.",
              "A framework gives ready-made builds, config plugins and OTA, but hides the native layer and adds a vendor dependency. Bare gives full control over ios/ and android/: your own Turbo Modules, any SDK, your own CI — at the cost that upgrades, signing, push and builds are all on you. You pick bare when there's a lot of native work or you need full independence; the trade-off is more time spent on infrastructure."
            ),
            q(
              "Что делают Metro, Hermes и autolinking — в одном предложении каждый?",
              "What do Metro, Hermes and autolinking do — one sentence each?",
              "Metro — бандлер: резолвит импорты, транспилирует TS/JSX через Babel и отдаёт один JS-бандл (в Debug — с dev-сервера, в Release — вшитым в приложение). Hermes — JS-движок RN: в Release компилирует бандл в байткод на этапе сборки, поэтому старт быстрее и памяти меньше. Autolinking — CLI сам находит нативные части пакетов в node_modules и подключает их в Podfile и Gradle, без ручной правки нативки.",
              "Metro is the bundler: it resolves imports, transpiles TS/JSX via Babel and produces one JS bundle (served by the dev server in Debug, embedded in the app in Release). Hermes is RN's JS engine: in Release it compiles the bundle to bytecode at build time, so startup is faster and memory is lower. Autolinking means the CLI finds native parts of packages in node_modules and wires them into the Podfile and Gradle without manual native edits."
            ),
          ],
        },
        {
          id: "rn-env-config",
          title: t("Env: react-native-config и что никогда не идёт в бандл", "Env: react-native-config and what never goes into the bundle"),
          kind: "learn",
          why: t(
            "react-native-config прокидывает `.env` и в JS, и в нативку (Gradle, Info.plist). Но всё, что туда попало, лежит в APK/IPA открытым текстом — это конфиг, а не хранилище секретов.",
            "react-native-config passes `.env` values to both JS and native (Gradle, Info.plist). But everything in there sits in the APK/IPA in plain text — it's config, not a secret store."
          ),
          tasks: [
            t(
              "Поставить react-native-config, подключить `dotenv.gradle` в android/app/build.gradle, `pod install`",
              "Install react-native-config, apply `dotenv.gradle` in android/app/build.gradle, run `pod install`"
            ),
            t(
              "`.env.development`, `.env.staging`, `.env.production` — в .gitignore; в git только `.env.example`",
              "`.env.development`, `.env.staging`, `.env.production` go to .gitignore; only `.env.example` is committed"
            ),
            t(
              "В мобильный env — только публичное: API_URL, SENTRY_DSN; ключи платёжки и прочие секреты — только на бэкенде",
              "Mobile env gets only public values: API_URL, SENTRY_DSN; payment keys and other secrets live only on the backend"
            ),
            t(
              "Один типизированный `config.ts`, который падает при отсутствии обязательных значений; README — как запустить",
              "One typed `config.ts` that fails fast when required values are missing; a README on how to run it"
            ),
          ],
          done: t(
            "Друг клонирует репо и по README запускает мобилку с нужным API_URL за 15 минут без вопросов.",
            "Your friend clones the repo and runs the mobile app with the right API_URL from the README in 15 minutes without questions."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["react-native-config"],
          code: `# .env.example
API_URL=https://api.example.com
SENTRY_DSN=

// src/config.ts
import Config from "react-native-config";
if (!Config.API_URL) throw new Error("API_URL is missing");
export const API_URL = Config.API_URL;`,
          links: [{ label: "react-native-config", url: "https://github.com/lugg/react-native-config" }],
          questions: [
            q(
              "Можно ли положить ключ стороннего API в `.env` мобильного приложения?",
              "Can you put a third-party API key into the mobile app's `.env`?",
              "Только если ключ и так публичный (Sentry DSN, публичный ключ платёжки). react-native-config вшивает значения в `BuildConfig`, Info.plist и JS-бандл, а APK — это zip: значение достаётся за минуту. Приватные ключи живут на бэкенде, мобилка ходит через свой прокси-эндпоинт с авторизацией и лимитами.",
              "Only if the key is public anyway (Sentry DSN, a payment provider's publishable key). react-native-config bakes values into `BuildConfig`, Info.plist and the JS bundle, and an APK is a zip: the value comes out in a minute. Private keys live on the backend, and the app calls your own proxy endpoint with auth and rate limits."
            ),
          ],
        },
        {
          id: "rn-nav-skeleton",
          title: t("Скелет навигации: native stack + табы, типизированные маршруты", "Navigation skeleton: native stack + tabs, typed routes"),
          kind: "learn",
          why: t(
            "Навигация — позвоночник магазина: табы Каталог / Корзина / Профиль, стек поверх них для карточки товара и оформления. Типизированные params ловят опечатки в маршрутах на typecheck.",
            "Navigation is the shop's backbone: Catalog / Cart / Profile tabs and a stack on top for the product page and checkout. Typed params catch route typos at typecheck."
          ),
          tasks: [
            t(
              "Поставить `@react-navigation/native`, native-stack, bottom-tabs, react-native-screens, react-native-safe-area-context и react-native-gesture-handler (`GestureHandlerRootView` в корне); `pod install`",
              "Install `@react-navigation/native`, native-stack, bottom-tabs, react-native-screens, react-native-safe-area-context and react-native-gesture-handler (`GestureHandlerRootView` at the root); `pod install`"
            ),
            t(
              "Корневой стек: `Tabs` (Каталог, Корзина, Профиль) + экраны `Product`, `Checkout` поверх табов",
              "Root stack: `Tabs` (Catalog, Cart, Profile) + `Product` and `Checkout` screens on top of the tabs"
            ),
            t(
              "`RootStackParamList` и глобальный `ReactNavigation.RootParamList`, чтобы `useNavigation` был типизирован без дженериков",
              "`RootStackParamList` and the global `ReactNavigation.RootParamList` so `useNavigation` is typed without generics"
            ),
            t(
              "Экраны-заглушки с safe area; бейдж на табе корзины (пока захардкожен)",
              "Placeholder screens with safe areas; a badge on the cart tab (hard-coded for now)"
            ),
          ],
          done: t(
            "Табы переключаются на обеих платформах, а `navigate(\"Product\")` без `productId` не компилируется.",
            "Tabs switch on both platforms, and `navigate(\"Product\")` without `productId` doesn't compile."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["React Navigation", "react-native-screens"],
          code: `export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  Product: { productId: string };
  Checkout: undefined;
};
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}`,
          links: [
            { label: "React Navigation: native stack", url: "https://reactnavigation.org/docs/native-stack-navigator" },
            { label: "React Navigation: bottom tabs", url: "https://reactnavigation.org/docs/bottom-tab-navigator" },
            { label: "React Navigation: TypeScript", url: "https://reactnavigation.org/docs/typescript" },
          ],
          questions: [
            q(
              "Чем native stack отличается от JS-based stack?",
              "How does the native stack differ from the JS-based stack?",
              "Native stack рендерит экраны через нативные `UINavigationController` и Fragment (react-native-screens): анимации, жест «назад» и заголовок — как у платформы, и быстрее. JS stack анимирует всё на JS/Reanimated — гибче в кастомизации переходов, но тяжелее. По умолчанию берут native stack, JS stack — когда нужен нестандартный переход, который нативный не умеет.",
              "The native stack renders screens via native `UINavigationController` and Fragments (react-native-screens): animations, the back gesture and the header behave like the platform and are faster. The JS stack animates everything in JS/Reanimated — more customizable transitions, but heavier. The native stack is the default; the JS stack is for a custom transition the native one can't do."
            ),
          ],
        },
        {
          id: "rn-app-structure",
          title: t("Структура по фичам и границы модулей", "Feature-based structure and module boundaries"),
          kind: "learn",
          why: t(
            "Магазин вырастет до десятка фич, и вдвоём легко превратить src/ в кашу из перекрёстных импортов. Структура по фичам с публичным API каждой фичи держит связность низкой, а правило линтера — не даёт её нарушить.",
            "The shop will grow to a dozen features, and two people can easily turn src/ into a mess of cross imports. A feature-based structure with a public API per feature keeps coupling low, and a lint rule keeps it that way."
          ),
          tasks: [
            t(
              "Каркас `src/`: `features/<feature>/` (auth, catalog, product, cart…), `components/` (общий UI), `services/` (API, хранилища, crash reporting), `providers/` (контекст-провайдеры), `navigation/`, `hooks/`, `utils/`, `test-utils/`",
              "Scaffold `src/`: `features/<feature>/` (auth, catalog, product, cart…), `components/` (shared UI), `services/` (API, storage, crash reporting), `providers/` (context providers), `navigation/`, `hooks/`, `utils/`, `test-utils/`"
            ),
            t(
              "Экран = папка `features/<feature>/<ScreenName>/`: `Screen.tsx` только рендерит, `useScreen.ts` держит поведение (данные, навигация, обработчики), рядом `components/` и `tests/`",
              "A screen is a folder `features/<feature>/<ScreenName>/`: `Screen.tsx` only renders, `useScreen.ts` holds the behavior (data, navigation, handlers), with `components/` and `tests/` next to them"
            ),
            t(
              "У каждой фичи `index.ts` — публичный API; её экраны, хуки и компоненты снаружи напрямую не импортируются",
              "Each feature has an `index.ts` — its public API; its screens, hooks and components aren't imported directly from outside"
            ),
            t(
              "ESLint-правило границ (`no-restricted-imports` или eslint-plugin-boundaries): запрет глубоких импортов в чужую фичу",
              "An ESLint boundaries rule (`no-restricted-imports` or eslint-plugin-boundaries): no deep imports into another feature"
            ),
            t(
              "Алиасы путей (`@features/*`, `@services/*`, `@components`, `@test-utils`) в tsconfig, babel (module-resolver) и `moduleNameMapper` Jest; docs/architecture.md — правило «кто кого может импортировать»",
              "Path aliases (`@features/*`, `@services/*`, `@components`, `@test-utils`) in tsconfig, babel (module-resolver) and Jest's `moduleNameMapper`; docs/architecture.md — the “who may import whom” rule"
            ),
          ],
          done: t(
            "Импорт `@features/cart/CartScreen/useScreen` из checkout краснит линт, а новый экран создаётся копированием соседнего за 5 минут.",
            "Importing `@features/cart/CartScreen/useScreen` from checkout fails lint, and a new screen is created by copying a neighbor in 5 minutes."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["ESLint", "TypeScript"],
          code: `// eslint.config.js (фрагмент)
rules: {
  "no-restricted-imports": ["error", {
    patterns: [{
      group: ["@features/*/*"],
      message: "Импортируй фичу только через её index.ts",
    }],
  }],
}`,
          links: [{ label: "ESLint: no-restricted-imports", url: "https://eslint.org/docs/latest/rules/no-restricted-imports" }],
          questions: [
            q(
              "Как ты структурируешь большое RN-приложение?",
              "How do you structure a large RN app?",
              "По фичам, а не по типам файлов: `features/cart` содержит свои экраны, хуки, компоненты и стор, а общие слои отвечают каждый за своё: `components` — UI kit без бизнес-логики, `services` — API-клиент, хранилища, crash reporting, `providers` — контексты. У фичи есть публичный API (`index.ts`), а границы закреплены правилом линтера — иначе через месяц всё импортирует всё. Чистая структура по типам (`screens/`, `hooks/` на всё приложение) удобна в маленьком проекте и разваливается на десятке фич.",
              "By feature, not by file type: `features/cart` holds its own screens, hooks, components and store, while the shared layers each own one thing: `components` — the UI kit with no business logic, `services` — the API client, storage, crash reporting, `providers` — contexts. A feature has a public API (`index.ts`), and boundaries are enforced by a lint rule — otherwise in a month everything imports everything. A pure by-type structure (app-wide `screens/`, `hooks/`) works in a small project and falls apart at a dozen features."
            ),
            q(
              "Зачем делить экран на `Screen.tsx` (рендер) и `useScreen.ts` (поведение)?",
              "Why split a screen into `Screen.tsx` (render) and `useScreen.ts` (behavior)?",
              "Рендер читается как разметка, без десятка хуков и обработчиков сверху, а поведение тестируется отдельно через `renderHook`: запросы, навигация, ветки ошибок — без отрисовки UI. Экран же можно проверить с подменённым хуком во всех состояниях. Ревью проще: изменения логики и вёрстки не смешаны в одном файле. Trade-off — лишний файл на тривиальном экране, поэтому правило про структуру, а не догма: экран из трёх строк хука не требует.",
              "The render reads like markup without a dozen hooks and handlers on top, while the behavior is tested on its own via `renderHook`: requests, navigation, error branches — without drawing UI. The screen itself can be checked with a stubbed hook in every state. Review gets easier: logic and layout changes aren't mixed in one file. The trade-off is an extra file on a trivial screen, so it's a structural rule, not dogma: a screen with no logic doesn't need the hook."
            ),
            q(
              "Checkout импортирует `@features/cart/model/cartStore` напрямую. Что не так и как закрепить границы?",
              "Checkout imports `@features/cart/model/cartStore` directly. What's wrong, and how do you enforce boundaries?",
              "Checkout завязался на внутреннюю реализацию корзины: любой рефакторинг стора ломает чужую фичу, а связность растёт незаметно. Корзина экспортирует из `index.ts` только нужное (`useCartItems`, `clearCart`), а глубокие импорты запрещает ESLint (`no-restricted-imports` или eslint-plugin-boundaries) — договорённость без линтера не живёт.",
              "Checkout now depends on the cart's internal implementation: any store refactor breaks another feature, and coupling grows unnoticed. The cart exports only what's needed from `index.ts` (`useCartItems`, `clearCart`), and deep imports are banned by ESLint (`no-restricted-imports` or eslint-plugin-boundaries) — an agreement without a linter doesn't survive."
            ),
            q(
              "Какие паттерны и антипаттерны ты встречал в RN-коде?",
              "Which patterns and anti-patterns have you met in RN code?",
              "Полезные: custom hooks для логики, композиция и compound components в UI kit, container/presentational для тестируемости, адаптеры над нативными SDK (чтобы мокать и менять), фабрика API-клиента. Антипаттерны: серверные данные в Redux с ручными `isLoading`, один глобальный контекст на всё, бизнес-логика в компонентах экранов, инлайн-стили и стрелки в пропсах списков, `useEffect` для вычисляемых значений. Убирал постепенно — правило линтера плюс рефакторинг по ходу задач.",
              "Useful: custom hooks for logic, composition and compound components in the UI kit, container/presentational for testability, adapters over native SDKs (to mock and swap them), an API client factory. Anti-patterns: server data in Redux with hand-written `isLoading`, one global context for everything, business logic in screen components, inline styles and arrows in list props, `useEffect` for derived values. I removed them gradually — a lint rule plus refactoring along with tasks."
            ),
          ],
        },
      ],
    },
    /* ---------------- 1. Конвейер качества ---------------- */

    /* ---------------- 1. Конвейер качества ---------------- */
    {
      id: "rn-s1-quality",
      title: t("Конвейер качества", "Quality pipeline"),
      emoji: "🚦",
      goal: t(
        "До первой фичи: линт, типы, три уровня тестов и CI на каждый PR — чтобы каждая следующая фича приезжала с тестами.",
        "Before the first feature: lint, types, three test levels and CI on every PR — so every next feature lands with tests."
      ),
      steps: [
        {
          id: "rn-monorepo-init",
          title: t("Монорепо: приложение в apps/mobile, packages/config и packages/shared", "Monorepo: the app in apps/mobile, packages/config and packages/shared"),
          kind: "learn",
          why: t(
            "Перед линтерами и CI раскладываем репо: мобилка в apps/mobile, рядом место под свой API и общие пакеты — конфиги и zod-схемы (товар, заказ, пользователь) делятся без публикации. Turborepo кэширует lint/test/build и гоняет их только для изменённых пакетов.",
            "Before linters and CI we lay out the repo: the mobile app in apps/mobile, with room for our own API and shared packages next to it — configs and zod schemas (product, order, user) are shared without publishing. Turborepo caches lint/test/build and runs them only for changed packages."
          ),
          tasks: [
            t(
              "`pnpm-workspace.yaml` с `apps/*` и `packages/*`; перенести приложение `git mv` в apps/mobile (история сохранится); Node в `.nvmrc`, pnpm через `\"packageManager\"`",
              "`pnpm-workspace.yaml` with `apps/*` and `packages/*`; move the app with `git mv` into apps/mobile (history is kept); Node in `.nvmrc`, pnpm via `\"packageManager\"`"
            ),
            t(
              "В корне `.npmrc` с `node-linker=hoisted` — плоский node_modules, как ждут autolinking и Podfile; заново `pod install`",
              "Add `.npmrc` with `node-linker=hoisted` at the root — a flat node_modules, as autolinking and the Podfile expect; run `pod install` again"
            ),
            t(
              "`metro.config.js`: `watchFolders` на корень и `resolver.nodeModulesPaths` на оба node_modules",
              "`metro.config.js`: `watchFolders` on the root and `resolver.nodeModulesPaths` on both node_modules"
            ),
            t(
              "Turborepo: задачи lint, typecheck, test, build; packages/config с `tsconfig.base.json` и общим ESLint",
              "Turborepo: lint, typecheck, test, build tasks; packages/config with `tsconfig.base.json` and a shared ESLint"
            ),
            t(
              "packages/shared: первая схема `UserSchema` / `ProductSchema` через zod; импортировать в мобилке и убедиться, что Fast Refresh подхватывает правки в shared",
              "packages/shared: the first `UserSchema` / `ProductSchema` with zod; import it in the mobile app and confirm Fast Refresh picks up edits in shared"
            ),
          ],

          done: t(
            "Приложение запускается из apps/mobile, `pnpm turbo run lint typecheck` зелёный в чистом клоне, а изменение схемы в shared ломает typecheck мобилки.",
            "The app runs from apps/mobile, `pnpm turbo run lint typecheck` is green in a fresh clone, and changing a schema in shared breaks the mobile typecheck."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["pnpm", "Turborepo", "corepack", "zod"],
          code: `// apps/mobile/metro.config.js
const path = require("path");
const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");
const root = path.resolve(__dirname, "../..");

module.exports = mergeConfig(getDefaultConfig(__dirname), {
  watchFolders: [root],
  resolver: {
    nodeModulesPaths: [path.resolve(__dirname, "node_modules"), path.resolve(root, "node_modules")],
  },
});`,
          links: [
            { label: "pnpm workspaces", url: "https://pnpm.io/workspaces" },
            { label: "Turborepo docs", url: "https://turborepo.com/docs" },
            { label: "zod", url: "https://zod.dev/" },
          ],
          questions: [
            q(
              "Зачем мобильному проекту монорепо, и какую цену за это платим?",
              "Why would a mobile project use a monorepo, and what's the cost?",
              "Плюс — общий контракт: zod-схемы и типы из `packages/shared` используют и мобилка, и API, и веб, поэтому переименование поля ломает typecheck, а не прод. Атомарные PR меняют API и клиент разом. Цена — сложнее тулинг: Metro, autolinking и CocoaPods ждут плоский `node_modules`, а дубль `react-native` в дереве ломает нативные модули самым непонятным образом.",
              "The upside is a shared contract: zod schemas and types from `packages/shared` are used by mobile, API and web, so renaming a field breaks typecheck, not production. Atomic PRs change API and client together. The cost is tooling complexity: Metro, autolinking and CocoaPods expect a flat `node_modules`, and a duplicate `react-native` in the tree breaks native modules in the most confusing ways."
            ),
            q(
              "Что выносить в общий код между web и mobile, а что нет?",
              "What goes into shared code between web and mobile, and what doesn't?",
              "Общими делаем то, что не зависит от платформы: zod-схемы и типы API, API-клиент, бизнес-правила (цены, валидация), ключи переводов, дизайн-токены. UI-компоненты обычно не шарят: `View` и `div`, навигация и жесты разные, а попытка «одного компонента на всё» даёт худший UX на обеих платформах. Границы держат правилом линтера: packages/shared не импортирует ни `react-native`, ни `next`.",
              "Share what's platform-independent: zod schemas and API types, the API client, business rules (prices, validation), translation keys, design tokens. UI components usually aren't shared: `View` vs `div`, navigation and gestures differ, and “one component for everything” gives the worst UX on both platforms. Boundaries are enforced by a lint rule: packages/shared imports neither `react-native` nor `next`."
            ),
          ],
        },
        {
          id: "rn-quality-gates",
          title: t("TS strict, ESLint + sonarjs, Prettier, git-хуки в .githooks, commitlint", "TS strict, ESLint + sonarjs, Prettier, git hooks in .githooks, commitlint"),
          kind: "learn",
          why: t(
            "strict ловит null/undefined до рантайма, ESLint — баги, сложность и договорённости команды, Prettier — формат и порядок импортов. Хуки лежат в репо (`.githooks/`) и включаются сами при `pnpm install`: pre-commit быстрый, тяжёлые проверки — на pre-push.",
            "strict catches null/undefined before runtime, ESLint catches bugs, complexity and team conventions, Prettier handles formatting and import order. The hooks live in the repo (`.githooks/`) and turn on by themselves on `pnpm install`: pre-commit is fast, heavy checks run on pre-push."
          ),
          tasks: [
            t(
              "tsconfig мобилки наследует `@react-native/typescript-config` + packages/config; `strict` и `noUncheckedIndexedAccess`; проверить одну копию react-native (`pnpm why react-native`)",
              "The mobile tsconfig extends `@react-native/typescript-config` + packages/config; `strict` and `noUncheckedIndexedAccess`; check there's a single copy of react-native (`pnpm why react-native`)"
            ),
            t(
              "ESLint flat config (`eslint.config.js`): `@react-native/eslint-config` (через `FlatCompat`, если пакет ещё legacy) + `eslint-plugin-sonarjs` (cognitive complexity ≤ 15, дубли, мёртвый код) + `eslint-config-prettier`",
              "ESLint flat config (`eslint.config.js`): `@react-native/eslint-config` (via `FlatCompat` if it's still legacy) + `eslint-plugin-sonarjs` (cognitive complexity ≤ 15, duplicates, dead code) + `eslint-config-prettier`"
            ),
            t(
              "Механические договорённости — правилами, а не памятью ревьюера: `no-restricted-syntax` против hex-цветов вне палитры, голого текста в JSX (только через i18n), axios/fetch в UI-коде; у правила — сообщение «что делать вместо», `eslint-disable` — только с причиной рядом",
              "Mechanical conventions as rules, not reviewer memory: `no-restricted-syntax` against hex colors outside the palette, bare text in JSX (i18n only), axios/fetch in UI code; each rule has a “what to do instead” message, and an `eslint-disable` needs its reason beside it"
            ),
            t(
              "Prettier в корне (`printWidth`, кавычки, trailing commas) + `@trivago/prettier-plugin-sort-imports`: группы react → react-native → сторонние → алиасы (`@features`, `@services`…) → относительные",
              "Prettier at the root (`printWidth`, quotes, trailing commas) + `@trivago/prettier-plugin-sort-imports`: groups react → react-native → third-party → aliases (`@features`, `@services`…) → relative"
            ),
            t(
              "Хуки в `.githooks/`, включение скриптом `prepare` (`git config core.hooksPath .githooks`): pre-commit — Prettier по staged-файлам; pre-push — lint, typecheck и тесты затронутых пакетов",
              "Hooks in `.githooks/`, enabled by the `prepare` script (`git config core.hooksPath .githooks`): pre-commit — Prettier on staged files; pre-push — lint, typecheck and tests of the touched packages"
            ),
            t(
              "`.githooks/commit-msg` запускает commitlint: Conventional Commits, scopes mobile, api, web, shared, native, ci",
              "`.githooks/commit-msg` runs commitlint: Conventional Commits, scopes mobile, api, web, shared, native, ci"
            ),
          ],
          done: t(
            "Намеренный `any`, функция со сложностью 20 или `#ff0000` в экране не проходят pre-push, «fix stuff» отклоняется commitlint, а у друга хуки включились сами после `pnpm install`.",
            "A deliberate `any`, a function with complexity 20 or `#ff0000` in a screen fail pre-push, “fix stuff” is rejected by commitlint, and your friend's hooks turned on by themselves after `pnpm install`."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["TypeScript", "ESLint", "eslint-plugin-sonarjs", "Prettier", "git hooks", "commitlint"],
          code: `// package.json (корень)
"scripts": {
  "prepare": "git config core.hooksPath .githooks || true"
}

# .githooks/pre-commit — только staged-файлы, быстро
files=$(git diff --cached --name-only --diff-filter=ACMR)
[ -z "$files" ] && exit 0
echo "$files" | xargs pnpm exec prettier --check --ignore-unknown`,
          links: [
            { label: "tsconfig: strict", url: "https://www.typescriptlang.org/tsconfig/#strict" },
            { label: "ESLint: configuration files", url: "https://eslint.org/docs/latest/use/configure/configuration-files" },
            { label: "SonarJS (eslint-plugin-sonarjs)", url: "https://github.com/SonarSource/SonarJS" },
            { label: "prettier-plugin-sort-imports", url: "https://github.com/trivago/prettier-plugin-sort-imports" },
            { label: "Git: githooks", url: "https://git-scm.com/docs/githooks" },
            { label: "commitlint", url: "https://commitlint.js.org/" },
          ],
          questions: [
            q(
              "husky или `core.hooksPath` + папка `.githooks/` — что выбрать?",
              "husky or `core.hooksPath` + a `.githooks/` folder — which do you pick?",
              "Оба решают одно: хуки лежат в репо и включаются у всех сами. Свежий husky под капотом и так ставит `core.hooksPath`; без него это одна строка в `prepare` и обычные shell-скрипты — ноль зависимостей. lint-staged удобен для `--fix`, но правит рабочее дерево; проверка через `git show :path` судит ровно то, что уходит в коммит. В любом случае хук — удобство, а не защита: его обходит `--no-verify`, настоящий барьер — CI.",
              "Both solve the same thing: hooks live in the repo and turn on for everyone automatically. Modern husky sets `core.hooksPath` under the hood anyway; without it, it's one line in `prepare` and plain shell scripts — zero dependencies. lint-staged is handy for `--fix` but edits the working tree; checking via `git show :path` judges exactly what goes into the commit. Either way a hook is a convenience, not protection: `--no-verify` bypasses it, and the real gate is CI."
            ),
            q(
              "Зачем кодировать договорённости команды в ESLint, если есть ревью?",
              "Why encode team conventions in ESLint when you have code review?",
              "Ревьюер устаёт и пропускает, а правило проверяет каждую строку одинаково, и его сообщение учит новичка — и AI-агента — в момент ошибки. Ревью освобождается для архитектуры и логики. Правилом делают только механическое (цвет из палитры, текст через i18n, сеть только через слой API), а не вкус. Ловушки — правило без сообщения «что делать вместо» и `eslint-disable` без причины: через полгода никто не помнит, почему можно.",
              "A reviewer gets tired and misses things, while a rule checks every line the same way, and its message teaches a newcomer — and an AI agent — at the moment of the mistake. Review is freed up for architecture and logic. Only mechanical things become rules (palette colors, text via i18n, network only through the API layer), not taste. The traps are a rule without a “what to do instead” message and an `eslint-disable` without a reason: in six months nobody remembers why it was allowed."
            ),
            q(
              "Что такое cognitive complexity и что делать, когда функция её превышает?",
              "What is cognitive complexity, and what do you do when a function exceeds it?",
              "Метрика SonarSource: насколько трудно человеку понять функцию. В отличие от цикломатической, она штрафует за вложенность и разрывы потока (if/else, циклы, цепочки `&&`/`||`, `catch`, рекурсию), а не просто считает пути. Лимит 15 — дефолт sonarjs. Лечится ранними return, выносом веток рендера в `renderX()`-хелперы или маленькие компоненты, а логики — в именованные функции и хуки; глушить правило — последний вариант.",
              "A SonarSource metric of how hard a function is for a human to understand. Unlike cyclomatic complexity, it penalizes nesting and breaks in flow (if/else, loops, `&&`/`||` chains, `catch`, recursion) rather than just counting paths. The limit of 15 is the sonarjs default. Fix it with early returns, moving render branches into `renderX()` helpers or small components, and logic into named functions and hooks; silencing the rule is the last resort."
            ),
          ],
        },
        {
          id: "rn-testing-jest",
          title: t("Jest: пресет, `__mocks__` для нативки и порог покрытия", "Jest: the preset, `__mocks__` for native code and a coverage floor"),
          kind: "learn",
          why: t(
            "Jest работает в Node, где нет iOS и Android, поэтому каждый нативный модуль надо замокать — один раз и в одном месте. Unit-тестами покрываем чистую логику магазина: цены, скидки, валидацию.",
            "Jest runs in Node, where there is no iOS or Android, so every native module must be mocked — once and in one place. Unit tests cover the shop's pure logic: prices, discounts, validation."
          ),
          tasks: [
            t(
              "Разобрать `jest.config.js` из шаблона (какой пакет даёт RN-пресет в вашей версии) и `transformIgnorePatterns` для ESM-пакетов (react-native, @react-navigation, flash-list, @formatjs…)",
              "Go through the template's `jest.config.js` (which package provides the RN preset in your version) and `transformIgnorePatterns` for ESM packages (react-native, @react-navigation, flash-list, @formatjs…)"
            ),
            t(
              "`jest.setup.ts`: сначала готовые моки самих библиотек (`react-native-gesture-handler/jestSetup`, мок async-storage), остальное — `jest.mock` (keychain, react-native-config); каждый новый нативный пакет — сразу с моком",
              "`jest.setup.ts`: first the mocks libraries ship themselves (`react-native-gesture-handler/jestSetup`, the async-storage mock), the rest via `jest.mock` (keychain, react-native-config); every new native package comes with a mock right away"
            ),
            t(
              "Папка `__mocks__/` для файловых моков: `svgMock.tsx` через `moduleNameMapper` для `.svg`; алиасы `@features/*`, `@services/*` — тоже в `moduleNameMapper`",
              "A `__mocks__/` folder for file mocks: `svgMock.tsx` via `moduleNameMapper` for `.svg`; the `@features/*`, `@services/*` aliases go into `moduleNameMapper` too"
            ),
            t(
              "Первые unit-тесты: `formatPrice` (копейки → строка), схемы из packages/shared",
              "First unit tests: `formatPrice` (minor units → string), schemas from packages/shared"
            ),
            t(
              "Порог покрытия как пол, а не цель: `collectCoverageFrom` по всем исходникам (непротестированный модуль тянет цифру вниз) и `coverageThreshold` чуть ниже текущего; `cacheDirectory` в проекте, чтобы CI кэшировал трансформы",
              "A coverage floor, not a target: `collectCoverageFrom` over all sources (an untested module drags the number down) and `coverageThreshold` just below the current value; a `cacheDirectory` inside the project so CI can cache transforms"
            ),
          ],
          done: t(
            "`pnpm turbo run test` зелёный, падение покрытия ниже пола краснит прогон, а импорт нативного модуля без мока даёт ошибку, которую ты умеешь объяснить.",
            "`pnpm turbo run test` is green, coverage dropping below the floor fails the run, and importing a native module without a mock gives an error you can explain."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["Jest"],
          code: `// apps/mobile/jest.config.js
module.exports = {
  preset: "react-native",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  cacheDirectory: "<rootDir>/.jest-cache",
  moduleNameMapper: {
    "\\\\.svg$": "<rootDir>/__mocks__/svgMock.tsx",
    "^@services/(.*)$": "<rootDir>/src/services/$1",
  },
  collectCoverageFrom: ["src/**/*.{ts,tsx}", "!**/*.d.ts"],
  coverageThreshold: { global: { lines: 80, branches: 70 } },
};`,
          links: [
            { label: "React Native: testing overview", url: "https://reactnative.dev/docs/testing-overview" },
            { label: "Jest: testing React Native apps", url: "https://jestjs.io/docs/tutorial-react-native" },
            { label: "Jest: manual mocks (__mocks__)", url: "https://jestjs.io/docs/manual-mocks" },
            { label: "Jest: configuration", url: "https://jestjs.io/docs/configuration" },
          ],
          questions: [
            q(
              "Почему тест падает на импорте нативной библиотеки, и как правильно мокать?",
              "Why does a test crash when importing a native library, and how do you mock it properly?",
              "Jest работает в Node: там нет `TurboModuleRegistry` с реальной нативкой, поэтому `getEnforcing` бросает ошибку. Мок кладём в `jest.setup.ts` (или берём готовый, который многие библиотеки поставляют), и он повторяет только публичный API, который вы используете. Ловушка — мокать слишком глубоко: тест начинает проверять мок, а не поведение, поэтому сетевой слой лучше подменять через MSW, а не мокать свой API-клиент.",
              "Jest runs in Node: there's no `TurboModuleRegistry` with real native code, so `getEnforcing` throws. Put the mock in `jest.setup.ts` (or use the ready-made one many libraries ship), and make it mirror only the public API you use. The trap is mocking too deep: the test starts checking the mock instead of behavior, which is why the network layer is better replaced with MSW than by mocking your own API client."
            ),
            q(
              "Порог покрытия 90% — хорошая цель для команды?",
              "Is 90% coverage a good target for a team?",
              "Как цель — нет: под цифру пишут тесты без проверок и покрывают геттеры, а не риски. Как пол — да: порог чуть ниже текущего значения краснит сборку в день, когда покрытие поползло вниз, и поднимается только осознанным решением. Важно считать по всем исходникам (`collectCoverageFrom`), иначе новый модуль без единого теста цифру не двигает. Смысл покрытия — найти непроверенный код, а не доказать качество.",
              "As a target — no: people write assertion-free tests for the number and cover getters instead of risks. As a floor — yes: a threshold just below the current value fails the build the day coverage slides, and it moves up only by a deliberate decision. Count over all sources (`collectCoverageFrom`), otherwise a new module with zero tests doesn't move the number. Coverage is for finding unchecked code, not for proving quality."
            ),
          ],
        },
        {
          id: "rn-testing-rntl",
          title: t("React Native Testing Library, test-utils и MSW", "React Native Testing Library, test-utils and MSW"),
          kind: "learn",
          why: t(
            "Компонентные тесты проверяют экран так, как его видит покупатель: текст, нажатия, загрузку и ошибки. MSW подменяет сеть, а не API-клиент, поэтому тест проходит весь путь запроса, а общий `test-utils` даёт каждому тесту одинаковое окружение.",
            "Component tests check a screen the way the shopper sees it: text, presses, loading and errors. MSW mocks the network, not the API client, so the test goes through the whole request path, and a shared `test-utils` gives every test the same environment."
          ),
          tasks: [
            t(
              "`src/test-utils/`: `renderWithProviders` (QueryClient, навигация, i18n, safe area) и `createTestQueryClient` (`retry: false`, `gcTime: Infinity`) — новый клиент на каждый тест; ESLint запрещает `new QueryClient` вне test-utils и `services/api`",
              "`src/test-utils/`: `renderWithProviders` (QueryClient, navigation, i18n, safe area) and `createTestQueryClient` (`retry: false`, `gcTime: Infinity`) — a fresh client per test; ESLint bans `new QueryClient` outside test-utils and `services/api`"
            ),
            t(
              "Поднять MSW (`msw/node`, `setupServer`) с хендлерами на основе схем из packages/shared",
              "Set up MSW (`msw/node`, `setupServer`) with handlers based on schemas from packages/shared"
            ),
            t(
              "Шаблон теста экрана в трёх состояниях: loading, данные, ошибка сервера — его будем копировать в каждую фичу",
              "A screen test template in three states: loading, data, server error — we'll copy it into every feature"
            ),
            t(
              "Искать по роли и тексту (`getByRole`, `getByText`) — тексты на языке по умолчанию, не ключи i18n; `testID` — только где иначе никак",
              "Query by role and text (`getByRole`, `getByText`) — the default-language text, not i18n keys; `testID` only when there's no other way"
            ),
            t(
              "Соглашение о `testID`: константа экрана на уровне модуля + суффикс (`ProductScreen.AddToCart`) — по этим же id ходит Maestro, поэтому переименование = правка флоу",
              "A `testID` convention: a module-level screen constant + a suffix (`ProductScreen.AddToCart`) — Maestro taps by the same ids, so a rename means a flow change"
            ),
          ],
          done: t(
            "Тест экрана-заглушки через `renderWithProviders` проходит в трёх состояниях без реального API, а сломанная обработка ошибки краснит тест.",
            "The placeholder screen test via `renderWithProviders` passes in all three states without the real API, and broken error handling turns it red."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["React Native Testing Library", "MSW", "TanStack Query"],
          code: `// src/test-utils/render.tsx
export const createTestQueryClient = () =>
  new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });

export function renderWithProviders(ui: ReactElement) {
  return render(
    <QueryClientProvider client={createTestQueryClient()}>
      <NavigationContainer>{ui}</NavigationContainer>
    </QueryClientProvider>,
  );
}`,
          links: [
            { label: "React Native Testing Library", url: "https://callstack.github.io/react-native-testing-library/" },
            { label: "MSW docs", url: "https://mswjs.io/docs/" },
            { label: "TanStack Query: testing", url: "https://tanstack.com/query/latest/docs/framework/react/guides/testing" },
          ],
          questions: [
            q(
              "Почему `getByRole` лучше, чем `getByTestId`?",
              "Why is `getByRole` better than `getByTestId`?",
              "Запрос по роли и подписи ищет элемент так, как его находит пользователь и экранная читалка, поэтому тест заодно проверяет доступность: кнопка без `accessibilityRole` просто не найдётся. `testID` — деталь реализации, тест с ним проходит, даже если кнопка невидима для VoiceOver. `testID` оставляем для E2E (Maestro) и мест, где роли нет.",
              "Querying by role and label finds an element the way the user and a screen reader do, so the test also checks accessibility: a button without `accessibilityRole` simply won't be found. `testID` is an implementation detail; a test using it passes even if the button is invisible to VoiceOver. Keep `testID` for E2E (Maestro) and places with no role."
            ),
            q(
              "Как выглядит пирамида тестов в RN-приложении и что где проверять?",
              "What does the test pyramid look like in an RN app, and what goes where?",
              "Внизу много быстрых unit-тестов на чистую логику (цены, редьюсеры, схемы). В середине — компонентные тесты RNTL + MSW на экраны: состояния, формы, ошибки. Сверху — несколько E2E на Maestro по главным сценариям (вход → каталог → корзина) на Release-сборке. Ловушка — пытаться покрыть всё E2E: они медленные и хрупкие, а нативные проблемы (подпись, разрешения, R8) ловят только они.",
              "At the bottom, many fast unit tests for pure logic (prices, reducers, schemas). In the middle, RNTL + MSW component tests for screens: states, forms, errors. On top, a few Maestro E2E tests for the main flows (login → catalog → cart) on a Release build. The trap is trying to cover everything with E2E: they're slow and brittle, yet they're the only ones that catch native problems (signing, permissions, R8)."
            ),
            q(
              "Зачем общий `renderWithProviders` в test-utils, а не провайдеры в каждом тесте?",
              "Why a shared `renderWithProviders` in test-utils instead of providers in every test?",
              "Окружение теста должно быть одинаковым и правильным: QueryClient с дефолтными ретраями заставит тест с ошибкой сервера ждать три повтора и упасть по таймауту, общий клиент между тестами протащит кэш из одного теста в другой, а таймеры `gcTime` не дают Jest завершиться. Обёртка решает это один раз, а новый провайдер (тема, тосты) добавляется в одном месте, а не в сотне тестов. Ловушка — прятать в обёртку то, что тест проверяет: начальное состояние передаётся параметрами.",
              "The test environment must be uniform and correct: a QueryClient with default retries makes a server-error test wait for three retries and time out, a client shared between tests leaks cache from one test into another, and `gcTime` timers keep Jest from exiting. The wrapper solves this once, and a new provider (theme, toasts) is added in one place, not in a hundred tests. The trap is hiding in the wrapper what the test checks: initial state is passed in as parameters."
            ),
          ],
        },
        {
          id: "rn-testing-maestro-smoke",
          title: t("Maestro: первый smoke-флоу", "Maestro: the first smoke flow"),
          kind: "learn",
          why: t(
            "Maestro гоняет настоящее приложение на симуляторе с YAML-флоу и встроенными ожиданиями — без флейков от sleep. Smoke «приложение запустилось, табы переключаются» потом обрастёт сценариями каждой фичи.",
            "Maestro drives the real app on a simulator with YAML flows and built-in waits — no sleep-induced flakiness. The “app launches, tabs switch” smoke test will grow with every feature's flows."
          ),
          tasks: [
            t(
              "Поставить Maestro CLI, расставить `testID` на табы",
              "Install the Maestro CLI and add `testID`s to the tabs"
            ),
            t(
              "Структура `.maestro/`: `config.yaml` (какие флоу и в каком порядке), `flows/` — сценарии, `subflows/` — переиспользуемые шаги (`launch-fresh`, `open-tab`) через `runFlow`",
              "The `.maestro/` layout: `config.yaml` (which flows and in what order), `flows/` — scenarios, `subflows/` — reusable steps (`launch-fresh`, `open-tab`) via `runFlow`"
            ),
            t(
              "Первый флоу `flows/01-smoke.yaml`: запуск с `clearState`, переключение всех табов; собирать через `maestro studio`",
              "The first flow `flows/01-smoke.yaml`: launch with `clearState`, switch all tabs; build it with `maestro studio`"
            ),
            t(
              "`appId: ${APP_ID}` вместо зашитого id — один флоу гоняется на dev- и staging-сборке (`maestro test -e APP_ID=…`)",
              "`appId: ${APP_ID}` instead of a hard-coded id — one flow runs against the dev and staging builds (`maestro test -e APP_ID=…`)"
            ),
            t(
              "Прогнать на Debug, затем на Release: `run-android --mode release` и Release-схема в Xcode",
              "Run on Debug, then on Release: `run-android --mode release` and the Release scheme in Xcode"
            ),
          ],
          done: t(
            "`maestro test .maestro/ -e APP_ID=…` проходит на iOS-симуляторе и Android-эмуляторе с Release-сборкой, а шаг запуска переиспользуется через subflow.",
            "`maestro test .maestro/ -e APP_ID=…` passes on the iOS simulator and Android emulator with a Release build, and the launch step is reused via a subflow."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["Maestro"],
          code: `# .maestro/config.yaml
flows:
  - flows/*.yaml

# .maestro/flows/01-smoke.yaml
appId: \${APP_ID}
---
- runFlow: ../subflows/launch-fresh.yaml
- tapOn:
    id: "Tabs.Cart"
- assertVisible: "Корзина пуста"`,
          links: [
            { label: "Maestro docs", url: "https://docs.maestro.dev/" },
            { label: "Maestro: workspace configuration", url: "https://docs.maestro.dev/api-reference/configuration/workspace-configuration" },
            { label: "Maestro: nested flows", url: "https://docs.maestro.dev/advanced/nested-flows" },
            { label: "Detox", url: "https://wix.github.io/Detox/" },
          ],
          questions: [
            q(
              "Maestro или Detox для E2E — в чём разница?",
              "Maestro or Detox for E2E — what's the difference?",
              "Detox — gray-box: встраивается в приложение, синхронизируется с его простоем (сеть, анимации, таймеры), тесты пишутся на JS/Jest; надёжен, но требует нативной настройки и особой сборки. Maestro — black-box: YAML-флоу, гоняет любую сборку как пользователь, ожидания встроены, порог входа минимальный. Нам вдвоём важнее скорость написания флоу и запуск на обычной Release-сборке — берём Maestro; Detox имеет смысл, когда нужна точная синхронизация и сложная логика в тестах.",
              "Detox is gray-box: it hooks into the app, synchronizes with its idleness (network, animations, timers), and tests are written in JS/Jest; reliable, but needs native setup and a special build. Maestro is black-box: YAML flows, drives any build like a user, waits are built in, minimal entry cost. For the two of us, writing flows fast and running them on a normal Release build matters more — so Maestro; Detox makes sense when you need precise synchronization and complex test logic."
            ),
          ],
        },
        {
          id: "rn-team-process",
          title: t("Командный процесс: code review, ADR, AI в разработке", "Team process: code review, ADRs, AI in development"),
          kind: "learn",
          why: t(
            "Даже вдвоём нужны общие правила: что проверяем на ревью, как принимаем архитектурные решения и как пользуемся AI, чтобы сгенерированный код не снижал качество.",
            "Even with two people you need shared rules: what we check in review, how we make architecture decisions and how we use AI so generated code doesn't lower quality."
          ),
          tasks: [
            t(
              "docs/review.md: чеклист ревью (корректность, тесты, обе платформы, доступность, безопасность, производительность списков)",
              "docs/review.md: a review checklist (correctness, tests, both platforms, accessibility, security, list performance)"
            ),
            t(
              "Шаблон ADR в docs/adr/: контекст, варианты, критерии, решение, последствия, условие пересмотра; первый ADR — «почему bare RN»",
              "An ADR template in docs/adr/: context, options, criteria, decision, consequences, revisit condition; the first ADR — “why bare RN”"
            ),
            t(
              "Правила AI: AI пишет черновик, человек читает каждую строку; тесты обязательны; секреты, значения `.env` и личные данные в промпты не отправляем",
              "AI rules: AI writes the draft, a human reads every line; tests are mandatory; no secrets, `.env` values or personal data in prompts"
            ),
            t(
              "Договориться о размере PR (до ~400 строк) и сроке ревью (в течение дня)",
              "Agree on PR size (up to ~400 lines) and review turnaround (within a day)"
            ),
          ],
          done: t(
            "В репо есть чеклист ревью, шаблон ADR с первым решением и правила работы с AI, а оба ревьюят PR друг друга по ним.",
            "The repo has a review checklist, an ADR template with the first decision and AI rules, and both of you review each other's PRs by them."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["GitHub", "ADR", "Claude Code"],
          links: [
            { label: "ADR: architecture decision records", url: "https://adr.github.io/" },
            { label: "Google: code review developer guide", url: "https://google.github.io/eng-practices/review/" },
          ],
          questions: [
            q(
              "Как ты выстраиваешь code review и стандарты качества в команде?",
              "How do you set up code review and quality standards in a team?",
              "Всё, что может проверить машина (формат, линт, типы, тесты), проверяет CI — ревью не тратится на стиль. Ревьюер смотрит корректность, архитектуру, граничные случаи, тесты, безопасность и UX на обеих платформах по общему чеклисту. Маленькие PR, быстрый ответ, комментарии по сути с пометкой «блокер / предложение». Стандарты записаны в репо и меняются через обсуждение, а не в комментариях к чужому PR.",
              "Everything a machine can check (formatting, lint, types, tests) is checked by CI — review isn't spent on style. The reviewer looks at correctness, architecture, edge cases, tests, security and UX on both platforms using a shared checklist. Small PRs, quick responses, substantive comments marked “blocker / suggestion”. Standards are written down in the repo and change through discussion, not in comments on someone's PR."
            ),
            q(
              "Как в команде принимается архитектурное решение?",
              "How does a team make an architecture decision?",
              "Через ADR: формулируем проблему и ограничения, рассматриваем 2–3 варианта по явным критериям (стоимость, риски, сложность поддержки, обратимость), при необходимости делаем spike/прототип с замерами, решаем и записываем последствия и условие пересмотра. Обратимые решения принимаем быстро, необратимые (state-менеджер, навигация, бэкенд) — с обсуждением. Записанный ADR отвечает новичку «почему так» через год.",
              "Through an ADR: state the problem and constraints, weigh 2–3 options by explicit criteria (cost, risks, maintenance complexity, reversibility), do a spike/prototype with measurements if needed, decide and record the consequences and a revisit condition. Reversible decisions are made quickly, irreversible ones (state manager, navigation, backend) with discussion. A written ADR answers a newcomer's “why is it like this” a year later."
            ),
            q(
              "Как ты используешь AI в разработке и как контролируешь качество?",
              "How do you use AI in development, and how do you control quality?",
              "AI ускоряет черновики, бойлерплейт, тесты, миграции и вайбкод вспомогательных частей (у нас — бэкенд и веб), но ответственность за код остаётся на человеке: каждую строку читаю и понимаю. Качество держат те же ворота, что и для людей: типы, линт, тесты, ревью, E2E. Секреты и данные пользователей в промпты не попадают, а архитектурные решения AI не принимает — он предлагает варианты.",
              "AI speeds up drafts, boilerplate, tests, migrations and vibe-coding of supporting parts (for us — backend and web), but the human stays responsible for the code: I read and understand every line. Quality is held by the same gates as for humans: types, lint, tests, review, E2E. Secrets and user data don't go into prompts, and AI doesn't make architecture decisions — it proposes options."
            ),
          ],
        },
        {
          id: "rn-spec-before-code",
          title: t("Спека перед кодом и AGENTS.md для AI-агентов", "A spec before code and AGENTS.md for AI agents"),
          kind: "learn",
          why: t(
            "Вдвоём (и с AI-агентом третьим) дешевле поспорить над страницей текста, чем переписывать готовый экран. Спека фиксирует, что строим и как проверим, а AGENTS.md — как в этом репо принято работать, чтобы агент не изобретал свои правила.",
            "For two people (plus an AI agent as the third) it's cheaper to argue over a page of text than to rewrite a finished screen. A spec pins down what we build and how we'll verify it, and AGENTS.md says how this repo works, so the agent doesn't invent its own rules."
          ),
          tasks: [
            t(
              "Шаблон `docs/specs/<feature>.md`: обзор и что вне скоупа, проверяемые критерии приёмки, контракт API, тексты (ключи i18n), открытые вопросы, план по фазам — фаза = один PR",
              "A `docs/specs/<feature>.md` template: overview and what's out of scope, testable acceptance criteria, the API contract, copy (i18n keys), open questions, a phased plan — one phase = one PR"
            ),
            t(
              "Правило: фича не начинается в коде, пока спеку не одобрил второй; для мелкого фикса — короткая форма из трёх пунктов",
              "The rule: a feature doesn't start in code until the other person approves the spec; a small fix gets a three-item short form"
            ),
            t(
              "Решения по ходу — в раздел «Решения» спеки или в ADR, а не в комментарии кода; PR ссылается на спеку и фазу",
              "Decisions made along the way go into the spec's “Decisions” section or an ADR, not into code comments; the PR links the spec and the phase"
            ),
            t(
              "`AGENTS.md` в корне (`CLAUDE.md` — симлинк на него): стек, команды проверки, структура папок, правила для каждого изменения (i18n, слой API, палитра, тесты) и что требует подтверждения человека",
              "`AGENTS.md` at the root (`CLAUDE.md` is a symlink to it): the stack, check commands, folder layout, rules for every change (i18n, the API layer, the palette, tests) and what needs a human's confirmation"
            ),
            t(
              "Правила, нужные только части дерева (тесты, стили, E2E), — отдельными файлами, которые подгружаются по месту, чтобы не раздувать контекст каждой сессии",
              "Rules that matter only for part of the tree (tests, styling, E2E) go into separate files loaded where relevant, so they don't bloat every session's context"
            ),
          ],
          done: t(
            "Каталог (следующая большая фича) начинается со спеки, одобренной вторым, а AI-агент в новой сессии сам находит команды проверки и правила в AGENTS.md.",
            "The catalog (the next big feature) starts with a spec approved by the other person, and an AI agent in a fresh session finds the check commands and rules in AGENTS.md by itself."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["Markdown", "AGENTS.md", "Claude Code"],
          code: `# docs/specs/catalog.md
## 1. Обзор — что и зачем; вне скоупа
## 2. Критерии приёмки — проверяемые пункты
## 3. Контракт API — эндпоинты, схемы из packages/shared
## 4. Тексты — ключи i18n
## 5. Открытые вопросы — кто и когда отвечает
## 6. Решения — что выбрали и почему
## 7. План — фаза = PR: ветка, что проверяем`,
          links: [
            { label: "AGENTS.md", url: "https://agents.md/" },
            { label: "Claude Code: memory (CLAUDE.md)", url: "https://code.claude.com/docs/en/memory" },
          ],
          questions: [
            q(
              "Зачем писать спеку до кода, если «и так всё понятно»?",
              "Why write a spec before code when “it's all clear anyway”?",
              "Самые дорогие ошибки — в понимании задачи, а не в коде: спорный кейс (пустое состояние, ошибка, офлайн, гость) находится на странице текста за десять минут, а не на ревью готового экрана. Критерии приёмки превращаются в тесты и E2E, план по фазам — в маленькие PR, а ревьюер сверяет код с согласованным документом, а не со своим представлением. Trade-off — оверхед на мелочах, поэтому для фикса хватает короткой формы.",
              "The most expensive mistakes are in understanding the task, not in the code: a contested case (empty state, error, offline, guest) is found on a page of text in ten minutes rather than in review of a finished screen. Acceptance criteria turn into tests and E2E, the phased plan into small PRs, and the reviewer checks the code against an agreed document instead of their own idea. The trade-off is overhead on small things, so a fix gets by with the short form."
            ),
            q(
              "Что класть в AGENTS.md / CLAUDE.md, а что нет?",
              "What goes into AGENTS.md / CLAUDE.md, and what doesn't?",
              "То, что агент не выведет из кода сам и что стабильно: команды (lint, typecheck, test, e2e), структуру, неочевидные правила вместе с причиной, что требует человека (мерж, релиз, работа с секретами). Не класть то, что уже проверяет линтер (его сообщение научит само), историю решений (она в спеках и ADR), секреты и значения env. Короче — лучше: каждая строка съедает контекст в каждой сессии, поэтому частные правила живут в файлах, которые грузятся по месту.",
              "What the agent can't infer from the code and what's stable: commands (lint, typecheck, test, e2e), the layout, non-obvious rules with their reasons, and what needs a human (merge, release, handling secrets). Leave out what the linter already checks (its message teaches by itself), decision history (that's in specs and ADRs), secrets and env values. Shorter is better: every line eats context in every session, so narrow rules live in files loaded where relevant."
            ),
          ],
        },
        {
          id: "rn-ci-pr",
          title: t("CI на каждый PR + защита main", "CI on every PR + protecting main"),
          kind: "learn",
          why: t(
            "CI — последний рубеж, который нельзя обойти `--no-verify`. С кэшем pnpm и turbo пайплайн на неизменённых пакетах занимает секунды, а защищённый main всегда собирается.",
            "CI is the last gate you can't bypass with `--no-verify`. With pnpm and turbo caching the pipeline takes seconds on unchanged packages, and a protected main always builds."
          ),
          tasks: [
            t(
              "`.github/workflows/ci.yml` на pull_request: отдельные параллельные jobs prettier, eslint, typecheck, tests (с порогом покрытия) — сразу видно, что упало; общий setup (pnpm, node из `.nvmrc`, install) — в composite action",
              "`.github/workflows/ci.yml` on pull_request: separate parallel jobs prettier, eslint, typecheck, tests (with the coverage floor) — you see at once what failed; the shared setup (pnpm, node from `.nvmrc`, install) goes into a composite action"
            ),
            t(
              "`concurrency` с cancel-in-progress; кэш `.turbo` и Jest через actions/cache; diff только из документации пропускает код-гейты",
              "`concurrency` with cancel-in-progress; cache `.turbo` and Jest via actions/cache; a docs-only diff skips the code gates"
            ),
            t(
              "Branch protection (или ruleset) на main: только PR, обязательный CI, 1 approve, без force push",
              "Branch protection (or a ruleset) on main: PRs only, required CI, 1 approval, no force pushes"
            ),
            t(
              "Android-job на `ubuntu-latest`: setup-java (17), gradle/actions/setup-gradle, `./gradlew assembleDebug`",
              "Android job on `ubuntu-latest`: setup-java (17), gradle/actions/setup-gradle, `./gradlew assembleDebug`"
            ),
            t(
              "iOS-job на `macos-latest`: кэш `ios/Pods` по Podfile.lock, `xcodebuild … -sdk iphonesimulator` без подписи; нативные jobs — только при изменениях в apps/mobile",
              "iOS job on `macos-latest`: cache `ios/Pods` keyed on Podfile.lock, `xcodebuild … -sdk iphonesimulator` without signing; native jobs only when apps/mobile changes"
            ),
          ],
          done: t(
            "Прямой пуш в main отклоняется, PR с красным CI (включая сломанный Kotlin/ObjC) нельзя смержить, а повторный прогон заметно быстрее за счёт кэша.",
            "A direct push to main is rejected, a PR with red CI (including broken Kotlin/ObjC) can't be merged, and a rerun is noticeably faster thanks to the cache."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["GitHub Actions", "Turborepo", "Gradle", "xcodebuild"],
          code: `on: pull_request
concurrency: { group: ci-\${{ github.ref }}, cancel-in-progress: true }
jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm turbo run lint typecheck test`,
          links: [
            { label: "GitHub Actions", url: "https://docs.github.com/en/actions" },
            { label: "Turborepo: CI", url: "https://turborepo.com/docs/crafting-your-repository/constructing-ci" },
            { label: "gradle/actions", url: "https://github.com/gradle/actions" },
            {
              label: "GitHub: protected branches",
              url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches",
            },
          ],
        },
      ],
    },
    /* ---------------- 2. Первая сборка у тестеров ---------------- */
    {
      id: "rn-s2-delivery",
      title: t("Первая сборка у тестеров", "First build in testers’ hands"),
      emoji: "🚚",
      goal: t(
        "Пустой каркас уже живёт как продукт: dev / staging / prod с разными bundle id, подписанные сборки по тегу уезжают в TestFlight и Play internal, краши видны в Sentry. Дальше каждая фича сразу доезжает до телефона друга.",
        "The empty skeleton already lives like a product: dev / staging / prod with separate bundle ids, signed builds go to TestFlight and Play internal on a tag, crashes show up in Sentry. From here every feature reaches your friend’s phone right away."
      ),
      steps: [
        {
          id: "rn-native-anatomy",
          title: t("Анатомия проекта: ios/ и android/", "Project anatomy: ios/ and android/"),
          kind: "learn",
          why: t(
            "На senior-собеседовании спрашивают, где меняются bundle id, разрешения и версия и что делает Podfile. В bare-проекте это ваша зона ответственности, а не генератора.",
            "Senior interviews ask where the bundle id, permissions and version are changed and what the Podfile does. In a bare project that's your responsibility, not a generator's."
          ),
          tasks: [
            t(
              "iOS: открыть `.xcworkspace` (не `.xcodeproj`), разобрать Podfile, Info.plist, AppDelegate, targets и Build Settings",
              "iOS: open the `.xcworkspace` (not the `.xcodeproj`), go through the Podfile, Info.plist, AppDelegate, targets and Build Settings"
            ),
            t(
              "Android: settings.gradle, app/build.gradle (applicationId, versionCode), AndroidManifest.xml, MainApplication.kt",
              "Android: settings.gradle, app/build.gradle (applicationId, versionCode), AndroidManifest.xml, MainApplication.kt"
            ),
            t(
              "Руками поменять display name и bundle id / applicationId на обеих платформах",
              "Change the display name and bundle id / applicationId by hand on both platforms"
            ),
            t(
              "Шпаргалка «какой файл за что отвечает» в docs/ репозитория",
              "A “which file does what” cheat sheet in the repo's docs/"
            ),
          ],
          done: t(
            "Без гугла называешь, где на обеих платформах меняются имя, bundle id, версия и разрешения — и уже поменял их.",
            "Without googling you can name where the name, bundle id, version and permissions live on both platforms — and you've already changed them."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["Xcode", "Android Studio", "CocoaPods", "Gradle"],
          links: [
            {
              label: "Apple: Information Property List",
              url: "https://developer.apple.com/documentation/bundleresources/information-property-list",
            },
            { label: "Android: app manifest overview", url: "https://developer.android.com/guide/topics/manifest/manifest-intro" },
          ],
        },
        {
          id: "rn-release-variants",
          title: t("Варианты сборки: dev / staging / prod", "Build variants: dev / staging / prod"),
          kind: "learn",
          why: t(
            "Отдельные bundle id ставят dev, staging и prod на один телефон рядом. В bare-проекте это нативная настройка: productFlavors на Android и configurations + schemes на iOS.",
            "Separate bundle ids let dev, staging and prod sit side by side on one phone. In a bare project it's native configuration: productFlavors on Android and configurations + schemes on iOS."
          ),
          tasks: [
            t(
              "Android: `productFlavors` dev/staging/prod с `applicationIdSuffix` и `envConfigFiles` для react-native-config",
              "Android: `productFlavors` dev/staging/prod with `applicationIdSuffix` and `envConfigFiles` for react-native-config"
            ),
            t(
              "iOS: конфигурации для staging, схема на окружение, свой `PRODUCT_BUNDLE_IDENTIFIER` и имя",
              "iOS: configurations for staging, a scheme per environment, its own `PRODUCT_BUNDLE_IDENTIFIER` and name"
            ),
            t(
              "Podfile: сопоставить новые конфигурации (`'Release-Staging' => :release`); выбор `.env` в pre-action схемы",
              "Podfile: map the new configurations (`'Release-Staging' => :release`); pick the `.env` in the scheme's pre-action"
            ),
            t(
              "Разные иконки или бейдж для dev/staging; заложить место под свой Firebase-конфиг на вариант (понадобится на этапе уведомлений)",
              "Different icons or a badge for dev/staging; leave room for a separate Firebase config per variant (needed in the notifications stage)"
            ),
          ],
          done: t(
            "На одном телефоне стоят три магазина, и каждый ходит в своё API и свой Firebase.",
            "One phone has three shops installed, and each talks to its own API and Firebase."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["Gradle", "Xcode", "react-native-config"],
          code: `// android/app/build.gradle
android {
  flavorDimensions "env"
  productFlavors {
    dev { dimension "env"; applicationIdSuffix ".dev" }
    staging { dimension "env"; applicationIdSuffix ".staging" }
    prod { dimension "env" }
  }
}
project.ext.envConfigFiles = [
  devdebug: ".env.development", stagingrelease: ".env.staging", prodrelease: ".env.production",
]`,
          links: [
            { label: "Android: build variants", url: "https://developer.android.com/build/build-variants" },
            { label: "react-native-config", url: "https://github.com/lugg/react-native-config" },
          ],
        },
        {
          id: "rn-release-signing",
          title: t("Подпись: keystore + Play App Signing, fastlane match", "Signing: keystore + Play App Signing, fastlane match"),
          kind: "learn",
          why: t(
            "Без облака подпись — ваша ответственность: потерянный ключ блокирует релизы. Play App Signing страхует Android-ключ, а match хранит iOS-сертификаты и профили в одном зашифрованном месте для обоих и CI.",
            "Without a cloud service signing is your responsibility: a lost key blocks releases. Play App Signing protects the Android key, and match keeps iOS certificates and profiles in one encrypted place for both of you and CI."
          ),
          tasks: [
            t(
              "Upload keystore (`keytool`), `signingConfigs` в build.gradle с паролями из gradle.properties/env, не из git",
              "An upload keystore (`keytool`), `signingConfigs` in build.gradle with passwords from gradle.properties/env, not git"
            ),
            t(
              "Play App Signing: Google хранит ключ подписи, у вас — только upload key, который можно сбросить",
              "Play App Signing: Google keeps the app signing key, you keep only the upload key, which can be reset"
            ),
            t(
              "fastlane match с приватным хранилищем: `match development` и `match appstore`; в CI — `readonly: true`",
              "fastlane match with private storage: `match development` and `match appstore`; `readonly: true` in CI"
            ),
            t(
              "README: где лежат ключи и что делать, если ключ утёк или потерян",
              "README: where the keys live and what to do if a key leaks or is lost"
            ),
          ],
          done: t(
            "Друг собирает подписанный Release обеих платформ на своём ноутбуке, не получая файлы в мессенджере.",
            "Your friend builds a signed Release for both platforms on their own laptop without getting files over a messenger."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["keytool", "fastlane match", "Play Console", "App Store Connect"],
          links: [
            { label: "React Native: publishing to Google Play", url: "https://reactnative.dev/docs/signed-apk-android" },
            { label: "Android: sign your app", url: "https://developer.android.com/studio/publish/app-signing" },
            { label: "fastlane match", url: "https://docs.fastlane.tools/actions/match/" },
          ],
          questions: [
            q(
              "Чем upload key отличается от app signing key в Play App Signing?",
              "How does the upload key differ from the app signing key in Play App Signing?",
              "App signing key подписывает то, что ставится пользователям, и хранится у Google — потерять его вы не можете. Upload key подписывает загружаемый вами AAB, чтобы Google убедился, что это вы; если он утёк или потерян, его можно сбросить через поддержку. До Play App Signing потеря ключа означала невозможность обновить приложение вообще. Для App Links в `assetlinks.json` нужен SHA-256 именно app signing key из Play Console.",
              "The app signing key signs what gets installed on users' devices and is kept by Google — you can't lose it. The upload key signs the AAB you upload so Google knows it's you; if it leaks or is lost, it can be reset via support. Before Play App Signing, losing the key meant you could never update the app again. For App Links, `assetlinks.json` needs the SHA-256 of the app signing key from Play Console."
            ),
          ],
        },
        {
          id: "rn-release-fastlane",
          title: t("Fastlane + GitHub Actions (Codemagic — запасной вариант)", "Fastlane + GitHub Actions (Codemagic as a fallback)"),
          kind: "learn",
          why: t(
            "Bare-приложению нужен слой «собрать, подписать, загрузить» и macOS для iOS. Fastlane превращает клики в Xcode и Play Console в код, и одна lane работает и на ноутбуке, и в CI.",
            "A bare app needs a “build, sign, upload” layer and macOS for iOS. Fastlane turns clicks in Xcode and Play Console into code, and the same lane runs on a laptop and in CI."
          ),
          tasks: [
            t(
              "ADR: GitHub Actions + Fastlane vs Codemagic vs Bitrise — цена macOS-минут, подпись, кэш, vendor lock-in; Fastlane-lanes переносимы",
              "ADR: GitHub Actions + Fastlane vs Codemagic vs Bitrise — macOS minute cost, signing, caching, vendor lock-in; Fastlane lanes are portable"
            ),
            t(
              "fastlane в Gemfile мобилки, `bundle exec fastlane init` в apps/mobile",
              "fastlane in the mobile Gemfile, `bundle exec fastlane init` in apps/mobile"
            ),
            t(
              "Lane `android beta`: `gradle(task: \"bundle\")` → AAB → `upload_to_play_store(track: \"internal\")`",
              "`android beta` lane: `gradle(task: \"bundle\")` → AAB → `upload_to_play_store(track: \"internal\")`"
            ),
            t(
              "Lane `ios beta`: `match` → `build_app` → `upload_to_testflight`",
              "`ios beta` lane: `match` → `build_app` → `upload_to_testflight`"
            ),
            t(
              "Lanes по окружениям: `dev` и `staging` → Firebase App Distribution для тестеров, `preprod` → TestFlight и Play internal (кандидат в стор), `prod` — продвижение уже проверенной сборки без пересборки",
              "Lanes per environment: `dev` and `staging` → Firebase App Distribution for testers, `preprod` → TestFlight and Play internal (the store candidate), `prod` — promoting the already-tested build without rebuilding"
            ),
            t(
              "Workflow на окружение (`workflow_dispatch`) + GitHub Environments: свои секреты (App Store Connect API key, сервисный аккаунт Play, API_URL) и required reviewers для preprod/prod; сначала локально, потом из CI",
              "A workflow per environment (`workflow_dispatch`) + GitHub Environments: their own secrets (App Store Connect API key, Play service account, API_URL) and required reviewers for preprod/prod; first locally, then from CI"
            ),
          ],
          done: t(
            "`bundle exec fastlane ios beta` и `android beta` загружают сборки в TestFlight и Play internal и локально, и из CI, а dev-сборка из workflow приходит другу через App Distribution.",
            "`bundle exec fastlane ios beta` and `android beta` upload builds to TestFlight and Play internal both locally and from CI, and a dev build from the workflow reaches your friend via App Distribution."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["Fastlane", "GitHub Actions", "GitHub Environments", "Firebase App Distribution", "Codemagic"],
          code: `platform :android do
  lane :beta do
    gradle(task: "bundle", build_type: "Release", project_dir: "android")
    upload_to_play_store(track: "internal")
  end
end
platform :ios do
  lane :beta do
    build_app(workspace: "ios/Shop.xcworkspace", scheme: "Shop")
    upload_to_testflight(skip_waiting_for_build_processing: true)
  end
end`,
          links: [
            { label: "fastlane: React Native", url: "https://docs.fastlane.tools/getting-started/cross-platform/react-native/" },
            { label: "fastlane: App Store Connect API", url: "https://docs.fastlane.tools/app-store-connect-api/" },
            { label: "Firebase App Distribution: fastlane", url: "https://firebase.google.com/docs/app-distribution/android/distribute-fastlane" },
            {
              label: "GitHub: deployment environments",
              url: "https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-deployments/managing-environments-for-deployment",
            },
            { label: "Codemagic docs", url: "https://docs.codemagic.io/" },
          ],
          questions: [
            q(
              "Опиши свой CI/CD для мобильного приложения.",
              "Describe your CI/CD for a mobile app.",
              "На PR: lint, typecheck, unit и компонентные тесты, нативные сборки обеих платформ с кэшем, E2E на ключевых сценариях. На тег: Fastlane собирает и подписывает (match, Play App Signing), поднимает build number, загружает в TestFlight и Play internal, грузит source maps и dSYM в Sentry. Продвижение в прод — осознанно, с поэтапной раскаткой и наблюдением за метриками. Секреты — только в CI, сборка воспроизводима на ноутбуке той же lane.",
              "On PR: lint, typecheck, unit and component tests, native builds for both platforms with caching, E2E on key flows. On a tag: Fastlane builds and signs (match, Play App Signing), bumps the build number, uploads to TestFlight and Play internal, uploads source maps and dSYMs to Sentry. Promotion to production is deliberate, with a phased rollout and metric monitoring. Secrets live only in CI, and the build is reproducible on a laptop with the same lane."
            ),
            q(
              "Зачем окружения dev / staging / preprod / prod, а не просто debug и release?",
              "Why dev / staging / preprod / prod environments instead of just debug and release?",
              "Каждое отвечает на свой вопрос: dev — свежий main для разработчиков, staging — стабильная сборка для QA на тестовых данных, preprod — ровно тот бинарник, который уйдёт в стор, проверенный на окружении, близком к боевому; prod — продвижение этого же бинарника, без пересборки (пересборка = другой артефакт, который никто не проверял). GitHub Environments изолируют секреты и требуют подтверждения для preprod/prod, так что случайный запуск не уйдёт в стор. Цена — больше конфигурации, но это код (lanes, workflows), а не клики.",
              "Each answers its own question: dev — fresh main for developers, staging — a stable build for QA on test data, preprod — exactly the binary that goes to the store, tested on a production-like environment; prod — promoting that same binary without a rebuild (a rebuild is a different artifact nobody tested). GitHub Environments isolate secrets and require approval for preprod/prod, so an accidental run can't reach the store. The cost is more configuration, but it's code (lanes, workflows), not clicks."
            ),
          ],
        },
        {
          id: "rn-release-versioning",
          title: t("Версии и внутренняя раздача по тегу", "Versioning and internal distribution on a tag"),
          kind: "learn",
          why: t(
            "Стор отклоняет сборку с уже использованным build number, а ручной bump забывается. Маркетинговая версия меняется осознанно, build number — автоматически в CI.",
            "The store rejects a build with an already-used build number, and manual bumps get forgotten. The marketing version changes deliberately, the build number automatically in CI."
          ),
          tasks: [
            t(
              "Разобрать пары: versionName / versionCode (Android) и CFBundleShortVersionString / CFBundleVersion (iOS)",
              "Understand the pairs: versionName / versionCode (Android) and CFBundleShortVersionString / CFBundleVersion (iOS)"
            ),
            t(
              "iOS: `increment_build_number` = последний номер в TestFlight + 1; Android: versionCode из `-PversionCode=…`",
              "iOS: `increment_build_number` = latest TestFlight number + 1; Android: versionCode from `-PversionCode=…`"
            ),
            t(
              "Маркетинговая версия из тега `v*`, changelog из Conventional Commits",
              "The marketing version from the `v*` tag, the changelog from Conventional Commits"
            ),
            t(
              "Workflow на тег: обе lanes → TestFlight (internal testers) и Play internal, ссылки в summary",
              "A workflow on the tag: both lanes → TestFlight (internal testers) and Play internal, links in the summary"
            ),
          ],
          done: t(
            "Пуш тега `v0.1.0` без участия человека приводит к сборкам в TestFlight и Play internal, а друг ставит их по ссылке.",
            "Pushing a `v0.1.0` tag produces builds in TestFlight and Play internal with no human involved, and your friend installs them via a link."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["Fastlane", "Gradle", "TestFlight", "Play Console"],
          code: `# fastlane/Fastfile (фрагмент)
lane :bump_ios do
  increment_build_number(
    build_number: latest_testflight_build_number + 1,
    xcodeproj: "ios/Shop.xcodeproj"
  )
end

// android/app/build.gradle
versionCode (project.findProperty("versionCode") ?: "1").toInteger()`,
          links: [
            { label: "fastlane: increment_build_number", url: "https://docs.fastlane.tools/actions/increment_build_number/" },
            { label: "Android: version your app", url: "https://developer.android.com/studio/publish/versioning" },
            { label: "TestFlight", url: "https://developer.apple.com/testflight/" },
            { label: "Play: testing tracks", url: "https://support.google.com/googleplay/android-developer/answer/9845334" },
          ],
          questions: [
            q(
              "Чем versionCode / CFBundleVersion отличается от versionName / CFBundleShortVersionString?",
              "How does versionCode / CFBundleVersion differ from versionName / CFBundleShortVersionString?",
              "versionName / CFBundleShortVersionString — маркетинговая версия «2.14.0», которую видит пользователь. versionCode (целое, только растёт) и CFBundleVersion — номер сборки, по которому стор различает загрузки и определяет «новее»: повторно использовать его нельзя. Поэтому build number поднимает CI автоматически, а маркетинговую версию — человек по тегу.",
              "versionName / CFBundleShortVersionString is the marketing version “2.14.0” the user sees. versionCode (an integer that only grows) and CFBundleVersion are the build number the store uses to tell uploads apart and decide “newer”: it can't be reused. So CI bumps the build number automatically, while a human sets the marketing version via the tag."
            ),
          ],
        },
        {
          id: "rn-delivery-app-identity",
          title: t("Иконка и splash: сборка выглядит как продукт", "Icon and splash: the build looks like a product"),
          kind: "learn",
          why: t(
            "Тестовую сборку с дефолтной иконкой не отличить от десятка других, а белая вспышка на старте сразу заметна. Иконку и splash делают один раз в начале — до первой раздачи тестерам.",
            "A test build with the default icon is lost among a dozen others, and a white flash at startup is noticed at once. The icon and splash are done once, at the start — before the first build goes to testers."
          ),
          tasks: [
            t(
              "Иконки: AppIcon в Assets.xcassets, adaptive icon (foreground + background) в mipmap-*",
              "Icons: AppIcon in Assets.xcassets, an adaptive icon (foreground + background) in mipmap-*"
            ),
            t(
              "Splash через react-native-bootsplash: тот же фон, что у первого экрана; скрывать, когда первый экран готов (после этапа входа — после восстановления сессии), а не по таймеру",
              "Splash via react-native-bootsplash: the same background as the first screen; hide it when the first screen is ready (after the login stage — after session restore), not on a timer"
            ),
            t(
              "Проверить холодный старт на обеих платформах: иконка → splash → первый экран без белой вспышки",
              "Check a cold start on both platforms: icon → splash → first screen with no white flash"
            ),
          ],
          done: t(
            "У приложения своя иконка и splash на обоих телефонах, старт без белой вспышки.",
            "The app has its own icon and splash on both phones, and starts with no white flash."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["react-native-bootsplash", "Xcode", "Android Studio"],
          links: [
            { label: "react-native-bootsplash", url: "https://github.com/zoontek/react-native-bootsplash" },
            { label: "Apple HIG: App icons", url: "https://developer.apple.com/design/human-interface-guidelines/app-icons" },
            { label: "Android: adaptive icons", url: "https://developer.android.com/develop/ui/views/launch/icon_design_adaptive" },
          ],
          questions: [
            q(
              "Почему splash нельзя прятать по таймеру?",
              "Why shouldn't you hide the splash on a timer?",
              "Таймер либо держит пользователя дольше нужного, либо прячет splash раньше, чем готов первый экран, — и видна пустота или вспышка. Splash прячут по событию: прочитаны тема и сессия, отрисован первый экран. Заодно это честная точка для замера времени старта.",
              "A timer either keeps the user waiting longer than needed or hides the splash before the first screen is ready — and you see emptiness or a flash. Hide it on an event: theme and session are read, the first screen is drawn. It is also an honest point to measure startup time."
            ),
          ],
        },
        {
          id: "rn-obs-sentry",
          title: t("Sentry: source maps, dSYM, breadcrumbs", "Sentry: source maps, dSYM, breadcrumbs"),
          kind: "learn",
          why: t(
            "Без source maps стектрейс Release — это `index.android.bundle:1:48213`, а без dSYM нативный краш iOS не читается. В bare-проекте загрузка встраивается в build phase Xcode и в Gradle.",
            "Without source maps a Release stack trace is `index.android.bundle:1:48213`, and without dSYMs a native iOS crash is unreadable. In a bare project uploads are wired into the Xcode build phase and Gradle."
          ),
          tasks: [
            t(
              "`npx @sentry/wizard@latest -i reactNative` и разобрать, что он поменял в Xcode build phases и build.gradle",
              "Run `npx @sentry/wizard@latest -i reactNative` and go through what it changed in Xcode build phases and build.gradle"
            ),
            t(
              "`SENTRY_AUTH_TOKEN` — только в GitHub Secrets / локальном env; release и dist = версия и build number; environment = dev/staging/prod",
              "`SENTRY_AUTH_TOKEN` only in GitHub Secrets / local env; release and dist = version and build number; environment = dev/staging/prod"
            ),
            t(
              "SDK импортирует только `services/crashReporting.ts` (ESLint `no-restricted-imports` для остальных): `sendDefaultPii: false`, без email, имени и токенов в `extra`, фильтр в `beforeSend`; breadcrumbs навигации и сети; теги: экран, вариант сборки",
              "Only `services/crashReporting.ts` imports the SDK (ESLint `no-restricted-imports` for everyone else): `sendDefaultPii: false`, no email, name or token in `extra`, a `beforeSend` filter; navigation and network breadcrumbs; tags: screen, build variant"
            ),
            t(
              "Проверить JS-ошибку и нативный краш (`Sentry.nativeCrash()`) в Release на обеих платформах; mapping-файл R8 тоже загружается",
              "Check a JS error and a native crash (`Sentry.nativeCrash()`) in Release on both platforms; the R8 mapping file is uploaded too"
            ),
          ],
          done: t(
            "JS-ошибка и нативный краш из Release-сборки показывают в Sentry исходный файл, строку и путь пользователя до краша.",
            "A JS error and a native crash from a Release build show the original file, line and the user's path to the crash in Sentry."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["Sentry"],
          links: [
            { label: "Sentry: React Native", url: "https://docs.sentry.io/platforms/react-native/" },
            { label: "Sentry: React Native source maps", url: "https://docs.sentry.io/platforms/react-native/sourcemaps/" },
            { label: "Sentry: scrubbing sensitive data", url: "https://docs.sentry.io/platforms/react-native/data-management/sensitive-data/" },
          ],
          questions: [
            q(
              "Краш в проде не воспроизводится локально. Как ищешь причину?",
              "A production crash doesn't reproduce locally. How do you find the cause?",
              "Начинаю с данных: символизированный стектрейс в Sentry (source maps, dSYM, R8 mapping), breadcrumbs — что пользователь делал до краша, и распределение по версии, ОС, устройству, варианту сборки. Часто причина в Release-специфике (R8 вырезал класс, нет Metro, другие тайминги) или конкретном устройстве/OEM. Воспроизвожу на Release-сборке с теми же условиями, а если не выходит — добавляю логи/breadcrumbs и выпускаю за флагом.",
              "I start from data: a symbolicated stack trace in Sentry (source maps, dSYM, R8 mapping), breadcrumbs — what the user did before the crash, and the breakdown by version, OS, device and build variant. Often the cause is Release-specific (R8 stripped a class, no Metro, different timing) or a specific device/OEM. I reproduce on a Release build with the same conditions, and if that fails I add logs/breadcrumbs and ship behind a flag."
            ),
            q(
              "Зачем оборачивать Sentry в свой модуль, а не звать SDK отовсюду?",
              "Why wrap Sentry in your own module instead of calling the SDK everywhere?",
              "Это одна точка, где решается, что уходит третьей стороне: фильтр персональных данных в `beforeSend`/`beforeBreadcrumb`, единые теги, выключение в dev и тестах (один мок вместо мока SDK в каждом тесте), смена провайдера без правки фич. Правило линтера не даёт импортировать SDK мимо модуля. А минимизация данных — не паранойя: email, имя и даже стабильный id пользователя законы о приватности считают персональными данными, и в отчёте о краше они почти никогда не нужны.",
              "It's the single point that decides what goes to a third party: a personal-data filter in `beforeSend`/`beforeBreadcrumb`, consistent tags, turning it off in dev and tests (one mock instead of mocking the SDK in every test), swapping the provider without touching features. A lint rule stops anyone importing the SDK around the module. And data minimization isn't paranoia: privacy laws treat email, name and even a stable user id as personal data, and a crash report almost never needs them."
            ),
          ],
        },
      ],
    },
    /* ---------------- 3. Регистрация и вход ---------------- */

    /* ---------------- 3. Регистрация и вход ---------------- */
    {
      id: "rn-s3-auth",
      title: t("Регистрация и вход", "Sign-up and login"),
      emoji: "🔐",
      goal: t(
        "Покупатель регистрируется, входит, остаётся залогиненным после перезапуска, а токены живут в Keychain/Keystore, а не в MMKV.",
        "A shopper signs up, logs in, stays logged in after a restart, and tokens live in Keychain/Keystore, not in MMKV."
      ),
      steps: [
        {
          id: "rn-api-bootstrap",
          title: t("API магазина: NestJS + Postgres + Prisma, staging-деплой", "Shop API: NestJS + Postgres + Prisma, staging deploy"),
          kind: "vibe",
          why: t(
            "Бэкенд вайбкодим с AI: цель — работающий API для мобилки, а не глубокое изучение Nest. Но каждый сгенерированный модуль читаем, а контракты берём из packages/shared.",
            "We vibe-code the backend with AI: the goal is a working API for mobile, not deep Nest mastery. But we read every generated module, and contracts come from packages/shared."
          ),
          tasks: [
            t(
              "Сгенерировать с AI Nest-приложение в apps/api с модулем health; подключить к turbo (dev, build, lint, test)",
              "Generate a Nest app in apps/api with a health module using AI; wire it into turbo (dev, build, lint, test)"
            ),
            t(
              "Postgres через docker compose, Prisma-схема User / RefreshToken, `prisma migrate dev`, seed с тестовым покупателем",
              "Postgres via docker compose, a Prisma User / RefreshToken schema, `prisma migrate dev`, a seed with a test shopper"
            ),
            t(
              "Валидация тел запросов zod-схемами из packages/shared (pipe), `@nestjs/swagger` на `/docs`",
              "Validate request bodies with zod schemas from packages/shared (a pipe), `@nestjs/swagger` on `/docs`"
            ),
            t(
              "Staging-деплой на Railway (или Render/Fly — выбор в ADR) с `prisma migrate deploy` перед стартом; секреты — в переменных хостинга",
              "Staging deploy on Railway (or Render/Fly — choice in an ADR) with `prisma migrate deploy` before start; secrets in the host's variables"
            ),
          ],
          done: t(
            "Staging-сборка мобилки получает 200 от задеплоенного `https://…/health`, а невалидное тело — 400 с понятной ошибкой.",
            "The staging mobile build gets 200 from the deployed `https://…/health`, and an invalid body gets a 400 with a clear error."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["NestJS", "Prisma", "PostgreSQL", "Docker", "Railway", "Claude Code"],
          links: [
            { label: "NestJS docs", url: "https://docs.nestjs.com/" },
            { label: "Prisma docs", url: "https://www.prisma.io/docs" },
            { label: "NestJS: OpenAPI", url: "https://docs.nestjs.com/openapi/introduction" },
            { label: "Railway docs", url: "https://docs.railway.com/" },
          ],
        },
        {
          id: "rn-api-auth",
          title: t("Auth-эндпоинты: register, login, refresh, logout", "Auth endpoints: register, login, refresh, logout"),
          kind: "vibe",
          why: t(
            "Мобильный клиент можно разобрать и дёргать API напрямую, поэтому настоящая защита входа — на сервере. Вайбкодим, но схему токенов и лимиты проверяем руками.",
            "A mobile client can be taken apart and the API called directly, so the real login protection lives on the server. We vibe-code it but check the token scheme and limits by hand."
          ),
          tasks: [
            t(
              "`POST /auth/register` и `/auth/login`: пароль — argon2 или bcrypt; одинаковая ошибка для «нет пользователя» и «неверный пароль»",
              "`POST /auth/register` and `/auth/login`: password hashed with argon2 or bcrypt; the same error for “no such user” and “wrong password”"
            ),
            t(
              "Короткий access JWT (5–15 мин) и длинный refresh; refresh хранится на сервере хэшем, с id семьи и устройства",
              "A short access JWT (5–15 min) and a long refresh; refresh is stored on the server as a hash, with a family and device id"
            ),
            t(
              "`POST /auth/refresh` с ротацией: новая пара, старый refresh помечен использованным; повтор старого — отзыв всей семьи",
              "`POST /auth/refresh` with rotation: a new pair, the old refresh marked as used; reusing an old one revokes the whole family"
            ),
            t(
              "`/auth/logout` и `/auth/logout-all`; `@nestjs/throttler` с жёстким лимитом на `/auth/*`",
              "`/auth/logout` and `/auth/logout-all`; `@nestjs/throttler` with a strict limit on `/auth/*`"
            ),
          ],
          done: t(
            "Скрипт с 50 попытками входа получает 429, а повторное использование старого refresh разлогинивает все сессии этой семьи.",
            "A script making 50 login attempts gets 429, and reusing an old refresh token logs out every session in that family."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["NestJS", "JWT", "argon2", "Claude Code"],
          links: [
            { label: "NestJS: authentication", url: "https://docs.nestjs.com/security/authentication" },
            { label: "NestJS: rate limiting", url: "https://docs.nestjs.com/security/rate-limiting" },
            { label: "RFC 9700: OAuth 2.0 Security BCP", url: "https://datatracker.ietf.org/doc/html/rfc9700" },
          ],
          questions: [
            q(
              "Почему access-токен живёт минуты, а refresh — недели? Почему не один долгий токен?",
              "Why does the access token live minutes and the refresh token weeks? Why not one long-lived token?",
              "Access уходит в каждый запрос и чаще утекает (логи, прокси, отладка), а JWT сервер обычно проверяет без базы — значит, отозвать его до истечения нельзя. Короткая жизнь ограничивает окно атаки. Refresh ходит только на `/auth/refresh`, хранится в Keychain и проверяется по базе, поэтому его можно отозвать и ротировать. Один долгий токен = украл один раз — пользуешься неделями.",
              "The access token goes out with every request and leaks more often (logs, proxies, debugging), and the server usually verifies a JWT without the database — so it can't be revoked before it expires. A short lifetime limits the attack window. The refresh token only goes to `/auth/refresh`, lives in the Keychain and is checked against the database, so it can be revoked and rotated. One long-lived token means: steal it once, use it for weeks."
            ),
            q(
              "Что такое ротация refresh-токенов с reuse detection и от чего она защищает?",
              "What is refresh token rotation with reuse detection, and what does it protect against?",
              "Каждый обмен выдаёт новый refresh, а старый помечается использованным. Если кто-то предъявил уже использованный refresh, значит, токен скопирован — сервер отзывает всю «семью» токенов, и вор, и владелец разлогинены. Это превращает украденный refresh в одноразовый. Ловушка: без single-flight на клиенте параллельные запросы сами отправят один refresh дважды и разлогинят честного пользователя.",
              "Every exchange issues a new refresh token and marks the old one as used. If someone presents an already-used refresh token, it was copied — the server revokes the whole token “family”, logging out both the thief and the owner. This makes a stolen refresh token single-use. The trap: without single-flight on the client, parallel requests will send the same refresh twice themselves and log out an honest user."
            ),
          ],
        },
        {
          id: "rn-ui-kit",
          title: t("Мини-UI kit на NativeWind: токены, Text, Button, Card, SVG-иконки", "A mini UI kit on NativeWind: tokens, Text, Button, Card, SVG icons"),
          kind: "learn",
          why: t(
            "Без своих примитивов каждый экран рисует кнопки по-своему, а тёмная тема и доступность превращаются в правку сотни файлов. NativeWind даёт Tailwind-классы в RN, а токены (палитра, шкала шрифтов, отступы) живут в одном `tailwind.config.js` — значения дизайна и кода совпадают.",
            "Without your own primitives every screen draws buttons its own way, and dark mode and accessibility turn into editing a hundred files. NativeWind brings Tailwind classes to RN, and the tokens (palette, type scale, spacing) live in one `tailwind.config.js` — design and code values match."
          ),
          tasks: [
            t(
              "NativeWind в bare RN: `tailwindcss`, `global.css`, пресет в `babel.config.js`, `withNativeWind` в `metro.config.js`, `nativewind-env.d.ts` для типа `className`",
              "NativeWind in bare RN: `tailwindcss`, `global.css`, the preset in `babel.config.js`, `withNativeWind` in `metro.config.js`, `nativewind-env.d.ts` for the `className` type"
            ),
            t(
              "Токены в `tailwind.config.js` (значения из packages/shared): палитра light/dark, шкала типографики (размер + line-height в одном шаге), шкала отступов; `constants/colors.ts` — где цвет нужен значением (иконки, StatusBar)",
              "Tokens in `tailwind.config.js` (values from packages/shared): a light/dark palette, a type scale (size + line height per step), a spacing scale; `constants/colors.ts` where a color is needed as a value (icons, StatusBar)"
            ),
            t(
              "`src/components`: `Text` (шаги шкалы), `Button` (primary/secondary, loading, disabled), `Card`, `Screen` с safe area; доступность встроена — роль, состояния, зона нажатия ≥ 44pt / 48dp",
              "`src/components`: `Text` (scale steps), `Button` (primary/secondary, loading, disabled), `Card`, `Screen` with safe area; accessibility built in — role, states, a touch target ≥ 44pt / 48dp"
            ),
            t(
              "Иконки: react-native-svg + react-native-svg-transformer (в `metro.config.js`) — `.svg` импортируется как компонент, цвет — пропом из палитры; в Jest — мок из `__mocks__`",
              "Icons: react-native-svg + react-native-svg-transformer (in `metro.config.js`) — an `.svg` is imported as a component, its color is a prop from the palette; in Jest — the mock from `__mocks__`"
            ),
            t(
              "ESLint: hex/rgba вне палитры и дефолтные размеры Tailwind (`text-lg`, `text-[13px]`) вне шкалы запрещены; экран-витрина (dev-only) со всеми компонентами",
              "ESLint: hex/rgba outside the palette and Tailwind's default sizes (`text-lg`, `text-[13px]`) outside the scale are banned; a dev-only showcase screen with all components"
            ),
            t(
              "Строки экранов сразу через `t('auth.title')` (i18next с одним языком) — второй язык на этапе профиля добавится без переписывания экранов",
              "Screen strings go through `t('auth.title')` from the start (i18next with one language) — the second language in the profile stage then needs no screen rewrites"
            ),
          ],
          done: t(
            "Экраны-заглушки собраны только из примитивов UI kit, смена токена цвета меняет его во всём приложении, а `#ff0000` или `text-[13px]` в экране не проходят линт.",
            "Placeholder screens are built only from UI kit primitives, changing a color token changes it across the app, and `#ff0000` or `text-[13px]` in a screen fail lint."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["NativeWind", "Tailwind CSS", "react-native-svg", "react-native-svg-transformer"],
          code: `// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    colors: { primary: "#2f6bff", surface: "#ffffff", ink: "#111827", danger: "#d92d20" },
    fontSize: { "body-md": ["16px", "24px"], "heading-lg": ["28px", "34px"] },
  },
};

// Button.tsx
<Pressable className="min-h-12 rounded-xl bg-primary px-4 active:opacity-80">`,
          links: [
            { label: "NativeWind", url: "https://www.nativewind.dev/" },
            { label: "Tailwind CSS: theme", url: "https://tailwindcss.com/docs/theme" },
            { label: "react-native-svg", url: "https://github.com/software-mansion/react-native-svg" },
            { label: "react-native-svg-transformer", url: "https://github.com/kristerkari/react-native-svg-transformer" },
            { label: "React Native: accessibility", url: "https://reactnative.dev/docs/accessibility" },
          ],
          questions: [
            q(
              "Как построить design system / UI kit для приложения?",
              "How do you build a design system / UI kit for an app?",
              "Снизу вверх: токены (цвета с темами, отступы, типографика, радиусы) → примитивы (`Text`, `Button`, `Input`, `Card`) → составные компоненты. Доступность, состояния (loading/disabled/error) и тёмная тема встроены в примитивы, а не в экраны. Витрина компонентов и правило линтера против «сырых» цветов не дают kit'у размыться. Ловушка — строить огромную систему заранее: выделяем примитив, когда паттерн повторился 2–3 раза.",
              "Bottom up: tokens (themed colors, spacing, typography, radii) → primitives (`Text`, `Button`, `Input`, `Card`) → composite components. Accessibility, states (loading/disabled/error) and dark mode are built into primitives, not screens. A component showcase and a lint rule against raw colors keep the kit from eroding. The trap is building a huge system upfront: extract a primitive once a pattern repeats 2–3 times."
            ),
            q(
              "NativeWind или StyleSheet — как выбираешь?",
              "NativeWind or StyleSheet — how do you choose?",
              "StyleSheet — ноль зависимостей и полная предсказуемость, но токены и темы приходится раздавать руками, а стиль живёт отдельно от разметки. NativeWind: Tailwind на этапе сборки превращает классы в стили, а лёгкий рантайм применяет их через `className`; токены в одном конфиге, варианты `dark:`, `ios:`, `active:` из коробки, вёрстка быстрее и совпадает с дизайном. Цена — ещё один слой в Babel/Metro, классы в строках хуже проверяются статически (поэтому шкалы закрепляют линтером) и сложнее отладка. Для приложения с дизайн-системой NativeWind окупается; для пары экранов хватит StyleSheet.",
              "StyleSheet — zero dependencies and full predictability, but tokens and themes have to be passed around by hand, and the style lives apart from the markup. NativeWind: Tailwind turns classes into styles at build time, and a light runtime applies them via `className`; tokens in one config, `dark:`, `ios:`, `active:` variants out of the box, faster layout that matches the design. The cost is another layer in Babel/Metro, classes in strings are harder to check statically (hence the scales are enforced by lint), and debugging is harder. For an app with a design system NativeWind pays off; for a couple of screens StyleSheet is enough."
            ),
          ],
        },
        {
          id: "rn-auth-forms",
          title: t("Экраны входа и регистрации: react-hook-form + zod, клавиатура", "Login and sign-up screens: react-hook-form + zod, keyboard"),
          kind: "learn",
          why: t(
            "Формы — самая частая часть мобилки, и UX решает: клавиатура не перекрывает поля, менеджер паролей подставляет пароль, ошибка сервера видна у нужного поля. Одна zod-схема валидирует и форму, и бэкенд, а сообщения в ней — ключи i18n.",
            "Forms are the most common part of a mobile app, and UX is everything: the keyboard doesn't cover fields, the password manager fills the password, a server error shows on the right field. One zod schema validates both the form and the backend, and its messages are i18n keys."
          ),
          tasks: [
            t(
              "Экраны Login и Register на react-hook-form с `zodResolver` (`@hookform/resolvers`) и схемами из packages/shared; сообщения схем — ключи i18n (`auth.errors.emailInvalid`), переводит компонент",
              "Login and Register screens on react-hook-form with `zodResolver` (`@hookform/resolvers`) and schemas from packages/shared; schema messages are i18n keys (`auth.errors.emailInvalid`), the component translates them"
            ),
            t(
              "Поля — презентационные компоненты UI kit, которые ничего не знают о форме; подключаются через `<Controller>`",
              "Fields are presentational UI kit components that know nothing about the form; they're wired via `<Controller>`"
            ),
            t(
              "Клавиатура: react-native-keyboard-controller (`KeyboardProvider` в корне, `KeyboardAwareScrollView` на экране формы), `returnKeyType` и переход фокуса между полями",
              "Keyboard: react-native-keyboard-controller (`KeyboardProvider` at the root, `KeyboardAwareScrollView` on the form screen), `returnKeyType` and moving focus between fields"
            ),
            t(
              "Автозаполнение: `textContentType` (iOS) и `autoComplete` (Android) для email, пароля и нового пароля",
              "Autofill: `textContentType` (iOS) and `autoComplete` (Android) for email, password and new password"
            ),
            t(
              "Ошибки сервера — по коду из ответа, не по тексту: коды в одной карте констант (`API_ERROR.emailTaken`), одна функция решает, куда вести ошибку — `setError` у поля, тост или перезапуск шага; кнопка заблокирована, пока идёт запрос",
              "Server errors by the code in the response, not the text: codes in one constants map (`API_ERROR.emailTaken`), one function decides where an error goes — `setError` on a field, a toast or restarting the step; the button is disabled while the request is in flight"
            ),
            t(
              "RNTL-тест: пустая форма → ошибки валидации (текст, не ключ); ответ 401 из MSW → ошибка у поля пароля",
              "RNTL test: empty form → validation errors (text, not keys); a 401 from MSW → an error on the password field"
            ),
          ],
          done: t(
            "Вход и регистрация работают против staging-API, а менеджер паролей iOS/Android предлагает сохранить и подставить пароль.",
            "Login and sign-up work against the staging API, and the iOS/Android password manager offers to save and fill the password."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["react-hook-form", "@hookform/resolvers", "zod", "react-native-keyboard-controller"],
          code: `const { control, handleSubmit, setError } = useForm<LoginInput>({
  resolver: zodResolver(LoginSchema), // сообщения схемы — ключи i18n
});
const onSubmit = handleSubmit(async (values) => {
  try {
    await login(values);
  } catch (e) {
    if (isApiError(e, API_ERROR.wrongPassword))
      setError("password", { message: "auth.errors.wrongPassword" });
  }
});`,
          links: [
            { label: "React Hook Form", url: "https://react-hook-form.com/" },
            { label: "React Hook Form: Controller", url: "https://react-hook-form.com/docs/usecontroller/controller" },
            { label: "React Native: TextInput", url: "https://reactnative.dev/docs/textinput" },
            { label: "React Native: KeyboardAvoidingView", url: "https://reactnative.dev/docs/keyboardavoidingview" },
            { label: "react-native-keyboard-controller", url: "https://kirillzyusko.github.io/react-native-keyboard-controller/" },
          ],
          questions: [
            q(
              "Почему react-hook-form, а не `useState` на каждое поле?",
              "Why react-hook-form instead of `useState` for every field?",
              "`useState` на поле ререндерит весь экран на каждый символ, а валидацию, touched/dirty и ошибки сервера пришлось бы писать руками. react-hook-form хранит значения в ref и ререндерит только то, что подписано на изменения; в RN поля подключаются через `Controller`, потому что у `TextInput` нет DOM-рефа для uncontrolled-режима. Плюс `zodResolver` даёт ту же схему, что и на бэкенде.",
              "`useState` per field re-renders the whole screen on every keystroke, and validation, touched/dirty and server errors would all be hand-written. react-hook-form keeps values in a ref and re-renders only what subscribes to changes; in RN fields are wired via `Controller`, because `TextInput` has no DOM ref for uncontrolled mode. Plus `zodResolver` gives you the same schema as the backend."
            ),
            q(
              "Клавиатура перекрывает кнопку «Войти» на Android, а на iOS всё ок. Почему и что делаешь?",
              "The keyboard covers the “Log in” button on Android but iOS is fine. Why, and what do you do?",
              "Платформы ведут себя по-разному: на iOS `KeyboardAvoidingView` обычно работает с `behavior=\"padding\"`, а на Android размер окна меняет система через `windowSoftInputMode` (`adjustResize`), и двойная компенсация или edge-to-edge-режим ломают расчёт. Обычно ставят `behavior` только для iOS, проверяют `adjustResize` в манифесте или берут react-native-keyboard-controller, который даёт одинаковое поведение на обеих платформах. Проверять надо на реальном Android, не только на эмуляторе.",
              "The platforms behave differently: on iOS `KeyboardAvoidingView` usually works with `behavior=\"padding\"`, while on Android the system resizes the window via `windowSoftInputMode` (`adjustResize`), and double compensation or edge-to-edge mode breaks the math. Usually you set `behavior` only for iOS, check `adjustResize` in the manifest, or use react-native-keyboard-controller for consistent behavior on both platforms. Test on a real Android device, not just the emulator."
            ),
            q(
              "zod или yup для схем форм?",
              "zod or yup for form schemas?",
              "Оба подключаются к react-hook-form через `@hookform/resolvers`, оба выводят TS-тип и позволяют хранить в сообщениях ключи i18n. yup зрелый и удобен именно для форм (условные поля через `when`), его часто встречаешь в существующих проектах. Мы берём zod, потому что схемы общие с бэкендом в packages/shared: тип через `z.infer`, тем же инструментом парсим ответы API и валидируем тела запросов в Nest. Решает один инструмент на контракт клиента и сервера; если бэкенд на другом языке и схемы нужны только формам, yup ничем не хуже.",
              "Both plug into react-hook-form via `@hookform/resolvers`, both infer a TS type and let messages hold i18n keys. yup is mature and handy specifically for forms (conditional fields via `when`), and you often meet it in existing projects. We pick zod because the schemas are shared with the backend in packages/shared: the type via `z.infer`, and the same tool parses API responses and validates request bodies in Nest. What decides it is one tool for the client–server contract; if the backend is in another language and schemas serve only forms, yup is just as good."
            ),
            q(
              "Почему ошибки сервера сравнивают по коду из карты констант, а не по тексту или строке на месте?",
              "Why compare server errors by a code from a constants map rather than by text or an inline string?",
              "Текст меняется и переводится, а код — часть контракта. Строка `'EMAIL_TAKEN'`, разбросанная по десяти экранам, — опечатка не ловится, а переименование не найти поиском. Карта `API_ERROR` даёт автодополнение, одно место правки и поиск использований, а одна функция маршрутизации (поле / тост / перезапуск) заменяет `if` в каждом экране. Тот же принцип — для любых значений, которые пишет сервер: статусы, типы, ключи флагов.",
              "Text changes and gets translated, while the code is part of the contract. An `'EMAIL_TAKEN'` string scattered over ten screens means a typo isn't caught and a rename can't be found by search. An `API_ERROR` map gives autocomplete, one place to change and find-usages, and one routing function (field / toast / restart) replaces an `if` in every screen. The same principle applies to any server-spelled value: statuses, types, flag keys."
            ),
          ],
        },
        {
          id: "rn-auth-token-storage",
          title: t("Где хранить токены: Keychain/Keystore, а не MMKV", "Where to store tokens: Keychain/Keystore, not MMKV"),
          kind: "learn",
          why: t(
            "Самый частый security-вопрос на RN-собеседовании. AsyncStorage и MMKV — обычные файлы в песочнице приложения; react-native-keychain кладёт секреты в iOS Keychain и в хранилище, зашифрованное ключом Android Keystore.",
            "The most common security question in RN interviews. AsyncStorage and MMKV are ordinary files in the app sandbox; react-native-keychain puts secrets into the iOS Keychain and storage encrypted with an Android Keystore key."
          ),
          tasks: [
            t(
              "Access держать только в памяти, refresh — в react-native-keychain с `ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY`; весь доступ к токенам — через один модуль `services/authStorage.ts`",
              "Keep access in memory only and refresh in react-native-keychain with `ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY`; all token access goes through one module, `services/authStorage.ts`"
            ),
            t(
              "Грабли iOS: Keychain переживает удаление приложения — флаг первого запуска в MMKV и очистка Keychain, если его нет",
              "iOS gotcha: the Keychain survives app deletion — a first-launch flag in MMKV and a Keychain wipe if it's missing"
            ),
            t(
              "Восстановление сессии при старте: прочитать refresh → получить access → показать приложение; splash держать до конца",
              "Session restore on startup: read refresh → get access → show the app; keep the splash until it's done"
            ),
            t(
              "Записать в docs/storage.md таблицу «что где хранится»: токены → Keychain, кэш/настройки/корзина → MMKV",
              "Write a “what lives where” table in docs/storage.md: tokens → Keychain, cache/settings/cart → MMKV"
            ),
            t(
              "Проверить: grep по логам и MMKV — ни одного токена; мок keychain в jest.setup",
              "Verify: grep the logs and MMKV — no tokens anywhere; a keychain mock in jest.setup"
            ),
          ],
          done: t(
            "После перезапуска покупатель остаётся залогинен, а в MMKV, AsyncStorage и логах нет ни одного токена.",
            "After a restart the shopper stays logged in, and there are no tokens in MMKV, AsyncStorage or logs."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["react-native-keychain", "react-native-mmkv"],
          code: `import * as Keychain from "react-native-keychain";

export async function saveRefreshToken(token: string) {
  await Keychain.setGenericPassword("refresh", token, {
    service: "auth",
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}
export async function readRefreshToken() {
  const creds = await Keychain.getGenericPassword({ service: "auth" });
  return creds ? creds.password : null;
}`,
          links: [
            { label: "react-native-keychain", url: "https://github.com/oblador/react-native-keychain" },
            { label: "React Native: security", url: "https://reactnative.dev/docs/security" },
            { label: "Android Keystore system", url: "https://developer.android.com/privacy-and-security/keystore" },
            { label: "OWASP MASVS", url: "https://mas.owasp.org/MASVS/" },
          ],
          questions: [
            q(
              "Почему токены нельзя хранить в MMKV или AsyncStorage? Где тогда?",
              "Why can't tokens be stored in MMKV or AsyncStorage? Where then?",
              "Это обычные незашифрованные файлы в песочнице: на рутованном/джейлбрейкнутом устройстве, через отладочную сборку или из бэкапа (Android `allowBackup`, бэкап iOS) их читают как текст. Хранить нужно в iOS Keychain и Android Keystore — через react-native-keychain: данные шифруются ключами, которые лежат в защищённом железе и не выходят из него. Плюс атрибут `WHEN_UNLOCKED_THIS_DEVICE_ONLY` не даёт токену уехать в бэкап на другое устройство.",
              "They're ordinary unencrypted files in the sandbox: on a rooted/jailbroken device, via a debuggable build or from a backup (Android `allowBackup`, an iOS backup) they're read as plain text. Store them in the iOS Keychain and Android Keystore via react-native-keychain: data is encrypted with keys that live in secure hardware and never leave it. And the `WHEN_UNLOCKED_THIS_DEVICE_ONLY` attribute keeps the token from migrating to another device via backup."
            ),
            q(
              "Но у MMKV есть шифрование. Почему этого мало?",
              "But MMKV supports encryption. Why isn't that enough?",
              "Шифрование MMKV требует `encryptionKey`, и вопрос просто переезжает: где хранить ключ? Захардкодить в JS — значит положить его в бандл, откуда он достаётся за минуту. Правильный ответ — хранить ключ в Keychain/Keystore, но тогда проще сразу класть туда сам токен. Зашифрованный MMKV с ключом из Keychain оправдан для большого объёма чувствительных данных (например, офлайн-кэш личных данных), а не для одного токена.",
              "MMKV encryption needs an `encryptionKey`, and the question just moves: where do you keep the key? Hard-coding it in JS puts it in the bundle, where it comes out in a minute. The right answer is to keep the key in Keychain/Keystore — but then it's simpler to put the token itself there. Encrypted MMKV with a key from the Keychain makes sense for a large volume of sensitive data (e.g. an offline cache of personal data), not for a single token."
            ),
            q(
              "AsyncStorage vs MMKV vs SQLite vs Keychain — что и когда? Где MMKV — как раз правильное место?",
              "AsyncStorage vs MMKV vs SQLite vs Keychain — what and when? Where is MMKV exactly the right place?",
              "Для всего несекретного, что нужно читать быстро и синхронно: кэш TanStack Query, настройки (тема, язык), флаги онбординга, недавние поиски, персистентная корзина гостя. MMKV работает через JSI синхронно и заметно быстрее AsyncStorage, поэтому подходит для чтения при старте без мигания UI. SQLite — когда данных много и нужны запросы, индексы и связи (история чата, офлайн-каталог); AsyncStorage — простой асинхронный вариант для мелочей, заметно медленнее MMKV. Правило: если утечка значения не даёт доступ к аккаунту или деньгам — MMKV; если даёт — Keychain.",
              "For everything non-secret that needs fast synchronous reads: the TanStack Query cache, settings (theme, language), onboarding flags, recent searches, a guest's persisted cart. MMKV works synchronously via JSI and is much faster than AsyncStorage, so it suits reads at startup without UI flicker. SQLite is for lots of data that needs queries, indexes and relations (chat history, an offline catalog); AsyncStorage is a simple async option for small things, noticeably slower than MMKV. The rule: if leaking the value doesn't give access to the account or money — MMKV; if it does — Keychain."
            ),
            q(
              "Что меняется на джейлбрейкнутом или рутованном устройстве?",
              "What changes on a jailbroken or rooted device?",
              "Гарантии песочницы пропадают: другие процессы читают файлы приложения, а Frida перехватывает функции — можно обойти проверку биометрии, pinning и вытащить токен из памяти. Keychain/Keystore всё ещё усложняют извлечение, но не делают его невозможным. Поэтому защита строится на сервере: короткий access, ротация и отзыв refresh, лимиты, а для критичных операций — серверные сигналы целостности (Play Integrity, App Attest), а не только клиентский детект root/jailbreak, который обходится.",
              "Sandbox guarantees are gone: other processes can read the app's files, and Frida hooks functions — you can bypass the biometric check and pinning and pull the token from memory. Keychain/Keystore still make extraction harder but not impossible. So protection is built on the server: a short-lived access token, refresh rotation and revocation, rate limits, and for critical operations server-side integrity signals (Play Integrity, App Attest) rather than client-side root/jailbreak detection alone, which gets bypassed."
            ),
          ],
        },
        {
          id: "rn-auth-refresh",
          title: t("API-клиент на axios: интерсептор 401 и single-flight refresh", "An axios API client: the 401 interceptor and single-flight refresh"),
          kind: "learn",
          why: t(
            "Когда access истекает, экран каталога шлёт пять запросов разом — и все получают 401. Без single-flight они пять раз дёрнут refresh, а ротация на сервере сама разлогинит покупателя.",
            "When access expires, the catalog screen fires five requests at once — and all get 401. Without single-flight they'll hit refresh five times, and server-side rotation will log the shopper out by itself."
          ),
          tasks: [
            t(
              "`services/api/client.ts`: один экземпляр axios (`baseURL` из конфига, `timeout`), request-интерсептор подставляет access из памяти; единый тип ошибки с кодом сервера",
              "`services/api/client.ts`: one axios instance (`baseURL` from config, `timeout`), a request interceptor adds the in-memory access token; one error type carrying the server's code"
            ),
            t(
              "Слои: `services/api/endpoints/<domain>.ts` — функции запросов, которые парсят ответ zod-схемой из shared; `services/api/hooks/<domain>.ts` — Query-хуки поверх них; ESLint запрещает axios и fetch в экранах и компонентах",
              "Layers: `services/api/endpoints/<domain>.ts` — request functions that parse the response with a zod schema from shared; `services/api/hooks/<domain>.ts` — Query hooks on top of them; ESLint bans axios and fetch in screens and components"
            ),
            t(
              "Response-интерсептор: 401 → общий промис обновления (single-flight) → один повтор запроса (флаг `_retry` в конфиге запроса)",
              "Response interceptor: 401 → a shared refresh promise (single-flight) → one retry of the request (a `_retry` flag on the request config)"
            ),
            t(
              "Если refresh упал — чистый logout и переход на экран входа, без бесконечного цикла повторов",
              "If refresh fails — a clean logout and navigation to login, with no infinite retry loop"
            ),
            t(
              "Тест с MSW: 5 параллельных запросов с истёкшим access → ровно один вызов `/auth/refresh`",
              "MSW test: 5 parallel requests with an expired access token → exactly one `/auth/refresh` call"
            ),
          ],
          done: t(
            "Тест single-flight зелёный, после 15 минут простоя каталог грузится без разлогина, а `import axios` в экране краснит линт.",
            "The single-flight test is green, after 15 idle minutes the catalog loads without a logout, and `import axios` in a screen fails lint."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["axios", "Jest", "MSW"],
          code: `let refreshing: Promise<string> | null = null;

api.interceptors.response.use(undefined, async (error) => {
  const config = error.config;
  if (error.response?.status !== 401 || config._retry) throw error;
  config._retry = true; // ровно один повтор
  refreshing ??= refreshTokens().finally(() => (refreshing = null));
  config.headers.Authorization = \`Bearer \${await refreshing}\`;
  return api(config);
});`,
          links: [
            { label: "axios: interceptors", url: "https://axios-http.com/docs/interceptors" },
            { label: "axios: request config", url: "https://axios-http.com/docs/req_config" },
            { label: "RFC 9700: OAuth 2.0 Security BCP", url: "https://datatracker.ietf.org/doc/html/rfc9700" },
          ],
          questions: [
            q(
              "Как устроишь сетевой слой: таймауты, ретраи, отмена, refresh?",
              "How do you design the network layer: timeouts, retries, cancellation, refresh?",
              "Один API-клиент, через который идут все запросы: базовый URL из конфига, заголовки, таймаут (у axios — `timeout` экземпляра; у `fetch` его нет по умолчанию — `AbortSignal` с таймером), разбор ответа схемой и единый тип ошибки. Ретраи — только для идемпотентных запросов и сетевых/5xx ошибок, с backoff + jitter; отмена через `signal` при уходе с экрана. Refresh — интерсептор 401 с single-flight. Кэш и ретраи запросов данных отдаём TanStack Query, клиент остаётся тонким.",
              "One API client that every request goes through: base URL from config, headers, a timeout (axios has an instance `timeout`; `fetch` has none by default — an `AbortSignal` with a timer), schema parsing of responses and one error type. Retries only for idempotent requests and network/5xx errors, with backoff + jitter; cancellation via `signal` when leaving a screen. Refresh is a 401 interceptor with single-flight. Data caching and query retries go to TanStack Query, so the client stays thin."
            ),
            q(
              "Пять запросов одновременно получили 401. Что происходит и как это правильно обработать?",
              "Five requests got a 401 at the same time. What happens and how do you handle it properly?",
              "Наивный интерсептор запустит пять refresh параллельно: при ротации первый получит новую пару, а остальные предъявят уже использованный токен — сервер решит, что это кража, и отзовёт семью. Решение — single-flight: первый 401 создаёт промис обновления, остальные ждут тот же промис, затем каждый повторяет свой запрос один раз. Повтор — ровно один, иначе при мёртвом refresh получится бесконечный цикл.",
              "A naive interceptor fires five refreshes in parallel: with rotation the first gets a new pair, and the rest present an already-used token — the server treats it as theft and revokes the family. The fix is single-flight: the first 401 creates a refresh promise, the others await the same promise, then each retries its request once. Exactly one retry, otherwise a dead refresh token causes an infinite loop."
            ),
            q(
              "Почему access-токен держим в памяти, а не тоже в Keychain?",
              "Why keep the access token in memory instead of also in the Keychain?",
              "Access нужен на каждый запрос, а чтение из Keychain асинхронное и не бесплатное. Он живёт минуты, поэтому после перезапуска его дешевле получить заново по refresh, чем хранить. Память процесса исчезает при убийстве приложения — меньше поверхность утечки. Ловушка — класть access в глобальный стор с persist: он тут же окажется в MMKV на диске.",
              "Access is needed for every request, and reading from the Keychain is async and not free. It lives for minutes, so after a restart it's cheaper to get a new one via refresh than to store it. Process memory disappears when the app is killed — a smaller leak surface. The trap is putting access into a global store with persist: it immediately ends up in MMKV on disk."
            ),
            q(
              "fetch или axios в React Native?",
              "fetch or axios in React Native?",
              "fetch встроен и без зависимостей, но таймаута по умолчанию нет, на 4xx/5xx он не бросает ошибку, интерсепторов нет — всё это пишется своей обёрткой. axios даёт интерсепторы (auth, refresh, логирование), `timeout`, ошибку на не-2xx, отмену через `signal` и единый формат ошибки; цена — ещё одна зависимость в бандле. С TanStack Query разница меньше: кэш и ретраи у Query. Главное не библиотека, а правило: все запросы идут через один клиент, а UI его напрямую не трогает.",
              "fetch is built in with no dependencies, but there's no default timeout, it doesn't throw on 4xx/5xx and has no interceptors — you write all that in your own wrapper. axios gives interceptors (auth, refresh, logging), `timeout`, an error on non-2xx, cancellation via `signal` and a uniform error shape; the cost is one more dependency in the bundle. With TanStack Query the difference shrinks: caching and retries belong to Query. What matters isn't the library but the rule: every request goes through one client, and the UI never touches it directly."
            ),
          ],
        },
        {
          id: "rn-auth-gated-nav",
          title: t("Навигация по auth и «выйти везде»", "Auth-gated navigation and “log out everywhere”"),
          kind: "learn",
          why: t(
            "В React Navigation auth-flow строится условным рендером экранов, а не `navigate` — тогда «назад» не вернёт на защищённый экран. Каталог можно смотреть гостем, а оформление требует входа.",
            "In React Navigation the auth flow is built by conditionally rendering screens, not `navigate` — so “back” can't return to a protected screen. Guests can browse the catalog, but checkout requires login."
          ),
          tasks: [
            t(
              "Корневой навигатор рендерит экраны по состоянию сессии (`restoring` / `guest` / `signedIn`); splash, пока сессия восстанавливается; экран, которому нужна сессия, не монтируется и ничего не запрашивает до её подтверждения — даже если открыт по deep link",
              "The root navigator renders screens by session state (`restoring` / `guest` / `signedIn`); the splash while the session is restored; a screen that needs a session doesn't mount or fetch anything until it's confirmed — even when opened by a deep link"
            ),
            t(
              "Гость: каталог и карточка доступны, «Оформить» открывает вход модалкой и возвращает обратно после успеха",
              "Guest: catalog and product page are available, “Checkout” opens login as a modal and returns after success"
            ),
            t(
              "Logout: отозвать refresh на сервере, очистить Keychain, `queryClient.clear()`, сбросить сторы (корзину — по решению продукта)",
              "Logout: revoke refresh on the server, clear the Keychain, `queryClient.clear()`, reset stores (the cart — per product decision)"
            ),
            t(
              "«Выйти везде» в профиле вызывает `/auth/logout-all`; второй телефон разлогинивается на следующем refresh",
              "“Log out everywhere” in the profile calls `/auth/logout-all`; the second phone is logged out on its next refresh"
            ),
          ],
          done: t(
            "После выхода «назад» не открывает защищённые экраны, а «выйти везде» на одном телефоне разлогинивает второй.",
            "After logout “back” doesn't open protected screens, and “log out everywhere” on one phone logs out the other."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["React Navigation", "TanStack Query"],
          links: [{ label: "React Navigation: authentication flows", url: "https://reactnavigation.org/docs/auth-flow" }],
          questions: [
            q(
              "Почему после логина не делают `navigation.navigate(\"Home\")`?",
              "Why not just call `navigation.navigate(\"Home\")` after login?",
              "Тогда экран логина остаётся в истории, и «назад» (или жест на Android) вернёт на него, а после выхода — наоборот, на защищённые экраны. При условном рендере навигатор меняет набор экранов целиком: недоступные экраны просто не существуют, история сбрасывается сама, а React Navigation корректно анимирует переход. Ловушка — флаг сессии в нескольких местах; источник правды должен быть один.",
              "Then the login screen stays in history, and “back” (or the Android gesture) returns to it — and after logout, back to protected screens. With conditional rendering the navigator swaps the whole set of screens: unavailable screens simply don't exist, history resets itself, and React Navigation animates the change correctly. The trap is keeping the session flag in several places; there must be one source of truth."
            ),
            q(
              "Что именно должен очистить logout в мобильном приложении?",
              "What exactly must logout clear in a mobile app?",
              "Серверную сессию (отозвать refresh — иначе украденная копия продолжит жить), Keychain, access в памяти, кэш TanStack Query (там чужие заказы и профиль), персистентные сторы с данными пользователя, FCM-токен на сервере, чтобы пуши не шли на разлогиненный телефон. Забытый кэш Query — классическая утечка: следующий пользователь на том же телефоне на секунду видит чужой профиль.",
              "The server session (revoke refresh — otherwise a stolen copy keeps working), the Keychain, the in-memory access token, the TanStack Query cache (it holds orders and the profile), persisted stores with user data, and the FCM token on the server so pushes stop reaching a logged-out phone. A forgotten Query cache is a classic leak: the next user on the same phone briefly sees someone else's profile."
            ),
          ],
        },
        {
          id: "rn-feature-flags",
          title: t("Feature flags: незаконченное — в main, но за флагом", "Feature flags: unfinished work in main, behind a flag"),
          kind: "learn",
          why: t(
            "Соцлогин займёт несколько вечеров, а долгая ветка вдвоём — гарантированные конфликты. Флаг позволяет мержить фичу кусочками в main и выпускать сборки, пока пользователь её не видит; тот же механизм потом станет kill switch.",
            "Social login will take several evenings, and a long-lived branch with two people guarantees conflicts. A flag lets you merge the feature into main piece by piece and ship builds while users don't see it; the same mechanism later becomes a kill switch."
          ),
          tasks: [
            t(
              "Источник флагов: `GET /flags` своего API (vibe) или Firebase Remote Config — выбор в ADR; ответ кэшируется в MMKV, дефолты — в коде",
              "The flag source: your API's `GET /flags` (vibe) or Firebase Remote Config — the choice goes into an ADR; the response is cached in MMKV, defaults live in code"
            ),
            t(
              "Все флаги — в одной типизированной карте, имена утвердительные (`isSocialLoginEnabled`), чтение только через `useFeatureFlag`; отсутствующий флаг = выключен",
              "All flags live in one typed map with affirmative names (`isSocialLoginEnabled`), read only via `useFeatureFlag`; a missing flag = off"
            ),
            t(
              "Маршрут за флагом не регистрируется (обёртка `FlagGatedRoute`), deep link на него ведёт на главный экран; кнопки фичи скрыты",
              "A flagged route isn't registered (a `FlagGatedRoute` wrapper), a deep link to it lands on the home screen; the feature's buttons are hidden"
            ),
            t(
              "Флаг заводится на всех окружениях до того, как его прочитает сборка; dev-меню в debug-сборках переопределяет флаги локально",
              "A flag is created in every environment before any build reads it; a dev menu in debug builds overrides flags locally"
            ),
            t(
              "У флага есть владелец и срок: после полной раскатки — удалить флаг и мёртвую ветку кода",
              "Each flag has an owner and an expiry: after a full rollout, delete the flag and the dead code path"
            ),
          ],
          done: t(
            "Sign in with Apple мержится в main частями, выключен на prod и включён на staging, а переключение флага не требует сборки.",
            "Sign in with Apple is merged into main in parts, off in prod and on in staging, and flipping the flag needs no build."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["TanStack Query", "react-native-mmkv", "Firebase Remote Config"],
          code: `export const FEATURE_FLAG = {
  socialLogin: "isSocialLoginEnabled",
  aiAssistant: "isAiAssistantEnabled",
} as const;
type FlagName = (typeof FEATURE_FLAG)[keyof typeof FEATURE_FLAG];

export function useFeatureFlag(name: FlagName): boolean {
  const { data } = useQuery({ queryKey: ["flags"], queryFn: fetchFlags, staleTime: 5 * 60_000 });
  return data?.[name] ?? false; // нет флага = выключено
}`,
          links: [
            { label: "Feature Toggles (martinfowler.com)", url: "https://martinfowler.com/articles/feature-toggles.html" },
            { label: "RNFirebase: Remote Config", url: "https://rnfirebase.io/remote-config/usage" },
          ],
          questions: [
            q(
              "Зачем прятать незаконченную фичу за флагом, а не держать её в долгой ветке?",
              "Why hide an unfinished feature behind a flag instead of keeping it in a long-lived branch?",
              "Долгая ветка расходится с main: конфликты, большой рискованный мерж и ревью на тысячи строк. С флагом фича идёт в main маленькими PR (trunk-based), проходит CI и попадает в каждую сборку, но выключена; включаем сначала на staging, потом части пользователей. Цена — ветвление в коде и долг: флаг надо удалить после раскатки, иначе комбинаций становится больше, чем тестов.",
              "A long-lived branch drifts from main: conflicts, a big risky merge and a review of thousands of lines. With a flag the feature goes into main in small PRs (trunk-based), passes CI and ships in every build, but stays off; you turn it on in staging first, then for part of the users. The cost is branching in code and debt: the flag must be deleted after rollout, otherwise there are more combinations than tests."
            ),
            q(
              "Почему отсутствующий флаг должен читаться как «выключено»?",
              "Why must a missing flag read as “off”?",
              "Флаг может не прийти: офлайн на первом запуске, сбой сервиса флагов, флаг забыли завести на prod. Безопасный дефолт — старое поведение: недоделанная фича не всплывёт у пользователей из-за опечатки в имени. Поэтому флаг заводят на всех окружениях до выпуска сборки, которая его читает, и называют утвердительно (`is…Enabled`), чтобы `false` всегда значил «фичи нет».",
              "A flag may not arrive: offline on first launch, the flag service is down, someone forgot to create it in prod. The safe default is the old behavior: an unfinished feature won't surface for users because of a typo in its name. That's why a flag is created in every environment before the build that reads it ships, and named affirmatively (`is…Enabled`) so `false` always means “no feature”."
            ),
            q(
              "Чем release toggle отличается от kill switch и других флагов?",
              "How does a release toggle differ from a kill switch and other flags?",
              "Release toggle временный: прячет незаконченное и живёт недели, потом удаляется. Ops-флаг / kill switch долгоживущий: выключает тяжёлую или рискованную фичу при проблемах (AI-помощник при росте счёта, новое оформление при всплеске крашей). Ещё бывают флаги экспериментов (A/B) и доступа (фича для части пользователей). Разный срок жизни — разные правила: release-флаги удаляют, kill switch держат и тестируют в обоих положениях.",
              "A release toggle is temporary: it hides unfinished work, lives for weeks, then gets deleted. An ops flag / kill switch is long-lived: it switches off a heavy or risky feature when there's trouble (the AI assistant when the bill grows, the new checkout on a crash spike). There are also experiment flags (A/B) and permission flags (a feature for some users). Different lifetimes mean different rules: release flags get deleted, kill switches are kept and tested in both positions."
            ),
          ],
        },
        {
          id: "rn-auth-biometrics-social",
          title: t("Биометрия и Sign in with Apple / Google", "Biometrics and Sign in with Apple / Google"),
          kind: "learn",
          why: t(
            "Биометрия ускоряет повторный вход, а соцлогин снижает трение при регистрации. Если в приложении есть Google-вход, Apple почти всегда требует и Sign in with Apple.",
            "Biometrics speed up repeat login, and social login reduces sign-up friction. If the app offers Google sign-in, Apple almost always requires Sign in with Apple too."
          ),
          tasks: [
            t(
              "Биометрия: refresh в Keychain с `accessControl` BIOMETRY_CURRENT_SET — читается только после Face ID / отпечатка; `NSFaceIDUsageDescription`",
              "Biometrics: refresh in the Keychain with `accessControl` BIOMETRY_CURRENT_SET — readable only after Face ID / fingerprint; `NSFaceIDUsageDescription`"
            ),
            t(
              "Sign in with Apple: capability в Xcode + `@invertase/react-native-apple-authentication`; кнопки соцлогина — за флагом `isSocialLoginEnabled`, пока всё не готово",
              "Sign in with Apple: the Xcode capability + `@invertase/react-native-apple-authentication`; the social login buttons stay behind the `isSocialLoginEnabled` flag until everything is ready"
            ),
            t(
              "Google: `@react-native-google-signin/google-signin`, OAuth-клиенты и SHA-1 для каждого флейвора и ключа подписи",
              "Google: `@react-native-google-signin/google-signin`, OAuth clients and SHA-1 for every flavor and signing key"
            ),
            t(
              "Бэкенд (vibe): проверять ID token по JWKS провайдера (aud, iss, exp) и выдавать свою пару токенов",
              "Backend (vibe): verify the ID token against the provider's JWKS (aud, iss, exp) and issue your own token pair"
            ),
          ],
          done: t(
            "Вход через Apple и Google работает в staging на реальных устройствах, а включённая биометрия спрашивает Face ID / отпечаток перед восстановлением сессии.",
            "Apple and Google sign-in work in staging on real devices, and enabled biometrics ask for Face ID / fingerprint before restoring the session."
          ),
          estimate: t("3 вечера", "3 evenings"),
          tools: ["react-native-keychain", "Sign in with Apple", "Google Sign-In"],
          links: [
            { label: "react-native-keychain", url: "https://github.com/oblador/react-native-keychain" },
            { label: "Sign in with Apple", url: "https://developer.apple.com/sign-in-with-apple/" },
            { label: "react-native-apple-authentication", url: "https://github.com/invertase/react-native-apple-authentication" },
            { label: "react-native google-signin", url: "https://github.com/react-native-google-signin/google-signin" },
          ],
          questions: [
            q(
              "Биометрия в приложении — это проверка `isAuthenticated: true` после Face ID? Что не так?",
              "Is biometrics in an app just setting `isAuthenticated: true` after Face ID? What's wrong with that?",
              "Булев флаг в JS обходится одним хуком Frida на джейлбрейкнутом устройстве — проверка ничего не защищает. Правильно привязать биометрию к ключу: refresh лежит в Keychain с access control `BIOMETRY_CURRENT_SET`, и ОС отдаёт его только после успешной биометрии. Ещё строже — ключ в Secure Enclave/Keystore подписывает challenge от сервера. `CURRENT_SET` инвалидирует доступ, если добавили новый отпечаток.",
              "A boolean flag in JS is bypassed by one Frida hook on a jailbroken device — the check protects nothing. The right way is to bind biometrics to a key: the refresh token sits in the Keychain with the `BIOMETRY_CURRENT_SET` access control, and the OS releases it only after successful biometrics. Stricter still — a key in the Secure Enclave/Keystore signs a server challenge. `CURRENT_SET` invalidates access if a new fingerprint is enrolled."
            ),
            q(
              "Почему ID token от Google/Apple нельзя просто принять на бэкенде как есть?",
              "Why can't the backend just accept the Google/Apple ID token as is?",
              "Клиент может прислать что угодно: подделанный JWT, токен от другого приложения или просроченный. Сервер проверяет подпись по JWKS провайдера, `iss`, `aud` (это наш client id, а не чужого приложения) и `exp`, и только потом выдаёт свою пару токенов. Ловушка — проверить подпись, но не `aud`: тогда подойдёт валидный токен, выданный любому другому приложению.",
              "The client can send anything: a forged JWT, a token for another app or an expired one. The server verifies the signature against the provider's JWKS, `iss`, `aud` (our client id, not some other app's) and `exp`, and only then issues its own token pair. The trap is checking the signature but not `aud`: then a valid token issued to any other app is accepted."
            ),
          ],
        },
      ],
    },
    /* ---------------- 4. Каталог товаров ---------------- */

    /* ---------------- 4. Каталог товаров ---------------- */
    {
      id: "rn-s4-catalog",
      title: t("Каталог товаров", "Product catalog"),
      emoji: "🛍️",
      goal: t(
        "Бесконечная лента из тысяч товаров с картинками скроллится плавно на среднем Android, с pull-to-refresh, скелетоном и экраном ошибки.",
        "An infinite feed of thousands of products with images scrolls smoothly on a mid-range Android, with pull-to-refresh, a skeleton and an error screen."
      ),
      steps: [
        {
          id: "rn-api-products",
          title: t("API каталога: курсорная пагинация и картинки нужного размера", "Catalog API: cursor pagination and correctly sized images"),
          kind: "vibe",
          why: t(
            "Список начинается на сервере: пагинация, стабильная сортировка и превью картинок нужного размера решают половину проблем производительности ещё до FlatList.",
            "A list starts on the server: pagination, stable sorting and correctly sized image previews solve half of the performance problems before FlatList even starts."
          ),
          tasks: [
            t(
              "Prisma-модель Product + seed на 5000 товаров с картинками",
              "A Prisma Product model + a seed of 5,000 products with images"
            ),
            t(
              "`GET /products?cursor=&limit=20`: курсор по `(createdAt, id)`, ответ `{ items, nextCursor }`, схема в packages/shared",
              "`GET /products?cursor=&limit=20`: a cursor on `(createdAt, id)`, response `{ items, nextCursor }`, schema in packages/shared"
            ),
            t(
              "Картинки: отдавать превью (например 200 и 800 px по ширине) через CDN/ресайзер, а не оригиналы",
              "Images: serve previews (e.g. 200 and 800 px wide) via a CDN/resizer, not the originals"
            ),
            t(
              "Индекс в Postgres под сортировку курсора; проверить `EXPLAIN` на 5000 строк",
              "A Postgres index for the cursor sort; check `EXPLAIN` on 5,000 rows"
            ),
          ],
          done: t(
            "Лента отдаётся страницами по 20 с `nextCursor`, а превью весят килобайты, а не мегабайты.",
            "The feed is served in pages of 20 with `nextCursor`, and previews weigh kilobytes, not megabytes."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["NestJS", "Prisma", "Claude Code"],
          links: [{ label: "Prisma: pagination", url: "https://www.prisma.io/docs/orm/prisma-client/queries/pagination" }],
          questions: [
            q(
              "Курсорная или offset-пагинация для ленты товаров?",
              "Cursor or offset pagination for a product feed?",
              "Offset (`skip=40`) прост и позволяет прыгнуть на страницу N, но если между запросами добавили товар, элементы сдвигаются — дубли и пропуски, а большой `OFFSET` в базе медленный. Курсор («дай 20 после `(createdAt, id)` = X») стабилен при вставках и быстр по индексу, но на произвольную страницу не прыгнешь. Для бесконечной ленты в мобилке — курсор; offset — для админки с номерами страниц.",
              "Offset (`skip=40`) is simple and lets you jump to page N, but if a product is added between requests items shift — duplicates and gaps — and a large `OFFSET` is slow in the database. A cursor (“give me 20 after `(createdAt, id)` = X”) is stable under inserts and fast on an index, but you can't jump to an arbitrary page. For an infinite mobile feed — cursor; offset — for an admin panel with page numbers."
            ),
          ],
        },
        {
          id: "rn-catalog-query",
          title: t("TanStack Query: бесконечная лента, refresh, состояния", "TanStack Query: infinite feed, refresh, states"),
          kind: "learn",
          why: t(
            "Кэш, ретраи, дедупликация и состояния загрузки уже решены — не нужно писать их в Redux руками. В RN онлайн-статус и фокус приложения подключаются явно.",
            "Caching, retries, deduplication and loading states are already solved — no need to hand-write them in Redux. In RN, online status and app focus are wired up explicitly."
          ),
          tasks: [
            t(
              "Один QueryClient в `services/api` (другой создать не даст ESLint), провайдер — в `providers/`; `onlineManager` через `@react-native-community/netinfo` и `focusManager` через `AppState`",
              "One QueryClient in `services/api` (ESLint won't let you create another), its provider in `providers/`; `onlineManager` via `@react-native-community/netinfo` and `focusManager` via `AppState`"
            ),
            t(
              "`useProducts` в `services/api/hooks/products.ts` на `useInfiniteQuery` (`initialPageParam`, `getNextPageParam: (last) => last.nextCursor`); ключи — из фабрики (`productKeys.list(filters)`, `productKeys.detail(id)`), а не строками по месту",
              "`useProducts` in `services/api/hooks/products.ts` with `useInfiniteQuery` (`initialPageParam`, `getNextPageParam: (last) => last.nextCursor`); keys come from a factory (`productKeys.list(filters)`, `productKeys.detail(id)`), not inline strings"
            ),
            t(
              "`onEndReached` → `fetchNextPage` (только если `hasNextPage && !isFetchingNextPage`); pull-to-refresh через `refetch`",
              "`onEndReached` → `fetchNextPage` (only if `hasNextPage && !isFetchingNextPage`); pull-to-refresh via `refetch`"
            ),
            t(
              "Скелетон на первой загрузке, футер-спиннер на догрузке, экран ошибки с «Повторить», пустое состояние",
              "A skeleton on first load, a footer spinner while paging, an error screen with “Retry”, an empty state"
            ),
            t(
              "Корневой error boundary + RNTL-тест ленты в трёх состояниях по шаблону из этапа качества",
              "A root error boundary + an RNTL test of the feed in three states using the template from the quality stage"
            ),
          ],
          done: t(
            "Лента догружается при скролле без дублей, возврат в приложение обновляет данные, а без сети показывается понятный экран.",
            "The feed pages in on scroll without duplicates, returning to the app refreshes data, and without network a clear screen is shown."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["TanStack Query", "NetInfo"],
          code: `export const useProducts = () =>
  useInfiniteQuery({
    queryKey: productKeys.list(),
    queryFn: ({ pageParam, signal }) => getProducts({ cursor: pageParam, signal }),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => last.nextCursor,
    staleTime: 60_000,
  });`,
          links: [
            { label: "TanStack Query: React Native", url: "https://tanstack.com/query/latest/docs/framework/react/react-native" },
            { label: "TanStack Query: infinite queries", url: "https://tanstack.com/query/latest/docs/framework/react/guides/infinite-queries" },
            { label: "NetInfo", url: "https://github.com/react-native-netinfo/react-native-netinfo" },
            {
              label: "React: error boundaries",
              url: "https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary",
            },
          ],
          questions: [
            q(
              "Чем `staleTime` отличается от `gcTime` в TanStack Query?",
              "How does `staleTime` differ from `gcTime` in TanStack Query?",
              "`staleTime` — сколько данные считаются свежими: пока не протухли, повторный маунт или фокус не вызывает refetch. `gcTime` — сколько неиспользуемый кэш (нет подписчиков) живёт в памяти, прежде чем его выкинут. По умолчанию `staleTime` = 0, поэтому без настройки каждый фокус приложения перезапрашивает всё; для каталога разумна минута. Ловушка — путать их и ставить большой `gcTime`, ожидая меньше запросов.",
              "`staleTime` is how long data counts as fresh: until it's stale, a remount or focus doesn't trigger a refetch. `gcTime` is how long unused cache (no subscribers) stays in memory before it's dropped. The default `staleTime` is 0, so without tuning every app focus refetches everything; a minute is reasonable for a catalog. The trap is mixing them up and raising `gcTime` expecting fewer requests."
            ),
            q(
              "Что error boundary НЕ ловит?",
              "What does an error boundary NOT catch?",
              "Только ошибки рендера, lifecycle и конструкторов потомков. Не ловит ошибки в обработчиках событий, в асинхронном коде (`setTimeout`, промисы, запросы), в самом boundary и нативные краши. Ошибки запросов обрабатываем через состояние Query (или `throwOnError`, чтобы пробросить их в boundary), нативные краши видит только Sentry.",
              "Only errors during rendering, in lifecycles and in constructors of descendants. It doesn't catch errors in event handlers, async code (`setTimeout`, promises, requests), the boundary itself, or native crashes. Request errors are handled via Query state (or `throwOnError` to rethrow them into a boundary), and native crashes are seen only by Sentry."
            ),
          ],
        },
        {
          id: "rn-catalog-flatlist",
          title: t("Лента на FlatList: виртуализация и мемоизация", "The feed on FlatList: virtualization and memoization"),
          kind: "learn",
          why: t(
            "Сначала строим ленту на FlatList и учимся его настраивать — это база, о которой спрашивают на каждом собесе, и точка отсчёта для замера FlashList.",
            "First we build the feed on FlatList and learn to tune it — it's the basics asked in every interview and the baseline for measuring FlashList."
          ),
          tasks: [
            t(
              "`ProductCard` в `React.memo`, `renderItem` через `useCallback`, стабильный `keyExtractor` по `id`",
              "`ProductCard` in `React.memo`, `renderItem` via `useCallback`, a stable `keyExtractor` on `id`"
            ),
            t(
              "Без инлайн-объектов и стрелок в пропсах карточки: стили в `StyleSheet.create`, обработчик принимает `id`",
              "No inline objects or arrows in card props: styles in `StyleSheet.create`, the handler takes an `id`"
            ),
            t(
              "Сетка в 2 колонки (`numColumns`), фиксированная высота карточки → `getItemLayout`",
              "A 2-column grid (`numColumns`), a fixed card height → `getItemLayout`"
            ),
            t(
              "Поиграть с `windowSize`, `initialNumToRender`, `maxToRenderPerBatch` и записать, что меняется",
              "Experiment with `windowSize`, `initialNumToRender`, `maxToRenderPerBatch` and note what changes"
            ),
            t(
              "Замерить на Release на реальном Android: Perf Monitor (JS и UI FPS) при быстром скролле — это baseline",
              "Measure on Release on a real Android: Perf Monitor (JS and UI FPS) during fast scrolling — that's the baseline"
            ),
          ],
          done: t(
            "Цифры FPS ленты на FlatList записаны в PR, а профайлер показывает, что при скролле не ререндерятся уже видимые карточки.",
            "The FlatList feed's FPS numbers are recorded in the PR, and the profiler shows already-visible cards don't re-render on scroll."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["FlatList", "Perf Monitor", "React Native DevTools"],
          code: `const renderItem = useCallback(
  ({ item }: { item: Product }) => <ProductCard product={item} onPress={openProduct} />,
  [openProduct],
);
const getItemLayout = (_: unknown, index: number) => ({
  length: CARD_HEIGHT, offset: CARD_HEIGHT * Math.floor(index / 2), index,
});`,
          links: [
            { label: "React Native: FlatList", url: "https://reactnative.dev/docs/flatlist" },
            { label: "React Native: optimizing FlatList", url: "https://reactnative.dev/docs/optimizing-flatlist-configuration" },
            { label: "React: memo", url: "https://react.dev/reference/react/memo" },
          ],
          questions: [
            q(
              "ScrollView + `map` против FlatList — в чём разница?",
              "ScrollView + `map` vs FlatList — what's the difference?",
              "ScrollView рендерит все дочерние элементы сразу: 5000 товаров = 5000 смонтированных view, долгий первый рендер и много памяти. FlatList виртуализирует: рендерит только окно вокруг видимой области (`windowSize`, по умолчанию 21 экран) и размонтирует то, что далеко. ScrollView + map нормален для 10–30 элементов фиксированного контента; ловушка — `ScrollView` с `FlatList` внутри той же оси, который ломает виртуализацию.",
              "ScrollView renders all children at once: 5,000 products = 5,000 mounted views, a slow first render and lots of memory. FlatList virtualizes: it renders only a window around the visible area (`windowSize`, 21 screens by default) and unmounts what's far away. ScrollView + map is fine for 10–30 items of fixed content; the trap is a `FlatList` nested inside a `ScrollView` on the same axis, which breaks virtualization."
            ),
            q(
              "Карточка в `React.memo`, но всё равно ререндерится при каждом обновлении списка. Почему?",
              "The card is wrapped in `React.memo` but still re-renders on every list update. Why?",
              "`memo` сравнивает пропсы поверхностно, а `style={{ margin: 8 }}` и `onPress={() => open(item.id)}` — новые объекты и функции на каждый рендер родителя, поэтому сравнение всегда «изменилось». Лечится стилями в `StyleSheet.create` или вынесенной константой, `useCallback` для обработчика и передачей `id` вместо замыкания. И наоборот: `memo` без стабильных пропсов — чистый оверхед.",
              "`memo` compares props shallowly, and `style={{ margin: 8 }}` and `onPress={() => open(item.id)}` are new objects and functions on every parent render, so the comparison always says “changed”. The fix: styles in `StyleSheet.create` or a hoisted constant, `useCallback` for the handler and passing the `id` instead of a closure. Conversely, `memo` without stable props is pure overhead."
            ),
            q(
              "Зачем `getItemLayout` и `keyExtractor`?",
              "Why `getItemLayout` and `keyExtractor`?",
              "`keyExtractor` даёт стабильный ключ по `id`: без него ключ — индекс, и при вставке в начало React перепутает элементы и их состояние. `getItemLayout` для элементов известной высоты позволяет не измерять каждый элемент асинхронно: скролл и `scrollToIndex` работают сразу, меньше пустых областей при быстром скролле. Ловушка — врать о высоте: позиции поедут.",
              "`keyExtractor` gives a stable key from `id`: without it the key is the index, and inserting at the top makes React mix up items and their state. `getItemLayout` for fixed-height items skips async measurement of every item: scrolling and `scrollToIndex` work immediately, with fewer blank areas during fast scrolls. The trap is lying about the height: positions drift."
            ),
            q(
              "`cartTotal` лежит в глобальном Context рядом с `user` и `theme`. Что с этим не так?",
              "`cartTotal` lives in a global Context next to `user` and `theme`. What's wrong with that?",
              "Любое изменение значения провайдера ререндерит всех потребителей контекста, даже тех, кто читает только `theme`, — а `value={{ ... }}` к тому же новый объект на каждый рендер. Если `cartTotal` меняется часто, ререндерится вся лента. Решение — разделить контексты по частоте изменений, мемоизировать `value`, а часто меняющееся состояние держать в сторе с селекторами (Zustand), где компонент подписан только на свой кусок.",
              "Any change to the provider value re-renders every consumer of the context, even those reading only `theme` — and `value={{ ... }}` is a new object on every render anyway. If `cartTotal` changes often, the whole feed re-renders. The fix is splitting contexts by change frequency, memoizing `value`, and keeping frequently changing state in a store with selectors (Zustand), where a component subscribes only to its slice."
            ),
          ],
        },
        {
          id: "rn-catalog-flashlist",
          title: t("Переезд на FlashList: recycling и замер до/после", "Moving to FlashList: recycling and a before/after measurement"),
          kind: "learn",
          why: t(
            "FlashList переиспользует ячейки вместо монтирования новых и заметно быстрее FlatList на длинных списках. Но recycling приносит свою ловушку — состояние внутри строки.",
            "FlashList recycles cells instead of mounting new ones and is noticeably faster than FlatList on long lists. But recycling brings its own trap — state inside a row."
          ),
          tasks: [
            t(
              "Перевести ленту на `@shopify/flash-list` v2 (только New Architecture, оценки размера не нужны); в Jest проверить, что строки рендерятся — в Node нет layout, поэтому общий мок списка кладём в test-utils",
              "Move the feed to `@shopify/flash-list` v2 (New Architecture only, no size estimates needed); in Jest check that rows render — Node has no layout, so a shared list mock goes into test-utils"
            ),
            t(
              "Разные типы ячеек (товар, баннер) — через `getItemType`, чтобы переиспользовались ячейки своего типа",
              "Different cell types (product, banner) via `getItemType`, so cells are recycled within their type"
            ),
            t(
              "Добавить в карточку локальный `useState` («раскрыть описание»), воспроизвести баг recycling и починить",
              "Add a local `useState` to the card (“expand description”), reproduce the recycling bug and fix it"
            ),
            t(
              "Повторить замер baseline на той же Release-сборке и устройстве, цифры «до/после» — в PR",
              "Repeat the baseline measurement on the same Release build and device; before/after numbers go into the PR"
            ),
          ],
          done: t(
            "Лента из 5000 товаров скроллится без пустых областей на Release на среднем Android, а «до/после» подтверждено цифрами.",
            "The 5,000-product feed scrolls without blank areas on Release on a mid-range Android, and before/after is backed by numbers."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["FlashList", "Perf Monitor"],
          links: [
            { label: "FlashList", url: "https://shopify.github.io/flash-list/" },
            { label: "React Native: performance", url: "https://reactnative.dev/docs/performance" },
          ],
          questions: [
            q(
              "Чем FlashList отличается от FlatList и почему он быстрее?",
              "How does FlashList differ from FlatList, and why is it faster?",
              "FlatList виртуализирует: элементы за пределами окна размонтируются, а новые монтируются с нуля — на быстром скролле JS-поток не успевает, и видны пустые области. FlashList переиспользует (recycling) уже созданные ячейки: уехавшая за экран ячейка получает новые пропсы и показывает другой товар, поэтому монтирования почти нет. Trade-off — компоненты строк должны корректно реагировать на смену пропсов.",
              "FlatList virtualizes: items outside the window are unmounted and new ones mount from scratch — during fast scrolls the JS thread can't keep up and blank areas appear. FlashList recycles already created cells: a cell that scrolled off screen gets new props and shows another product, so there's almost no mounting. The trade-off is that row components must react correctly to prop changes."
            ),
            q(
              "В строке FlashList `useState(false)` для «раскрыто». Раскрыл третью строку, проскроллил — что увидишь?",
              "A FlashList row has `useState(false)` for “expanded”. You expand row 3 and scroll — what do you see?",
              "Раскрытой окажется какая-то другая строка ниже: ячейка переиспользовалась вместе со своим состоянием, а пропсы уже от другого товара. Состояние, зависящее от элемента, надо хранить снаружи по `id` (в родителе или сторе) или сбрасывать при смене `item.id`; в FlashList для этого есть `useRecyclingState`. Это классический вопрос «понимаешь ли ты recycling».",
              "Some other row further down will appear expanded: the cell was recycled together with its state, while the props now belong to another product. Item-dependent state must live outside, keyed by `id` (in the parent or a store), or be reset when `item.id` changes; FlashList provides `useRecyclingState` for that. It's the classic “do you understand recycling” question."
            ),
            q(
              "Лента дёргается. С чего начинаешь, прежде чем что-то оптимизировать?",
              "The feed is janky. Where do you start before optimizing anything?",
              "С замера на Release-сборке и реальном слабом Android — Debug в разы медленнее и врёт. Perf Monitor показывает JS FPS и UI FPS отдельно: падает JS — виноваты лишние ререндеры и тяжёлая логика (профайлер React Native DevTools); падает UI — тяжёлые view, тени, огромные картинки, overdraw. Только потом memo, FlashList, размер картинок, и каждое изменение — с цифрами до/после.",
              "With a measurement on a Release build and a real low-end Android — Debug is many times slower and lies. Perf Monitor shows JS FPS and UI FPS separately: if JS drops, the cause is extra re-renders and heavy logic (the React Native DevTools profiler); if UI drops — heavy views, shadows, huge images, overdraw. Only then memo, FlashList, image sizes, and every change with before/after numbers."
            ),
          ],
        },
        {
          id: "rn-catalog-images",
          title: t("Картинки: размер, кэш, плейсхолдеры", "Images: size, cache, placeholders"),
          kind: "learn",
          why: t(
            "Картинки — главный пожиратель памяти в каталоге. Оригинал 4000×3000 в превью 48×48 декодируется целиком и съедает десятки мегабайт, что ведёт к лагам и OOM-крашам.",
            "Images are the catalog's main memory hog. A 4000×3000 original shown as a 48×48 thumbnail is decoded in full and eats tens of megabytes, leading to jank and OOM crashes."
          ),
          tasks: [
            t(
              "Запрашивать превью под размер карточки × `PixelRatio.get()`, а не оригинал",
              "Request a preview sized to the card × `PixelRatio.get()`, not the original"
            ),
            t(
              "Фиксированный `aspectRatio` у картинки, чтобы лента не прыгала при загрузке; плейсхолдер-фон",
              "A fixed `aspectRatio` on the image so the feed doesn't jump on load; a placeholder background"
            ),
            t(
              "Разобраться, как кэширует встроенный `Image` на iOS и Android; `Image.prefetch` для первых карточек",
              "Understand how the built-in `Image` caches on iOS and Android; `Image.prefetch` for the first cards"
            ),
            t(
              "Нужны агрессивный дисковый кэш и приоритеты загрузки — `@d11/react-native-fast-image` (поддерживаемый форк FastImage с Fabric и TurboModules) или аналог; сравнить с встроенным `Image` и записать выбор в ADR",
              "If you need an aggressive disk cache and load priorities — `@d11/react-native-fast-image` (a maintained FastImage fork with Fabric and TurboModules) or an alternative; compare with the built-in `Image` and record the choice in an ADR"
            ),
            t(
              "Android Studio Profiler: память при долгом скролле до и после перехода на превью",
              "Android Studio Profiler: memory during long scrolling before and after switching to previews"
            ),
          ],
          done: t(
            "Память при скролле 5000 товаров не растёт бесконечно, а карточки не прыгают при загрузке картинок.",
            "Memory doesn't grow unbounded while scrolling 5,000 products, and cards don't jump while images load."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["Image", "@d11/react-native-fast-image", "Android Studio Profiler"],
          links: [
            { label: "React Native: Image", url: "https://reactnative.dev/docs/image" },
            { label: "React Native: PixelRatio", url: "https://reactnative.dev/docs/pixelratio" },
            { label: "react-native-fast-image (maintained fork)", url: "https://github.com/ds-horizon/react-native-fast-image" },
          ],
          questions: [
            q(
              "Аватарки 48×48 грузятся из оригиналов 4000×3000. Что пострадает сильнее всего?",
              "48×48 thumbnails are loaded from 4000×3000 originals. What suffers the most?",
              "Память и декодирование: битмап распаковывается в полный размер — 4000×3000×4 байта ≈ 48 МБ на одну картинку, отсюда лаги, вытеснение кэша и OOM-краши на Android. Трафик тоже страдает, но вторично. Решение — превью нужного размера с сервера/CDN (с учётом `PixelRatio`), а не уменьшение стилями на клиенте.",
              "Memory and decoding: the bitmap is decoded at full size — 4000×3000×4 bytes ≈ 48 MB per image, hence jank, cache eviction and OOM crashes on Android. Traffic suffers too, but secondarily. The fix is a correctly sized preview from the server/CDN (accounting for `PixelRatio`), not shrinking it with styles on the client."
            ),
          ],
        },
      ],
    },
    /* ---------------- 5. Карточка товара ---------------- */

    /* ---------------- 5. Карточка товара ---------------- */
    {
      id: "rn-s5-product",
      title: t("Карточка товара", "Product page"),
      emoji: "📦",
      goal: t(
        "Карточка открывается мгновенно из ленты и по ссылке `https://…/p/123`, с галереей, скелетоном и плавной анимацией «в корзину».",
        "The product page opens instantly from the feed and from a `https://…/p/123` link, with a gallery, a skeleton and a smooth “add to cart” animation."
      ),
      steps: [
        {
          id: "rn-product-screen",
          title: t("Экран товара: params, данные из кэша ленты, галерея", "Product screen: params, data from the feed cache, gallery"),
          kind: "learn",
          why: t(
            "Карточка — второй по посещаемости экран магазина. Она должна показывать то, что уже известно из ленты, сразу, а детали догружать, не перерисовывая весь экран.",
            "The product page is the shop's second most visited screen. It must show what's already known from the feed immediately and load details without re-rendering the whole screen."
          ),
          tasks: [
            t(
              "`navigate(\"Product\", { productId })` — в params только id; `useProduct(id)` с `placeholderData` из кэша ленты",
              "`navigate(\"Product\", { productId })` — only the id in params; `useProduct(id)` with `placeholderData` from the feed cache"
            ),
            t(
              "Бэкенд (vibe): `GET /products/:id` с описанием, вариантами (размер, цвет), остатком",
              "Backend (vibe): `GET /products/:id` with description, variants (size, color), stock"
            ),
            t(
              "Галерея: горизонтальный FlatList с `pagingEnabled` и индикатором страниц",
              "Gallery: a horizontal FlatList with `pagingEnabled` and a page indicator"
            ),
            t(
              "Скелетон для деталей, кнопка «В корзину» с выбором варианта; 404 → экран «товар не найден»",
              "A skeleton for details, an “Add to cart” button with variant selection; 404 → a “product not found” screen"
            ),
            t(
              "Профайлер: выбор варианта не ререндерит галерею (разнести состояние, memo)",
              "Profiler: picking a variant doesn't re-render the gallery (split state, memo)"
            ),
          ],
          done: t(
            "Из ленты карточка открывается без белого экрана, а смена варианта ререндерит только блок цены и кнопки.",
            "From the feed the page opens without a blank screen, and changing a variant re-renders only the price and button block."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["React Navigation", "TanStack Query"],
          links: [
            { label: "React Navigation: params", url: "https://reactnavigation.org/docs/params" },
            { label: "TanStack Query: placeholder data", url: "https://tanstack.com/query/latest/docs/framework/react/guides/placeholder-query-data" },
          ],
          questions: [
            q(
              "Передавать в карточку весь объект товара в params или только id?",
              "Do you pass the whole product object in params or just the id?",
              "Только id. Params сериализуются в состояние навигации (персистентность, deep links), объект в них устаревает — цена в карточке не обновится, — а по ссылке `/p/123` объекта вообще нет. Данные берутся из кэша по ключу `[\"product\", id]`; чтобы не было белого экрана, кэш ленты отдают как `placeholderData`. Ловушка — функции и несериализуемые значения в params: React Navigation предупреждает, а state persistence ломается.",
              "Just the id. Params are serialized into navigation state (persistence, deep links), an object in them goes stale — the price won't update — and a `/p/123` link has no object at all. Data comes from the cache under `[\"product\", id]`; to avoid a blank screen, the feed cache is used as `placeholderData`. The trap is functions and non-serializable values in params: React Navigation warns, and state persistence breaks."
            ),
            q(
              "Как React решает, что перерисовать, и откуда берутся лишние ререндеры?",
              "How does React decide what to re-render, and where do extra re-renders come from?",
              "Ререндер компонента вызывают смена его state, смена контекста, на который он подписан, и ререндер родителя — по умолчанию все потомки рендерятся заново, даже с теми же пропсами. Затем reconciliation сравнивает деревья и коммитит только реальные изменения в нативные view. Лишние ререндеры — это состояние, поднятое слишком высоко, широкие контексты, новые объекты/функции в пропсах. Сначала профайлер, потом разнос состояния, `memo` и селекторы.",
              "A component re-renders when its state changes, a context it subscribes to changes, or its parent re-renders — by default all descendants render again even with the same props. Reconciliation then diffs the trees and commits only real changes to native views. Extra re-renders come from state lifted too high, wide contexts, and new objects/functions in props. Profiler first, then splitting state, `memo` and selectors."
            ),
          ],
        },
        {
          id: "rn-product-deep-link",
          title: t("Ссылки на товар: Universal Links и App Links", "Product links: Universal Links and App Links"),
          kind: "learn",
          why: t(
            "«Поделиться товаром» и ссылки из рекламы должны открывать карточку в приложении, а без приложения — веб. Это связка веб-домена и нативных настроек, и одновременно вход в приложение снаружи — значит, недоверенный ввод.",
            "“Share product” and ad links must open the product page in the app, and the web page without it. It ties the web domain to native settings and is also an entry point from outside — which means untrusted input."
          ),
          tasks: [
            t(
              "iOS: capability Associated Domains (`applinks:домен`) и `apple-app-site-association` на веб-домене",
              "iOS: the Associated Domains capability (`applinks:domain`) and `apple-app-site-association` on the web domain"
            ),
            t(
              "Android: intent-filter с `android:autoVerify=\"true\"` и `assetlinks.json` с SHA-256 ключа подписи из Play",
              "Android: an intent-filter with `android:autoVerify=\"true\"` and `assetlinks.json` with the SHA-256 of the Play signing key"
            ),
            t(
              "`linking` в React Navigation: `p/:productId` → `Product`; холодный и тёплый старт",
              "`linking` in React Navigation: `p/:productId` → `Product`; cold and warm starts"
            ),
            t(
              "Валидировать params ссылки zod-схемой; неизвестный маршрут → главный экран, а не краш",
              "Validate link params with a zod schema; an unknown route → the home screen, not a crash"
            ),
            t(
              "«Поделиться» на карточке через `Share` API; проверка командами `simctl openurl` и `adb am start`",
              "“Share” on the product page via the `Share` API; test with `simctl openurl` and `adb am start`"
            ),
            t(
              "Бэкенд (vibe): staging-API отдаёт `/.well-known/apple-app-site-association` и `/.well-known/assetlinks.json` (SHA-256 — из Play Console → App signing); на этапе Web их заберёт веб-домен",
              "Backend (vibe): the staging API serves `/.well-known/apple-app-site-association` and `/.well-known/assetlinks.json` (SHA-256 from Play Console → App signing); in the Web stage the web domain takes them over"
            ),
          ],
          done: t(
            "Ссылка `https://…/p/123` открывает карточку в приложении на обеих платформах, а `https://…/p/<мусор>` — экран «не найдено».",
            "The `https://…/p/123` link opens the product page in the app on both platforms, and `https://…/p/<garbage>` shows “not found”."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["Associated Domains", "App Links", "React Navigation"],
          code: `# iOS simulator
xcrun simctl openurl booted "https://shop.example.com/p/123"

# Android emulator
adb shell am start -W -a android.intent.action.VIEW \\
  -d "https://shop.example.com/p/123" com.me.shop.dev`,
          links: [
            { label: "Apple: supporting associated domains", url: "https://developer.apple.com/documentation/xcode/supporting-associated-domains" },
            { label: "Android: App Links", url: "https://developer.android.com/training/app-links" },
            { label: "React Navigation: configuring links", url: "https://reactnavigation.org/docs/configuring-links" },
            { label: "React Native: Linking", url: "https://reactnative.dev/docs/linking" },
          ],
          questions: [
            q(
              "Чем Universal Links / App Links лучше custom scheme `shop://`?",
              "Why are Universal Links / App Links better than a custom `shop://` scheme?",
              "Custom scheme может зарегистрировать любое приложение — ссылку можно перехватить, а без установленного приложения она просто не откроется. Universal/App Links — обычные HTTPS-ссылки, связь приложения с доменом подтверждается файлами `apple-app-site-association` и `assetlinks.json`, поэтому перехватить их нельзя, а без приложения откроется веб. Trade-off — нужен свой домен и настройка подписи; custom scheme оставляют для OAuth-редиректов и внутренних нужд.",
              "Any app can register a custom scheme — the link can be hijacked, and without the app installed it just won't open. Universal/App Links are regular HTTPS links; the app-domain association is verified via `apple-app-site-association` and `assetlinks.json`, so they can't be hijacked, and without the app the web page opens. The trade-off is needing your own domain and signing setup; custom schemes stay for OAuth redirects and internal needs."
            ),
            q(
              "Приложение открывает `shop://pay?order=42&amount=500` и сразу списывает деньги. В чём проблема?",
              "The app opens `shop://pay?order=42&amount=500` and charges immediately. What's the problem?",
              "Параметры deep link — недоверенный ввод, как тело запроса: ссылку может сформировать кто угодно и прислать в мессенджере. Ссылка должна только навигировать на экран, а действие — требовать подтверждения пользователя, авторизации и проверки на сервере (сумму берём с сервера по id заказа, а не из ссылки). Плюс валидация params схемой и белый список маршрутов.",
              "Deep link params are untrusted input, just like a request body: anyone can craft the link and send it in a messenger. A link should only navigate to a screen, while the action requires user confirmation, auth and a server-side check (the amount comes from the server by order id, not from the link). Plus params validated by a schema and an allowlist of routes."
            ),
          ],
        },
        {
          id: "rn-product-animations",
          title: t("Reanimated и жесты: анимация «в корзину», зум галереи", "Reanimated and gestures: “add to cart” animation, gallery zoom"),
          kind: "learn",
          why: t(
            "Анимации, посчитанные на JS-потоке, дёргаются от любой тяжёлой работы. Reanimated исполняет их на UI-потоке, а Gesture Handler распознаёт жесты нативно.",
            "Animations computed on the JS thread stutter on any heavy work. Reanimated runs them on the UI thread, and Gesture Handler recognizes gestures natively."
          ),
          tasks: [
            t(
              "Reanimated 4 + react-native-worklets: Babel-плагин `react-native-worklets/plugin` последним в `babel.config.js`, `pod install`, сброс кэша Metro; Gesture Handler уже стоит с этапа навигации (`GestureHandlerRootView` в корне)",
              "Reanimated 4 + react-native-worklets: the `react-native-worklets/plugin` Babel plugin last in `babel.config.js`, `pod install`, reset the Metro cache; Gesture Handler is already installed from the navigation step (`GestureHandlerRootView` at the root)"
            ),
            t(
              "Анимация кнопки «В корзину» и бейджа корзины: `useSharedValue` + `withSpring` в `useAnimatedStyle`",
              "Animate the “Add to cart” button and the cart badge: `useSharedValue` + `withSpring` in `useAnimatedStyle`"
            ),
            t(
              "Pinch-to-zoom в галерее через `Gesture.Pinch()`",
              "Pinch-to-zoom in the gallery via `Gesture.Pinch()`"
            ),
            t(
              "Проверить: искусственно занять JS-поток (тяжёлый цикл) — анимация всё равно плавная",
              "Verify: deliberately block the JS thread (a heavy loop) — the animation stays smooth"
            ),
            t(
              "Уважать системное «Уменьшить движение»: `useReducedMotion()` — без пружин и масштабирования",
              "Respect the system “Reduce Motion” setting: `useReducedMotion()` — no springs or scaling"
            ),
          ],
          done: t(
            "При заблокированном на секунду JS-потоке анимация «в корзину» и зум остаются плавными.",
            "With the JS thread blocked for a second, the “add to cart” animation and zoom stay smooth."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["Reanimated 4", "react-native-worklets", "Gesture Handler"],
          code: `const scale = useSharedValue(1);
const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

const onAdd = () => {
  scale.value = withSequence(withSpring(1.2), withSpring(1));
  addToCart(productId);
};`,
          links: [
            { label: "Reanimated", url: "https://docs.swmansion.com/react-native-reanimated/" },
            { label: "Reanimated: getting started", url: "https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/" },
            { label: "react-native-worklets", url: "https://docs.swmansion.com/react-native-worklets/" },
            { label: "Gesture Handler", url: "https://docs.swmansion.com/react-native-gesture-handler/" },
          ],
          questions: [
            q(
              "JS-поток и UI-поток: где должны жить анимации и почему?",
              "JS thread vs UI thread: where should animations live and why?",
              "UI-поток рисует кадры, JS-поток исполняет React и бизнес-логику. Если анимация считается в JS, любой тяжёлый рендер или парсинг JSON пропускает кадры. Reanimated выполняет worklets и shared values прямо на UI-потоке, поэтому анимация не зависит от загрузки JS. `Animated` с `useNativeDriver: true` тоже уводит анимацию в нативку, но только для `transform` и `opacity` — не для `width`/`height`/layout.",
              "The UI thread draws frames, the JS thread runs React and business logic. If an animation is computed in JS, any heavy render or JSON parsing drops frames. Reanimated runs worklets and shared values right on the UI thread, so the animation doesn't depend on JS load. `Animated` with `useNativeDriver: true` also moves animation to native, but only for `transform` and `opacity` — not `width`/`height`/layout."
            ),
            q(
              "Что происходит от JSX до пикселя на экране в React Native?",
              "What happens between JSX and a pixel on screen in React Native?",
              "На JS-потоке Hermes исполняет бандл, React строит дерево элементов и делает reconciliation. Fabric превращает результат в C++ shadow tree, Yoga считает flexbox-layout в абсолютные координаты. На UI-потоке commit/mount создаёт или обновляет нативные view (UIView / android.view.View), и ОС их рисует. Связь JS ↔ нативка идёт через JSI, без JSON-сериализации старого bridge.",
              "On the JS thread Hermes runs the bundle, React builds the element tree and reconciles. Fabric turns the result into a C++ shadow tree, and Yoga computes the flexbox layout into absolute frames. On the UI thread commit/mount creates or updates native views (UIView / android.view.View), and the OS draws them. JS ↔ native communication goes through JSI, without the old bridge's JSON serialization."
            ),
            q(
              "Что изменилось в Reanimated 4 и зачем отдельный пакет react-native-worklets?",
              "What changed in Reanimated 4, and why a separate react-native-worklets package?",
              "Рантайм worklets — то, что исполняет JS-функции на UI-потоке, — вынесен в отдельный пакет, чтобы на нём строились и другие библиотеки; поэтому Babel-плагин теперь `react-native-worklets/plugin`. Reanimated 4 работает только на New Architecture и добавил декларативные CSS-подобные анимации и переходы для простых случаев, а shared values и worklets остаются для жестов и интерактива. Ловушка при апгрейде — забыть сменить плагин или не сбросить кэш Metro.",
              "The worklets runtime — what executes JS functions on the UI thread — moved into its own package so other libraries can build on it; that's why the Babel plugin is now `react-native-worklets/plugin`. Reanimated 4 runs only on the New Architecture and added declarative CSS-like animations and transitions for simple cases, while shared values and worklets remain for gestures and interactivity. The upgrade trap is forgetting to swap the plugin or not resetting the Metro cache."
            ),
          ],
        },
      ],
    },
    /* ---------------- 6. Поиск и фильтры ---------------- */

    /* ---------------- 6. Поиск и фильтры ---------------- */
    {
      id: "rn-s6-search",
      title: t("Поиск и фильтры", "Search and filters"),
      emoji: "🔎",
      goal: t(
        "Поиск отвечает на ввод без лагов, старые ответы никогда не перетирают новые, а фильтры и сортировка переживают переход в карточку и обратно.",
        "Search responds to typing without lag, stale responses never overwrite fresh ones, and filters and sorting survive going to a product and back."
      ),
      steps: [
        {
          id: "rn-search-query",
          title: t("Поиск: debounce, отмена запросов, query keys", "Search: debounce, request cancellation, query keys"),
          kind: "learn",
          why: t(
            "Поиск — главный источник race conditions: запросы уходят на каждый ввод и возвращаются в любом порядке. Debounce снижает нагрузку, а отмена и правильные ключи кэша гарантируют, что на экране ответ на последний запрос.",
            "Search is the main source of race conditions: requests go out on every keystroke and come back in any order. Debounce cuts load, while cancellation and proper cache keys guarantee the screen shows the answer to the latest query."
          ),
          tasks: [
            t(
              "Бэкенд (vibe): `GET /products/search?q=&category=&sort=` — Postgres full-text или `ILIKE` + индекс; курсорная пагинация",
              "Backend (vibe): `GET /products/search?q=&category=&sort=` — Postgres full-text or `ILIKE` + an index; cursor pagination"
            ),
            t(
              "Хук `useDebouncedValue(text, 300)`; запрос не уходит для строки короче 2 символов",
              "A `useDebouncedValue(text, 300)` hook; no request for strings shorter than 2 characters"
            ),
            t(
              "`queryKey: [\"search\", { q, category, sort }]`, `signal` из queryFn передаётся в fetch — отменённые запросы обрываются",
              "`queryKey: [\"search\", { q, category, sort }]`, the queryFn's `signal` goes to fetch — cancelled requests are aborted"
            ),
            t(
              "`placeholderData: keepPreviousData`, чтобы список не мигал пустотой между запросами",
              "`placeholderData: keepPreviousData` so the list doesn't flash empty between queries"
            ),
            t(
              "Тест с MSW: медленный ответ на «ку» приходит после быстрого на «куртка» — на экране «куртка»",
              "MSW test: a slow response to “ja” arrives after a fast one to “jacket” — the screen shows “jacket”"
            ),
          ],
          done: t(
            "Быстрый ввод даёт один-два запроса, а не десять, и тест на гонку ответов зелёный.",
            "Fast typing produces one or two requests, not ten, and the response race test is green."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["TanStack Query", "AbortController", "MSW"],
          code: `function useDebouncedValue<T>(value: T, ms: number) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setV(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return v;
}`,
          links: [
            { label: "TanStack Query: query keys", url: "https://tanstack.com/query/latest/docs/framework/react/guides/query-keys" },
            { label: "TanStack Query: query cancellation", url: "https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation" },
            { label: "MDN: AbortController", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController" },
          ],
          questions: [
            q(
              "Что такое race condition в поиске и как её закрыть?",
              "What's a race condition in search and how do you close it?",
              "Запрос на «ку» ушёл раньше, но ответил позже, чем запрос на «куртка», — и перетёр свежий результат. Закрывается тем, что результат привязан к своему ключу: в TanStack Query у каждого `[\"search\", { q }]` свой кэш, и экран показывает данные текущего ключа. Дополнительно — отмена устаревших запросов через `AbortController`/`signal`, чтобы не тратить сеть. В ручном `useEffect` — флаг `ignore` в cleanup.",
              "The request for “ja” went out first but answered after the one for “jacket” — and overwrote the fresh result. It's closed by binding the result to its key: in TanStack Query each `[\"search\", { q }]` has its own cache, and the screen shows data for the current key. Additionally, stale requests are cancelled via `AbortController`/`signal` to save network. In a hand-written `useEffect` — an `ignore` flag in cleanup."
            ),
            q(
              "Почему debounce, написанный через `useCallback(debounce(fn, 300), [])`, работает со старыми данными?",
              "Why does a debounce written as `useCallback(debounce(fn, 300), [])` work with stale data?",
              "Это stale closure: функция создана один раз на первом рендере и навсегда захватила тогдашние `filters` и `sort`. Если добавить их в зависимости, debounce пересоздаётся на каждый рендер и таймер сбрасывается. Решения — дебаунсить значение (`useDebouncedValue`), а не функцию, или держать актуальные данные в `useRef`.",
              "It's a stale closure: the function was created once on the first render and forever captured the `filters` and `sort` of that moment. Adding them to the deps recreates the debounce every render and resets the timer. The fixes are debouncing the value (`useDebouncedValue`) rather than the function, or keeping current data in a `useRef`."
            ),
            q(
              "Event loop: что выведет `setTimeout(() => log(1)); Promise.resolve().then(() => log(2)); log(3)`?",
              "Event loop: what does `setTimeout(() => log(1)); Promise.resolve().then(() => log(2)); log(3)` print?",
              "`3, 2, 1`. Синхронный код выполняется первым, затем очередь microtasks (колбэки промисов) опустошается полностью, и только потом берётся следующая macrotask (таймер). Поэтому `await` внутри обработчика ввода не «отдаёт» поток рендеру, а бесконечная цепочка микрозадач может заморозить UI. В Hermes порядок тот же.",
              "`3, 2, 1`. Synchronous code runs first, then the microtask queue (promise callbacks) is drained completely, and only then is the next macrotask (the timer) taken. That's why an `await` inside an input handler doesn't “yield” to rendering, and an endless microtask chain can freeze the UI. Hermes follows the same order."
            ),
          ],
        },
        {
          id: "rn-search-filters",
          title: t("Фильтры и сортировка: где живёт состояние", "Filters and sorting: where the state lives"),
          kind: "learn",
          why: t(
            "Фильтры — пограничное состояние: пользовательское, но определяет серверный запрос. От того, где оно живёт, зависит, переживёт ли оно переход в карточку, deep link и перезапуск.",
            "Filters are borderline state: user-owned, but they define the server query. Where they live determines whether they survive going to a product, a deep link and a restart."
          ),
          tasks: [
            t(
              "Экран фильтров (категория, цена, сортировка) модалкой; применённые фильтры — чипсами над лентой",
              "A filters screen (category, price, sort) as a modal; applied filters as chips above the feed"
            ),
            t(
              "Фильтры хранить в params экрана поиска (а значит, в deep link `…/search?category=shoes`) — источник правды один",
              "Keep filters in the search screen's params (and therefore in the `…/search?category=shoes` deep link) — one source of truth"
            ),
            t(
              "Недавние запросы — в MMKV (не секрет, нужен синхронно при открытии поиска)",
              "Recent searches in MMKV (not secret, needed synchronously when search opens)"
            ),
            t(
              "Локальная фильтрация длинного списка «недавних» через `useDeferredValue`, чтобы ввод не тормозил",
              "Local filtering of a long “recent” list via `useDeferredValue` so typing doesn't lag"
            ),
          ],
          done: t(
            "Фильтры переживают переход в карточку и обратно, открываются по ссылке, а ввод в поиск не тормозит даже на слабом Android.",
            "Filters survive going to a product and back, open from a link, and typing in search doesn't lag even on a low-end Android."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["React Navigation", "react-native-mmkv"],
          links: [
            { label: "React: useDeferredValue", url: "https://react.dev/reference/react/useDeferredValue" },
            { label: "React: useTransition", url: "https://react.dev/reference/react/useTransition" },
          ],
          questions: [
            q(
              "`useTransition` и `useDeferredValue` — когда они пригодятся в RN?",
              "`useTransition` and `useDeferredValue` — when are they useful in RN?",
              "Они помечают часть обновления как несрочную: ввод в поле обновляется сразу, а тяжёлый пересчёт списка — с низким приоритетом и может прерваться новым вводом. В RN это работает только на New Architecture (Fabric поддерживает concurrent-рендеринг). Они не ускоряют сам код и не помогают с сетью — от гонок запросов спасают ключи и отмена, а от тяжёлого JS — профилирование.",
              "They mark part of an update as non-urgent: the input updates immediately, while heavy list recomputation runs at low priority and can be interrupted by new input. In RN this works only on the New Architecture (Fabric supports concurrent rendering). They don't speed up the code itself and don't help with networking — keys and cancellation protect against request races, profiling against heavy JS."
            ),
            q(
              "Perf Monitor: UI FPS ровно 60, а JS FPS падает до 10 при вводе в поиск. Куда смотришь?",
              "Perf Monitor: UI FPS is a steady 60, but JS FPS drops to 10 while typing in search. Where do you look?",
              "Проблема на JS-потоке: нативка рисует нормально, а React не успевает обработать ввод. Смотрю профайлером React Native DevTools, что рендерится на каждый символ: обычно весь экран из-за состояния наверху, фильтрация большого массива синхронно или запрос без debounce. Лечится debounce, разносом состояния, `memo` и `useDeferredValue` для тяжёлой части.",
              "The problem is on the JS thread: native draws fine, but React can't keep up with input. I use the React Native DevTools profiler to see what renders on every keystroke: usually the whole screen because of state at the top, synchronous filtering of a big array, or a request without debounce. The fixes are debounce, splitting state, `memo` and `useDeferredValue` for the heavy part."
            ),
          ],
        },
      ],
    },
    /* ---------------- 7. Корзина и оформление ---------------- */

    /* ---------------- 7. Корзина и оформление ---------------- */
    {
      id: "rn-s7-cart",
      title: t("Корзина и оформление", "Cart and checkout"),
      emoji: "🛒",
      goal: t(
        "Корзина мгновенно реагирует на нажатия, переживает перезапуск и офлайн, а заказ создаётся ровно один раз, даже при двойном тапе и плохой сети.",
        "The cart reacts to taps instantly, survives restarts and offline, and an order is created exactly once, even with a double tap and a bad network."
      ),
      steps: [
        {
          id: "rn-cart-store",
          title: t("Корзина на Zustand + persist в MMKV", "The cart on Zustand + persist in MMKV"),
          kind: "learn",
          why: t(
            "Корзина гостя — клиентское состояние: она должна работать без входа и переживать перезапуск. Zustand закрывает это без бойлерплейта, а MMKV даёт синхронное чтение при старте.",
            "A guest's cart is client state: it must work without login and survive restarts. Zustand covers this without boilerplate, and MMKV gives synchronous reads at startup."
          ),
          tasks: [
            t(
              "Стор `useCart`: `items` (productId, variantId, qty), `add`, `remove`, `setQty`, `clear`",
              "A `useCart` store: `items` (productId, variantId, qty), `add`, `remove`, `setQty`, `clear`"
            ),
            t(
              "`persist` с `createJSONStorage` поверх MMKV; поле `version` + `migrate` на будущее изменение формы",
              "`persist` with `createJSONStorage` on top of MMKV; a `version` field + `migrate` for future shape changes"
            ),
            t(
              "Бейдж таба и экран корзины подписаны селекторами (`useCart((s) => s.items.length)`), а не на весь стор",
              "The tab badge and cart screen subscribe via selectors (`useCart((s) => s.items.length)`), not the whole store"
            ),
            t(
              "В сторе только id и количество; цены и названия — из Query-кэша товаров (не дублировать серверные данные)",
              "The store holds only ids and quantities; prices and titles come from the product Query cache (don't duplicate server data)"
            ),
            t(
              "Unit-тесты стора: добавление того же варианта увеличивает qty, `setQty(0)` удаляет",
              "Store unit tests: adding the same variant increases qty, `setQty(0)` removes it"
            ),
          ],
          done: t(
            "Корзина переживает убийство приложения, а добавление товара не ререндерит ленту.",
            "The cart survives killing the app, and adding a product doesn't re-render the feed."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["Zustand", "react-native-mmkv"],
          code: `export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (line) => set((s) => ({ items: upsert(s.items, line) })),
    }),
    { name: "cart", version: 1, storage: createJSONStorage(() => mmkvStorage) },
  ),
);`,
          links: [
            { label: "Zustand", url: "https://github.com/pmndrs/zustand" },
            { label: "react-native-mmkv", url: "https://github.com/mrousavy/react-native-mmkv" },
          ],
          questions: [
            q(
              "Server state vs client state — где что хранишь в магазине?",
              "Server state vs client state — what lives where in the shop?",
              "Server state — копия данных сервера с кэшем, протуханием и ретраями: товары, заказы, профиль → TanStack Query. Client state принадлежит приложению: корзина гостя, тема, черновик формы, открыт ли фильтр → Zustand или локальный `useState`. Главное правило — не копировать серверные данные в стор: два источника правды гарантированно разъедутся (цена в корзине устареет).",
              "Server state is a copy of server data with caching, staleness and retries: products, orders, profile → TanStack Query. Client state belongs to the app: a guest's cart, the theme, a form draft, whether a filter is open → Zustand or local `useState`. The key rule is not to copy server data into the store: two sources of truth are guaranteed to drift (the price in the cart goes stale)."
            ),
            q(
              "Почему корзину можно хранить в MMKV, а токены — нет?",
              "Why can the cart live in MMKV but tokens can't?",
              "Утечка корзины ничего не даёт атакующему: это список id товаров, а цены и оплата всё равно проверяются на сервере. Утечка refresh-токена даёт доступ к аккаунту, заказам и сохранённым картам. Критерий — ущерб от прочтения файла на рутованном устройстве или из бэкапа: нет ущерба — MMKV ради скорости, есть — Keychain/Keystore.",
              "Leaking the cart gives an attacker nothing: it's a list of product ids, and prices and payment are verified on the server anyway. Leaking the refresh token gives access to the account, orders and saved cards. The criterion is the damage from reading the file on a rooted device or from a backup: no damage — MMKV for speed; damage — Keychain/Keystore."
            ),
            q(
              "Когда Redux оправдан, а когда Zustand хватает?",
              "When is Redux justified, and when is Zustand enough?",
              "После того как серверное состояние ушло в TanStack Query, клиентского остаётся мало — и Zustand закрывает его без экшенов и редьюсеров. Redux Toolkit оправдан, когда клиентского состояния много и оно сложное (редакторы, офлайн-first с очередями), нужна строгая предсказуемость и time-travel отладка в большой команде, или проект уже на нём. Ответ «Redux для всего, включая ответы API» — антипаттерн, для этого есть RTK Query или TanStack Query.",
              "Once server state moves to TanStack Query, little client state remains — and Zustand covers it without actions and reducers. Redux Toolkit is justified when client state is large and complex (editors, offline-first with queues), when a big team needs strict predictability and time-travel debugging, or when the project already uses it. “Redux for everything, including API responses” is an anti-pattern — that's what RTK Query or TanStack Query are for."
            ),
          ],
        },
        {
          id: "rn-cart-sync",
          title: t("Серверная корзина: синхронизация и оптимистичные обновления", "Server cart: sync and optimistic updates"),
          kind: "learn",
          why: t(
            "После входа корзина должна жить на сервере, чтобы видеть её с двух телефонов и в вебе. Оптимистичное обновление оставляет UI мгновенным, но требует честного отката при ошибке.",
            "After login the cart must live on the server, so it's visible from two phones and the web. An optimistic update keeps the UI instant but needs an honest rollback on error."
          ),
          tasks: [
            t(
              "Бэкенд (vibe): `GET/PUT /cart`, проверка остатков и актуальных цен на сервере",
              "Backend (vibe): `GET/PUT /cart`, with stock and current price checks on the server"
            ),
            t(
              "При входе — слить корзину гостя с серверной (правило слияния записать), затем очистить локальную",
              "On login — merge the guest cart with the server cart (write down the merge rule), then clear the local one"
            ),
            t(
              "`useMutation` с `onMutate` (отменить запросы, снимок, оптимистичная запись), `onError` (откат), `onSettled` (инвалидация)",
              "`useMutation` with `onMutate` (cancel queries, snapshot, optimistic write), `onError` (rollback), `onSettled` (invalidate)"
            ),
            t(
              "Тест с MSW: сервер отвечает 409 «нет в наличии» → количество откатывается, показан тост",
              "MSW test: the server answers 409 “out of stock” → the quantity rolls back and a toast is shown"
            ),
          ],
          done: t(
            "Корзина одинакова на двух телефонах после входа, а ошибка сервера откатывает оптимистичное изменение.",
            "The cart is the same on two phones after login, and a server error rolls back the optimistic change."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["TanStack Query", "MSW"],
          links: [
            { label: "TanStack Query: optimistic updates", url: "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates" },
          ],
          questions: [
            q(
              "Как правильно сделать оптимистичное обновление и что чаще всего забывают?",
              "How do you do an optimistic update properly, and what's most often forgotten?",
              "В `onMutate` отменяем текущие запросы по этому ключу (`cancelQueries`), сохраняем снимок, пишем ожидаемое значение; в `onError` возвращаем снимок; в `onSettled` инвалидируем, чтобы сверить с сервером. Забывают отмену — тогда прилетевший старый ответ перетирает оптимистичное значение — и откат. Для денег и необратимых действий оптимизм не используют: оформление заказа ждёт ответа сервера.",
              "In `onMutate` cancel in-flight queries for that key (`cancelQueries`), save a snapshot, write the expected value; in `onError` restore the snapshot; in `onSettled` invalidate to reconcile with the server. People forget the cancellation — then an old response lands and overwrites the optimistic value — and the rollback. Optimism isn't used for money and irreversible actions: placing an order waits for the server."
            ),
          ],
        },
        {
          id: "rn-offline-outbox",
          title: t("Офлайн: кэш на диске, outbox, ретраи с backoff", "Offline: on-disk cache, outbox, retries with backoff"),
          kind: "learn",
          why: t(
            "В метро сеть пропадает: магазин должен показывать последний каталог и не терять действия пользователя. Очередь отправки (outbox) с idempotency key гарантирует, что повтор не создаст дубль.",
            "On the subway the network drops: the shop must show the last catalog and not lose user actions. A send queue (outbox) with an idempotency key guarantees a retry won't create a duplicate."
          ),
          tasks: [
            t(
              "Персист кэша TanStack Query в MMKV через persister (только каталог и товары, не личные данные)",
              "Persist the TanStack Query cache to MMKV via a persister (catalog and products only, not personal data)"
            ),
            t(
              "Баннер «нет сети» по NetInfo; мутации корзины в офлайне ставятся на паузу и уходят при появлении сети",
              "A “no network” banner via NetInfo; cart mutations pause offline and go out once the network is back"
            ),
            t(
              "Каждое действие в очереди получает `Idempotency-Key` (uuid) при создании, а не при отправке",
              "Every queued action gets an `Idempotency-Key` (uuid) when created, not when sent"
            ),
            t(
              "Ретраи: exponential backoff + jitter, без ретраев на 4xx; конфликт (товар закончился) — показать пользователю",
              "Retries: exponential backoff + jitter, no retries on 4xx; a conflict (out of stock) is shown to the user"
            ),
          ],
          done: t(
            "В авиарежиме каталог виден, изменения корзины копятся, а после включения сети уходят на сервер ровно один раз.",
            "In airplane mode the catalog is visible, cart changes queue up, and once the network returns they reach the server exactly once."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["TanStack Query", "react-native-mmkv", "NetInfo"],
          code: `const delay = (attempt: number) =>
  Math.min(30_000, 1000 * 2 ** attempt) * (0.5 + Math.random() / 2); // backoff + jitter

new QueryClient({
  defaultOptions: {
    mutations: { retry: 3, retryDelay: delay, networkMode: "offlineFirst" },
  },
});`,
          links: [
            {
              label: "TanStack Query: persistQueryClient",
              url: "https://tanstack.com/query/latest/docs/framework/react/plugins/persistQueryClient",
            },
            { label: "TanStack Query: network mode", url: "https://tanstack.com/query/latest/docs/framework/react/guides/network-mode" },
          ],
          questions: [
            q(
              "Зачем в outbox-очереди idempotency key?",
              "Why does an outbox queue need an idempotency key?",
              "Запрос мог дойти до сервера, а ответ — потеряться: клиент не знает, выполнилось ли действие, и повторяет его. Сервер по `Idempotency-Key` видит, что уже обработал этот запрос, и возвращает сохранённый результат вместо второго заказа. Ключ создаётся один раз при постановке в очередь и не меняется между ретраями — иначе защиты нет.",
              "The request may have reached the server while the response got lost: the client doesn't know whether the action happened and retries it. With the `Idempotency-Key` the server sees it already processed the request and returns the stored result instead of a second order. The key is created once when queued and doesn't change between retries — otherwise there's no protection."
            ),
            q(
              "Тысячи клиентов одновременно потеряли и получили сеть. Какая стратегия ретраев правильная?",
              "Thousands of clients lose and regain the network at the same moment. What's the right retry strategy?",
              "Если все ретраят через фиксированную секунду, они бьют сервер синхронными волнами — thundering herd, и упавший сервис не может подняться. Exponential backoff растягивает интервалы (1, 2, 4, 8 с…), а jitter добавляет случайность, рассинхронизируя клиентов. Плюс потолок задержки, ограничение числа попыток и никаких ретраев на 4xx, которые не исправятся повтором.",
              "If everyone retries after a fixed second, they hit the server in synchronized waves — a thundering herd, and the struggling service can't recover. Exponential backoff stretches the intervals (1, 2, 4, 8 s…), and jitter adds randomness to desynchronize clients. Plus a delay cap, a retry limit and no retries on 4xx, which a repeat won't fix."
            ),
          ],
        },
        {
          id: "rn-checkout",
          title: t("Оформление заказа и оплата", "Checkout and payment"),
          kind: "learn",
          why: t(
            "Оформление — место, где деньги: двойной тап не должен создать два заказа, цену считает только сервер, а выбор платёжного решения определяют правила сторов.",
            "Checkout is where the money is: a double tap must not create two orders, only the server computes the price, and store rules decide the payment option."
          ),
          tasks: [
            t(
              "Бэкенд (vibe): `POST /orders` с `Idempotency-Key`; сервер пересчитывает цены и остатки, клиентская сумма игнорируется",
              "Backend (vibe): `POST /orders` with an `Idempotency-Key`; the server recalculates prices and stock and ignores the client's total"
            ),
            t(
              "Экран оформления: адрес (форма из этапа входа), способ доставки, итог с сервера; доступ только после входа",
              "Checkout screen: address (form from the login stage), delivery method, total from the server; login required"
            ),
            t(
              "Кнопка «Оплатить» блокируется на время запроса; ключ идемпотентности создаётся при открытии экрана",
              "The “Pay” button is disabled during the request; the idempotency key is created when the screen opens"
            ),
            t(
              "Заполненная форма адреса не теряется молча: `usePreventRemove` с диалогом «Выйти без сохранения?» + `gestureEnabled: !isDirty` для свайпа назад на iOS",
              "A filled-in address form isn't silently lost: `usePreventRemove` with a “Discard changes?” dialog + `gestureEnabled: !isDirty` for the iOS swipe back"
            ),
            t(
              "Оплата в тестовом режиме платёжного провайдера (например Stripe React Native SDK) — секретный ключ только на бэкенде",
              "Payment in the payment provider's test mode (e.g. the Stripe React Native SDK) — the secret key lives only on the backend"
            ),
            t(
              "Экран «Заказ оформлен» → очистить корзину, инвалидировать список заказов; Maestro-флоу «каталог → корзина → оформление»",
              "An “Order placed” screen → clear the cart, invalidate the orders list; a Maestro flow “catalog → cart → checkout”"
            ),
          ],
          done: t(
            "Двойной тап и повтор после обрыва сети создают один заказ, а Maestro-флоу покупки проходит на staging.",
            "A double tap and a retry after a dropped connection create one order, and the Maestro purchase flow passes on staging."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["NestJS", "Stripe", "Maestro"],
          links: [
            { label: "Stripe React Native SDK", url: "https://github.com/stripe/stripe-react-native" },
            { label: "App Review Guidelines", url: "https://developer.apple.com/app-store/review/guidelines/" },
            { label: "React Navigation: preventing going back", url: "https://reactnavigation.org/docs/preventing-going-back" },
          ],
          questions: [
            q(
              "Магазин продаёт кроссовки. Оплата через In-App Purchase или через платёжный провайдер?",
              "The shop sells sneakers. Pay via In-App Purchase or a payment provider?",
              "Физические товары и услуги вне приложения оплачиваются обычным платёжным провайдером (карта, Apple Pay / Google Pay через него) — IAP для них не нужен и даже не подходит. IAP (StoreKit / Google Play Billing) обязателен для цифрового контента и подписок, потребляемых в приложении: премиум-доступ, внутриигровая валюта. Ошибка в любую сторону — отказ на ревью.",
              "Physical goods and services consumed outside the app are paid via a regular payment provider (cards, Apple Pay / Google Pay through it) — IAP isn't needed and doesn't even fit. IAP (StoreKit / Google Play Billing) is mandatory for digital content and subscriptions used in the app: premium access, in-game currency. A mistake either way means a review rejection."
            ),
            q(
              "А если бы продавали подписку «Premium»? Как устроить покупку правильно?",
              "What if you sold a “Premium” subscription? How do you set up the purchase properly?",
              "Через StoreKit / Google Play Billing — например react-native-iap или RevenueCat, который берёт на себя чеки и статусы. Чек проверяет сервер, и доступ выдаёт бэкенд, а не флаг в приложении. Продления, возвраты, grace period — через серверные уведомления сторов; нужна кнопка «Восстановить покупки», а незавершённые транзакции надо завершать (`finishTransaction`).",
              "Via StoreKit / Google Play Billing — e.g. react-native-iap or RevenueCat, which handles receipts and statuses. The server validates the receipt, and the backend grants access, not a flag in the app. Renewals, refunds, grace periods come via the stores' server notifications; you need a “Restore purchases” button, and pending transactions must be finished (`finishTransaction`)."
            ),
            q(
              "Почему итоговую сумму заказа нельзя брать с клиента?",
              "Why can't the order total be taken from the client?",
              "Клиент полностью под контролем атакующего: запрос можно перехватить прокси или собрать руками с `total: 1`. Сервер сам пересчитывает цену по id товаров и актуальному прайсу, проверяет остатки и промокоды, а клиентская сумма — только для отображения. То же с любыми правами и скидками: клиент показывает, сервер решает.",
              "The client is fully controlled by the attacker: the request can be intercepted with a proxy or crafted by hand with `total: 1`. The server recalculates the price from product ids and current prices, checks stock and promo codes, and the client total is for display only. Same with any permissions and discounts: the client shows, the server decides."
            ),
            q(
              "`usePreventRemove` стоит, но на iOS свайп назад всё равно закрывает экран с несохранённой формой. Почему?",
              "`usePreventRemove` is in place, yet on iOS the swipe back still closes the screen with an unsaved form. Why?",
              "В native stack жест назад выполняет нативный контроллер навигации: экран уже уезжает, когда JS узнаёт о попытке ухода, и отменить это из JS нельзя. Поэтому, пока форма «грязная», жест выключают через `navigation.setOptions({ gestureEnabled: !isDirty })`, а уход кнопкой «назад» перехватывает `usePreventRemove` с диалогом. Ловушка — проверить только кнопку в шапке и забыть про жест и системный back на Android.",
              "In the native stack the back gesture is run by the native navigation controller: the screen is already sliding away when JS learns about the attempt, and JS can't cancel it. So while the form is dirty the gesture is disabled via `navigation.setOptions({ gestureEnabled: !isDirty })`, and leaving via the back button is intercepted by `usePreventRemove` with a dialog. The trap is testing only the header button and forgetting the gesture and the Android system back."
            ),
          ],
        },
      ],
    },
    /* ---------------- 8. Профиль ---------------- */

    /* ---------------- 8. Профиль ---------------- */
    {
      id: "rn-s8-profile",
      title: t("Профиль и настройки", "Profile and settings"),
      emoji: "👤",
      goal: t(
        "Профиль с аватаром, историей заказов и удалением аккаунта, настройки темы и языка без вспышки при старте, а весь магазин проходит аудит доступности с VoiceOver и TalkBack.",
        "A profile with an avatar, order history and account deletion, theme and language settings with no flash at startup, and the whole shop passes an accessibility audit with VoiceOver and TalkBack."
      ),
      steps: [
        {
          id: "rn-profile-screen",
          title: t("Профиль: заказы, аватар, разрешения, удаление аккаунта", "Profile: orders, avatar, permissions, account deletion"),
          kind: "learn",
          why: t(
            "Аватар — первое место, где нужны разрешения камеры и галереи, а удаление аккаунта сторы требуют, если в приложении можно зарегистрироваться.",
            "The avatar is the first place that needs camera and photo permissions, and the stores require account deletion if users can sign up in the app."
          ),
          tasks: [
            t(
              "История заказов: `useInfiniteQuery` + FlashList, экран заказа со статусом",
              "Order history: `useInfiniteQuery` + FlashList, an order screen with its status"
            ),
            t(
              "Аватар: выбор фото/камера через react-native-image-picker, `NSCameraUsageDescription` / `NSPhotoLibraryUsageDescription`, Android-разрешения",
              "Avatar: pick a photo/camera via react-native-image-picker, `NSCameraUsageDescription` / `NSPhotoLibraryUsageDescription`, Android permissions"
            ),
            t(
              "Загрузка: уменьшить и сжать фото прямо при выборе (опции пикера `maxWidth` / `maxHeight` / `quality`), бэкенд (vibe) выдаёт presigned URL, клиент грузит напрямую в хранилище",
              "Upload: resize and compress the photo right at pick time (the picker's `maxWidth` / `maxHeight` / `quality` options), the backend (vibe) issues a presigned URL, the client uploads directly to storage"
            ),
            t(
              "Отказ в разрешении: объяснить зачем и вести в настройки (`Linking.openSettings()`), а не спрашивать по кругу",
              "Permission denied: explain why and send to settings (`Linking.openSettings()`) instead of asking in a loop"
            ),
            t(
              "Удаление аккаунта из приложения + бэкенд (vibe): удалить данные и отозвать все сессии",
              "In-app account deletion + backend (vibe): delete the data and revoke all sessions"
            ),
          ],
          done: t(
            "Аватар загружается с камеры и из галереи на обеих платформах, отказ в разрешении обрабатывается, а удаление аккаунта работает.",
            "The avatar uploads from camera and gallery on both platforms, a denied permission is handled, and account deletion works."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["react-native-image-picker", "PermissionsAndroid", "FlashList"],
          links: [
            { label: "React Native: PermissionsAndroid", url: "https://reactnative.dev/docs/permissionsandroid" },
            { label: "react-native-image-picker", url: "https://github.com/react-native-image-picker/react-native-image-picker" },
            { label: "Android: request runtime permissions", url: "https://developer.android.com/training/permissions/requesting" },
          ],
          questions: [
            q(
              "Как ты работаешь с разрешениями (камера, уведомления, геолокация)?",
              "How do you handle permissions (camera, notifications, location)?",
              "Спрашиваю в момент, когда пользователь сам начал действие (нажал «сменить аватар»), а не на старте, и до системного диалога объясняю зачем. Обрабатываю все состояния: granted, denied, blocked/«не спрашивать снова» — тогда веду в настройки. На iOS обязательны usage descriptions в Info.plist (без них — краш или отказ ревью), на Android — `<uses-permission>` плюс runtime-запрос; с Android 13 уведомления тоже runtime-разрешение. Повторно iOS системный диалог не покажет.",
              "I ask when the user has started the action (tapped “change avatar”), not at launch, and explain why before the system dialog. I handle every state: granted, denied, blocked/“don't ask again” — then I send them to settings. On iOS, usage descriptions in Info.plist are mandatory (without them — a crash or review rejection); on Android — `<uses-permission>` plus a runtime request; since Android 13 notifications are a runtime permission too. iOS won't show the system dialog a second time."
            ),
            q(
              "Как загрузить аватар: multipart через свой API или presigned URL?",
              "How do you upload an avatar: multipart through your API or a presigned URL?",
              "Multipart через API прост, но тяжёлые файлы идут через ваш сервер — память, таймауты, трафик. Presigned URL: сервер проверяет права и выдаёт короткоживущую ссылку, клиент грузит файл прямо в хранилище (S3-совместимое), а потом сообщает API ключ файла. Перед загрузкой фото сжимают и уменьшают на клиенте — 12-мегапиксельный оригинал для аватара не нужен.",
              "Multipart through the API is simple, but heavy files pass through your server — memory, timeouts, traffic. Presigned URL: the server checks permissions and issues a short-lived URL, the client uploads straight to storage (S3-compatible), then tells the API the file key. Before upload the photo is compressed and resized on the client — a 12-megapixel original isn't needed for an avatar."
            ),
          ],
        },
        {
          id: "rn-settings-theme-i18n",
          title: t("Тёмная тема и i18n", "Dark theme and i18n"),
          kind: "learn",
          why: t(
            "Тема и язык — настройки, которые читаются до первого кадра: если они приходят асинхронно, пользователь видит вспышку светлой темы или английский текст. Переводы дёшево заложить сразу и дорого добавлять потом.",
            "Theme and language are settings read before the first frame: if they arrive asynchronously, the user sees a flash of the light theme or English text. Translations are cheap to build in early and expensive to add later."
          ),
          tasks: [
            t(
              "Тема: `dark:`-варианты NativeWind на токенах палитры; выбор «система/светлая/тёмная» в настройках через `useColorScheme` из NativeWind",
              "Theme: NativeWind `dark:` variants on the palette tokens; a “system/light/dark” choice in settings via NativeWind's `useColorScheme`"
            ),
            t(
              "Настройки в Zustand + MMKV — читаются синхронно, без вспышки при старте; цвет splash и StatusBar совпадают с темой",
              "Settings in Zustand + MMKV — read synchronously, no flash at startup; the splash and StatusBar colors match the theme"
            ),
            t(
              "i18next + react-i18next, язык устройства через react-native-localize; ключи иерархические по фиче (`cart.empty.title`) и литеральные в месте вызова — тогда скрипт найдёт неиспользуемые; ключи типизированы",
              "i18next + react-i18next, device language via react-native-localize; keys are hierarchical by feature (`cart.empty.title`) and literal at the call site — so a script can find unused ones; keys are typed"
            ),
            t(
              "Плюралы считает `Intl.PluralRules`: если движку его не хватает, i18next предупредит — полифил `@formatjs/intl-pluralrules` с данными нужных локалей; цены и даты через `Intl.NumberFormat` / `Intl.DateTimeFormat`",
              "Plurals come from `Intl.PluralRules`: if the engine lacks it, i18next warns — the `@formatjs/intl-pluralrules` polyfill with data for the needed locales; prices and dates via `Intl.NumberFormat` / `Intl.DateTimeFormat`"
            ),
            t(
              "Тест паритета: у второго языка ровно тот же набор ключей, что у основного; тесты экранов проверяют текст на языке по умолчанию, а не ключ",
              "A parity test: the second language has exactly the same key set as the primary one; screen tests check the default-language text, not the key"
            ),
            t(
              "RTL на будущее: в стилях логические `start`/`end` вместо `left`/`right`, направленные иконки зеркалятся",
              "RTL-ready: logical `start`/`end` instead of `left`/`right` in styles, directional icons are mirrored"
            ),
          ],
          done: t(
            "Холодный старт в тёмной теме без белой вспышки, смена языка устройства меняет язык, валюту и плюралы («1 товар / 2 товара / 5 товаров»), а тест паритета ключей зелёный.",
            "A cold start in dark mode without a white flash, changing the device language changes the language, currency and plurals (Russian “1 / 2 / 5 items” has 3 forms), and the key parity test is green."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["i18next", "react-native-localize", "@formatjs/intl-pluralrules", "NativeWind", "Zustand", "react-native-mmkv"],
          code: `// src/i18n/index.ts — полифил до инициализации i18next
import "@formatjs/intl-pluralrules/polyfill.js";
import "@formatjs/intl-pluralrules/locale-data/en.js";
import "@formatjs/intl-pluralrules/locale-data/ru.js";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLocales } from "react-native-localize";
i18n.use(initReactI18next).init({
  lng: getLocales()[0]?.languageCode ?? "en",
  fallbackLng: "en",
  resources: { en: { translation: en }, ru: { translation: ru } },
});`,
          links: [
            { label: "NativeWind", url: "https://www.nativewind.dev/" },
            { label: "react-i18next", url: "https://react.i18next.com/" },
            { label: "i18next: plurals", url: "https://www.i18next.com/translation-function/plurals" },
            { label: "FormatJS: Intl.PluralRules polyfill", url: "https://formatjs.github.io/docs/polyfills/intl-pluralrules/" },
            { label: "react-native-localize", url: "https://github.com/zoontek/react-native-localize" },
          ],
          questions: [
            q(
              "Почему при старте мигает светлая тема, хотя пользователь выбрал тёмную?",
              "Why does the light theme flash at startup even though the user chose dark?",
              "Настройка читается асинхронно (AsyncStorage), и первый кадр рендерится с дефолтом, а потом перекрашивается. Лечится синхронным чтением до первого рендера (MMKV), а splash держится, пока не готовы тема и сессия. Плюс нативный слой: цвет фона окна и splash должны совпадать с темой, иначе белая вспышка появится ещё до JS.",
              "The setting is read asynchronously (AsyncStorage), so the first frame renders with the default and then repaints. The fix is a synchronous read before the first render (MMKV), with the splash held until theme and session are ready. Plus the native layer: the window background and splash colors must match the theme, otherwise a white flash appears even before JS."
            ),
            q(
              "Как гарантировать, что в приложении нет захардкоженных строк и переводы не расходятся?",
              "How do you guarantee there are no hard-coded strings and translations don't drift apart?",
              "Правилом, а не договорённостью: ESLint запрещает голый текст в JSX, каждая строка (включая плейсхолдеры, ошибки и тексты кнопок) — ключ i18n. Ключи литеральные (`t(\"cart.empty.title\")`), без сборки из кусков вроде `t(\"status.\" + s)`, — тогда скрипт находит неиспользуемые, а поиск — использования. Тест паритета падает, если ключ есть в одном языке и нет в другом. И никакой склейки фраз из кусков: порядок слов в языках разный — только интерполяция `{{count}}` и плюралы.",
              "With a rule, not an agreement: ESLint bans bare text in JSX, and every string (placeholders, errors and button labels included) is an i18n key. Keys are literal (`t(\"cart.empty.title\")`), never assembled like `t(\"status.\" + s)` — so a script finds unused ones and search finds usages. A parity test fails when a key exists in one language but not the other. And no gluing phrases from pieces: word order differs between languages — only `{{count}}` interpolation and plurals."
            ),
          ],
        },
        {
          id: "rn-a11y",
          title: t("Доступность и различия платформ", "Accessibility and platform differences"),
          kind: "learn",
          why: t(
            "Экранные читалки и крупный шрифт — то, на чём ломается половина приложений. Заодно это хороший повод собрать список различий iOS и Android, которые учитываем в коде.",
            "Screen readers and large fonts are where half of apps break. It's also a good moment to collect the iOS vs Android differences we handle in code."
          ),
          tasks: [
            t(
              "`accessibilityRole`, `accessibilityLabel` (карточка: «Кроссовки, 4990 ₽»), `accessibilityState` у кнопок и чекбоксов фильтров",
              "`accessibilityRole`, `accessibilityLabel` (card: “Sneakers, $49.90”), `accessibilityState` on buttons and filter checkboxes"
            ),
            t(
              "Зоны нажатия ≥ 44pt / 48dp (`hitSlop`), контраст цветов темы по WCAG",
              "Touch targets ≥ 44pt / 48dp (`hitSlop`), theme color contrast per WCAG"
            ),
            t(
              "Пройти покупку (каталог → карточка → корзина → оформление) с VoiceOver и TalkBack",
              "Go through a purchase (catalog → product → cart → checkout) with VoiceOver and TalkBack"
            ),
            t(
              "Максимальный системный шрифт: ничего не обрезается; `maxFontSizeMultiplier` только где иначе никак",
              "The largest system font: nothing is cut off; `maxFontSizeMultiplier` only where there's no other way"
            ),
            t(
              "docs/platform-diff.md: различия iOS/Android, встреченные в проекте (тени, back, клавиатура, разрешения)",
              "docs/platform-diff.md: iOS/Android differences met in the project (shadows, back, keyboard, permissions)"
            ),
          ],
          done: t(
            "Покупка полностью проходится с VoiceOver и TalkBack, а при максимальном шрифте экраны не ломаются.",
            "A purchase can be completed fully with VoiceOver and TalkBack, and screens don't break at the largest font size."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["VoiceOver", "TalkBack"],
          links: [
            { label: "React Native: accessibility", url: "https://reactnative.dev/docs/accessibility" },
            { label: "React Native: platform-specific code", url: "https://reactnative.dev/docs/platform-specific-code" },
          ],
          questions: [
            q(
              "Как сделать RN-приложение доступным и как это проверить?",
              "How do you make an RN app accessible, and how do you verify it?",
              "Роли, подписи и состояния у интерактивных элементов, группировка карточки в один фокусируемый элемент (`accessible`), достаточные зоны нажатия и контраст, поддержка крупного шрифта, `accessibilityLiveRegion` / `announceForAccessibility` для динамических сообщений. Проверка — руками с VoiceOver и TalkBack на устройстве плюс RNTL-запросы `getByRole`, которые падают, если роли нет. Ловушка — подпись «Кнопка» у кнопки: роль читалка уже произносит.",
              "Roles, labels and states on interactive elements, grouping a card into one focusable element (`accessible`), adequate touch targets and contrast, large font support, `accessibilityLiveRegion` / `announceForAccessibility` for dynamic messages. Verification — by hand with VoiceOver and TalkBack on a device plus RNTL `getByRole` queries that fail when the role is missing. The trap is labeling a button “Button”: the screen reader already announces the role."
            ),
            q(
              "Какие различия iOS и Android ты учитываешь в коде?",
              "Which iOS vs Android differences do you handle in code?",
              "Аппаратная/жестовая кнопка «назад» на Android (`BackHandler`), тени (`shadow*` на iOS против `elevation` на Android), поведение клавиатуры, safe area и вырезы, runtime-разрешения и их формулировки, шрифты и `includeFontPadding`, пуши (каналы на Android, разрешение на iOS), фоновая работа. Разводим через `Platform.select` или файлы `.ios.tsx` / `.android.tsx`, а проверяем на обеих платформах в каждом PR.",
              "The hardware/gesture back button on Android (`BackHandler`), shadows (`shadow*` on iOS vs `elevation` on Android), keyboard behavior, safe areas and notches, runtime permissions and their wording, fonts and `includeFontPadding`, push (channels on Android, permission on iOS), background work. We branch via `Platform.select` or `.ios.tsx` / `.android.tsx` files and test on both platforms in every PR."
            ),
          ],
        },
      ],
    },
    /* ---------------- 9. Уведомления и ссылки ---------------- */

    /* ---------------- 9. Уведомления и ссылки ---------------- */
    {
      id: "rn-s9-notifications",
      title: t("Уведомления и ссылки", "Notifications and links"),
      emoji: "🔔",
      goal: t(
        "Покупатель получает пуш при смене статуса заказа и ответе поддержки — в foreground, background и при убитом приложении, а тап открывает нужный экран.",
        "The shopper gets a push when an order's status changes or support replies — in foreground, background and when killed — and a tap opens the right screen."
      ),
      steps: [
        {
          id: "rn-push-setup",
          title: t("Пуши: Firebase Messaging, APNs, разрешение", "Push: Firebase Messaging, APNs, permission"),
          kind: "learn",
          why: t(
            "В bare-проекте пуши — это нативная настройка: APNs-ключ, capabilities, конфиги Firebase на каждый флейвор, разрешение на Android 13+.",
            "In a bare project push is native setup: an APNs key, capabilities, Firebase configs per flavor, the Android 13+ permission."
          ),
          tasks: [
            t(
              "Firebase-проекты для dev/staging/prod; `GoogleService-Info.plist` и `google-services.json` на каждый вариант сборки",
              "Firebase projects for dev/staging/prod; `GoogleService-Info.plist` and `google-services.json` for each build variant"
            ),
            t(
              "iOS: APNs Auth Key (.p8) в Firebase, capabilities Push Notifications и Background Modes (remote notifications)",
              "iOS: the APNs Auth Key (.p8) in Firebase, the Push Notifications and Background Modes (remote notifications) capabilities"
            ),
            t(
              "`@react-native-firebase/app` + `messaging`: запрос разрешения после первого заказа (включая `POST_NOTIFICATIONS` на Android 13+)",
              "`@react-native-firebase/app` + `messaging`: ask for permission after the first order (including `POST_NOTIFICATIONS` on Android 13+)"
            ),
            t(
              "Токен устройства → `POST /devices` (vibe); `onTokenRefresh` обновляет его; logout удаляет",
              "Device token → `POST /devices` (vibe); `onTokenRefresh` updates it; logout deletes it"
            ),
          ],
          done: t(
            "Тестовый пуш из консоли Firebase приходит на реальные iPhone и Android, а токен устройства лежит на бэкенде.",
            "A test push from the Firebase console reaches real iPhone and Android devices, and the device token is stored on the backend."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["Firebase Cloud Messaging", "APNs"],
          links: [
            { label: "RNFirebase: Cloud Messaging", url: "https://rnfirebase.io/messaging/usage" },
            { label: "Android: notification permission", url: "https://developer.android.com/develop/ui/views/notifications/notification-permission" },
            { label: "FCM: architecture overview", url: "https://firebase.google.com/docs/cloud-messaging/fcm-architecture" },
          ],
          questions: [
            q(
              "Как устроены push-уведомления: путь от бэкенда до телефона?",
              "How do push notifications work: the path from the backend to the phone?",
              "Приложение регистрируется в APNs (iOS) и получает device token, Firebase SDK превращает его в FCM-токен; на Android токен выдаёт FCM напрямую. Приложение отправляет FCM-токен своему бэкенду, привязывая к пользователю и устройству. Бэкенд шлёт сообщение через FCM HTTP v1 API (Firebase Admin SDK), FCM доставляет на Android сам, а на iOS — через APNs. Токены меняются и протухают: `onTokenRefresh` и чистка невалидных токенов по ответу FCM обязательны.",
              "The app registers with APNs (iOS) and gets a device token, which the Firebase SDK maps to an FCM token; on Android FCM issues the token directly. The app sends the FCM token to its backend, tied to the user and device. The backend sends via the FCM HTTP v1 API (Firebase Admin SDK); FCM delivers on Android itself and via APNs on iOS. Tokens rotate and expire: `onTokenRefresh` and cleaning up invalid tokens based on FCM responses are mandatory."
            ),
          ],
        },
        {
          id: "rn-push-handling",
          title: t("Пуш о статусе заказа: foreground, background, killed", "Order status push: foreground, background, killed"),
          kind: "learn",
          why: t(
            "Пуш, который не открывает нужный заказ или не показывается, пока приложение открыто, — частый баг. Три состояния приложения обрабатываются тремя разными API.",
            "A push that doesn't open the right order or isn't shown while the app is open is a common bug. The three app states are handled by three different APIs."
          ),
          tasks: [
            t(
              "Бэкенд (vibe): смена статуса заказа и ответ поддержки → пуш через Firebase Admin SDK с `data: { orderId }`; удаление невалидных токенов",
              "Backend (vibe): an order status change or support reply → a push via the Firebase Admin SDK with `data: { orderId }`; delete invalid tokens"
            ),
            t(
              "Foreground: `onMessage` + Notifee `displayNotification` с Android-каналом «Заказы»",
              "Foreground: `onMessage` + Notifee `displayNotification` with an “Orders” Android channel"
            ),
            t(
              "Тап из background: `onNotificationOpenedApp`; из killed: `getInitialNotification` → навигация после готовности навигатора",
              "Tap from background: `onNotificationOpenedApp`; from killed: `getInitialNotification` → navigate once the navigator is ready"
            ),
            t(
              "`setBackgroundMessageHandler` регистрировать в `index.js` до `AppRegistry`; инвалидировать кэш заказа при пуше",
              "Register `setBackgroundMessageHandler` in `index.js` before `AppRegistry`; invalidate the order cache on push"
            ),
          ],
          done: t(
            "Пуш о статусе заказа приходит во всех трёх состояниях на обеих платформах, и тап всегда открывает этот заказ.",
            "The order status push arrives in all three states on both platforms, and a tap always opens that order."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["Firebase Cloud Messaging", "Notifee"],
          links: [
            { label: "RNFirebase: Cloud Messaging", url: "https://rnfirebase.io/messaging/usage" },
            { label: "Notifee", url: "https://notifee.app/" },
          ],
          questions: [
            q(
              "Как обрабатываются пуши в foreground, background и при убитом приложении?",
              "How are pushes handled in foreground, background and when the app is killed?",
              "Foreground: система уведомление не показывает — приходит `onMessage`, и показываем сами (Notifee) или in-app баннером. Background/killed: notification-сообщение показывает система; тап — `onNotificationOpenedApp` (из фона) или `getInitialNotification` (холодный старт), и навигировать можно только после готовности навигатора. Data-only сообщения в фоне идут в `setBackgroundMessageHandler`, но iOS доставляет их негарантированно. Ловушка — забыть холодный старт: тап открывает главный экран вместо заказа.",
              "Foreground: the system doesn't show the notification — `onMessage` fires, and we display it ourselves (Notifee) or as an in-app banner. Background/killed: a notification message is shown by the system; a tap fires `onNotificationOpenedApp` (from background) or `getInitialNotification` (cold start), and you can navigate only once the navigator is ready. Data-only messages in the background go to `setBackgroundMessageHandler`, but iOS doesn't guarantee their delivery. The trap is forgetting the cold start: the tap opens home instead of the order."
            ),
            q(
              "Что можно делать в фоне на iOS и Android?",
              "What can you do in the background on iOS and Android?",
              "JS в фоне не живёт постоянно: ОС усыпляет и убивает приложение. Периодические задачи — BGTaskScheduler на iOS (ОС сама решает когда и даёт секунды) и WorkManager на Android; долгие загрузки — нативными фоновыми сессиями или foreground service на Android. Тихий пуш — только подсказка синхронизироваться, без гарантии. Всё критичное (оплата, отправка заказа) делаем, пока приложение активно, или на сервере.",
              "JS doesn't run continuously in the background: the OS suspends and kills the app. Periodic work — BGTaskScheduler on iOS (the OS decides when and gives seconds) and WorkManager on Android; long transfers — native background sessions or a foreground service on Android. A silent push is only a hint to sync, with no guarantee. Anything critical (payment, placing an order) happens while the app is active or on the server."
            ),
          ],
        },
        {
          id: "rn-password-reset-link",
          title: t("Сброс пароля по ссылке в приложение", "Password reset via a link into the app"),
          kind: "learn",
          why: t(
            "Сброс пароля — частая дыра: перебор email, вечные токены, сессии без отзыва. Ссылка из письма открывает экран сброса прямо в приложении через уже настроенные Universal/App Links.",
            "Password reset is a common hole: email enumeration, never-expiring tokens, sessions not revoked. The email link opens the reset screen right in the app via the Universal/App Links already set up."
          ),
          tasks: [
            t(
              "Бэкенд (vibe): одноразовый токен сброса, хранится хэшем, живёт 15–30 минут; письмо через почтовый сервис",
              "Backend (vibe): a one-time reset token stored as a hash, valid for 15–30 minutes; email via a mail provider"
            ),
            t(
              "Одинаковый ответ, есть такой email или нет — защита от перебора пользователей",
              "The same response whether or not the email exists — protection from user enumeration"
            ),
            t(
              "Маршрут `reset?token=…` в `linking`; токен не логировать и не класть в аналитику",
              "A `reset?token=…` route in `linking`; never log the token or send it to analytics"
            ),
            t(
              "После смены пароля отозвать все сессии пользователя",
              "Revoke all of the user's sessions after the password change"
            ),
          ],
          done: t(
            "Ссылка из письма открывает экран сброса в приложении, повторно не работает, а старые сессии разлогинены.",
            "The email link opens the reset screen in the app, doesn't work a second time, and old sessions are logged out."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["NestJS", "React Navigation"],
          links: [
            {
              label: "OWASP: Forgot Password Cheat Sheet",
              url: "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html",
            },
          ],
          questions: [
            q(
              "Какие ошибки чаще всего допускают в сбросе пароля?",
              "What are the most common mistakes in password reset?",
              "Разные ответы для существующего и несуществующего email (перебор пользователей), токены без срока жизни или многоразовые, хранение токена в базе открытым текстом, токен в логах и аналитике, отсутствие отзыва сессий после смены пароля и отсутствие лимитов на запросы сброса. В мобилке добавляется перехват ссылки через custom scheme — поэтому только Universal/App Links.",
              "Different responses for existing and non-existing emails (user enumeration), tokens without expiry or reusable ones, storing the token in plain text in the database, the token in logs and analytics, no session revocation after the change and no rate limit on reset requests. On mobile add link hijacking via a custom scheme — hence Universal/App Links only."
            ),
          ],
        },
      ],
    },
    /* ---------------- 10. Чат поддержки ---------------- */

    /* ---------------- 10. Чат поддержки ---------------- */
    {
      id: "rn-s10-chat",
      title: t("Чат поддержки", "Support chat"),
      emoji: "💬",
      goal: t(
        "Покупатель пишет в поддержку по заказу: сообщения приходят в реальном времени, история листается вверх, а написанное в офлайне уходит при появлении сети без дублей.",
        "A shopper messages support about an order: messages arrive in real time, history scrolls upward, and messages written offline go out when the network returns without duplicates."
      ),
      steps: [
        {
          id: "rn-chat-realtime",
          title: t("Реалтайм: WebSocket и жизненный цикл приложения", "Real time: WebSocket and the app lifecycle"),
          kind: "learn",
          why: t(
            "Чат с офлайн-режимом — классическая задача mobile system design. Сокет живёт, пока приложение активно: ОС усыпляет его в фоне, а сеть меняется между Wi‑Fi и LTE.",
            "A chat with offline mode is the classic mobile system design task. A socket lives while the app is active: the OS suspends it in the background, and the network switches between Wi‑Fi and LTE."
          ),
          tasks: [
            t(
              "Бэкенд (vibe): WebSocket-gateway в Nest (комнаты по заказу), авторизация сокета access-токеном, `POST /chats/:id/messages` для надёжной отправки",
              "Backend (vibe): a Nest WebSocket gateway (rooms per order), socket auth with the access token, `POST /chats/:id/messages` for reliable sending"
            ),
            t(
              "Клиент: подключение при `AppState === \"active\"`, закрытие в фоне; переподключение с backoff + jitter",
              "Client: connect when `AppState === \"active\"`, close in the background; reconnect with backoff + jitter"
            ),
            t(
              "После переподключения — догрузить пропущенное по `sinceId`/курсору, а не полагаться на сокет",
              "After reconnecting — fetch what was missed via `sinceId`/cursor instead of relying on the socket"
            ),
            t(
              "Входящие сообщения писать в Query-кэш (`setQueryData`), а не в отдельный стор",
              "Write incoming messages into the Query cache (`setQueryData`), not a separate store"
            ),
          ],
          done: t(
            "Сообщения из веб-админки приходят в приложение мгновенно, а после 5 минут в фоне чат догружает всё пропущенное.",
            "Messages from the web admin arrive in the app instantly, and after 5 minutes in the background the chat catches up on everything missed."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["WebSocket", "NestJS", "AppState", "TanStack Query"],
          links: [
            { label: "NestJS: gateways", url: "https://docs.nestjs.com/websockets/gateways" },
            { label: "React Native: AppState", url: "https://reactnative.dev/docs/appstate" },
            { label: "React Native: networking", url: "https://reactnative.dev/docs/network" },
          ],
          questions: [
            q(
              "Спроектируй чат с офлайн-режимом: из каких частей он состоит?",
              "Design a chat with offline mode: what are its parts?",
              "Транспорт: WebSocket для входящих, пока приложение активно, и push, когда оно в фоне или убито. Локальное хранилище истории (SQLite или кэш на MMKV) — экран открывается мгновенно из него. Outbox: исходящие пишутся локально со статусом «отправляется» и `clientId`, уходят по HTTP с idempotency key, ретраи с backoff. Синхронизация: после переподключения догружаем пропущенное по курсору, порядок определяет серверный `seq`, а не часы клиента.",
              "Transport: WebSocket for incoming messages while the app is active, and push when it's in the background or killed. Local history storage (SQLite or an MMKV-backed cache) — the screen opens instantly from it. Outbox: outgoing messages are written locally with a “sending” status and a `clientId`, sent over HTTP with an idempotency key, with backoff retries. Sync: after reconnecting we fetch what was missed by cursor, and ordering comes from a server `seq`, not the client's clock."
            ),
            q(
              "Почему не держать WebSocket открытым в фоне?",
              "Why not keep the WebSocket open in the background?",
              "ОС этого не позволяет: iOS приостанавливает приложение через несколько секунд после ухода в фон, Android ограничивает сеть в Doze и может убить процесс. Даже если удалось — это расход батареи. Правильно: закрыть сокет в фоне, о новых сообщениях сообщать пушем, а при возвращении в `active` переподключиться и догрузить пропущенное.",
              "The OS doesn't allow it: iOS suspends the app a few seconds after it goes to the background, and Android restricts network in Doze and may kill the process. Even if it worked — battery drain. The right way: close the socket in the background, notify about new messages via push, and on return to `active` reconnect and fetch what was missed."
            ),
          ],
        },
        {
          id: "rn-chat-history",
          title: t("История: перевёрнутый список и пагинация вверх", "History: an inverted list and paging upward"),
          kind: "learn",
          why: t(
            "Лента чата листается вверх в прошлое, а новые сообщения появляются снизу — одновременно. Неправильная пагинация даёт дубли и прыжки скролла.",
            "A chat feed scrolls up into the past while new messages appear at the bottom — at the same time. Wrong pagination causes duplicates and scroll jumps."
          ),
          tasks: [
            t(
              "Перевёрнутый список (`inverted` в FlatList/FlashList), `onEndReached` грузит более старые страницы",
              "An inverted list (`inverted` in FlatList/FlashList), `onEndReached` loads older pages"
            ),
            t(
              "API (vibe): `GET /chats/:id/messages?before=<id>&limit=30` — курсор по id, не offset",
              "API (vibe): `GET /chats/:id/messages?before=<id>&limit=30` — a cursor on id, not offset"
            ),
            t(
              "Новые сообщения из сокета добавляются в первую страницу; дедупликация по `id`/`clientId`",
              "New socket messages are added to the first page; deduplicate by `id`/`clientId`"
            ),
            t(
              "Разделители дат и группировка подряд идущих сообщений — через `getItemType` / тип элемента",
              "Date separators and grouping consecutive messages via `getItemType` / item types"
            ),
          ],
          done: t(
            "Чат с 1000 сообщений листается вверх без прыжков, а новое сообщение во время листания не создаёт дублей.",
            "A chat with 1,000 messages scrolls up without jumps, and a new message arriving mid-scroll creates no duplicates."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["FlashList", "TanStack Query"],
          links: [{ label: "FlashList", url: "https://shopify.github.io/flash-list/" }],
          questions: [
            q(
              "История чата грузится страницами, а новые сообщения приходят постоянно. Какую пагинацию выбрать?",
              "Chat history loads in pages while new messages keep arriving. Which pagination do you pick?",
              "Курсорную по id/`seq` сообщения: «дай 30 до сообщения X». Offset ломается, потому что каждое новое сообщение сдвигает все смещения — страницы начинают повторять сообщения. Новые сообщения сверху приходят отдельным каналом (сокет или «после Y»), а склейка дедуплицирует по id.",
              "Cursor-based on the message id/`seq`: “give me 30 before message X”. Offset breaks because every new message shifts all offsets — pages start repeating messages. New messages arrive through a separate channel (socket or “after Y”), and merging deduplicates by id."
            ),
          ],
        },
        {
          id: "rn-chat-offline",
          title: t("Офлайн-отправка, статусы и доставка в фоне", "Offline sending, statuses and background delivery"),
          kind: "learn",
          why: t(
            "Сообщение, написанное в лифте, не должно потеряться или уйти дважды. А когда приложение в фоне, единственный надёжный канал на iOS — пуш.",
            "A message written in an elevator must not be lost or sent twice. And when the app is in the background, the only reliable channel on iOS is push."
          ),
          tasks: [
            t(
              "Исходящее сразу в UI со статусом `sending` и `clientId`; outbox персистится в MMKV",
              "An outgoing message appears in the UI immediately with a `sending` status and a `clientId`; the outbox persists in MMKV"
            ),
            t(
              "Отправка с `Idempotency-Key = clientId`; ответ сервера заменяет локальное сообщение по `clientId`",
              "Send with `Idempotency-Key = clientId`; the server response replaces the local message by `clientId`"
            ),
            t(
              "Статусы `sending → sent → read`, `failed` с кнопкой «повторить»",
              "Statuses `sending → sent → read`, `failed` with a “retry” button"
            ),
            t(
              "Пуш на новое сообщение поддержки, когда пользователь не в сети сокета (пуши настроены на этапе уведомлений)",
              "A push for a new support message when the user isn't on the socket (push was set up in the notifications stage)"
            ),
          ],
          done: t(
            "Сообщения, написанные в авиарежиме, уходят ровно один раз после включения сети, а ответ поддержки в фоне приходит пушем.",
            "Messages written in airplane mode go out exactly once after the network returns, and a support reply in the background arrives as a push."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["react-native-mmkv", "NetInfo"],
          links: [{ label: "RNFirebase: Cloud Messaging", url: "https://rnfirebase.io/messaging/usage" }],
          questions: [
            q(
              "Как доставлять новые сообщения чата, когда приложение в фоне на iOS?",
              "How do you deliver new chat messages while the app is in the background on iOS?",
              "Через APNs-пуш с видимым уведомлением: сокет в фоне не живёт, а iOS не даёт держать соединение. Тихие пуши (`content-available`) iOS троттлит и не гарантирует, поэтому на них нельзя строить доставку — только как подсказку подтянуть данные. Полную синхронизацию делаем при открытии приложения или чата.",
              "Via an APNs push with a visible notification: the socket doesn't live in the background, and iOS won't let you keep a connection. iOS throttles silent pushes (`content-available`) and doesn't guarantee them, so delivery can't be built on them — only as a hint to fetch data. Full sync happens when the app or chat is opened."
            ),
            q(
              "Два устройства пишут в один чат офлайн. Как разрешаются конфликты и порядок?",
              "Two devices write to the same chat offline. How are conflicts and ordering resolved?",
              "Сообщения — append-only, поэтому конфликтов редактирования нет, есть только порядок. Порядок задаёт сервер (`seq` или время приёма), а не часы клиента, которые врут; после синхронизации локальная лента пересортировывается. Для редактируемых сущностей (корзина, профиль) выбирают явную стратегию: last-write-wins по серверной версии или отказ с 409 и показ конфликта пользователю.",
              "Messages are append-only, so there are no edit conflicts, only ordering. The server sets the order (`seq` or receive time), not the client's clock, which lies; after sync the local feed is re-sorted. For editable entities (cart, profile) you choose an explicit strategy: last-write-wins by server version, or rejecting with 409 and showing the conflict to the user."
            ),
          ],
        },
      ],
    },
    /* ---------------- 11. AI-помощник по товарам ---------------- */

    /* ---------------- 11. AI-помощник по товарам ---------------- */
    {
      id: "rn-s11-ai",
      title: t("AI-помощник по товарам", "AI product assistant"),
      emoji: "🤖",
      goal: t(
        "На карточке товара есть «Спросить AI»: ответ стримится по словам, запрос можно отменить, ключ провайдера никогда не попадает в приложение, а стоимость под контролем.",
        "The product page has “Ask AI”: the answer streams word by word, the request can be cancelled, the provider key never reaches the app, and cost is under control."
      ),
      steps: [
        {
          id: "rn-ai-proxy",
          title: t("Свой AI-прокси на бэкенде", "Your own AI proxy on the backend"),
          kind: "vibe",
          why: t(
            "Приложение → свой бэкенд → AI-провайдер: только так ключ не утекает, а лимиты, логирование и контекст товара контролирует сервер. Бэкенд вайбкодим, архитектуру понимаем.",
            "App → your backend → AI provider: it's the only way the key doesn't leak, and the server controls limits, logging and product context. We vibe-code the backend but understand the architecture."
          ),
          tasks: [
            t(
              "`POST /ai/ask { productId, question }` с авторизацией; ключ провайдера — только в переменных хостинга",
              "`POST /ai/ask { productId, question }` with auth; the provider key lives only in the host's variables"
            ),
            t(
              "Сервер сам подставляет данные товара в промпт (клиент присылает только id и вопрос)",
              "The server injects the product data into the prompt itself (the client sends only the id and question)"
            ),
            t(
              "Стриминг ответа клиенту (SSE или chunked), лимит токенов на ответ и rate limit на пользователя",
              "Stream the response to the client (SSE or chunked), a token limit per answer and a per-user rate limit"
            ),
            t(
              "Логировать стоимость запросов; дневной бюджет и выключение фичи флагом",
              "Log request cost; a daily budget and a flag to switch the feature off"
            ),
          ],
          done: t(
            "В бандле приложения нет ключа провайдера, а 100 запросов подряд от одного пользователя упираются в 429.",
            "The app bundle contains no provider key, and 100 back-to-back requests from one user hit 429."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["NestJS", "Claude Code"],
          links: [
            { label: "NestJS: rate limiting", url: "https://docs.nestjs.com/security/rate-limiting" },
            { label: "MDN: Server-sent events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events" },
          ],
          questions: [
            q(
              "Почему нельзя звать AI-провайдера прямо из приложения с ключом в `.env`?",
              "Why can't the app call the AI provider directly with the key in `.env`?",
              "Ключ окажется в бандле, его достанут из APK за минуту и будут жечь ваш бюджет. Кроме того, без сервера нет лимитов на пользователя, контроля промпта (клиент может отправить что угодно), логов и возможности сменить модель или провайдера без релиза. Правильная схема: приложение → свой бэкенд с авторизацией и лимитами → провайдер.",
              "The key would end up in the bundle, be pulled out of the APK in a minute and burn your budget. Also, without a server there are no per-user limits, no prompt control (the client can send anything), no logs, and no way to change the model or provider without a release. The right setup: app → your backend with auth and limits → provider."
            ),
          ],
        },
        {
          id: "rn-ai-streaming",
          title: t("Стриминг в RN: инкрементальный рендер и отмена", "Streaming in RN: incremental render and cancellation"),
          kind: "learn",
          why: t(
            "Стриминг делает ответ живым, но обновление state на каждый токен кладёт JS-поток. Нужны батчинг, отмена и аккуратная работа с сетью в RN.",
            "Streaming makes the answer feel alive, but updating state on every token chokes the JS thread. You need batching, cancellation and careful networking in RN."
          ),
          tasks: [
            t(
              "Проверить, как в вашей версии RN читать поток (`response.body` или XHR с `onprogress`/SSE-библиотека), и выбрать способ",
              "Check how your RN version can read a stream (`response.body` or XHR with `onprogress`/an SSE library) and pick one"
            ),
            t(
              "Копить чанки в ref и сбрасывать в state раз в ~50–100 мс (или на `requestAnimationFrame`), а не на каждый токен",
              "Accumulate chunks in a ref and flush to state every ~50–100 ms (or on `requestAnimationFrame`), not on every token"
            ),
            t(
              "Кнопка «Стоп» и уход с экрана вызывают `AbortController.abort()`; сервер прекращает генерацию",
              "The “Stop” button and leaving the screen call `AbortController.abort()`; the server stops generating"
            ),
            t(
              "Состояния: печатает / готово / ошибка / отменено; ответ рендерится как Markdown без тормозов",
              "States: typing / done / error / cancelled; the answer renders as Markdown without lag"
            ),
          ],
          done: t(
            "Ответ стримится плавно на среднем Android (JS FPS не проседает), а «Стоп» обрывает запрос и на сервере.",
            "The answer streams smoothly on a mid-range Android (JS FPS doesn't drop), and “Stop” aborts the request on the server too."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["AbortController", "Perf Monitor"],
          code: `const buf = useRef("");
const [text, setText] = useState("");
useEffect(() => {
  const id = setInterval(() => setText(buf.current), 80); // батчим токены
  return () => clearInterval(id);
}, []);
// onChunk: buf.current += chunk;  onStop: controller.abort();`,
          links: [
            { label: "React Native: networking", url: "https://reactnative.dev/docs/network" },
            { label: "MDN: AbortController", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController" },
          ],
          questions: [
            q(
              "Почему `setState` на каждый токен стрима — плохая идея и как правильно?",
              "Why is `setState` on every streamed token a bad idea, and what's the right way?",
              "Токены приходят десятками в секунду: каждый вызывает ререндер и, возможно, перепарсинг Markdown всего ответа — JS-поток занят, ввод и анимации на JS тормозят. Правильно копить чанки в ref и обновлять state пачками по таймеру или кадру, а тяжёлый рендер (Markdown) мемоизировать по завершённым абзацам. Глазу 10–20 обновлений в секунду достаточно.",
              "Tokens arrive dozens per second: each triggers a re-render and possibly re-parsing the whole answer's Markdown — the JS thread is busy, and input and JS animations lag. The right way is to accumulate chunks in a ref and update state in batches on a timer or frame, memoizing heavy rendering (Markdown) per finished paragraph. 10–20 updates per second is plenty for the eye."
            ),
          ],
        },
        {
          id: "rn-ai-guardrails",
          title: t("Guardrails, стоимость, evals и правила сторов", "Guardrails, cost, evals and store rules"),
          kind: "vibe",
          why: t(
            "AI-фича в проде — это не только промпт: модель может выдумать характеристики, пользователь — попробовать prompt injection, а счёт — вырасти за ночь. Сторы требуют раскрывать передачу данных.",
            "An AI feature in production is more than a prompt: the model can invent specs, the user can try prompt injection, and the bill can grow overnight. The stores require disclosing data sharing."
          ),
          tasks: [
            t(
              "Системный промпт: отвечать только по данным товара, «не знаю», если данных нет; фильтр тем вне магазина",
              "System prompt: answer only from the product data, say “I don't know” when data is missing; filter off-topic requests"
            ),
            t(
              "Набор из 20–30 eval-вопросов (включая попытки injection) и прогон при смене промпта или модели",
              "A set of 20–30 eval questions (including injection attempts) run whenever the prompt or model changes"
            ),
            t(
              "Не отправлять провайдеру персональные данные; раскрыть передачу в App Privacy / Data safety и политике",
              "Don't send personal data to the provider; disclose the sharing in App Privacy / Data safety and the policy"
            ),
            t(
              "ADR: облако или on-device модель — качество, задержка, приватность, размер приложения",
              "ADR: cloud or on-device model — quality, latency, privacy, app size"
            ),
            t(
              "Кнопки «полезно / не полезно» → событие аналитики для оценки качества",
              "“Helpful / not helpful” buttons → an analytics event to measure quality"
            ),
          ],
          done: t(
            "Eval-набор проходит, попытки injection не выводят модель за рамки магазина, а передача данных раскрыта в сторах.",
            "The eval set passes, injection attempts don't take the model outside the shop's scope, and data sharing is disclosed in the stores."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["Claude Code", "Firebase Analytics"],
          links: [
            { label: "OWASP Top 10 for LLM Applications", url: "https://genai.owasp.org/llm-top-10/" },
            { label: "App Review Guidelines", url: "https://developer.apple.com/app-store/review/guidelines/" },
          ],
          questions: [
            q(
              "Что нужно, чтобы AI-фичу можно было выпускать в прод?",
              "What does it take for an AI feature to be production-ready?",
              "Ключ и промпт на сервере, лимиты и бюджет со стоп-краном (флаг), guardrails на вход и выход (тематика, injection, «не знаю» вместо выдумки), eval-набор как регрессионные тесты при смене модели, метрики качества от пользователей и логирование без персональных данных. Плюс приватность: что уходит провайдеру, раскрытие в сторах и политике. Без evals любое изменение промпта — релиз вслепую.",
              "Key and prompt on the server, limits and a budget with a kill switch (flag), input and output guardrails (topic, injection, “I don't know” instead of making things up), an eval set as regression tests when the model changes, quality metrics from users and logging without personal data. Plus privacy: what goes to the provider, disclosure in the stores and policy. Without evals every prompt change is a blind release."
            ),
            q(
              "On-device модель или облачная — как выбираешь?",
              "On-device or cloud model — how do you choose?",
              "Облако — лучшее качество и простое обновление, но задержка, стоимость за запрос и данные уходят третьей стороне. On-device — приватность, офлайн и нулевая цена запроса, но модели меньше и слабее, растёт размер приложения и нагрузка на батарею, а на старых устройствах может не работать. Для вопросов по товару с данными каталога — облако; для простых задач (классификация, автодополнение) с чувствительными данными — смотреть в сторону on-device.",
              "Cloud — the best quality and easy updates, but latency, per-request cost and data going to a third party. On-device — privacy, offline and zero per-request cost, but smaller, weaker models, a bigger app, battery load, and it may not run on old devices. For product questions over catalog data — cloud; for simple tasks (classification, autocomplete) with sensitive data — look at on-device."
            ),
          ],
        },
      ],
    },
    /* ---------------- 12. Свой нативный модуль ---------------- */

    /* ---------------- 12. Свой нативный модуль ---------------- */
    {
      id: "rn-s12-native",
      title: t("Свой нативный модуль", "Your own native module"),
      emoji: "⚙️",
      goal: t(
        "Разобраться в New Architecture, написать свой Turbo Module для тактильного отклика «в корзину» и обновить RN по Upgrade Helper.",
        "Understand the New Architecture, write your own Turbo Module for “add to cart” haptic feedback and upgrade RN with the Upgrade Helper."
      ),
      steps: [
        {
          id: "rn-new-architecture",
          title: t("New Architecture: Fabric, TurboModules, Codegen, bridgeless", "New Architecture: Fabric, TurboModules, Codegen, bridgeless"),
          kind: "learn",
          why: t(
            "В свежем RN New Architecture включена по умолчанию, и от неё зависят библиотеки, которые мы возьмём дальше (FlashList v2, Reanimated, MMKV). Это вопрос почти на каждом RN-собеседовании.",
            "In current RN the New Architecture is on by default, and the libraries we'll use later (FlashList v2, Reanimated, MMKV) depend on it. It's a question in almost every RN interview."
          ),
          tasks: [
            t(
              "Прочитать раздел New Architecture и объяснить своими словами: JSI, Fabric, TurboModules, Codegen, bridgeless",
              "Read the New Architecture section and explain in your own words: JSI, Fabric, TurboModules, Codegen, bridgeless"
            ),
            t(
              "Проверить `newArchEnabled=true` в android/gradle.properties и что Podfile ничего не отключает",
              "Check `newArchEnabled=true` in android/gradle.properties and that the Podfile doesn't disable anything"
            ),
            t(
              "Убедиться, что движок — Hermes, и открыть React Native DevTools (`j` в терминале Metro)",
              "Make sure the engine is Hermes and open React Native DevTools (`j` in the Metro terminal)"
            ),
            t(
              "Каждую новую нативную зависимость проверять на поддержку New Architecture в React Native Directory",
              "Check every new native dependency for New Architecture support in React Native Directory"
            ),
          ],
          done: t(
            "Объясняешь другу за 3 минуты, чем bridge отличался от JSI, и показываешь, где в проекте включена New Architecture.",
            "You explain to your friend in 3 minutes how the bridge differed from JSI and show where the New Architecture is enabled in the project."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["Hermes", "React Native DevTools"],
          links: [
            { label: "React Native: New Architecture", url: "https://reactnative.dev/docs/the-new-architecture/landing-page" },
            { label: "React Native Directory", url: "https://reactnative.directory/" },
            { label: "React Native DevTools", url: "https://reactnative.dev/docs/react-native-devtools" },
          ],
          questions: [
            q(
              "Расскажи про New Architecture в одном абзаце.",
              "Explain the New Architecture in one paragraph.",
              "Старый bridge гонял асинхронные JSON-сообщения пачками между JS и нативкой — сериализация, задержки, никаких синхронных вызовов. JSI — C++-интерфейс, через который JS держит прямые ссылки на нативные объекты и может вызывать их синхронно. На нём стоят Fabric (новый рендерер, синхронный layout, поддержка concurrent-фич React) и TurboModules (лениво загружаемые нативные модули), а Codegen генерирует типизированные C++/Kotlin/ObjC-интерфейсы из TS-спек. Bridgeless — режим, где старого bridge нет вовсе.",
              "The old bridge passed async JSON messages in batches between JS and native — serialization, latency, no synchronous calls. JSI is a C++ interface through which JS holds direct references to native objects and can call them synchronously. On top of it sit Fabric (the new renderer, synchronous layout, support for React's concurrent features) and TurboModules (lazily loaded native modules), while Codegen generates typed C++/Kotlin/ObjC interfaces from TS specs. Bridgeless is the mode where the old bridge is gone entirely."
            ),
            q(
              "Библиотека не поддерживает New Architecture. Что делаешь?",
              "A library doesn't support the New Architecture. What do you do?",
              "Сначала проверяю React Native Directory и issues: часто есть свежая версия или форк. Interop-слой позволяет многим старым модулям работать и в новой архитектуре, но это временный костыль, и в последних версиях RN откатиться на старую архитектуру уже нельзя. Если библиотека мертва — замена или свой Turbo Module на нужные 2–3 метода; это обычно дешевле, чем держать проект на старой версии RN.",
              "First I check React Native Directory and issues: there's often a newer version or a fork. The interop layer lets many old modules work in the new architecture, but it's a temporary crutch, and recent RN versions no longer let you fall back to the old architecture. If the library is dead — replace it or write a Turbo Module for the 2–3 methods you need; that's usually cheaper than keeping the project on an old RN version."
            ),
          ],
        },
        {
          id: "rn-native-turbo-module",
          title: t("Turbo Module NativeHaptics: Codegen + Kotlin + Objective-C++", "Turbo Module NativeHaptics: Codegen + Kotlin + Objective-C++"),
          kind: "learn",
          why: t(
            "Свой нативный модуль — главный навык, который даёт bare: когда нужной библиотеки нет или она тянет лишнее, пишете сами. Codegen генерирует типизированные интерфейсы из TS-спеки.",
            "Writing a native module is the key skill bare gives you: when the library you need doesn't exist or drags in too much, you write it. Codegen generates typed interfaces from a TS spec."
          ),
          tasks: [
            t(
              "TS-спека `specs/NativeHaptics.ts` (`impact(style)`, `isSupported()`) и `codegenConfig` в package.json",
              "A TS spec `specs/NativeHaptics.ts` (`impact(style)`, `isSupported()`) and `codegenConfig` in package.json"
            ),
            t(
              "iOS: класс на Objective-C++ (`.mm`) с `UIImpactFeedbackGenerator`, реализующий сгенерированный протокол",
              "iOS: an Objective-C++ (`.mm`) class with `UIImpactFeedbackGenerator` implementing the generated protocol"
            ),
            t(
              "Android: Kotlin-класс от сгенерированного `NativeHapticsSpec` (`performHapticFeedback`/`Vibrator`), регистрация через ReactPackage",
              "Android: a Kotlin class extending the generated `NativeHapticsSpec` (`performHapticFeedback`/`Vibrator`), registered via a ReactPackage"
            ),
            t(
              "Вызывать при «В корзину» вместе с анимацией; Jest-мок модуля",
              "Call it on “Add to cart” together with the animation; a Jest mock of the module"
            ),
            t(
              "Поменять сигнатуру в спеке, не трогая нативку, и посмотреть, как падает сборка",
              "Change the signature in the spec without touching native code and watch the build fail"
            ),
          ],
          done: t(
            "Кнопка «В корзину» даёт тактильный отклик на iPhone и Android, а рассинхрон спеки и нативки ломает сборку.",
            "The “Add to cart” button gives haptic feedback on iPhone and Android, and a spec/native mismatch breaks the build."
          ),
          estimate: t("3–4 вечера", "3–4 evenings"),
          tools: ["Codegen", "Kotlin", "Objective-C++", "Xcode", "Android Studio"],
          code: `// apps/mobile/specs/NativeHaptics.ts
import type { TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

export interface Spec extends TurboModule {
  impact(style: string): void;
  isSupported(): boolean;
}

export default TurboModuleRegistry.getEnforcing<Spec>("NativeHaptics");`,
          links: [
            { label: "React Native: Turbo Native Modules", url: "https://reactnative.dev/docs/turbo-native-modules-introduction" },
            { label: "React Native: what is Codegen", url: "https://reactnative.dev/docs/the-new-architecture/what-is-codegen" },
          ],
          questions: [
            q(
              "Когда нужен свой нативный модуль и как ты его напишешь?",
              "When do you need your own native module, and how would you write it?",
              "Когда нужного API нет в RN и в поддерживаемых библиотеках, библиотека мертва или не поддерживает New Architecture, или нужна производительность (тяжёлые вычисления, работа с файлами). Пишу TS-спеку, Codegen генерирует интерфейсы, реализую на Kotlin и Objective-C++/Swift, регистрирую, покрываю Jest-моком и проверяю на обеих платформах в Release. Сначала всегда ищу готовое в React Native Directory — свой модуль придётся поддерживать при каждом апгрейде.",
              "When the API you need isn't in RN or in maintained libraries, a library is dead or doesn't support the New Architecture, or you need performance (heavy computation, file work). I write a TS spec, Codegen generates the interfaces, I implement it in Kotlin and Objective-C++/Swift, register it, cover it with a Jest mock and test on both platforms in Release. I always check React Native Directory first — your own module has to be maintained on every upgrade."
            ),
            q(
              "В спеке `readLargeFile(path): string` (~200 мс), вызывается прямо в обработчике. Что произойдёт?",
              "The spec has `readLargeFile(path): string` (~200 ms), called right in a handler. What happens?",
              "Синхронный метод через JSI блокирует JS-поток на всё время выполнения: 200 мс — это ~12 пропущенных кадров, интерфейс на JS замирает, нажатия не обрабатываются. JSI позволяет синхронные вызовы, но это не значит, что ими стоит пользоваться для тяжёлой работы. Долгие операции объявляют как `Promise<string>` и выполняют на фоновом потоке в нативке; синхронно — только мгновенные геттеры.",
              "A synchronous method via JSI blocks the JS thread for its whole duration: 200 ms is ~12 dropped frames, the JS-driven UI freezes and presses aren't handled. JSI allows synchronous calls, but that doesn't mean you should use them for heavy work. Long operations are declared as `Promise<string>` and run on a background thread natively; only instant getters should be synchronous."
            ),
            q(
              "В TS-спеке метод возвращает `Promise<number>`, а нативка — строку. Когда это обнаружится?",
              "The TS spec says a method returns `Promise<number>`, but native returns a string. When is this caught?",
              "На сборке: Codegen генерирует из спеки нативный интерфейс (протокол в ObjC++, абстрактный класс в Kotlin), и реализация с другим типом не скомпилируется. В этом главный плюс Codegen перед старым bridge, где такой рассинхрон всплывал в рантайме у пользователя. Ловушка — `Object`/`any`-подобные типы в спеке: они проходят компиляцию и возвращают проблему в рантайм.",
              "At build time: Codegen generates the native interface from the spec (a protocol in ObjC++, an abstract class in Kotlin), and an implementation with a different type won't compile. That's Codegen's main advantage over the old bridge, where such a mismatch surfaced at runtime for users. The trap is `Object`/`any`-like types in the spec: they compile and push the problem back to runtime."
            ),
          ],
        },
        {
          id: "rn-native-upgrades",
          title: t("Апгрейд RN через Upgrade Helper", "Upgrading RN with the Upgrade Helper"),
          kind: "learn",
          why: t(
            "В bare-проекте апгрейд — это дифф по нативным файлам, который вы применяете руками. Умение спокойно обновлять RN — заметный senior-навык.",
            "In a bare project an upgrade is a diff of native files that you apply by hand. Upgrading RN calmly is a visible senior skill."
          ),
          tasks: [
            t(
              "Открыть Upgrade Helper для своей пары версий и разобрать, что меняется в ios/ и android/",
              "Open the Upgrade Helper for your version pair and go through what changes in ios/ and android/"
            ),
            t(
              "В отдельной ветке поднять проект на одну minor-версию: package.json, нативные файлы по диффу, `pod install`",
              "In a separate branch bump the project by one minor version: package.json, native files per the diff, `pod install`"
            ),
            t(
              "Прочитать release notes и проверить нативные зависимости на совместимость (React Native Directory)",
              "Read the release notes and check native dependencies for compatibility (React Native Directory)"
            ),
            t(
              "Чеклист апгрейда: очистка кэшей (Metro, Gradle, DerivedData), тесты, Maestro, обе платформы в Release, замер старта до/после",
              "An upgrade checklist: clear caches (Metro, Gradle, DerivedData), tests, Maestro, both platforms in Release, startup before/after"
            ),
            t(
              "Новые мажоры приносит ежедневный аудит зависимостей; отложенный апгрейд записать в репо с причиной и датой пересмотра, чтобы он не висел молча",
              "New majors arrive via the daily dependency audit; a deferred upgrade is recorded in the repo with a reason and a review date so it doesn't hang silently"
            ),
          ],
          done: t(
            "Ветка с апгрейдом проходит CI и Maestro, а чеклист лежит в репо для следующего раза.",
            "The upgrade branch passes CI and Maestro, and the checklist is in the repo for next time."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["Upgrade Helper"],
          links: [
            { label: "React Native: upgrading", url: "https://reactnative.dev/docs/upgrading" },
            { label: "Upgrade Helper", url: "https://react-native-community.github.io/upgrade-helper/" },
            { label: "React Native blog", url: "https://reactnative.dev/blog" },
          ],
          questions: [
            q(
              "Как обновить React Native на новую мажорную версию в большом приложении?",
              "How do you upgrade React Native to a new major version in a big app?",
              "Сначала аудит: список нативных зависимостей и их совместимость с целевой версией, release notes и breaking changes. Обновляюсь по одной версии за раз через Upgrade Helper в отдельной ветке, параллельно обновляя библиотеки; CI, E2E и ручная проверка обеих платформ в Release. Замеряю старт, память и крэши до и после, выкатываю через staged rollout с наблюдением за crash-free. Ловушка — прыжок через несколько версий сразу: невозможно понять, какая из них сломала сборку.",
              "First an audit: the list of native dependencies and their compatibility with the target version, release notes and breaking changes. I upgrade one version at a time via the Upgrade Helper in a separate branch, updating libraries along the way; CI, E2E and manual checks of both platforms in Release. I measure startup, memory and crashes before and after and roll out via a staged rollout watching crash-free. The trap is jumping several versions at once: you can't tell which one broke the build."
            ),
            q(
              "Большое приложение на старом RN с 40 нативными зависимостями. С чего начать переход на New Architecture?",
              "A big app on an old RN with 40 native dependencies. Where do you start moving to the New Architecture?",
              "С аудита библиотек: какие поддерживают New Architecture, какие работают через interop layer, какие мертвы и требуют замены или своего Turbo Module. Затем поэтапный апгрейд RN, включение новой архитектуры в отдельной ветке, полный прогон тестов и замеры, раскатка через staged rollout. Начинать с «включим флаг и посмотрим» — гарантированная неделя отладки непонятных крашей.",
              "With a library audit: which support the New Architecture, which work through the interop layer, which are dead and need replacing or your own Turbo Module. Then an incremental RN upgrade, enabling the new architecture in a separate branch, a full test run and measurements, and a staged rollout. Starting with “let's flip the flag and see” guarantees a week of debugging mysterious crashes."
            ),
          ],
        },
      ],
    },
    /* ---------------- 13. Производительность и наблюдаемость ---------------- */

    /* ---------------- 13. Производительность и наблюдаемость ---------------- */
    {
      id: "rn-s13-perf",
      title: t("Производительность и наблюдаемость", "Performance and observability"),
      emoji: "📈",
      goal: t(
        "Холодный старт и память магазина замерены и улучшены цифрами, а здоровье релиза — на дашборде с алертами, аналитикой и флагами.",
        "The shop's cold start and memory are measured and improved with numbers, and release health is on a dashboard with alerts, analytics and flags."
      ),
      steps: [
        {
          id: "rn-perf-profiling",
          title: t("Профилирование: холодный старт, ререндеры, память", "Profiling: cold start, re-renders, memory"),
          kind: "learn",
          why: t(
            "«Тормозит» — не баг-репорт, а повод замерить. Senior находит узкое место инструментами: React Native DevTools для JS, Android Studio Profiler и Xcode Instruments для нативки.",
            "“It's slow” isn't a bug report but a reason to measure. A senior finds the bottleneck with tools: React Native DevTools for JS, Android Studio Profiler and Xcode Instruments for native."
          ),
          tasks: [
            t(
              "Замерить холодный старт Release-сборки на реальных Android и iPhone (до первого экрана каталога) — baseline",
              "Measure the cold start of a Release build on real Android and iPhone (to the first catalog screen) — the baseline"
            ),
            t(
              "Разложить старт на фазы: нативная инициализация, загрузка бандла, первый рендер, первые данные",
              "Split startup into phases: native init, bundle load, first render, first data"
            ),
            t(
              "Отложить некритичные SDK (аналитика, чат) после первого кадра; ленивые экраны; кэш каталога для первого экрана",
              "Defer non-critical SDKs (analytics, chat) until after the first frame; lazy screens; a catalog cache for the first screen"
            ),
            t(
              "Память: 20 раз открыть/закрыть карточку и чат — Profiler/Instruments, найти и починить утечку (подписки, таймеры, сокет)",
              "Memory: open/close the product page and chat 20 times — Profiler/Instruments, find and fix a leak (subscriptions, timers, socket)"
            ),
            t(
              "Каждое улучшение — PR с цифрами «до/после» на том же устройстве",
              "Every improvement is a PR with before/after numbers on the same device"
            ),
          ],
          done: t(
            "Baseline старта и памяти записан в репо, и хотя бы две оптимизации подтверждены цифрами.",
            "Startup and memory baselines are recorded in the repo, and at least two optimizations are backed by numbers."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["React Native DevTools", "Perf Monitor", "Android Studio Profiler", "Xcode Instruments"],
          links: [
            { label: "React Native: performance", url: "https://reactnative.dev/docs/performance" },
            { label: "React Native DevTools", url: "https://reactnative.dev/docs/react-native-devtools" },
            { label: "React Native: profiling", url: "https://reactnative.dev/docs/profiling" },
            { label: "Android: app startup time", url: "https://developer.android.com/topic/performance/vitals/launch-time" },
          ],
          questions: [
            q(
              "Холодный старт — 4 секунды, на старте синхронно инициализируются 15 SDK. Что делаешь первым?",
              "Cold start is 4 seconds, and 15 SDKs initialize synchronously at launch. What do you do first?",
              "Сначала замер, а не оптимизация вслепую: baseline на Release и реальном среднем устройстве, разложить старт на фазы и найти, какие SDK сколько стоят. Затем отложить всё, что не нужно для первого экрана (аналитика, чаты, реклама), после первого кадра; ленивые экраны и inline requires; кэш данных первого экрана. Hermes уже даёт байткод вместо парсинга JS. Каждый шаг подтверждаю повторным замером.",
              "Measure first, not optimize blindly: a baseline on Release and a real mid-range device, split startup into phases and find what each SDK costs. Then defer everything not needed for the first screen (analytics, chat, ads) until after the first frame; lazy screens and inline requires; a cache for first-screen data. Hermes already gives bytecode instead of parsing JS. Every step is confirmed by re-measuring."
            ),
            q(
              "Откуда берутся утечки памяти в RN и как их искать?",
              "Where do memory leaks in RN come from, and how do you find them?",
              "Чаще всего — неотписанные подписки и слушатели (`AppState`, `Keyboard`, NetInfo, сокет), таймеры без `clearInterval`, замыкания, держащие большие объекты, растущие глобальные кэши и огромные картинки. Ищу повторением сценария (открыть/закрыть экран N раз) и снимками памяти: heap snapshot в React Native DevTools для JS, Android Studio Profiler и Instruments (Leaks/Allocations) для нативки. Лечится cleanup в `useEffect` и ограничением кэшей.",
              "Most often — unsubscribed listeners (`AppState`, `Keyboard`, NetInfo, a socket), timers without `clearInterval`, closures holding large objects, ever-growing global caches and huge images. I find them by repeating a scenario (open/close a screen N times) and taking memory snapshots: a heap snapshot in React Native DevTools for JS, Android Studio Profiler and Instruments (Leaks/Allocations) for native. Fixed with cleanup in `useEffect` and bounded caches."
            ),
            q(
              "Что даёт Hermes и стоит ли верить «+40% скорости» из статьи после апгрейда движка?",
              "What does Hermes give you, and should you trust “+40% speed” from an article after an engine upgrade?",
              "Hermes компилирует JS в байткод на этапе сборки: на старте нет парсинга и компиляции, ниже память, а React Native DevTools подключаются к нему напрямую. Цифры из статей — не про ваше приложение: снимаешь свой baseline (холодный старт, TTI, память) до апгрейда, замеряешь после на тех же устройствах и раскатываешь через staged rollout, следя за crash-free. Байткод — не обфускация: строки из него читаются.",
              "Hermes compiles JS to bytecode at build time: no parsing and compiling at startup, lower memory, and React Native DevTools attach to it directly. Numbers from articles aren't about your app: take your own baseline (cold start, TTI, memory) before the upgrade, measure after on the same devices and roll out via a staged rollout watching crash-free. Bytecode isn't obfuscation: strings in it are readable."
            ),
            q(
              "Баг воспроизводится в приложении, но пропадает в старом Remote JS Debugging через Chrome. Почему?",
              "A bug reproduces in the app but disappears under the old Remote JS Debugging in Chrome. Why?",
              "В том режиме JS исполнялся в V8 браузера, а не в Hermes на устройстве: другой движок, другие тайминги, а синхронные JSI-вызовы вообще не работали. Поэтому баги, связанные с порядком выполнения или движком, «лечились» отладчиком. React Native DevTools подключаются к Hermes на устройстве — отлаживается тот же рантайм, что в проде.",
              "In that mode JS ran in the browser's V8, not in Hermes on the device: a different engine, different timing, and synchronous JSI calls didn't work at all. So bugs tied to execution order or the engine were “fixed” by the debugger. React Native DevTools attach to Hermes on the device — you debug the same runtime as production."
            ),
          ],
        },
        {
          id: "rn-obs-release-health",
          title: t("Здоровье релиза: метрики, алерты, аналитика, флаги", "Release health: metrics, alerts, analytics, flags"),
          kind: "learn",
          why: t(
            "Без OTA feature flags — главный способ выключить сломанную фичу без релиза, а метрики здоровья с алертами — способ узнать о проблеме раньше отзывов в сторе.",
            "Without OTA, feature flags are the main way to switch off a broken feature without a release, and health metrics with alerts are how you learn about a problem before store reviews do."
          ),
          tasks: [
            t(
              "Метрики релиза: crash-free users/sessions, ANR rate (Play Vitals), холодный старт; алерты в Sentry на всплеск",
              "Release metrics: crash-free users/sessions, ANR rate (Play Vitals), cold start; Sentry alerts on spikes"
            ),
            t(
              "Схема событий воронки: `product_viewed`, `add_to_cart`, `checkout_started`, `order_placed` — типы в packages/shared",
              "Funnel event schema: `product_viewed`, `add_to_cart`, `checkout_started`, `order_placed` — types in packages/shared"
            ),
            t(
              "`@react-native-firebase/analytics` только через свой модуль `services/analytics.ts` (как Sentry), отключённая в dev и тестах",
              "`@react-native-firebase/analytics` only through your own `services/analytics.ts` module (like Sentry), disabled in dev and tests"
            ),
            t(
              "Kill switch для AI-помощника и нового оформления — на флагах из этапа входа; `minSupportedVersion` для force update",
              "A kill switch for the AI assistant and the new checkout — on the flags from the login stage; `minSupportedVersion` for force update"
            ),
          ],
          done: t(
            "Воронка покупки видна в дашборде, алерт срабатывает на тестовый всплеск крашей, а выключение флага прячет фичу без сборки.",
            "The purchase funnel shows on a dashboard, an alert fires on a test crash spike, and turning a flag off hides the feature without a build."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["Sentry", "Firebase Analytics", "Firebase Remote Config", "Play Console"],
          links: [
            { label: "Sentry: release health", url: "https://docs.sentry.io/product/releases/health/" },
            { label: "RNFirebase: Remote Config", url: "https://rnfirebase.io/remote-config/usage" },
            { label: "RNFirebase: Analytics", url: "https://rnfirebase.io/analytics/usage" },
            { label: "Android vitals", url: "https://developer.android.com/topic/performance/vitals" },
          ],
          questions: [
            q(
              "Как понять, что релиз здоров? Какие метрики и алерты настроишь?",
              "How do you know a release is healthy? Which metrics and alerts do you set up?",
              "Технические: crash-free users и sessions по версии, ANR rate и excessive wakeups (Play Vitals), холодный старт, доля ошибок API. Продуктовые: конверсия ключевой воронки (каталог → корзина → заказ) по версии. Алерты — на относительное падение crash-free и всплеск новых issue в новом релизе, а не на каждый краш. Сравнивать с предыдущей версией на той же стадии раскатки.",
              "Technical: crash-free users and sessions per version, ANR rate and excessive wakeups (Play Vitals), cold start, API error rate. Product: conversion of the key funnel (catalog → cart → order) per version. Alerts on a relative crash-free drop and a spike of new issues in the new release, not on every crash. Compare against the previous version at the same rollout stage."
            ),
          ],
        },
      ],
    },
    /* ---------------- 14. Запуск в сторы ---------------- */

    /* ---------------- 14. Запуск в сторы ---------------- */
    {
      id: "rn-s14-launch",
      title: t("Запуск в сторы", "Store launch"),
      emoji: "🏁",
      goal: t(
        "Магазин готов к публичному релизу: E2E покупки в CI, hardening, решение по OTA, карточка в сторах, ревью и поэтапная раскатка с планом отката.",
        "The shop is ready for a public release: purchase E2E in CI, hardening, an OTA decision, store listings, review and a phased rollout with a rollback plan."
      ),
      steps: [
        {
          id: "rn-release-e2e-ci",
          title: t("Maestro E2E главных сценариев в CI", "Maestro E2E of the main flows in CI"),
          kind: "learn",
          why: t(
            "Только E2E на Release-сборке ловят то, что ломает R8, подпись и нативные настройки. В CI они проверяют путь «вход → каталог → карточка → корзина» перед каждым релизом.",
            "Only E2E on a Release build catches what R8, signing and native settings break. In CI they check the “login → catalog → product → cart” path before every release."
          ),
          tasks: [
            t(
              "Флоу в `.maestro/flows/`: вход, поиск, карточка, добавление в корзину, оформление (тестовая оплата), выход — из subflows (`sign-in`, `open-tab`, `add-to-cart`)",
              "Flows in `.maestro/flows/`: login, search, product page, add to cart, checkout (test payment), logout — built from subflows (`sign-in`, `open-tab`, `add-to-cart`)"
            ),
            t(
              "`config.yaml`: порядок флоу (`flowsOrder`) и `continueOnFailure`, чтобы один упавший флоу не прятал остальные; флоу фич за флагом — отдельным набором для dev",
              "`config.yaml`: flow order (`flowsOrder`) and `continueOnFailure`, so one failing flow doesn't hide the rest; flows for flagged features as a separate suite for dev"
            ),
            t(
              "Раннер `scripts/e2e.sh --env dev|staging`: подставляет `APP_ID` и набор флоу; тестовый аккаунт — из gitignored `.env.e2e` локально и из secrets в CI",
              "A `scripts/e2e.sh --env dev|staging` runner: sets `APP_ID` and the suite; the test account comes from a gitignored `.env.e2e` locally and from secrets in CI"
            ),
            t(
              "Release APK staging-флейвора в эмуляторе через reactivecircus/android-emulator-runner",
              "A staging-flavor Release APK in an emulator via reactivecircus/android-emulator-runner"
            ),
            t(
              "Seed-покупатель и товары на staging-API; тесты не зависят от ручных данных",
              "A seed shopper and products on the staging API; tests don't depend on manual data"
            ),
            t(
              "При падении — скриншоты и логи Maestro как artifacts; Maestro Cloud — альтернатива в ADR",
              "On failure — Maestro screenshots and logs as artifacts; Maestro Cloud as an alternative in the ADR"
            ),
          ],
          done: t(
            "PR в main и релизный тег прогоняют E2E покупки, `scripts/e2e.sh --env dev` работает у обоих локально, а сломанный вход краснит проверку со скриншотом.",
            "PRs to main and release tags run the purchase E2E, `scripts/e2e.sh --env dev` works locally for both of you, and a broken login turns the check red with a screenshot."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["Maestro", "GitHub Actions", "Android Emulator"],
          code: `#!/bin/sh
# scripts/e2e.sh --env staging
env=staging
[ "$1" = "--env" ] && env="$2"
case "$env" in
  dev) app_id=com.me.shop.dev ;;
  staging) app_id=com.me.shop.staging ;;
  *) echo "unknown env: $env" >&2; exit 2 ;;
esac
set -a; . ./.env.e2e; set +a  # TEST_EMAIL, TEST_PASSWORD — не в git
maestro test .maestro -e APP_ID="$app_id" \\
  -e EMAIL="$TEST_EMAIL" -e PASSWORD="$TEST_PASSWORD"`,
          links: [
            { label: "Maestro docs", url: "https://docs.maestro.dev/" },
            { label: "android-emulator-runner", url: "https://github.com/ReactiveCircus/android-emulator-runner" },
          ],
          questions: [
            q(
              "E2E-тесты флейкают. Что делаешь?",
              "E2E tests are flaky. What do you do?",
              "Ищу причину, а не добавляю ретраи: `sleep` вместо ожидания элемента, зависимость от реальных данных и сети, анимации, порядок тестов, общее состояние между флоу. Лечится ожиданиями по видимости (в Maestro встроены), `clearState` на старте, seed-данными, моками внешних сервисов и стабильными `testID`. Флейкающий тест помечают и чинят сразу — иначе команда перестаёт верить красному CI.",
              "I look for the cause instead of adding retries: `sleep` instead of waiting for an element, dependence on real data and network, animations, test order, shared state between flows. Fixed by visibility-based waits (built into Maestro), `clearState` at start, seed data, mocks of external services and stable `testID`s. A flaky test is flagged and fixed immediately — otherwise the team stops trusting red CI."
            ),
          ],
        },
        {
          id: "rn-ci-automation",
          title: t("Автоматизация репо: кэш, метки, аудит зависимостей, nightly, AI-ревью", "Repo automation: cache, labels, dependency audit, nightly, AI review"),
          kind: "learn",
          why: t(
            "Один ci.yml на всё быстро становится монолитом. Отдельные workflow с понятной ролью — прогрев кэша, метки PR, ежедневный аудит, ночной прогон main, AI-ревью — ускоряют обратную связь на PR и ловят то, чего на PR не видно.",
            "One ci.yml for everything quickly becomes a monolith. Separate workflows with a clear role — cache warming, PR labels, a daily audit, a nightly run of main, AI review — speed up PR feedback and catch what a PR can't show."
          ),
          tasks: [
            t(
              "`ci-cache.yml` на push в main: прогреть кэш зависимостей и трансформов Jest — кэш из ветки PR другим PR не виден, а кэш main виден всем",
              "`ci-cache.yml` on push to main: warm the dependency and Jest transform caches — a cache from a PR branch isn't visible to other PRs, but main's cache is visible to all"
            ),
            t(
              "`labels.yml`: ровно одна метка типа (feature / bug / tech / docs / hotfix) по префиксу ветки (`feat/…`, `fix/…`, `tech/…`); метка `native`, если изменились ios/, android/ или нативные зависимости — нужна новая сборка",
              "`labels.yml`: exactly one type label (feature / bug / tech / docs / hotfix) from the branch prefix (`feat/…`, `fix/…`, `tech/…`); a `native` label when ios/, android/ or native dependencies changed — a new build is needed"
            ),
            t(
              "`deps-audit.yml` по cron раз в день: `pnpm audit` и новые мажоры → issue; принятый риск — в файле в репо с причиной и датой пересмотра",
              "`deps-audit.yml` on a daily cron: `pnpm audit` and new majors → an issue; an accepted risk goes into a file in the repo with its reason and a review date"
            ),
            t(
              "`nightly-main.yml`: ночью полный прогон main (все тесты с покрытием, нативные сборки); при падении — issue (`GH_TOKEN`, `issues: write`), а не тишина",
              "`nightly-main.yml`: a full nightly run of main (all tests with coverage, native builds); on failure — an issue (`GH_TOKEN`, `issues: write`), not silence"
            ),
            t(
              "AI-ревью каждого не-draft PR (например anthropics/claude-code-action): инлайн-замечания и одна сводка; required check, но approve человека обязателен, а каждый тред закрывается фиксом или ответом «by design»",
              "AI review of every non-draft PR (e.g. anthropics/claude-code-action): inline findings and one summary; a required check, but a human approval is still mandatory, and every thread is closed with a fix or a “by design” reply"
            ),
          ],
          done: t(
            "PR сам получает метки и AI-ревью, ежедневный аудит отработал, а намеренно сломанный main утром виден в issue от nightly.",
            "A PR gets its labels and AI review automatically, the daily audit has run, and a deliberately broken main shows up in a nightly issue the next morning."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["GitHub Actions", "pnpm audit", "claude-code-action"],
          code: `# .github/workflows/nightly-main.yml
on:
  schedule: [{ cron: "23 2 * * *" }] # не ровно в :00 — очередь раннеров меньше
jobs:
  gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - run: pnpm install --frozen-lockfile && pnpm turbo run lint typecheck test
      - if: failure()
        run: gh issue create --title "Nightly main failed" --body "run $GITHUB_RUN_ID"`,
          links: [
            { label: "GitHub Actions: events (schedule)", url: "https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows" },
            {
              label: "GitHub Actions: caching dependencies",
              url: "https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/caching-dependencies-to-speed-up-workflows",
            },
            { label: "pnpm audit", url: "https://pnpm.io/cli/audit" },
            { label: "claude-code-action", url: "https://github.com/anthropics/claude-code-action" },
          ],
          questions: [
            q(
              "AI-ревью уже стоит в CI. Зачем ещё человек?",
              "AI review already runs in CI. Why still a human?",
              "AI быстро и без усталости ловит локальные баги, забытые кейсы и нарушения правил, но не знает контекста продукта и договорённостей, которых нет в репо, бывает уверенно неправ и не заметит, что сделана вообще не та фича. Ответственность за мерж на нём не лежит. Поэтому AI — первый проход, который снимает мелочь до человека, а approve и решение мержить — за человеком; ответ «by design» на ложное замечание — нормальная часть процесса.",
              "AI quickly and tirelessly catches local bugs, forgotten cases and rule violations, but it doesn't know the product context or agreements that aren't in the repo, it can be confidently wrong, and it won't notice that the wrong feature was built. It doesn't carry responsibility for the merge. So AI is a first pass that clears the small stuff before a human, while approval and the merge decision stay with a human; a “by design” reply to a false finding is a normal part of the process."
            ),
            q(
              "Зачем ночной прогон main, если каждый PR и так проверен?",
              "Why a nightly run of main if every PR is already checked?",
              "PR проверяется против main на момент прогона: два зелёных PR вместе могут сломать main (семантический конфликт без git-конфликта). Меняется и окружение — образ раннера, сторонние сервисы, протухшие сертификаты, — флейки видны только на серии, а тяжёлые проверки (полное покрытие, нативные сборки, E2E) на каждый PR дороги. Nightly ловит это за сутки, а не в день релиза; issue при падении нужен, чтобы красный nightly не игнорировали.",
              "A PR is checked against main as of its run: two green PRs together can break main (a semantic conflict with no git conflict). The environment changes too — runner images, third-party services, expired certificates — flakiness shows only across a series, and heavy checks (full coverage, native builds, E2E) are expensive per PR. Nightly catches this within a day, not on release day; the issue on failure is there so a red nightly isn't ignored."
            ),
            q(
              "Аудит нашёл уязвимость в транзитивной зависимости, которую нельзя обновить. Что делаешь?",
              "The audit found a vulnerability in a transitive dependency you can't upgrade. What do you do?",
              "Сначала оценить применимость: достижим ли уязвимый код, не dev-only ли пакет. Если патч-версия совместима — `pnpm.overrides` на неё. Если нет — записать принятый риск с причиной и датой пересмотра, чтобы аудит не кричал каждый день, а решение не забылось. Ловушка — заглушить аудит целиком: следующая настоящая уязвимость утонет в шуме.",
              "First assess applicability: is the vulnerable code reachable, is the package dev-only. If a patch version is compatible — `pnpm.overrides` to it. If not — record the accepted risk with a reason and a review date, so the audit doesn't shout every day and the decision isn't forgotten. The trap is silencing the audit entirely: the next real vulnerability drowns in the noise."
            ),
          ],
        },
        {
          id: "rn-release-hardening",
          title: t("Hardening: R8, секреты в бандле, сеть, pinning, integrity", "Hardening: R8, secrets in the bundle, network, pinning, integrity"),
          kind: "learn",
          why: t(
            "Перед первым публичным релизом доказываем себе, что в APK нет секретов, Release не ходит по HTTP, а решения про pinning и проверку целостности приняты осознанно, а не «потому что так в статье».",
            "Before the first public release we prove to ourselves that the APK holds no secrets, Release never uses HTTP, and pinning and integrity decisions are deliberate, not “because an article said so”."
          ),
          tasks: [
            t(
              "Распаковать Release APK (это zip) и найти API_URL в ресурсах и `index.android.bundle`; `strings` по Hermes-байткоду",
              "Unzip a Release APK (it's a zip) and find API_URL in the resources and `index.android.bundle`; run `strings` over the Hermes bytecode"
            ),
            t(
              "R8 (`minifyEnabled true`) в Release + keep-правила; прогнать E2E; `android:allowBackup` и `FLAG_SECURE` на экране оплаты",
              "R8 (`minifyEnabled true`) in Release + keep rules; run E2E; `android:allowBackup` and `FLAG_SECURE` on the payment screen"
            ),
            t(
              "Сеть: никаких `NSAllowsArbitraryLoads` в Release; Android network security config — cleartext только для localhost в debug",
              "Network: no `NSAllowsArbitraryLoads` in Release; an Android network security config — cleartext only for localhost in debug"
            ),
            t(
              "ADR про pinning: пин публичного ключа + запасной пин (iOS `NSPinnedDomains`, Android `<pin-set>`) или осознанный отказ",
              "Pinning ADR: a public-key pin + a backup pin (iOS `NSPinnedDomains`, Android `<pin-set>`) or a deliberate decision not to"
            ),
            t(
              "Бэкенд (vibe): Play Integrity / App Attest для оформления заказа — вердикт проверяет сервер",
              "Backend (vibe): Play Integrity / App Attest for checkout — the server checks the verdict"
            ),
          ],
          done: t(
            "В распакованной Release-сборке только публичная конфигурация, Release с R8 проходит E2E, а ADR по pinning и integrity лежат в репо.",
            "The unpacked Release build contains only public config, the R8 Release passes E2E, and the pinning and integrity ADRs are in the repo."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["R8", "ATS", "Network Security Config", "Play Integrity", "App Attest"],
          links: [
            { label: "Android: shrink, obfuscate, optimize", url: "https://developer.android.com/build/shrink-code" },
            { label: "Android: network security configuration", url: "https://developer.android.com/privacy-and-security/security-config" },
            { label: "Play Integrity API", url: "https://developer.android.com/google/play/integrity" },
            { label: "Apple: DeviceCheck / App Attest", url: "https://developer.apple.com/documentation/devicecheck" },
          ],
          questions: [
            q(
              "Секрет платёжного API лежит в react-native-config. Насколько это безопасно?",
              "A payment API secret sits in react-native-config. How safe is that?",
              "Никак: значения вшиваются в `BuildConfig`, Info.plist и JS-бандл, APK распаковывается как zip, а Hermes-байткод — не шифрование, строки читаются `strings`. Секретный ключ живёт только на бэкенде, приложение получает от сервера короткоживущий client secret / токен сессии оплаты. В мобилке допустимы только публичные (publishable) ключи.",
              "Not at all: values are baked into `BuildConfig`, Info.plist and the JS bundle, an APK unzips like any zip, and Hermes bytecode isn't encryption — `strings` reads it. The secret key lives only on the backend, and the app gets a short-lived client secret / payment session token from the server. Only public (publishable) keys are acceptable in the app."
            ),
            q(
              "R8 включён — значит, JS-код обфусцирован?",
              "R8 is enabled — so the JS code is obfuscated?",
              "Нет. R8 сжимает, оптимизирует и обфусцирует только Java/Kotlin-байткод нативной части; JS-бандл (или Hermes-байткод) он не трогает. Плюс R8 может вырезать классы, которые нужны через рефлексию, — отсюда keep-правила и обязательный E2E на Release. Для стектрейсов нужен mapping-файл в Sentry/Play Console.",
              "No. R8 shrinks, optimizes and obfuscates only the Java/Kotlin bytecode of the native side; it doesn't touch the JS bundle (or Hermes bytecode). Also R8 may strip classes needed via reflection — hence keep rules and a mandatory E2E on Release. For stack traces you need the mapping file in Sentry/Play Console."
            ),
            q(
              "Главный риск certificate pinning?",
              "What's the main risk of certificate pinning?",
              "«Окирпичить» приложение: если сертификат или ключ сервера сменился (плановая ротация, смена CDN, компрометация), а в приложении зашит только старый пин, все установленные версии перестают ходить в API, и чинится это только новым релизом через стор. Поэтому пинят публичный ключ, держат запасной пин, планируют ротацию заранее и иногда предусматривают удалённое отключение. Pinning защищает от MITM с подложенным CA, но это компромисс, а не обязательный пункт.",
              "Bricking the app: if the server's certificate or key changes (planned rotation, a CDN switch, compromise) and the app has only the old pin baked in, every installed version stops reaching the API, and only a new store release fixes it. So you pin the public key, keep a backup pin, plan rotation in advance and sometimes provide a remote off switch. Pinning protects against MITM with an injected CA, but it's a trade-off, not a must-have."
            ),
            q(
              "Как правильно использовать Play Integrity / App Attest?",
              "How do you use Play Integrity / App Attest properly?",
              "Приложение запрашивает у ОС подписанный токен/аттестацию, привязанную к nonce от сервера, и отправляет её на бэкенд; вердикт расшифровывает и проверяет сервер (через Google/Apple), а не приложение. Проверяют на критичных операциях (вход, оформление заказа), а реакция — серверная: доп. проверка, лимиты, отказ. Проверка вердикта на клиенте бессмысленна: её обходят тем же хуком, что и root-детект.",
              "The app asks the OS for a signed token/attestation bound to a server nonce and sends it to the backend; the server decrypts and verifies the verdict (via Google/Apple), not the app. It's checked on critical operations (login, checkout), and the reaction is server-side: extra verification, limits, refusal. Checking the verdict on the client is pointless: it's bypassed with the same hook as root detection."
            ),
          ],
        },
        {
          id: "rn-release-ota-adr",
          title: t("ADR: OTA-обновления и force update", "ADR: OTA updates and force update"),
          kind: "learn",
          why: t(
            "Managed-OTA в bare-стеке у нас нет, а App Center вместе с CodePush закрыт 31 марта 2025 года. Значит, OTA — осознанное архитектурное решение, а не галочка в настройках.",
            "We have no managed OTA service in the bare stack, and App Center, CodePush included, was retired on March 31, 2025. So OTA is a deliberate architectural decision, not a settings checkbox."
          ),
          tasks: [
            t(
              "Границы OTA: меняется только JS-бандл и ассеты; нативные правки — только через стор; правила сторов запрещают менять назначение приложения",
              "OTA limits: only the JS bundle and assets change; native changes go through the store; store rules forbid changing the app's purpose"
            ),
            t(
              "Вариант A: без OTA — быстрые стор-релизы, поэтапная раскатка и feature flags как kill switch",
              "Option A: no OTA — fast store releases, phased rollout and feature flags as a kill switch"
            ),
            t(
              "Вариант B: self-hosted OTA — сервер бандлов, подпись бандла, привязка к версии нативной части, откат; оценить стоимость",
              "Option B: self-hosted OTA — a bundle server, bundle signing, binding to the native build version, rollback; estimate the cost"
            ),
            t(
              "ADR: стартуем с A, условие пересмотра — частые срочные JS-фиксы",
              "ADR: start with A; revisit if urgent JS fixes become frequent"
            ),
            t(
              "Force update: API отдаёт `minSupportedVersion`, старое приложение показывает экран «обновитесь» со ссылкой в стор",
              "Force update: the API returns `minSupportedVersion`, and an old app shows an “update now” screen linking to the store"
            ),
          ],
          done: t(
            "ADR лежит в репо, а старая версия против staging-API показывает экран обязательного обновления.",
            "The ADR is in the repo, and an old app version pointed at the staging API shows the mandatory update screen."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["ADR"],
          links: [
            { label: "Visual Studio App Center retirement", url: "https://learn.microsoft.com/en-us/appcenter/retirement" },
            { label: "App Review Guidelines", url: "https://developer.apple.com/app-store/review/guidelines/" },
          ],
          questions: [
            q(
              "OTA-обновления и feature flags: что можно, а что нельзя?",
              "OTA updates and feature flags: what's allowed and what isn't?",
              "OTA меняет только JS-бандл и ассеты: фикс логики экрана, текст, картинку. Новый нативный модуль, разрешение в Info.plist/манифесте, апгрейд RN — только через стор. И даже JS-фиксом нельзя обходить ревью и менять назначение приложения. Feature flags не доставляют код, а включают/выключают уже выпущенный — это kill switch, который работает и без OTA.",
              "OTA changes only the JS bundle and assets: a screen logic fix, copy, an image. A new native module, a permission in Info.plist/the manifest, an RN upgrade — store release only. And even a JS fix must not bypass review or change the app's purpose. Feature flags don't deliver code; they switch already-shipped code on and off — a kill switch that works even without OTA."
            ),
            q(
              "После OTA-апдейта приложение падает на старте только у старых сборок. Что должно было это предотвратить?",
              "After an OTA update the app crashes at launch, but only on older builds. What should have prevented it?",
              "Новый JS вызвал нативный метод, которого нет в старом бинарнике. OTA-бандл должен быть привязан к совместимой нативной части — к версии бинарника или отпечатку нативного кода, — и сервер отдаёт его только совместимым сборкам. Плюс поэтапная раскатка апдейта, мониторинг crash-free по id апдейта и автоматический откат на встроенный бандл при краше на старте.",
              "New JS called a native method missing from the old binary. An OTA bundle must be tied to a compatible native side — the binary version or a fingerprint of the native code — and the server serves it only to compatible builds. Plus a phased update rollout, crash-free monitoring per update id and an automatic fallback to the embedded bundle on a launch crash."
            ),
          ],
        },
        {
          id: "rn-release-store-listing",
          title: t("Карточка в сторе и ревью", "Store listing and review"),
          kind: "learn",
          why: t(
            "Первый релиз чаще всего отклоняют не из-за кода, а из-за приватности, тестового аккаунта для ревьюера или удаления аккаунта.",
            "First releases are most often rejected not for code but for privacy, a missing reviewer account or account deletion."
          ),
          tasks: [
            t(
              "App Store Connect и Play Console: описание, скриншоты, категория, политика конфиденциальности; метаданные в `fastlane/metadata`",
              "App Store Connect and Play Console: description, screenshots, category, privacy policy; metadata in `fastlane/metadata`"
            ),
            t(
              "App Privacy, Data safety и privacy manifest (`PrivacyInfo.xcprivacy`) по реальным SDK (Sentry, Firebase, AI)",
              "App Privacy, Data safety and the privacy manifest (`PrivacyInfo.xcprivacy`) per the actual SDKs (Sentry, Firebase, AI)"
            ),
            t(
              "Тестовый аккаунт с заказами для ревьюера; удаление аккаунта и Sign in with Apple на месте",
              "A test account with orders for the reviewer; account deletion and Sign in with Apple in place"
            ),
          ],
          done: t(
            "Сборка прошла ревью Apple и Google (хотя бы для закрытого тестирования) без отказов по метаданным.",
            "The build passed Apple and Google review (at least for closed testing) without metadata rejections."
          ),
          estimate: t("2 вечера", "2 evenings"),
          tools: ["react-native-bootsplash", "App Store Connect", "Play Console"],
          links: [
            { label: "react-native-bootsplash", url: "https://github.com/zoontek/react-native-bootsplash" },
            { label: "App Review Guidelines", url: "https://developer.apple.com/app-store/review/guidelines/" },
            {
              label: "Apple: privacy manifest files",
              url: "https://developer.apple.com/documentation/bundleresources/privacy-manifest-files",
            },
          ],
          questions: [
            q(
              "За что чаще всего отклоняют приложение на ревью?",
              "What are the most common reasons for a review rejection?",
              "Краши и сломанные сценарии у ревьюера, нет тестового аккаунта, неполные или неверные данные о приватности, нет удаления аккаунта при регистрации в приложении, сторонний вход без Sign in with Apple, цифровой контент в обход IAP, расплывчатые описания разрешений, метаданные и скриншоты не соответствуют приложению. Почти всё это — чеклист, а не код.",
              "Crashes and broken flows for the reviewer, no test account, incomplete or wrong privacy data, no account deletion when sign-up is in the app, third-party login without Sign in with Apple, digital content bypassing IAP, vague permission descriptions, metadata and screenshots not matching the app. Almost all of it is a checklist, not code."
            ),
          ],
        },
        {
          id: "rn-release-rollout",
          title: t("Раскатка, остановка и hotfix", "Rollout, halting and hotfixes"),
          kind: "learn",
          why: t(
            "Без OTA плохой релиз нельзя тихо откатить — только остановить раскатку, выключить флаг и выпустить фикс. Поэтому важны поэтапная раскатка, флаги и чеклист.",
            "Without OTA a bad release can't be quietly rolled back — you can only halt the rollout, switch off the flag and ship a fix. That's why phased rollout, flags and a checklist matter."
          ),
          tasks: [
            t(
              "Чеклист релиза в репо: Release на реальных устройствах, E2E покупки, release в Sentry, версия, changelog",
              "A release checklist in the repo: Release on real devices, the purchase E2E, a Sentry release, version, changelog"
            ),
            t(
              "Play: staged rollout (например 10% → 50% → 100%); App Store: phased release",
              "Play: staged rollout (e.g. 10% → 50% → 100%); App Store: phased release"
            ),
            t(
              "План «сломалось»: остановить раскатку, выключить флаг, hotfix-ветка от тега, ускоренный релиз",
              "An “it broke” plan: halt the rollout, switch off the flag, a hotfix branch from the tag, an expedited release"
            ),
            t(
              "Ритм: релизный поезд раз в 1–2 недели; после релиза 48 часов смотреть crash-free и воронку",
              "Cadence: a release train every 1–2 weeks; watch crash-free and the funnel for 48 hours after a release"
            ),
            t(
              "Продвижение по окружениям: main → staging → preprod (кандидат в стор) → prod; мерж в ветку preprod, публикация в prod и hotfix — только по явному решению человека, не автоматически",
              "Promotion through environments: main → staging → preprod (the store candidate) → prod; merging into the preprod branch, publishing to prod and hotfixes happen only on a human's explicit decision, never automatically"
            ),
          ],
          done: t(
            "Один релиз прошёл по чеклисту с поэтапной раскаткой, а план отката записан и понятен другу.",
            "One release went through the checklist with a phased rollout, and the rollback plan is written down and clear to your friend."
          ),
          estimate: t("1 вечер", "1 evening"),
          tools: ["Play Console", "App Store Connect", "Sentry"],
          links: [
            { label: "Play: staged rollouts", url: "https://support.google.com/googleplay/android-developer/answer/6346149" },
            {
              label: "App Store: phased release",
              url: "https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases",
            },
          ],
          questions: [
            q(
              "Релиз на 20% staged rollout, crash-free упал с 99.8% до 97% из-за новой фичи. Что делаешь первым?",
              "A release at 20% staged rollout, crash-free dropped from 99.8% to 97% because of a new feature. What's your first move?",
              "Остановить раскатку в Play Console (halt), чтобы новые пользователи не получали сборку, и выключить фичу флагом, если она за ним, — это мгновенно помогает уже обновившимся. Затем разбор в Sentry, hotfix-ветка от релизного тега, ускоренный релиз с повторной поэтапной раскаткой. Откатить версию у тех, кто уже обновился, стор не позволяет — поэтому флаги на рискованных фичах обязательны.",
              "Halt the rollout in Play Console so new users stop getting the build, and switch the feature off with a flag if it's behind one — that instantly helps those already updated. Then triage in Sentry, a hotfix branch from the release tag, an expedited release with another phased rollout. The store doesn't let you roll back users who already updated — which is why flags on risky features are mandatory."
            ),
            q(
              "Что верно про App Store phased release?",
              "What's true about App Store phased release?",
              "Он раскатывает обновление на автообновление в течение 7 дней по возрастающим процентам, его можно поставить на паузу (на ограниченный срок) или выпустить сразу всем. Пользователь может вручную скачать новую версию из стора в любой момент — phased release ограничивает только автообновления. Поэтому это не замена флагам: «спрятать» сломанную версию от всех он не может.",
              "It rolls the update out to automatic updates over 7 days in increasing percentages; you can pause it (for a limited time) or release to everyone at once. A user can manually download the new version from the store at any time — phased release only limits automatic updates. So it's no substitute for flags: it can't hide a broken version from everyone."
            ),
            q(
              "Релизный поезд или релиз по готовности фичи? И что с hotfix?",
              "A release train or shipping when a feature is ready? And what about hotfixes?",
              "Поезд — релиз по расписанию (например раз в две недели) со всем, что успело в main за флагами: предсказуемо для ревью сторов, QA и маркетинга, фичи не блокируют друг друга. Релиз по готовности проще вдвоём, но непредсказуем. Hotfix — исключение из поезда: ветка от тега текущего релиза, минимальный фикс, ускоренное ревью, и фикс мержится обратно в main.",
              "A train is a scheduled release (e.g. every two weeks) with whatever reached main behind flags: predictable for store review, QA and marketing, and features don't block each other. Shipping on readiness is simpler for two people but unpredictable. A hotfix is the exception to the train: a branch from the current release tag, a minimal fix, an expedited review, and the fix merged back into main."
            ),
          ],
        },
        {
          id: "rn-release-masvs",
          title: t("Финальный чеклист OWASP MASVS", "Final OWASP MASVS checklist"),
          kind: "learn",
          why: t(
            "MASVS — общий язык мобильной безопасности. К этому моменту большинство пунктов уже закрыты по ходу фич; финальный проход показывает пробелы и превращает их в осознанные риски.",
            "MASVS is the shared language of mobile security. By now most items are already closed along the way; a final pass reveals gaps and turns them into accepted risks."
          ),
          tasks: [
            t(
              "Пройти группы MASVS: STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY",
              "Go through the MASVS groups: STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY"
            ),
            t(
              "Модель угроз магазина: какие данные есть, кто атакующий, что будет при краже телефона",
              "The shop's threat model: what data we have, who the attacker is, what happens if a phone is stolen"
            ),
            t(
              "Таблица: требование → как выполнено → шаг пути / место в коде; пробелы — в issues",
              "A table: requirement → how it's met → path step / place in the code; gaps go into issues"
            ),
          ],
          done: t(
            "Чеклист MASVS заполнен, а каждый пробел либо закрыт, либо записан как осознанный риск.",
            "The MASVS checklist is filled in, and every gap is either closed or recorded as an accepted risk."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          tools: ["OWASP MASVS"],
          links: [
            { label: "OWASP MASVS", url: "https://mas.owasp.org/MASVS/" },
            { label: "OWASP MASTG", url: "https://mas.owasp.org/MASTG/" },
            { label: "React Native: security", url: "https://reactnative.dev/docs/security" },
          ],
          questions: [
            q(
              "Как ты защищаешь токены и данные пользователя в приложении — в целом?",
              "How do you protect tokens and user data in the app — overall?",
              "Хранение: токены в Keychain/Keystore, несекретное в MMKV, никаких секретов в бандле. Сеть: только HTTPS, без ослабления ATS/cleartext, pinning — по ADR. Авторизация: короткий access, ротация refresh с reuse detection, отзыв сессий. Платформа: валидация deep links, `FLAG_SECURE` и запрет бэкапа для чувствительного, никаких токенов в логах. И главное — сервер не доверяет клиенту: цены, права и критичные операции проверяются на бэкенде, с серверными сигналами целостности.",
              "Storage: tokens in Keychain/Keystore, non-secrets in MMKV, no secrets in the bundle. Network: HTTPS only, no weakened ATS/cleartext, pinning per the ADR. Auth: short access, refresh rotation with reuse detection, session revocation. Platform: deep link validation, `FLAG_SECURE` and no backups for sensitive data, no tokens in logs. Above all, the server doesn't trust the client: prices, permissions and critical operations are checked on the backend, with server-side integrity signals."
            ),
          ],
        },
      ],
    },
    /* ---------------- 15. Web (вайбкодим) ---------------- */

    /* ---------------- 15. Web (вайбкодим) ---------------- */
    {
      id: "rn-s15-web",
      title: t("Web (вайбкодим)", "Web (vibe-coded)"),
      emoji: "🌐",
      goal: t(
        "Веб-витрина на Next.js в том же монорепо: каталог и карточки с SEO, вход тем же аккаунтом и файлы для Universal/App Links.",
        "A Next.js storefront in the same monorepo: catalog and product pages with SEO, login with the same account, and the files for Universal/App Links."
      ),
      steps: [
        {
          id: "rn-web-nextjs",
          title: t("apps/web на Next.js: витрина, вход, файлы ссылок", "apps/web with Next.js: storefront, login, link files"),
          kind: "vibe",
          why: t(
            "Мобилка у нас на чистом RN, поэтому веб — отдельное Next.js-приложение с SSR и SEO, а общим остаётся packages/shared. Вайбкодим с AI, потому что фокус обучения — RN.",
            "Our mobile app is bare RN, so the web is a separate Next.js app with SSR and SEO, sharing packages/shared. We vibe-code it with AI because the learning focus is RN."
          ),
          tasks: [
            t(
              "Сгенерировать с AI Next.js-приложение в apps/web, подключить к turbo и общему eslint/tsconfig; `transpilePackages` для shared",
              "Generate a Next.js app in apps/web with AI and wire it into turbo and the shared eslint/tsconfig; `transpilePackages` for shared"
            ),
            t(
              "Страницы каталога и `/p/[id]` с SSR и мета-тегами — это же фолбэк для ссылок на товар",
              "Catalog and `/p/[id]` pages with SSR and meta tags — also the fallback for product links"
            ),
            t(
              "Перенести `/.well-known/apple-app-site-association` и `assetlinks.json` с API на веб-домен и переключить на него Associated Domains и intent-filter",
              "Move `/.well-known/apple-app-site-association` and `assetlinks.json` from the API to the web domain and point Associated Domains and the intent-filter at it"
            ),
            t(
              "Вход на вебе: бэкенд (vibe) выдаёт refresh в httpOnly + Secure + SameSite cookie; страница сброса пароля",
              "Web login: the backend (vibe) issues refresh as an httpOnly + Secure + SameSite cookie; a password reset page"
            ),
            t(
              "Деплой (например Vercel) и ревью сгенерированного кода вдвоём",
              "Deploy (e.g. Vercel) and review the generated code together"
            ),
          ],
          done: t(
            "Один аккаунт работает в мобилке и на вебе, а ссылка на товар без установленного приложения открывает веб-карточку.",
            "One account works in the mobile app and on the web, and a product link without the app installed opens the web product page."
          ),
          estimate: t("2–3 вечера", "2–3 evenings"),
          tools: ["Next.js", "Vercel", "Claude Code"],
          links: [{ label: "Next.js docs", url: "https://nextjs.org/docs" }],
          questions: [
            q(
              "Почему на вебе refresh живёт в httpOnly cookie, а в мобилке — в Keychain?",
              "Why does the refresh token live in an httpOnly cookie on the web but in the Keychain on mobile?",
              "На вебе главная угроза — XSS: всё, что лежит в `localStorage`, читается любым внедрённым скриптом, а httpOnly cookie JS не видит вовсе; `SameSite` и CSRF-защита закрывают обратную сторону. В мобилке нет чужих скриптов в контексте приложения и нет cookie-механики браузера, зато есть системное защищённое хранилище — Keychain/Keystore. Один API выдаёт токен по-разному в зависимости от клиента.",
              "On the web the main threat is XSS: anything in `localStorage` is readable by any injected script, while JS can't see an httpOnly cookie at all; `SameSite` and CSRF protection cover the other side. On mobile there are no foreign scripts in the app's context and no browser cookie machinery, but there is a system secure store — Keychain/Keystore. The same API issues the token differently depending on the client."
            ),
          ],
        },
      ],
    },
  ],
};
