import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, CodeBlock, L } from "../InterviewBlocks";

// Senior RN · релиз и качество: как безопасно доставлять RN-приложение в сторы
// и держать качество. Без рантайма — статичные карточки с кодом.
export default function ReleaseQuality() {
  return (
    <>
      <InterviewQuestion en="How do you ship a React Native app safely and keep quality high? Walk me through your release process end to end.">
        Как ты безопасно выпускаешь React Native приложение и держишь качество? Расскажи процесс релиза от коммита до пользователя.
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "For me a release is a <b>pipeline, not a ceremony</b>. Every PR goes
            through lint, <b>tsc</b> and Jest/RNTL tests; merging to main produces
            signed builds via <b>Fastlane or EAS Build</b>, with certificates and the
            keystore living in CI secrets or managed signing, never on a laptop. Builds
            go to TestFlight and the Play internal track, the e2e suite (Detox or
            Maestro) runs on the critical flows, and then the release goes out as a
            <b> staged rollout</b>: Play staged rollout by percentage, App Store phased
            release. Risky features ship behind <b>feature flags</b> with a
            <b> kill switch</b> in remote config, so I can turn them off without a new
            binary. For JS-only fixes there's <b>OTA (EAS Update)</b>, strictly bound to
            a <b>runtimeVersion</b> so a bundle never lands on an incompatible native
            build. Quality is measured, not felt: <b>crash-free users</b>, ANR rate,
            cold start and app size, with alerts that block the rollout. In practice I
            set up a weekly or bi-weekly <b>release train</b> with a separate hotfix
            path — then a release is a non-event, and rollback is a flag or a halted
            rollout, not panic."
          </>
        }
      >
        «Релиз для меня — это <b>конвейер, а не ритуал</b>. Каждый PR проходит lint,
        <b> tsc</b> и тесты Jest/RNTL; мерж в main собирает подписанные билды через
        <b> Fastlane или EAS Build</b>, а сертификаты и keystore живут в секретах CI
        или в managed signing, но никогда на ноутбуке. Билды уходят в TestFlight и
        internal track Play, e2e (Detox или Maestro) гоняет критические флоу, а дальше
        релиз выкатывается <b>поэтапно</b>: staged rollout в Play по процентам, phased
        release в App Store. Рискованные фичи едут за <b>feature flag</b> с
        <b> kill switch</b> в remote config — выключаю без нового бинарника. Для
        JS-фиксов есть <b>OTA (EAS Update)</b>, жёстко привязанный к
        <b> runtimeVersion</b>, чтобы бандл не прилетел на несовместимую нативную
        сборку. Качество я меряю, а не чувствую: <b>crash-free users</b>, ANR rate,
        холодный старт и размер приложения, с алертами, которые останавливают выкатку.
        На практике я ставлю недельный или двухнедельный <b>release train</b> с
        отдельным hotfix-путём — тогда релиз становится рутиной, а откат — это флаг
        или остановленный rollout, а не паника.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="1. Мобильный CI/CD: из чего состоит пайплайн" en="1. Mobile CI/CD: what the pipeline consists of" /></h3>
        <p>
          <L
            ru={<>Отличие от веба: артефакт нужно <b>подписать</b>, и он проходит <b>ревью стора</b> — «задеплоить за минуту» нельзя. Стадии: <b>verify</b> (lint, tsc, unit) → <b>build</b> (iOS на macOS-раннере, Android на Linux) → <b>sign</b> → <b>distribute</b> (TestFlight / Play internal → прод). Инструменты: <b>Fastlane</b> (lanes, match для iOS-сертификатов, supply/pilot для загрузки), <b>EAS Build/Submit</b> (облачная сборка и managed credentials), раннеры — GitHub Actions, Bitrise, Codemagic. Кэшируй node_modules, Pods и Gradle — иначе iOS-сборка идёт 30+ минут.</>}
            en={<>The difference from web: the artifact must be <b>signed</b> and goes through <b>store review</b> — you can't "deploy in a minute". Stages: <b>verify</b> (lint, tsc, unit) → <b>build</b> (iOS on a macOS runner, Android on Linux) → <b>sign</b> → <b>distribute</b> (TestFlight / Play internal → production). Tools: <b>Fastlane</b> (lanes, match for iOS certificates, supply/pilot for uploads), <b>EAS Build/Submit</b> (cloud builds and managed credentials), runners — GitHub Actions, Bitrise, Codemagic. Cache node_modules, Pods and Gradle — otherwise an iOS build takes 30+ minutes.</>}
          />
        </p>
        <CodeBlock
          ru={`# .github/workflows/mobile.yml — скелет RN-пайплайна
name: mobile
on:
  pull_request:
  push:
    branches: [main]

jobs:
  verify:                         # быстрый гейт на каждый PR
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npx jest --ci --coverage

  android:
    needs: verify
    if: github.ref == 'refs/heads/main'   # сборки только из main
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      # upload keystore — из секрета (base64), никогда не из репозитория
      - run: echo "\${{ secrets.ANDROID_UPLOAD_KEYSTORE_B64 }}" | base64 -d > android/app/upload.keystore
      - run: bundle exec fastlane android beta   # bundleRelease + загрузка в internal track
        env:
          KEYSTORE_PASSWORD: \${{ secrets.KEYSTORE_PASSWORD }}
          PLAY_JSON_KEY: \${{ secrets.PLAY_SERVICE_ACCOUNT_JSON }}

  ios:
    needs: verify
    if: github.ref == 'refs/heads/main'
    runs-on: macos-latest                 # iOS собирается только на macOS
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && cd ios && pod install
      # fastlane match тянет сертификаты/профили из зашифрованного репо
      - run: bundle exec fastlane ios beta      # match + gym + pilot (TestFlight)
        env:
          MATCH_PASSWORD: \${{ secrets.MATCH_PASSWORD }}
          ASC_API_KEY: \${{ secrets.APP_STORE_CONNECT_API_KEY }}`}
          en={`# .github/workflows/mobile.yml — an RN pipeline skeleton
name: mobile
on:
  pull_request:
  push:
    branches: [main]

jobs:
  verify:                         # fast gate on every PR
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npx jest --ci --coverage

  android:
    needs: verify
    if: github.ref == 'refs/heads/main'   # builds only from main
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      # upload keystore comes from a secret (base64), never from the repo
      - run: echo "\${{ secrets.ANDROID_UPLOAD_KEYSTORE_B64 }}" | base64 -d > android/app/upload.keystore
      - run: bundle exec fastlane android beta   # bundleRelease + upload to the internal track
        env:
          KEYSTORE_PASSWORD: \${{ secrets.KEYSTORE_PASSWORD }}
          PLAY_JSON_KEY: \${{ secrets.PLAY_SERVICE_ACCOUNT_JSON }}

  ios:
    needs: verify
    if: github.ref == 'refs/heads/main'
    runs-on: macos-latest                 # iOS builds only on macOS
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && cd ios && pod install
      # fastlane match pulls certificates/profiles from an encrypted repo
      - run: bundle exec fastlane ios beta      # match + gym + pilot (TestFlight)
        env:
          MATCH_PASSWORD: \${{ secrets.MATCH_PASSWORD }}
          ASC_API_KEY: \${{ secrets.APP_STORE_CONNECT_API_KEY }}`}
        />
      </div>

      <div className="card">
        <h3><L ru="2. Code signing: сертификаты, профили, keystore" en="2. Code signing: certificates, profiles, keystore" /></h3>
        <p>
          <L
            ru={<><b>iOS</b>: distribution certificate (приватный ключ + сертификат Apple) + <b>provisioning profile</b> (связывает App ID, сертификат, entitlements). Командная практика — <b>fastlane match</b> (сертификаты в зашифрованном git/S3, один набор на команду) или managed credentials в EAS; доступ к App Store Connect — через <b>API key</b>, а не через Apple ID с 2FA. <b>Android</b>: с <b>Play App Signing</b> Google хранит <b>app signing key</b>, а ты подписываешь <b>upload key</b> — его можно сбросить через поддержку, если утёк. Без Play App Signing потеря keystore = невозможность обновить приложение. Секреты — в secret store CI, с минимальным доступом и ротацией.</>}
            en={<><b>iOS</b>: a distribution certificate (private key + Apple certificate) + a <b>provisioning profile</b> (binds App ID, certificate and entitlements). The team practice is <b>fastlane match</b> (certificates in an encrypted git repo/S3, one set for the whole team) or managed credentials in EAS; App Store Connect access via an <b>API key</b>, not an Apple ID with 2FA. <b>Android</b>: with <b>Play App Signing</b> Google holds the <b>app signing key</b> and you sign with an <b>upload key</b> — which can be reset through support if it leaks. Without Play App Signing, losing the keystore means you can never update the app. Secrets live in the CI secret store, with least-privilege access and rotation.</>}
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="3. Окружения, flavors/schemes и версионирование" en="3. Environments, flavors/schemes and versioning" /></h3>
        <p>
          <L
            ru={<>Окружения (dev / staging / prod) — это разные <b>bundle id / applicationId</b>, иконки и API URL, чтобы staging и prod стояли на одном телефоне. Android — <b>productFlavors</b>, iOS — <b>schemes + build configurations</b> (xcconfig), Expo — <b>app.config.ts</b> по переменной окружения. Версии: <b>versionName / CFBundleShortVersionString</b> — то, что видит пользователь (2.14.0); <b>versionCode / CFBundleVersion</b> (build number) — монотонно растущее число, стор отклонит повтор. Build number выдаёт CI (номер прогона или autoIncrement в EAS), а не руками. Для OTA добавляется третья ось — <b>runtimeVersion</b>: она описывает совместимость нативной части.</>}
            en={<>Environments (dev / staging / prod) mean different <b>bundle id / applicationId</b>, icons and API URLs, so staging and prod can sit on the same phone. Android — <b>productFlavors</b>, iOS — <b>schemes + build configurations</b> (xcconfig), Expo — <b>app.config.ts</b> driven by an environment variable. Versions: <b>versionName / CFBundleShortVersionString</b> — what the user sees (2.14.0); <b>versionCode / CFBundleVersion</b> (build number) — a monotonically increasing number, the store rejects a duplicate. The build number is issued by CI (run number or autoIncrement in EAS), not by hand. OTA adds a third axis — <b>runtimeVersion</b>: it describes native-side compatibility.</>}
          />
        </p>
        <CodeBlock
          ru={`// eas.json — профили сборки, каналы OTA и сабмит
{
  "cli": { "appVersionSource": "remote" },   // build number ведёт EAS
  "build": {
    "development": { "developmentClient": true, "distribution": "internal", "channel": "development" },
    "staging":     { "distribution": "internal", "channel": "staging",
                     "env": { "APP_ENV": "staging" } },
    "production":  { "channel": "production", "autoIncrement": true,
                     "env": { "APP_ENV": "production" } }
  },
  "submit": {
    "production": {
      "ios":     { "ascAppId": "1234567890" },
      "android": { "track": "internal" }      // дальше продвигаем вручную / по метрикам
    }
  }
}

// app.config.ts — runtimeVersion определяет, КАКИМ бинарникам подходит OTA-бандл
export default {
  name: process.env.APP_ENV === "production" ? "Shop" : "Shop (stg)",
  ios: { bundleIdentifier: process.env.APP_ENV === "production" ? "com.acme.shop" : "com.acme.shop.stg" },
  runtimeVersion: { policy: "fingerprint" },   // хэш нативной части: поменял натив → новый runtime
  updates: { url: "https://u.expo.dev/<project-id>" },
};

// eas update --channel production --message "fix: checkout crash"
// бандл получат только сборки канала production с ТЕМ ЖЕ runtimeVersion`}
          en={`// eas.json — build profiles, OTA channels and submit
{
  "cli": { "appVersionSource": "remote" },   // EAS owns the build number
  "build": {
    "development": { "developmentClient": true, "distribution": "internal", "channel": "development" },
    "staging":     { "distribution": "internal", "channel": "staging",
                     "env": { "APP_ENV": "staging" } },
    "production":  { "channel": "production", "autoIncrement": true,
                     "env": { "APP_ENV": "production" } }
  },
  "submit": {
    "production": {
      "ios":     { "ascAppId": "1234567890" },
      "android": { "track": "internal" }      // promote further manually / based on metrics
    }
  }
}

// app.config.ts — runtimeVersion decides WHICH binaries an OTA bundle fits
export default {
  name: process.env.APP_ENV === "production" ? "Shop" : "Shop (stg)",
  ios: { bundleIdentifier: process.env.APP_ENV === "production" ? "com.acme.shop" : "com.acme.shop.stg" },
  runtimeVersion: { policy: "fingerprint" },   // hash of the native side: native changed → new runtime
  updates: { url: "https://u.expo.dev/<project-id>" },
};

// eas update --channel production --message "fix: checkout crash"
// only production-channel builds with the SAME runtimeVersion receive the bundle`}
        />
      </div>

      <div className="card">
        <h3><L ru="4. OTA-обновления: что можно и чего нельзя" en="4. OTA updates: what you can and can't do" /></h3>
        <p>
          <L
            ru={<>OTA подменяет <b>только JS-бандл и ассеты</b>. Новый нативный модуль, обновление RN, permission в Info.plist/AndroidManifest, иконка, entitlements — только через стор. Главный риск — <b>несовместимость</b>: JS, вызывающий нативный метод, которого нет в бинарнике, падает у всех; это и решает runtimeVersion. Инструменты: <b>EAS Update</b> (каналы, rollout по проценту, republish предыдущего апдейта как откат). Microsoft App Center вместе с hosted CodePush был выведен из эксплуатации в 2025 году — для CodePush остаётся self-hosted сервер или переезд на EAS Update / сторонние решения (детали лучше уточнить на момент интервью). Политики сторов: OTA допустим для фиксов и мелких правок, но нельзя менять <b>основное назначение</b> приложения и обходить ревью — «выкатим новую фичу мимо Apple» это нарушение.</>}
            en={<>OTA replaces <b>only the JS bundle and assets</b>. A new native module, an RN upgrade, a permission in Info.plist/AndroidManifest, the icon, entitlements — store release only. The main risk is <b>incompatibility</b>: JS that calls a native method missing from the binary crashes for everyone; that's what runtimeVersion solves. Tooling: <b>EAS Update</b> (channels, percentage rollout, republishing the previous update as a rollback). Microsoft App Center, including hosted CodePush, was retired in 2025 — for CodePush what remains is a self-hosted server or moving to EAS Update / third-party services (worth double-checking the details at interview time). Store policies: OTA is fine for fixes and small changes, but you must not change the app's <b>primary purpose</b> or bypass review — "let's ship a new feature past Apple" is a violation.</>}
          />
        </p>
        <CodeBlock
          ru={`// Политика применения OTA — компромисс «свежесть vs UX»
import * as Updates from "expo-updates";

export async function checkForOta(isCritical: boolean) {
  const res = await Updates.checkForUpdateAsync();
  if (!res.isAvailable) return;
  await Updates.fetchUpdateAsync();          // скачали в фоне
  if (isCritical) {
    await Updates.reloadAsync();             // критический фикс — перезапуск сейчас
  }
  // иначе применится при следующем холодном старте — не дёргаем пользователя
}

// Откат: eas update:republish --group <id предыдущего апдейта>
// + мониторинг crash-free ПО updateId (Sentry release/dist = id апдейта)`}
          en={`// OTA apply policy — a "freshness vs UX" trade-off
import * as Updates from "expo-updates";

export async function checkForOta(isCritical: boolean) {
  const res = await Updates.checkForUpdateAsync();
  if (!res.isAvailable) return;
  await Updates.fetchUpdateAsync();          // downloaded in the background
  if (isCritical) {
    await Updates.reloadAsync();             // critical fix — restart now
  }
  // otherwise it applies on the next cold start — don't disturb the user
}

// Rollback: eas update:republish --group <previous update id>
// + monitor crash-free BY updateId (Sentry release/dist = update id)`}
        />
      </div>

      <div className="card">
        <h3><L ru="5. Поэтапная выкатка, feature flags и kill switch" en="5. Staged rollout, feature flags and kill switch" /></h3>
        <p>
          <L
            ru={<><b>Play staged rollout</b>: задаёшь процент (1% → 5% → 20% → 100%), можно <b>halt</b> — но откатить уже установленный бинарник нельзя, только выпустить новый с большим versionCode. <b>App Store phased release</b>: 7 дней по фиксированной шкале, касается только автообновлений (вручную обновиться может любой), можно поставить на паузу. Поэтому настоящий «откат» на мобиле — это <b>feature flag</b>: код в бинарнике, включение — удалённо (Firebase Remote Config, LaunchDarkly, Statsig, свой сервис). <b>Kill switch</b> — флаг, который выключает фичу или показывает «обновитесь» (<b>min supported version</b> / force update). Флаги — с дефолтом в коде (офлайн, первый старт) и с плановой уборкой, иначе копится долг.</>}
            en={<><b>Play staged rollout</b>: you set a percentage (1% → 5% → 20% → 100%) and can <b>halt</b> — but you can't roll back an installed binary, only ship a new one with a higher versionCode. <b>App Store phased release</b>: 7 days on a fixed schedule, applies only to automatic updates (anyone can update manually), and can be paused. That's why the real "rollback" on mobile is a <b>feature flag</b>: the code is in the binary, enabling is remote (Firebase Remote Config, LaunchDarkly, Statsig, an in-house service). A <b>kill switch</b> is a flag that turns a feature off or shows "please update" (<b>min supported version</b> / force update). Flags need an in-code default (offline, first launch) and planned cleanup, otherwise debt piles up.</>}
          />
        </p>
        <CodeBlock
          ru={`// Feature flag с kill switch и безопасным дефолтом
type Flags = {
  newCheckout: boolean;          // постепенное включение (процент на сервере)
  killNewCheckout: boolean;      // аварийный выключатель — сильнее всего остального
  minSupportedBuild: number;     // force update для сломанных старых сборок
};

const DEFAULTS: Flags = { newCheckout: false, killNewCheckout: false, minSupportedBuild: 0 };

export function useFlags(): Flags {
  const remote = useRemoteConfig();        // кэш последнего значения в MMKV
  return { ...DEFAULTS, ...remote };       // нет сети/первый старт → дефолты
}

export function CheckoutEntry() {
  const flags = useFlags();
  if (BUILD_NUMBER < flags.minSupportedBuild) return <ForceUpdateScreen />;
  const enabled = flags.newCheckout && !flags.killNewCheckout;
  return enabled ? <NewCheckout /> : <LegacyCheckout />;   // старый путь живёт, пока флаг не убран
}`}
          en={`// Feature flag with a kill switch and a safe default
type Flags = {
  newCheckout: boolean;          // gradual enablement (percentage on the server)
  killNewCheckout: boolean;      // emergency switch — overrides everything else
  minSupportedBuild: number;     // force update for broken old builds
};

const DEFAULTS: Flags = { newCheckout: false, killNewCheckout: false, minSupportedBuild: 0 };

export function useFlags(): Flags {
  const remote = useRemoteConfig();        // last value cached in MMKV
  return { ...DEFAULTS, ...remote };       // no network/first launch → defaults
}

export function CheckoutEntry() {
  const flags = useFlags();
  if (BUILD_NUMBER < flags.minSupportedBuild) return <ForceUpdateScreen />;
  const enabled = flags.newCheckout && !flags.killNewCheckout;
  return enabled ? <NewCheckout /> : <LegacyCheckout />;   // old path lives until the flag is removed
}`}
        />
      </div>

      <div className="card">
        <h3><L ru="6. Release train и hotfix" en="6. Release train and hotfix" /></h3>
        <p>
          <L
            ru={<><b>Release train</b>: по расписанию (например, раз в неделю) режем ветку <code>release/2.14</code>, дальше туда только фиксы, QA-регресс, сабмит. Фича не успела — едет следующим поездом, поезд не ждёт. Незаконченные фичи всё равно мержатся в main — но <b>за флагом</b> (trunk-based). <b>Hotfix</b>: ветка от тега релиза, минимальный фикс, cherry-pick в main, ускоренное ревью (Apple даёт expedited review для критичных багов, но злоупотреблять нельзя). Если фикс чисто JS и runtime совпадает — сначала OTA, параллельно бинарник. Всё это фиксируется в <b>release checklist</b> и changelog, с владельцем релиза (release captain) на ротации.</>}
            en={<><b>Release train</b>: on a schedule (say, weekly) we cut a <code>release/2.14</code> branch; from then on only fixes, QA regression, submission. A feature that missed it takes the next train — the train doesn't wait. Unfinished features still merge to main — but <b>behind a flag</b> (trunk-based). <b>Hotfix</b>: a branch from the release tag, a minimal fix, cherry-pick to main, accelerated review (Apple offers expedited review for critical bugs, but don't abuse it). If the fix is pure JS and the runtime matches — OTA first, binary in parallel. All of this lives in a <b>release checklist</b> and changelog, with a rotating release owner (release captain).</>}
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="7. Стратегия тестирования RN и метрики качества" en="7. RN testing strategy and quality metrics" /></h3>
        <p>
          <L
            ru={<>Уровни: <b>Jest</b> — чистая логика, редьюсеры, хуки; <b>React Native Testing Library</b> — компоненты по поведению (getByRole/getByText, userEvent), натив замокан; <b>e2e</b> — <b>Detox</b> (gray-box: знает о простое RN, меньше флейков, но сложнее setup) или <b>Maestro</b> (black-box YAML-флоу, быстро писать, проще в CI); прогон на реальных устройствах — <b>device farm</b> (Firebase Test Lab, BrowserStack, AWS Device Farm). e2e — только критичные пути: логин, оплата, онбординг. Метрики прод-качества: <b>crash-free users и sessions</b> (цель обычно 99.5%+), <b>ANR rate</b> и <b>crash rate</b> в Android vitals (у Google есть пороги «плохого поведения», влияющие на видимость в сторе — актуальные значения смотри в Play Console), <b>cold/warm start</b>, размер APK/IPA, рейтинг и отзывы. Метрики — в дашборде с разбивкой по версии и с алертом, который останавливает rollout.</>}
            en={<>Levels: <b>Jest</b> — pure logic, reducers, hooks; <b>React Native Testing Library</b> — components by behavior (getByRole/getByText, userEvent), native mocked; <b>e2e</b> — <b>Detox</b> (gray-box: aware of RN idleness, fewer flakes, harder setup) or <b>Maestro</b> (black-box YAML flows, quick to write, easier in CI); real-device runs on a <b>device farm</b> (Firebase Test Lab, BrowserStack, AWS Device Farm). e2e only for critical paths: login, payment, onboarding. Production quality metrics: <b>crash-free users and sessions</b> (target usually 99.5%+), <b>ANR rate</b> and <b>crash rate</b> in Android vitals (Google has "bad behavior" thresholds that affect store visibility — check current values in Play Console), <b>cold/warm start</b>, APK/IPA size, rating and reviews. Metrics go on a dashboard split by version, with an alert that halts the rollout.</>}
          />
        </p>
        <CodeBlock
          ru={`# Maestro: e2e-флоу логина (black-box, YAML)
appId: com.acme.shop
---
- launchApp: { clearState: true }
- tapOn: "Email"
- inputText: "qa+e2e@acme.com"
- tapOn: "Password"
- inputText: \${PASSWORD}          # из env CI, не в репо
- tapOn: "Sign in"
- assertVisible: "Welcome back"

# RNTL: компонент тестируем по поведению, не по реализации
it("показывает ошибку при неверном пароле", async () => {
  server.use(loginFails());                       // MSW / мок API
  render(<LoginScreen />);
  await user.type(screen.getByLabelText("Password"), "wrong");
  await user.press(screen.getByRole("button", { name: "Sign in" }));
  expect(await screen.findByText("Invalid credentials")).toBeOnTheScreen();
});`}
          en={`# Maestro: login e2e flow (black-box, YAML)
appId: com.acme.shop
---
- launchApp: { clearState: true }
- tapOn: "Email"
- inputText: "qa+e2e@acme.com"
- tapOn: "Password"
- inputText: \${PASSWORD}          # from CI env, not in the repo
- tapOn: "Sign in"
- assertVisible: "Welcome back"

# RNTL: test the component by behavior, not implementation
it("shows an error on a wrong password", async () => {
  server.use(loginFails());                       // MSW / API mock
  render(<LoginScreen />);
  await user.type(screen.getByLabelText("Password"), "wrong");
  await user.press(screen.getByRole("button", { name: "Sign in" }));
  expect(await screen.findByText("Invalid credentials")).toBeOnTheScreen();
});`}
        />
      </div>

      <div className="card">
        <h3><L ru="8. Ревью сторов: на чём реально заворачивают" en="8. Store review: what actually gets you rejected" /></h3>
        <p>
          <L
            ru={<><b>Apple</b>: <b>privacy manifest</b> (PrivacyInfo.xcprivacy — с 2024 года обязателен для «required reason API» и для ряда популярных SDK; RN и библиотеки должны его поставлять), App Privacy-«этикетка» в App Store Connect, внятные <b>usage descriptions</b> для каждого permission (NSCameraUsageDescription «зачем»), удаление аккаунта внутри приложения, если есть регистрация, Sign in with Apple при наличии сторонних логинов, тестовый аккаунт для ревьюера. <b>Google</b>: форма <b>Data safety</b>, декларации для чувствительных permissions (локация в фоне, SMS, доступ ко всем файлам), ежегодное требование по <b>target API level</b>. Permissions запрашиваем <b>в контексте</b> (по действию пользователя, с pre-prompt экраном), а не все на старте — это и ревью, и конверсия.</>}
            en={<><b>Apple</b>: the <b>privacy manifest</b> (PrivacyInfo.xcprivacy — required since 2024 for "required reason APIs" and for a number of popular SDKs; RN and libraries have to ship one), the App Privacy "nutrition label" in App Store Connect, clear <b>usage descriptions</b> for each permission (NSCameraUsageDescription explaining "why"), in-app account deletion if there's sign-up, Sign in with Apple when third-party logins exist, a test account for the reviewer. <b>Google</b>: the <b>Data safety</b> form, declarations for sensitive permissions (background location, SMS, all-files access), the yearly <b>target API level</b> requirement. Permissions are requested <b>in context</b> (on user action, with a pre-prompt screen), not all at launch — that's both review and conversion.</>}
          />
        </p>
      </div>

      <Gotchas
        items={[
          {
            title: "«Нашли баг в проде — откатим релиз, как на вебе»",
            code: `// Мобильный бинарник откатить нельзя:
// установленная 2.14 останется у пользователей
// halt rollout → фикс → 2.14.1 с БОЛЬШИМ versionCode / build number
// быстрее всего: kill switch-флаг или OTA (если фикс в JS)`,
            text: "Проверяют, понимаешь ли ты, что на мобиле нет мгновенного отката. Правильный ответ: остановить rollout, выключить фичу флагом, OTA для JS-фикса, затем новый бинарник.",
            en: {
              title: "\"Found a bug in production — we'll roll back the release, like on web\"",
              code: `// You can't roll back a mobile binary:
// an installed 2.14 stays on users' devices
// halt rollout → fix → 2.14.1 with a HIGHER versionCode / build number
// fastest: a kill-switch flag or OTA (if the fix is in JS)`,
              text: "Tests whether you understand there's no instant rollback on mobile. Correct answer: halt the rollout, disable the feature via a flag, OTA for a JS fix, then a new binary.",
            },
          },
          {
            title: "OTA без runtimeVersion",
            code: `// JS 2.15 вызывает NativeModules.Payments.newMethod()
// OTA прилетел на бинарник 2.14, где этого метода нет
// → TypeError на старте у ВСЕХ старых пользователей
// фикс: runtimeVersion (policy fingerprint / appVersion)`,
            text: "Классический прод-инцидент. Сеньор связывает OTA-бандлы с нативной совместимостью и мониторит crash-free по updateId.",
            en: {
              title: "OTA without runtimeVersion",
              code: `// JS 2.15 calls NativeModules.Payments.newMethod()
// the OTA lands on a 2.14 binary that doesn't have that method
// → TypeError at launch for ALL older users
// fix: runtimeVersion (policy fingerprint / appVersion)`,
              text: "A classic production incident. A senior ties OTA bundles to native compatibility and monitors crash-free by updateId.",
            },
          },
          {
            title: "«Phased release защищает всех пользователей»",
            code: `// App Store phased release: только АВТОобновления
// пользователь нажал «Обновить» вручную → получит версию сразу
// Play staged rollout: halt останавливает новые установки,
// но не удаляет версию у тех, кто уже обновился`,
            text: "Поэтапная выкатка снижает радиус поражения, но не до нуля. Поэтому нужны флаги и алерты на метрики в первые часы.",
            en: {
              title: "\"Phased release protects all users\"",
              code: `// App Store phased release: AUTOMATIC updates only
// a user who taps "Update" manually gets the version immediately
// Play staged rollout: halt stops new installs,
// but doesn't remove the version from those who already updated`,
              text: "Staged rollout reduces the blast radius, but not to zero. That's why you need flags and metric alerts in the first hours.",
            },
          },
          {
            title: "Keystore на ноутбуке у одного разработчика",
            code: `// разработчик ушёл / диск умер → upload key потерян
// с Play App Signing: сброс upload key через поддержку Google
// без него: обновлять приложение больше НЕЛЬЗЯ — только новое приложение`,
            text: "Вопрос про bus factor и безопасность подписи. Ответ: Play App Signing, ключи в secret store/EAS, iOS — match или managed credentials, доступ по ролям.",
            en: {
              title: "The keystore on one developer's laptop",
              code: `// the developer left / the disk died → upload key lost
// with Play App Signing: reset the upload key via Google support
// without it: you can NEVER update the app again — only a new app`,
              text: "A question about bus factor and signing security. Answer: Play App Signing, keys in a secret store/EAS, iOS — match or managed credentials, role-based access.",
            },
          },
          {
            title: "«Крашей мало — значит качество хорошее»",
            code: `// crash-free 99.9%, но:
// ANR rate растёт (JS-поток блокирует main при init)
// cold start 4с на бюджетных Android
// рейтинг падает из-за «зависает при оплате»`,
            text: "Качество — это набор метрик: краши, ANR, старт, размер, рейтинг, бизнес-воронка. Смотри срезы по версии, ОС и классу устройства.",
            en: {
              title: "\"Few crashes means quality is good\"",
              code: `// crash-free 99.9%, but:
// ANR rate is growing (the JS thread blocks main during init)
// cold start is 4s on budget Android devices
// rating drops because of "freezes on payment"`,
              text: "Quality is a set of metrics: crashes, ANR, startup, size, rating, the business funnel. Slice by version, OS and device class.",
            },
          },
        ]}
      />

      <div className="redflag">
        <L
          ru={<>
            <b>⚠️ Red flag: «Через CodePush/OTA можно выкатывать любые фичи мимо ревью стора».</b>
            <br />Почему: OTA меняет только JS и ассеты — любой нативный код требует бинарника,
            а бандл без привязки к runtime ломает старые сборки. Плюс политики Apple и Google
            запрещают менять основное назначение приложения в обход ревью — за это можно
            получить удаление из стора. Кроме того, App Center с hosted CodePush уже закрыт.
            <br />Правильно: «OTA — для срочных JS-фиксов и мелких правок, строго с
            runtimeVersion, поэтапно и с мониторингом по updateId; новые фичи — через бинарный
            релиз за feature flag».
          </>}
          en={<>
            <b>⚠️ Red flag: "With CodePush/OTA you can ship any feature past store review".</b>
            <br />Why: OTA changes only JS and assets — any native code needs a binary, and a
            bundle not tied to a runtime breaks older builds. On top of that, Apple and Google
            policies forbid changing the app's primary purpose to bypass review — that can get
            the app removed. Also, App Center with hosted CodePush has already been shut down.
            <br />Correct: "OTA is for urgent JS fixes and small tweaks, strictly with
            runtimeVersion, staged and monitored by updateId; new features go through a binary
            release behind a feature flag".
          </>}
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="verify (lint/tsc/tests) → подписанная сборка в CI (match / Play App Signing / EAS) → TestFlight/internal → staged/phased rollout с алертами на crash-free и ANR; откат на мобиле = feature flag, kill switch и OTA с runtimeVersion, а не «вернуть прошлый деплой»."
          en="verify (lint/tsc/tests) → signed build in CI (match / Play App Signing / EAS) → TestFlight/internal → staged/phased rollout with alerts on crash-free and ANR; rollback on mobile = feature flag, kill switch and OTA with runtimeVersion, not “redeploy the previous version”."
        />
      </div>
    </>
  );
}
