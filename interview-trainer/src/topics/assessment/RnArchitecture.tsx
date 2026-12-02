import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, CodeBlock, L } from "../InterviewBlocks";

// Senior RN · архитектура большого приложения. Статичные карточки (RN-рантайма в браузере нет).

const th = { padding: "6px 10px", textAlign: "left" as const, background: "#eef2ff" };
const td = { padding: "6px 10px", borderTop: "1px solid #e5e7eb", verticalAlign: "top" as const };

export default function RnArchitecture() {
  return (
    <>
      <InterviewQuestion en="How would you structure a large React Native app? What architecture do you use and why?">
        Как бы ты структурировал большое React Native-приложение? Какую архитектуру используешь и почему?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "For a large app I organize code by <b>feature (vertical slices)</b>,
            not by technical layer: <code>features/checkout</code> holds its own
            screens, hooks, API and state, and exposes a small <b>public API</b>{" "}
            through an <code>index.ts</code> — other features may import only that,
            which I enforce with ESLint boundaries. Inside a feature the code is
            layered: <b>UI → hooks / view-model → domain → data</b> (API clients,
            repositories), so components never call <code>fetch</code> directly and
            the business logic is testable without rendering. I split state into
            two kinds: <b>server state</b> lives in TanStack Query or RTK Query,
            which handles caching, invalidation, retries and offline, while
            <b> client / UI state</b> — session, theme, drafts — goes to Redux
            Toolkit or Zustand; most of the old "Redux for everything" disappears.
            Navigation is <b>typed</b> (a param list per stack), deep links are
            declared in one linking config, and the auth flow is just conditional
            rendering of stacks. On top of that: a <b>design system</b> with theme
            tokens, <b>error boundaries</b> per screen plus centralized error
            reporting, config per flavor/environment, and — when there are several
            apps or a web client — a <b>monorepo</b> with shared packages. In
            practice I start simple and add layers only when a team or a feature
            actually hurts, and I record big decisions in <b>ADRs</b> so the next
            person knows why."
          </>
        }
      >
        «Для большого приложения я организую код по <b>фичам (vertical slices)</b>,
        а не по техническим слоям: <code>features/checkout</code> содержит свои
        экраны, хуки, API и state и наружу отдаёт маленький <b>public API</b>{" "}
        через <code>index.ts</code> — другие фичи импортируют только его, и это
        закреплено ESLint-правилами границ. Внутри фичи код разложен по слоям:
        <b> UI → hooks / view-model → domain → data</b> (API-клиенты,
        репозитории), поэтому компоненты не зовут <code>fetch</code> напрямую,
        а бизнес-логика тестируется без рендера. State я делю на два вида:
        <b> server state</b> живёт в TanStack Query или RTK Query — там
        кэширование, инвалидация, ретраи и offline, а <b>client / UI state</b> —
        сессия, тема, черновики — в Redux Toolkit или Zustand; большая часть
        старого «Redux для всего» при этом исчезает. Навигация <b>типизирована</b>{" "}
        (param list на каждый стек), deep links описаны в одном linking-конфиге,
        а auth flow — это просто условный рендер стеков. Сверху: <b>design
        system</b> с токенами темы, <b>error boundaries</b> на экранах плюс
        централизованный репортинг ошибок, конфиг на каждый flavor/окружение и,
        если приложений несколько или есть веб, — <b>monorepo</b> с общими
        пакетами. На практике я начинаю просто и добавляю слои только когда
        команде или фиче реально больно, а крупные решения фиксирую в
        <b> ADR</b>, чтобы следующий человек знал, почему так.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="Feature-based vs layer-based папки" en="Feature-based vs layer-based folders" /></h3>
        <p>
          <L
            ru={<>
              <b>Layer-based</b> (<code>components/</code>, <code>screens/</code>,{" "}
              <code>redux/</code>, <code>api/</code>) отлично работает до ~20 экранов:
              всё очевидно. Дальше одна фича размазана по 5 папкам, PR трогает
              половину репо, а удалить фичу невозможно. <b>Feature-based</b> держит
              всё, что меняется вместе, рядом (high cohesion), а связь между фичами —
              только через public API (low coupling). Компромисс: общий код
              (<code>shared/ui</code>, <code>shared/lib</code>) остаётся
              горизонтальным слоем, но ему запрещено импортировать фичи.
            </>}
            en={<>
              <b>Layer-based</b> (<code>components/</code>, <code>screens/</code>,{" "}
              <code>redux/</code>, <code>api/</code>) works great up to ~20 screens:
              everything is obvious. Past that a single feature is smeared across 5
              folders, a PR touches half the repo, and deleting a feature is
              impossible. <b>Feature-based</b> keeps what changes together in one
              place (high cohesion), and features talk only via public APIs (low
              coupling). The compromise: shared code (<code>shared/ui</code>,{" "}
              <code>shared/lib</code>) stays a horizontal layer, but it's forbidden
              from importing features.
            </>}
          />
        </p>
        <CodeBlock
          ru={`src/
├── app/                      # композиция: провайдеры, навигация, bootstrap
│   ├── providers.tsx         # QueryClient, Store, Theme, ErrorBoundary
│   ├── navigation/           # RootNavigator, linking.ts, типы маршрутов
│   └── config/               # env по flavor: dev / staging / prod
├── features/
│   ├── auth/
│   │   ├── index.ts          # PUBLIC API — единственная точка входа
│   │   ├── screens/          # LoginScreen.tsx
│   │   ├── hooks/            # useLogin.ts (view-model)
│   │   ├── domain/           # validatePassword.ts — чистые функции
│   │   ├── data/             # authApi.ts, tokenStorage.ts (репозитории)
│   │   └── model/            # authSlice.ts / store (client state)
│   ├── checkout/
│   └── catalog/
├── shared/                   # НЕ знает о фичах
│   ├── ui/                   # design system: Button, Text, tokens, theme
│   ├── api/                  # httpClient, интерцепторы, типы ошибок
│   └── lib/                  # format, logger, analytics-обёртки
└── __tests__/

// правило зависимостей (eslint-plugin-boundaries / import/no-restricted-paths):
// app → features → shared;   feature A → feature B только через B/index.ts`}
          en={`src/
├── app/                      # composition: providers, navigation, bootstrap
│   ├── providers.tsx         # QueryClient, Store, Theme, ErrorBoundary
│   ├── navigation/           # RootNavigator, linking.ts, route types
│   └── config/               # env per flavor: dev / staging / prod
├── features/
│   ├── auth/
│   │   ├── index.ts          # PUBLIC API — the only entry point
│   │   ├── screens/          # LoginScreen.tsx
│   │   ├── hooks/            # useLogin.ts (view-model)
│   │   ├── domain/           # validatePassword.ts — pure functions
│   │   ├── data/             # authApi.ts, tokenStorage.ts (repositories)
│   │   └── model/            # authSlice.ts / store (client state)
│   ├── checkout/
│   └── catalog/
├── shared/                   # knows NOTHING about features
│   ├── ui/                   # design system: Button, Text, tokens, theme
│   ├── api/                  # httpClient, interceptors, error types
│   └── lib/                  # format, logger, analytics wrappers
└── __tests__/

// dependency rule (eslint-plugin-boundaries / import/no-restricted-paths):
// app → features → shared;   feature A → feature B only via B/index.ts`}
        />
      </div>

      <div className="card">
        <h3><L ru="Слои внутри фичи и public API" en="Layers inside a feature and its public API" /></h3>
        <p>
          <L
            ru={<>
              <b>UI</b> только рисует и зовёт хук. <b>Hook / view-model</b>{" "}
              склеивает данные, навигацию и state. <b>Domain</b> — чистые функции и
              типы (валидация, расчёт цены): тестируются за миллисекунды. <b>Data</b> —
              API-клиенты и репозитории, которые прячут транспорт (REST, GraphQL,
              MMKV/SQLite). Public API — это контракт: внутренности фичи можно
              переписать, не трогая остальное приложение.
            </>}
            en={<>
              <b>UI</b> only renders and calls a hook. The <b>hook / view-model</b>{" "}
              glues data, navigation and state together. <b>Domain</b> is pure
              functions and types (validation, price calculation): tested in
              milliseconds. <b>Data</b> is API clients and repositories that hide the
              transport (REST, GraphQL, MMKV/SQLite). The public API is a contract:
              the feature's internals can be rewritten without touching the rest of
              the app.
            </>}
          />
        </p>
        <CodeBlock
          ru={`// features/auth/index.ts — ВСЁ, что видят другие фичи
export { LoginScreen } from "./screens/LoginScreen";
export { useSession } from "./hooks/useSession";
export type { Session, UserId } from "./domain/types";
// НЕ экспортируем: authApi, tokenStorage, authSlice — это детали реализации

// features/checkout/screens/CheckoutScreen.tsx
import { useSession } from "@/features/auth";              // ✅ через public API
// import { tokenStorage } from "@/features/auth/data/..." // ❌ ESLint error

// features/auth/hooks/useLogin.ts — view-model: UI не знает про API
export function useLogin() {
  const login = useLoginMutation();                // data
  const [error, setError] = useState<string | null>(null);
  const submit = (email: string, password: string) => {
    const problem = validatePassword(password);    // domain (чистая функция)
    if (problem) return setError(problem);
    login.mutate({ email, password });
  };
  return { submit, error, isLoading: login.isPending };
}`}
          en={`// features/auth/index.ts — EVERYTHING other features can see
export { LoginScreen } from "./screens/LoginScreen";
export { useSession } from "./hooks/useSession";
export type { Session, UserId } from "./domain/types";
// NOT exported: authApi, tokenStorage, authSlice — implementation details

// features/checkout/screens/CheckoutScreen.tsx
import { useSession } from "@/features/auth";              // ✅ via public API
// import { tokenStorage } from "@/features/auth/data/..." // ❌ ESLint error

// features/auth/hooks/useLogin.ts — view-model: the UI knows nothing about the API
export function useLogin() {
  const login = useLoginMutation();                // data
  const [error, setError] = useState<string | null>(null);
  const submit = (email: string, password: string) => {
    const problem = validatePassword(password);    // domain (pure function)
    if (problem) return setError(problem);
    login.mutate({ email, password });
  };
  return { submit, error, isLoading: login.isPending };
}`}
        />
      </div>

      <div className="card">
        <h3><L ru="Server state vs client state — таблица решений" en="Server state vs client state — a decision table" /></h3>
        <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14 }}>
          <thead>
            <tr>
              <th style={th}><L ru="Что это" en="What it is" /></th>
              <th style={th}><L ru="Пример" en="Example" /></th>
              <th style={th}><L ru="Где держу" en="Where I keep it" /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}><L ru="Server state (копия данных бэкенда)" en="Server state (a copy of backend data)" /></td>
              <td style={td}><L ru="лента, профиль, корзина с сервера" en="feed, profile, server-side cart" /></td>
              <td style={td}><L ru="TanStack Query / RTK Query: кэш, stale-while-revalidate, инвалидация, retry, optimistic updates, persist для offline" en="TanStack Query / RTK Query: cache, stale-while-revalidate, invalidation, retry, optimistic updates, persistence for offline" /></td>
            </tr>
            <tr>
              <td style={td}><L ru="Глобальный client state" en="Global client state" /></td>
              <td style={td}><L ru="сессия, feature flags, онбординг пройден" en="session, feature flags, onboarding completed" /></td>
              <td style={td}><L ru="Redux Toolkit (большая команда, devtools, middleware) или Zustand (меньше бойлерплейта, селекторы из коробки)" en="Redux Toolkit (big team, devtools, middleware) or Zustand (less boilerplate, selectors out of the box)" /></td>
            </tr>
            <tr>
              <td style={td}><L ru="Редко меняющиеся зависимости" en="Rarely changing dependencies" /></td>
              <td style={td}><L ru="тема, локаль, DI-контейнер" en="theme, locale, DI container" /></td>
              <td style={td}><L ru="Context (но не для часто меняющихся значений — ре-рендерит всех потребителей)" en="Context (but not for frequently changing values — it re-renders every consumer)" /></td>
            </tr>
            <tr>
              <td style={td}><L ru="Локальный UI state" en="Local UI state" /></td>
              <td style={td}><L ru="открыт ли модал, текст инпута" en="is the modal open, input text" /></td>
              <td style={td}><L ru="useState / useReducer / react-hook-form" en="useState / useReducer / react-hook-form" /></td>
            </tr>
            <tr>
              <td style={td}><L ru="Персистентное на устройстве" en="Persisted on device" /></td>
              <td style={td}><L ru="токены, настройки, offline-очередь" en="tokens, settings, offline queue" /></td>
              <td style={td}><L ru="Keychain/Keystore для секретов; MMKV для настроек; SQLite/WatermelonDB для больших данных" en="Keychain/Keystore for secrets; MMKV for settings; SQLite/WatermelonDB for large data" /></td>
            </tr>
          </tbody>
        </table>
        </div>
        <p className="hint">
          <L
            ru="Главный аргумент на собесе: дублировать ответ API в Redux = вручную переизобретать кэш, инвалидацию и loading/error-флаги. Если в проекте уже RTK — берите RTK Query, чтобы не тащить вторую библиотеку; иначе TanStack Query."
            en="The key interview argument: copying an API response into Redux means hand-rolling cache, invalidation and loading/error flags. If the project already uses RTK, take RTK Query to avoid a second library; otherwise TanStack Query."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="Типизированный data-слой + query-хук" en="A typed data layer + a query hook" /></h3>
        <CodeBlock
          ru={`// shared/api/httpClient.ts — один клиент, единые ошибки
export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}
export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(config.apiUrl + path, {
    ...init,
    headers: { "Content-Type": "application/json", ...authHeaders() },
  });
  if (!res.ok) throw new ApiError(res.status, "HTTP", res.statusText);
  return (await res.json()) as T;   // в реальном проекте — zod-парсинг на границе
}

// features/catalog/data/productsApi.ts — репозиторий фичи
export type Product = { id: string; title: string; price: number };
export const productsApi = {
  list: (page: number) => http<Product[]>("/products?page=" + page),
  byId: (id: string) => http<Product>("/products/" + id),
};

// features/catalog/data/queries.ts — ключи + хуки (server state)
export const productKeys = {
  all: ["products"] as const,
  detail: (id: string) => ["products", id] as const,
};
export function useProduct(id: string) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productsApi.byId(id),
    staleTime: 60_000,              // минуту считаем свежим — без лишних запросов
  });
}
export function useUpdatePrice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: Pick<Product, "id" | "price">) =>
      http<Product>("/products/" + p.id, { method: "PATCH", body: JSON.stringify(p) }),
    onSuccess: (p) => qc.invalidateQueries({ queryKey: productKeys.detail(p.id) }),
  });
}`}
          en={`// shared/api/httpClient.ts — one client, uniform errors
export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}
export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(config.apiUrl + path, {
    ...init,
    headers: { "Content-Type": "application/json", ...authHeaders() },
  });
  if (!res.ok) throw new ApiError(res.status, "HTTP", res.statusText);
  return (await res.json()) as T;   // in a real project — zod parsing at the boundary
}

// features/catalog/data/productsApi.ts — the feature's repository
export type Product = { id: string; title: string; price: number };
export const productsApi = {
  list: (page: number) => http<Product[]>("/products?page=" + page),
  byId: (id: string) => http<Product>("/products/" + id),
};

// features/catalog/data/queries.ts — keys + hooks (server state)
export const productKeys = {
  all: ["products"] as const,
  detail: (id: string) => ["products", id] as const,
};
export function useProduct(id: string) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productsApi.byId(id),
    staleTime: 60_000,              // treat as fresh for a minute — no extra requests
  });
}
export function useUpdatePrice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: Pick<Product, "id" | "price">) =>
      http<Product>("/products/" + p.id, { method: "PATCH", body: JSON.stringify(p) }),
    onSuccess: (p) => qc.invalidateQueries({ queryKey: productKeys.detail(p.id) }),
  });
}`}
        />
        <p className="hint">
          <L
            ru="Offline: TanStack Query умеет onlineManager (связать с NetInfo), focusManager (связать с AppState) и persistQueryClient (кэш в MMKV/AsyncStorage). Мутации в offline ставятся на паузу и доигрываются при возврате сети."
            en="Offline: TanStack Query has onlineManager (wire it to NetInfo), focusManager (wire it to AppState) and persistQueryClient (cache into MMKV/AsyncStorage). Mutations made offline are paused and replayed when the network comes back."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="Навигация: типы, deep links, auth flow" en="Navigation: types, deep links, auth flow" /></h3>
        <CodeBlock
          ru={`// app/navigation/types.ts — маршруты как типы
export type RootStackParamList = {
  Tabs: undefined;
  Product: { id: string };            // только id, не объект целиком
  Checkout: { cartId: string };
};
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}  // useNavigation() типизирован
  }
}

// app/navigation/linking.ts — один источник правды для deep links
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ["myapp://", "https://myapp.com"],   // + universal / app links
  config: { screens: { Product: "product/:id", Checkout: "checkout/:cartId" } },
};

// Auth flow — условный рендер, а не navigate("Login")
function RootNavigator() {
  const session = useSession();
  return (
    <Stack.Navigator>
      {session ? (
        <Stack.Screen name="Tabs" component={Tabs} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
}
// плюс: deep link на защищённый экран при разлогине → сохранить
// pending link, отработать после логина`}
          en={`// app/navigation/types.ts — routes as types
export type RootStackParamList = {
  Tabs: undefined;
  Product: { id: string };            // just the id, not the whole object
  Checkout: { cartId: string };
};
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}  // useNavigation() is typed
  }
}

// app/navigation/linking.ts — single source of truth for deep links
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ["myapp://", "https://myapp.com"],   // + universal / app links
  config: { screens: { Product: "product/:id", Checkout: "checkout/:cartId" } },
};

// Auth flow — conditional rendering, not navigate("Login")
function RootNavigator() {
  const session = useSession();
  return (
    <Stack.Navigator>
      {session ? (
        <Stack.Screen name="Tabs" component={Tabs} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
}
// plus: a deep link to a protected screen while logged out → store the
// pending link and replay it after login`}
        />
        <p className="hint">
          <L
            ru="Expo Router даёт то же самое через файловую маршрутизацию (typed routes, deep links автоматически). Выбор: React Navigation — максимум контроля; Expo Router — меньше конфигурации и единые URL для web+mobile."
            en="Expo Router gives you the same via file-based routing (typed routes, deep links for free). The trade-off: React Navigation — maximum control; Expo Router — less config and the same URLs across web+mobile."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="DI, ошибки, конфиг, design system, monorepo, ADR" en="DI, errors, config, design system, monorepo, ADRs" /></h3>
        <CodeBlock
          ru={`// DI без фреймворка: зависимости через Context/фабрику → легко мокать в тестах
type Services = { api: typeof productsApi; analytics: Analytics; storage: KeyValue };
const ServicesContext = createContext<Services | null>(null);
// в тесте: <ServicesContext.Provider value={fakeServices}>…

// Ошибки — три уровня:
// 1. ErrorBoundary на каждый экран (fallback + «повторить»), корневой — последний рубеж
// 2. ApiError с кодами → маппинг в понятные пользователю сообщения в одном месте
// 3. Глобально: Sentry (JS + native крэши), ErrorUtils.setGlobalHandler,
//    unhandled promise rejections; source maps загружаются в CI

// Конфиг per flavor: productFlavors (Android) / schemes + xcconfig (iOS)
// или app.config.ts + EAS profiles в Expo. Секреты — НЕ в JS-бандле
// (бандл легко распаковать), только публичные ключи и URL.

// Design system: shared/ui — токены (цвета, spacing, typography) →
// примитивы (Box, Text) → компоненты (Button). Тема через Context + useColorScheme.

// Monorepo (pnpm/yarn workspaces + Turborepo/Nx):
//   apps/mobile, apps/web, packages/ui, packages/api-client, packages/config
//   общая бизнес-логика и типы API — да; общий UI web+mobile — только через
//   react-native-web / Tamagui и с осторожностью. Metro надо научить monorepo
//   (watchFolders, symlinks) — в свежих версиях это проще, но проверяйте.

// ADR: docs/adr/0007-tanstack-query-for-server-state.md
//   Контекст → Решение → Альтернативы → Последствия. 1 страница, навсегда в репо.`}
          en={`// DI without a framework: dependencies via Context/factory → easy to mock in tests
type Services = { api: typeof productsApi; analytics: Analytics; storage: KeyValue };
const ServicesContext = createContext<Services | null>(null);
// in a test: <ServicesContext.Provider value={fakeServices}>…

// Errors — three levels:
// 1. An ErrorBoundary per screen (fallback + "retry"), the root one is the last line
// 2. ApiError with codes → mapped to user-friendly messages in ONE place
// 3. Globally: Sentry (JS + native crashes), ErrorUtils.setGlobalHandler,
//    unhandled promise rejections; source maps uploaded in CI

// Config per flavor: productFlavors (Android) / schemes + xcconfig (iOS)
// or app.config.ts + EAS profiles in Expo. Secrets do NOT go into the JS bundle
// (a bundle is easy to unpack) — only public keys and URLs.

// Design system: shared/ui — tokens (colors, spacing, typography) →
// primitives (Box, Text) → components (Button). Theme via Context + useColorScheme.

// Monorepo (pnpm/yarn workspaces + Turborepo/Nx):
//   apps/mobile, apps/web, packages/ui, packages/api-client, packages/config
//   shared business logic and API types — yes; shared web+mobile UI — only via
//   react-native-web / Tamagui and carefully. Metro has to be taught about the
//   monorepo (watchFolders, symlinks) — easier in recent versions, but verify.

// ADR: docs/adr/0007-tanstack-query-for-server-state.md
//   Context → Decision → Alternatives → Consequences. One page, in the repo forever.`}
        />
      </div>

      <Gotchas
        items={[
          {
            title: "«Положим ответ API в Redux, а loading/error — рядом»",
            code: `// ❌ ручной кэш: fetchProducts thunk + isLoading + error + lastFetched
// ✅ useQuery({ queryKey: ["products"], queryFn })
//    → кэш, дедупликация, refetch on focus, retry, инвалидация`,
            text: "Проверяют, различаешь ли server и client state. Сильный ответ: Redux остаётся для того, чего нет на сервере.",
            en: {
              title: "\"Let's put the API response in Redux, with loading/error next to it\"",
              code: `// ❌ a hand-rolled cache: fetchProducts thunk + isLoading + error + lastFetched
// ✅ useQuery({ queryKey: ["products"], queryFn })
//    → cache, dedup, refetch on focus, retry, invalidation`,
              text: "Tests whether you distinguish server and client state. Strong answer: Redux stays for what does not live on the server.",
            },
          },
          {
            title: "Один большой Context на всё приложение",
            code: `<AppContext.Provider value={{ user, cart, theme, setCart }}>
// меняется cart → ре-рендер ВСЕХ потребителей, даже тех, кому нужна тема`,
            text: "Context — это DI-механизм, а не state manager с селекторами. Делить на несколько контекстов или брать Zustand/Redux с селекторами.",
            en: {
              title: "One big Context for the entire app",
              code: `<AppContext.Provider value={{ user, cart, theme, setCart }}>
// cart changes → ALL consumers re-render, even those that only need the theme`,
              text: "Context is a DI mechanism, not a state manager with selectors. Split it into several contexts or use Zustand/Redux with selectors.",
            },
          },
          {
            title: "«Секретный API-ключ в .env — значит, безопасно»",
            code: `// react-native-config / EXPO_PUBLIC_* → попадает в JS-бандл
// бандл распаковывается из APK/IPA за минуту`,
            text: "Всё в бандле публично. Настоящие секреты — только на бэкенде (proxy), на устройстве — токены пользователя в Keychain/Keystore.",
            en: {
              title: "\"The secret API key is in .env, so it's safe\"",
              code: `// react-native-config / EXPO_PUBLIC_* → ends up in the JS bundle
// the bundle can be extracted from an APK/IPA in a minute`,
              text: "Everything in the bundle is public. Real secrets live only on the backend (a proxy); on the device — user tokens in Keychain/Keystore.",
            },
          },
          {
            title: "Фичи импортируют внутренности друг друга",
            code: `import { cartSlice } from "@/features/cart/model/cartSlice"; // ❌
import { useCart } from "@/features/cart";                     // ✅`,
            text: "Без закреплённых границ feature-based структура за полгода превращается в big ball of mud. Ответ: public API + ESLint boundaries + циклы ловит madge/dependency-cruiser.",
            en: {
              title: "Features import each other's internals",
              code: `import { cartSlice } from "@/features/cart/model/cartSlice"; // ❌
import { useCart } from "@/features/cart";                     // ✅`,
              text: "Without enforced boundaries a feature-based structure becomes a big ball of mud within six months. Answer: public APIs + ESLint boundaries + madge/dependency-cruiser to catch cycles.",
            },
          },
          {
            title: "«Сразу Clean Architecture со всеми слоями для MVP»",
            code: `// UseCase → Repository interface → RepositoryImpl → DataSource → DTO mapper
// …для экрана с одним GET-запросом`,
            text: "Senior показывает чувство меры: слои — инструмент против конкретной боли (тестируемость, замена транспорта, большая команда), а не самоцель.",
            en: {
              title: "\"Full Clean Architecture with every layer from day one of the MVP\"",
              code: `// UseCase → Repository interface → RepositoryImpl → DataSource → DTO mapper
// …for a screen with a single GET request`,
              text: "A senior shows a sense of proportion: layers are a tool against a specific pain (testability, swapping transport, a large team), not a goal in themselves.",
            },
          },
        ]}
      />

      <div className="redflag">
        <L
          ru={<>
            <b>⚠️ Red flag: «Архитектура? Ну, папки components, screens, redux, utils».</b>
            <br />Почему: это описание раскладки файлов, а не архитектуры — ни слова
            о границах, потоках данных, state, ошибках и тестируемости. Интервьюер
            слышит «никогда не масштабировал приложение».
            <br /><b>Правильно:</b> «Делю по фичам с public API, внутри — UI → hooks →
            domain → data; server state в TanStack Query, client state в RTK/Zustand;
            типизированная навигация, error boundaries, design system. Выбор
            зависит от размера команды и продукта — вот какие trade-offs я взвешиваю».
          </>}
          en={<>
            <b>⚠️ Red flag: "Architecture? Well, folders: components, screens, redux, utils."</b>
            <br />Why: that's a file layout, not an architecture — nothing about
            boundaries, data flow, state, errors or testability. The interviewer hears
            "has never scaled an app".
            <br /><b>Better:</b> "I split by feature with public APIs, inside — UI → hooks →
            domain → data; server state in TanStack Query, client state in RTK/Zustand;
            typed navigation, error boundaries, a design system. The choice depends on
            team size and the product — here are the trade-offs I weigh."
          </>}
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="Фичи с public API и закреплёнными границами, слои UI → hooks → domain → data, server state отдельно от client state, типизированная навигация, ошибки на трёх уровнях — и сложность добавляется только под реальную боль."
          en="Features with public APIs and enforced boundaries, UI → hooks → domain → data layers, server state separate from client state, typed navigation, errors handled at three levels — and complexity added only for a real pain."
        />
      </div>
    </>
  );
}
