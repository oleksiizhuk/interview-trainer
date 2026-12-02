import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, CodeBlock, L } from "../InterviewBlocks";

// Senior RN · мобильная безопасность: хранение, токены, сеть, deep links,
// WebView, attestation. Статичные карточки — рантайма в браузере нет.
export default function MobileSecurity() {
  return (
    <>
      <InterviewQuestion en="How do you secure a React Native app? Where do tokens live, how do you protect the network layer, and what can't the client protect at all?">
        Как ты обеспечиваешь безопасность React Native приложения? Где живут токены, как защищаешь сеть и что клиент в принципе защитить не может?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "I start from the threat model: the binary is <b>in the attacker's hands</b>,
            the device may be rooted, the network may be hostile. So the rule number one is
            that <b>there are no secrets in the client</b> — the JS bundle and Hermes bytecode
            are decompiled in an evening, so private API keys and business rules live on the
            backend. Tokens go only into the <b>Keychain / Keystore</b> via
            react-native-keychain or expo-secure-store, never into AsyncStorage or plain
            MMKV; the access token is <b>short-lived</b>, the refresh token is
            <b> rotated</b> and revoked on the server at logout, and for sensitive apps I
            gate the key with <b>biometrics</b>. The network is HTTPS only, enforced by
            <b> ATS</b> and Android network security config; <b>certificate pinning</b> I
            add only with backup pins and a rotation plan, because a wrong pin bricks the
            app. Every input from outside — <b>deep links</b>, push payloads, WebView
            messages — is validated as untrusted. On top of that come defense-in-depth layers:
            <b> App Attest / Play Integrity</b> verified on the server, root/jailbreak
            signals, R8 obfuscation, PII-free logs, and a dependency audit in CI. I map all of
            this to <b>OWASP MASVS</b>, and the key point I make: the client reduces the
            attack surface, but the real boundary is enforced by the server."
          </>
        }
      >
        «Я начинаю с threat model: бинарник <b>в руках атакующего</b>, устройство может
        быть рутовано, сеть — враждебна. Поэтому правило номер один — <b>в клиенте нет
        секретов</b>: JS-бандл и Hermes-байткод декомпилируются за вечер, приватные
        API-ключи и бизнес-правила живут на бэкенде. Токены — только в <b>Keychain /
        Keystore</b> через react-native-keychain или expo-secure-store, никогда в
        AsyncStorage или незашифрованный MMKV; access token <b>короткоживущий</b>,
        refresh token <b>ротируется</b> и отзывается на сервере при logout, а в
        чувствительных приложениях доступ к ключу закрыт <b>биометрией</b>. Сеть —
        только HTTPS, это форсят <b>ATS</b> и network security config на Android;
        <b> certificate pinning</b> добавляю только с backup-пинами и планом ротации,
        потому что неверный пин «кирпичит» приложение. Всё, что приходит снаружи —
        <b> deep links</b>, payload пушей, сообщения из WebView, — валидирую как
        недоверенное. Сверху — слои defense in depth: <b>App Attest / Play
        Integrity</b> с проверкой на сервере, сигналы root/jailbreak, обфускация R8,
        логи без PII, аудит зависимостей в CI. Всё это я сверяю с <b>OWASP MASVS</b>, и
        главная мысль: клиент сокращает поверхность атаки, но настоящую границу держит
        сервер.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="1. Карта рисков: OWASP MASVS и Mobile Top 10" en="1. Risk map: OWASP MASVS and the Mobile Top 10" /></h3>
        <p>
          <L
            ru={<><b>MASVS</b> — стандарт требований к мобильной безопасности, сгруппированный по областям: STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY; <b>MASTG</b> — гайд, как это тестировать. <b>Mobile Top 10</b> (редакция 2024) — список самых частых проблем. На интервью не нужно перечислять наизусть — важно показать, что ты мыслишь <b>категориями</b> и у каждой есть конкретная мера в RN-проекте.</>}
            en={<><b>MASVS</b> is the mobile security requirements standard, grouped by area: STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY; <b>MASTG</b> is the guide on how to test it. The <b>Mobile Top 10</b> (2024 edition) lists the most common problems. In an interview you don't need to recite it — what matters is showing that you think in <b>categories</b> and that each one has a concrete measure in an RN project.</>}
          />
        </p>
        <CodeBlock
          ru={`Риск (Mobile Top 10 2024)            Мера в RN-проекте
─────────────────────────────────────  ────────────────────────────────────────────
M1  Improper Credential Usage          нет ключей в бандле; секреты за бэкендом
M2  Inadequate Supply Chain Security   lockfile, npm audit / Snyk, ревью нативных SDK
M3  Insecure Authn/Authz               проверка прав на сервере, короткие токены
M4  Insufficient Input/Output Valid.   валидация deep links, push payload, WebView
M5  Insecure Communication             HTTPS-only, ATS, pinning (осторожно)
M6  Inadequate Privacy Controls        минимум данных, consent, логи без PII
M7  Insufficient Binary Protections    R8/ProGuard, attestation, anti-tamper
M8  Security Misconfiguration          debuggable=false, exported activities, backup
M9  Insecure Data Storage              Keychain/Keystore, не AsyncStorage
M10 Insufficient Cryptography          платформенная крипта, не самописная`}
          en={`Risk (Mobile Top 10 2024)            Measure in an RN project
─────────────────────────────────────  ────────────────────────────────────────────
M1  Improper Credential Usage          no keys in the bundle; secrets behind the backend
M2  Inadequate Supply Chain Security   lockfile, npm audit / Snyk, review native SDKs
M3  Insecure Authn/Authz               authorization checks on the server, short tokens
M4  Insufficient Input/Output Valid.   validate deep links, push payloads, WebView
M5  Insecure Communication             HTTPS-only, ATS, pinning (carefully)
M6  Inadequate Privacy Controls        data minimization, consent, PII-free logs
M7  Insufficient Binary Protections    R8/ProGuard, attestation, anti-tamper
M8  Security Misconfiguration          debuggable=false, exported activities, backup
M9  Insecure Data Storage              Keychain/Keystore, not AsyncStorage
M10 Insufficient Cryptography          platform crypto, not home-grown`}
        />
      </div>

      <div className="card">
        <h3><L ru="2. Хранение: Keychain/Keystore vs AsyncStorage/MMKV" en="2. Storage: Keychain/Keystore vs AsyncStorage/MMKV" /></h3>
        <p>
          <L
            ru={<><b>AsyncStorage</b> — незашифрованный файл/SQLite в песочнице: на рутованном устройстве, через бэкап или debug-сборку он читается как текст. <b>MMKV</b> — быстрый key-value через JSI, хорош для кэша и настроек; у него есть <b>encryptionKey</b>, но этот ключ надо где-то хранить — то есть всё равно в Keychain, и шифрование MMKV не заменяет аппаратную защиту. Для секретов — <b>iOS Keychain</b> (защищён Secure Enclave и паролем устройства) и <b>Android Keystore</b> (ключ в TEE/StrongBox, данные шифруются им): обёртки <b>react-native-keychain</b> и <b>expo-secure-store</b>. Важные флаги: <b>accessible</b> (WHEN_UNLOCKED_THIS_DEVICE_ONLY — не уезжает в бэкап на другое устройство) и <b>accessControl</b> (BIOMETRY_CURRENT_SET — ключ инвалидируется, если добавили новый отпечаток).</>}
            en={<><b>AsyncStorage</b> is an unencrypted file/SQLite in the sandbox: on a rooted device, via a backup or a debug build it's readable as plain text. <b>MMKV</b> is a fast key-value store over JSI, good for cache and settings; it has an <b>encryptionKey</b>, but that key has to be stored somewhere — i.e. in the Keychain anyway, and MMKV encryption doesn't replace hardware-backed protection. For secrets — the <b>iOS Keychain</b> (protected by the Secure Enclave and the device passcode) and the <b>Android Keystore</b> (key in TEE/StrongBox, data encrypted with it): wrappers <b>react-native-keychain</b> and <b>expo-secure-store</b>. Important flags: <b>accessible</b> (WHEN_UNLOCKED_THIS_DEVICE_ONLY — doesn't migrate in a backup to another device) and <b>accessControl</b> (BIOMETRY_CURRENT_SET — the key is invalidated if a new fingerprint is enrolled).</>}
          />
        </p>
        <CodeBlock
          ru={`// tokenStorage.ts — токены только в Keychain/Keystore
import * as Keychain from "react-native-keychain";

const SERVICE = "com.acme.auth";

export type Tokens = { access: string; refresh: string };

export async function saveTokens(t: Tokens): Promise<void> {
  await Keychain.setGenericPassword("session", JSON.stringify(t), {
    service: SERVICE,
    // не попадает в iCloud/бэкап на другое устройство, доступно после разблокировки
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    // опционально: чтение только после биометрии; новый отпечаток → ключ недействителен
    accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
  });
}

export async function loadTokens(): Promise<Tokens | null> {
  const creds = await Keychain.getGenericPassword({
    service: SERVICE,
    authenticationPrompt: { title: "Подтвердите вход" },   // системный prompt биометрии
  });
  return creds ? (JSON.parse(creds.password) as Tokens) : null;
}

export async function clearTokens(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE });
}

// iOS: Keychain ПЕРЕЖИВАЕТ удаление приложения →
// на первом запуске после установки чистим старую сессию
export async function wipeOnFreshInstall(storage: { getBoolean(k: string): boolean | undefined; set(k: string, v: boolean): void }) {
  if (!storage.getBoolean("installed")) {          // флаг в MMKV удаляется вместе с приложением
    await clearTokens();
    storage.set("installed", true);
  }
}`}
          en={`// tokenStorage.ts — tokens only in Keychain/Keystore
import * as Keychain from "react-native-keychain";

const SERVICE = "com.acme.auth";

export type Tokens = { access: string; refresh: string };

export async function saveTokens(t: Tokens): Promise<void> {
  await Keychain.setGenericPassword("session", JSON.stringify(t), {
    service: SERVICE,
    // doesn't go to iCloud/backup on another device, available after unlock
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    // optional: read only after biometrics; new fingerprint → key invalidated
    accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
  });
}

export async function loadTokens(): Promise<Tokens | null> {
  const creds = await Keychain.getGenericPassword({
    service: SERVICE,
    authenticationPrompt: { title: "Confirm sign-in" },   // system biometric prompt
  });
  return creds ? (JSON.parse(creds.password) as Tokens) : null;
}

export async function clearTokens(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE });
}

// iOS: the Keychain SURVIVES app deletion →
// on the first launch after install, wipe the old session
export async function wipeOnFreshInstall(storage: { getBoolean(k: string): boolean | undefined; set(k: string, v: boolean): void }) {
  if (!storage.getBoolean("installed")) {          // the MMKV flag is deleted together with the app
    await clearTokens();
    storage.set("installed", true);
  }
}`}
        />
      </div>

      <div className="card">
        <h3><L ru="3. Токены: жизненный цикл, refresh и отзыв" en="3. Tokens: lifecycle, refresh and revocation" /></h3>
        <p>
          <L
            ru={<>Схема: <b>access token</b> живёт минуты (5–15), <b>refresh token</b> — дни/недели и <b>ротируется</b> при каждом обновлении (refresh token rotation): старый refresh сразу инвалидируется, а повторное использование старого — сигнал кражи, сервер отзывает всю цепочку. Логин — <b>OAuth 2 + PKCE</b> через системный браузер (ASWebAuthenticationSession / Custom Tabs), а не WebView, если провайдер внешний. Logout = удалить из Keychain <b>и</b> отозвать refresh на сервере. Главная клиентская ловушка — <b>гонка refresh-ей</b>: пять параллельных запросов получили 401 и пять раз дёрнули refresh; при ротации четыре из них «украдут» сессию друг у друга. Решение — <b>single-flight</b>: один refresh, остальные ждут в очереди.</>}
            en={<>The scheme: the <b>access token</b> lives minutes (5–15), the <b>refresh token</b> lives days/weeks and is <b>rotated</b> on every refresh (refresh token rotation): the old refresh is invalidated immediately, and reuse of an old one signals theft, so the server revokes the whole chain. Login — <b>OAuth 2 + PKCE</b> via the system browser (ASWebAuthenticationSession / Custom Tabs), not a WebView, when the provider is external. Logout = delete from the Keychain <b>and</b> revoke the refresh token on the server. The main client-side trap is the <b>refresh race</b>: five parallel requests got 401 and called refresh five times; with rotation four of them "steal" the session from each other. The fix is <b>single-flight</b>: one refresh, the rest wait in a queue.</>}
          />
        </p>
        <CodeBlock
          ru={`// api.ts — fetch-обёртка с single-flight refresh
import { loadTokens, saveTokens, clearTokens, type Tokens } from "./tokenStorage";

let refreshing: Promise<Tokens> | null = null;   // общий промис = «очередь» ожидающих

async function refreshOnce(): Promise<Tokens> {
  if (!refreshing) {
    refreshing = (async () => {
      const current = await loadTokens();
      if (!current) throw new Error("NO_SESSION");
      const res = await fetch(API + "/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: current.refresh }),
      });
      if (!res.ok) {                      // refresh отозван/протух → полноценный logout
        await clearTokens();
        throw new Error("SESSION_EXPIRED");
      }
      const next = (await res.json()) as Tokens;   // сервер выдал НОВУЮ пару (rotation)
      await saveTokens(next);
      return next;
    })().finally(() => { refreshing = null; });
  }
  return refreshing;                      // все параллельные 401 ждут ОДИН и тот же refresh
}

export async function apiFetch(path: string, init: RequestInit = {}, retried = false): Promise<Response> {
  const tokens = await loadTokens();
  const res = await fetch(API + path, {
    ...init,
    headers: { ...init.headers, Authorization: "Bearer " + (tokens?.access ?? "") },
  });
  if (res.status !== 401 || retried) return res;   // повторяем максимум один раз
  await refreshOnce();
  return apiFetch(path, init, true);
}
// (axios: то же самое в response-интерсепторе + флаг config._retry)`}
          en={`// api.ts — a fetch wrapper with single-flight refresh
import { loadTokens, saveTokens, clearTokens, type Tokens } from "./tokenStorage";

let refreshing: Promise<Tokens> | null = null;   // shared promise = the "queue" of waiters

async function refreshOnce(): Promise<Tokens> {
  if (!refreshing) {
    refreshing = (async () => {
      const current = await loadTokens();
      if (!current) throw new Error("NO_SESSION");
      const res = await fetch(API + "/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: current.refresh }),
      });
      if (!res.ok) {                      // refresh revoked/expired → full logout
        await clearTokens();
        throw new Error("SESSION_EXPIRED");
      }
      const next = (await res.json()) as Tokens;   // server issued a NEW pair (rotation)
      await saveTokens(next);
      return next;
    })().finally(() => { refreshing = null; });
  }
  return refreshing;                      // all parallel 401s await the SAME refresh
}

export async function apiFetch(path: string, init: RequestInit = {}, retried = false): Promise<Response> {
  const tokens = await loadTokens();
  const res = await fetch(API + path, {
    ...init,
    headers: { ...init.headers, Authorization: "Bearer " + (tokens?.access ?? "") },
  });
  if (res.status !== 401 || retried) return res;   // retry at most once
  await refreshOnce();
  return apiFetch(path, init, true);
}
// (axios: the same thing in a response interceptor + a config._retry flag)`}
        />
      </div>

      <div className="card">
        <h3><L ru="4. Сеть: HTTPS, ATS, network security config и pinning" en="4. Network: HTTPS, ATS, network security config and pinning" /></h3>
        <p>
          <L
            ru={<><b>ATS</b> (iOS) по умолчанию требует HTTPS — исключения NSAllowsArbitraryLoads ревьюер спросит обосновать. Android с API 28 запрещает cleartext по умолчанию; явно фиксируем в <b>network_security_config.xml</b>, а user-installed CA доверяем только в debug. <b>Pinning</b> (сертификата или, лучше, <b>public key / SPKI-хэша</b>) защищает от MITM с подложенным CA, но цена — <b>риск ротации</b>: сменили сертификат без старого пина в приложении — все установленные версии потеряли сеть, а мобильные пользователи обновляются неделями. Поэтому: пиним ключ, держим <b>backup pin</b>, ставим срок, имеем удалённый способ отключить, и пиним только свои критичные домены. Для финтеха и медицины — да; для обычного контент-приложения часто достаточно HTTPS + attestation.</>}
            en={<><b>ATS</b> (iOS) requires HTTPS by default — the reviewer will ask you to justify NSAllowsArbitraryLoads exceptions. Android since API 28 forbids cleartext by default; we pin it down explicitly in <b>network_security_config.xml</b>, and trust user-installed CAs only in debug. <b>Pinning</b> (of the certificate or, better, the <b>public key / SPKI hash</b>) protects against MITM with a planted CA, but the price is <b>rotation risk</b>: rotate the certificate without the old pin in the app and every installed version loses the network, while mobile users take weeks to update. So: pin the key, keep a <b>backup pin</b>, set an expiry, have a remote way to disable it, and pin only your critical domains. For fintech and healthcare — yes; for a typical content app, HTTPS + attestation is often enough.</>}
          />
        </p>
        <CodeBlock
          ru={`<!-- android/app/src/main/res/xml/network_security_config.xml -->
<network-security-config>
  <base-config cleartextTrafficPermitted="false">
    <trust-anchors><certificates src="system" /></trust-anchors>
  </base-config>

  <domain-config>
    <domain includeSubdomains="true">api.acme.com</domain>
    <pin-set expiration="2027-06-01">              <!-- после даты pinning отключается -->
      <pin digest="SHA-256">primaryKeyHashBase64=</pin>
      <pin digest="SHA-256">backupKeyHashBase64=</pin>   <!-- обязательный запасной ключ -->
    </pin-set>
  </domain-config>

  <debug-overrides>                                  <!-- Charles/Proxyman только в debug -->
    <trust-anchors><certificates src="user" /></trust-anchors>
  </debug-overrides>
</network-security-config>
<!-- iOS: TrustKit / NSPinnedDomains в Info.plist; кросс-платформенно —
     react-native-ssl-public-key-pinning -->`}
          en={`<!-- android/app/src/main/res/xml/network_security_config.xml -->
<network-security-config>
  <base-config cleartextTrafficPermitted="false">
    <trust-anchors><certificates src="system" /></trust-anchors>
  </base-config>

  <domain-config>
    <domain includeSubdomains="true">api.acme.com</domain>
    <pin-set expiration="2027-06-01">              <!-- pinning turns off after this date -->
      <pin digest="SHA-256">primaryKeyHashBase64=</pin>
      <pin digest="SHA-256">backupKeyHashBase64=</pin>   <!-- mandatory backup key -->
    </pin-set>
  </domain-config>

  <debug-overrides>                                  <!-- Charles/Proxyman in debug only -->
    <trust-anchors><certificates src="user" /></trust-anchors>
  </debug-overrides>
</network-security-config>
<!-- iOS: TrustKit / NSPinnedDomains in Info.plist; cross-platform —
     react-native-ssl-public-key-pinning -->`}
        />
      </div>

      <div className="card">
        <h3><L ru="5. Deep links и universal links: параметры — недоверенный ввод" en="5. Deep links and universal links: params are untrusted input" /></h3>
        <p>
          <L
            ru={<>Custom scheme (<code>acme://</code>) может зарегистрировать <b>любое</b> приложение — перехват возможен. <b>Universal Links / App Links</b> привязаны к домену через apple-app-site-association / assetlinks.json — их предпочитаем для всего чувствительного (OAuth redirect, magic link). Любые параметры ссылки — как query-string от незнакомца: <b>allow-list экранов</b>, валидация типов и форматов, никаких действий без подтверждения (ссылка не должна «перевести деньги» или «сменить email» сама), а приватные экраны — <b>за auth-гейтом</b>: сохраняем pending link, логиним, потом открываем. Права на объект (чей это заказ?) проверяет сервер, а не наличие id в ссылке.</>}
            en={<>A custom scheme (<code>acme://</code>) can be registered by <b>any</b> app — interception is possible. <b>Universal Links / App Links</b> are bound to a domain via apple-app-site-association / assetlinks.json — prefer them for anything sensitive (OAuth redirect, magic link). Any link parameter is like a query string from a stranger: an <b>allow-list of screens</b>, type and format validation, no actions without confirmation (a link must not "transfer money" or "change email" by itself), and private screens sit <b>behind an auth gate</b>: store the pending link, log in, then open it. Access to the object (whose order is this?) is checked by the server, not by the presence of an id in the link.</>}
          />
        </p>
        <CodeBlock
          ru={`// deepLinks.ts — разбор ссылки в типизированный маршрут или null
type Route =
  | { screen: "Product"; id: string }
  | { screen: "Order"; id: string; requiresAuth: true }
  | { screen: "Promo"; code: string };

const ALLOWED_HOSTS = new Set(["acme.com", "www.acme.com"]);
const ID_RE = /^[a-zA-Z0-9_-]{1,64}$/;            // формат, а не «что пришло»

export function parseDeepLink(raw: string): Route | null {
  let url: URL;
  try { url = new URL(raw); } catch { return null; }

  const isUniversal = url.protocol === "https:" && ALLOWED_HOSTS.has(url.hostname);
  const isScheme = url.protocol === "acme:";
  if (!isUniversal && !isScheme) return null;      // чужой домен — игнор

  const [section, id] = url.pathname.split("/").filter(Boolean);
  switch (section) {
    case "product": return id && ID_RE.test(id) ? { screen: "Product", id } : null;
    case "order":   return id && ID_RE.test(id) ? { screen: "Order", id, requiresAuth: true } : null;
    case "promo": {
      const code = url.searchParams.get("code") ?? "";
      return /^[A-Z0-9]{4,12}$/.test(code) ? { screen: "Promo", code } : null;
    }
    default: return null;                          // неизвестный путь — не открываем ничего
  }
}

export function handleDeepLink(raw: string, isLoggedIn: boolean) {
  const route = parseDeepLink(raw);
  if (!route) return;
  if ("requiresAuth" in route && !isLoggedIn) {
    pendingLink.set(route);                        // откроем после логина
    return navigate("Login");
  }
  navigate(route.screen, route);                   // сервер всё равно проверит доступ к заказу
}`}
          en={`// deepLinks.ts — parse a link into a typed route or null
type Route =
  | { screen: "Product"; id: string }
  | { screen: "Order"; id: string; requiresAuth: true }
  | { screen: "Promo"; code: string };

const ALLOWED_HOSTS = new Set(["acme.com", "www.acme.com"]);
const ID_RE = /^[a-zA-Z0-9_-]{1,64}$/;            // a format, not "whatever arrived"

export function parseDeepLink(raw: string): Route | null {
  let url: URL;
  try { url = new URL(raw); } catch { return null; }

  const isUniversal = url.protocol === "https:" && ALLOWED_HOSTS.has(url.hostname);
  const isScheme = url.protocol === "acme:";
  if (!isUniversal && !isScheme) return null;      // foreign domain — ignore

  const [section, id] = url.pathname.split("/").filter(Boolean);
  switch (section) {
    case "product": return id && ID_RE.test(id) ? { screen: "Product", id } : null;
    case "order":   return id && ID_RE.test(id) ? { screen: "Order", id, requiresAuth: true } : null;
    case "promo": {
      const code = url.searchParams.get("code") ?? "";
      return /^[A-Z0-9]{4,12}$/.test(code) ? { screen: "Promo", code } : null;
    }
    default: return null;                          // unknown path — open nothing
  }
}

export function handleDeepLink(raw: string, isLoggedIn: boolean) {
  const route = parseDeepLink(raw);
  if (!route) return;
  if ("requiresAuth" in route && !isLoggedIn) {
    pendingLink.set(route);                        // open it after login
    return navigate("Login");
  }
  navigate(route.screen, route);                   // the server still checks access to the order
}`}
        />
      </div>

      <div className="card">
        <h3><L ru="6. WebView: самая широкая дверь в приложение" en="6. WebView: the widest door into the app" /></h3>
        <p>
          <L
            ru={<>WebView с мостом <b>postMessage</b> — это канал, через который чужой JS может дёргать нативные возможности. Правила: <b>originWhitelist</b> только своих доменов и <b>onShouldStartLoadWithRequest</b>, чтобы навигация не уводила на произвольный сайт; в <b>onMessage</b> проверяем <code>nativeEvent.url</code> и схему сообщения; не включаем <b>allowFileAccess</b> / allowUniversalAccessFromFileURLs без необходимости; <b>injectedJavaScript</b> не должен выкладывать токен в window — если веб-части нужна авторизация, лучше короткоживущий одноразовый код или cookie с узким scope. Внешние логины (OAuth) — через системный браузер, а не WebView: там пользователь видит адрес и приложение не может прочитать пароль.</>}
            en={<>A WebView with a <b>postMessage</b> bridge is a channel through which foreign JS can trigger native capabilities. Rules: <b>originWhitelist</b> with your own domains only and <b>onShouldStartLoadWithRequest</b>, so navigation can't lead to an arbitrary site; in <b>onMessage</b> check <code>nativeEvent.url</code> and the message schema; don't enable <b>allowFileAccess</b> / allowUniversalAccessFromFileURLs unless needed; <b>injectedJavaScript</b> must not put the token on window — if the web part needs auth, prefer a short-lived one-time code or a narrowly scoped cookie. External logins (OAuth) go through the system browser, not a WebView: there the user sees the address and the app can't read the password.</>}
          />
        </p>
        <CodeBlock
          ru={`<WebView
  source={{ uri: "https://help.acme.com" }}
  originWhitelist={["https://help.acme.com"]}
  onShouldStartLoadWithRequest={(req) => req.url.startsWith("https://help.acme.com/")}
  allowFileAccess={false}
  javaScriptCanOpenWindowsAutomatically={false}
  onMessage={(e) => {
    if (!e.nativeEvent.url.startsWith("https://help.acme.com/")) return;  // чужой origin
    const msg = safeParse(e.nativeEvent.data);       // схема сообщения, не «что угодно»
    if (msg?.type === "close") navigation.goBack();  // только заранее известные команды
  }}
/>`}
          en={`<WebView
  source={{ uri: "https://help.acme.com" }}
  originWhitelist={["https://help.acme.com"]}
  onShouldStartLoadWithRequest={(req) => req.url.startsWith("https://help.acme.com/")}
  allowFileAccess={false}
  javaScriptCanOpenWindowsAutomatically={false}
  onMessage={(e) => {
    if (!e.nativeEvent.url.startsWith("https://help.acme.com/")) return;  // foreign origin
    const msg = safeParse(e.nativeEvent.data);       // a message schema, not "anything"
    if (msg?.type === "close") navigation.goBack();  // only known commands
  }}
/>`}
        />
      </div>

      <div className="card">
        <h3><L ru="7. Целостность приложения и устройства: defense in depth" en="7. App and device integrity: defense in depth" /></h3>
        <p>
          <L
            ru={<><b>Root/jailbreak detection</b> (например, jail-monkey) — эвристика, которая обходится Frida/Magisk за минуты; используем как <b>сигнал</b> (предупредить, ограничить платежи), а не как замок. Сильнее — <b>attestation</b>: <b>App Attest</b> (iOS, DeviceCheck) и <b>Play Integrity API</b> (Android; SafetyNet устарел) выдают подписанный вердикт «это настоящее приложение на настоящем устройстве», и <b>проверяет его сервер</b> — клиентская проверка бессмысленна, её патчат. Дальше: <b>R8/ProGuard</b> для нативного Java/Kotlin-кода, Hermes-байткод вместо исходников (усложняет, но не защищает), <b>логи без PII</b> и токенов (release-сборка вырезает console.*, Sentry с beforeSend-скрабером), <b>защита экрана</b> — Android FLAG_SECURE блокирует скриншоты и запись; на iOS скриншот запретить нельзя, но можно скрыть контент в app switcher и реагировать на запись экрана (expo-screen-capture). <b>Supply chain</b>: lockfile, npm audit/Snyk/Dependabot в CI, ревью новых нативных SDK (что они собирают — это ещё и privacy manifest).</>}
            en={<><b>Root/jailbreak detection</b> (e.g. jail-monkey) is a heuristic bypassed with Frida/Magisk in minutes; use it as a <b>signal</b> (warn, limit payments), not as a lock. Stronger is <b>attestation</b>: <b>App Attest</b> (iOS, DeviceCheck) and the <b>Play Integrity API</b> (Android; SafetyNet is deprecated) produce a signed verdict "this is the genuine app on a genuine device", and <b>the server verifies it</b> — a client-side check is pointless, it gets patched out. Next: <b>R8/ProGuard</b> for native Java/Kotlin code, Hermes bytecode instead of sources (raises the bar, doesn't protect), <b>logs without PII</b> and tokens (the release build strips console.*, Sentry with a beforeSend scrubber), <b>screen protection</b> — Android FLAG_SECURE blocks screenshots and recording; on iOS you can't block screenshots, but you can hide content in the app switcher and react to screen recording (expo-screen-capture). <b>Supply chain</b>: lockfile, npm audit/Snyk/Dependabot in CI, review of new native SDKs (what they collect — that's also the privacy manifest).</>}
          />
        </p>
        <CodeBlock
          ru={`Слой                    Что даёт                          Чего НЕ даёт
──────────────────────  ────────────────────────────────  ──────────────────────────────
Keychain/Keystore       аппаратная защита токенов          защиты на скомпрометированном ОС
HTTPS + ATS/NSC         шифрование канала                  защиты от подложенного CA
Pinning                 защита от MITM с чужим CA          безопасной ротации «бесплатно»
App Attest/Integrity    сервер знает: настоящий клиент     гарантии от всех ботов навсегда
Root/JB detection       сигнал риска                       замка — обходится
Obfuscation/Hermes      дороже реверс                      сокрытия секретов
Серверная авторизация   НАСТОЯЩАЯ граница                  — (без неё всё выше бесполезно)`}
          en={`Layer                   What it gives                      What it does NOT give
──────────────────────  ────────────────────────────────  ──────────────────────────────
Keychain/Keystore       hardware-backed token protection   protection on a compromised OS
HTTPS + ATS/NSC         channel encryption                 protection against a planted CA
Pinning                 protection from MITM with a rogue CA  safe rotation "for free"
App Attest/Integrity    server knows: genuine client       a guarantee against all bots forever
Root/JB detection       a risk signal                      a lock — it gets bypassed
Obfuscation/Hermes      costlier reverse engineering       hiding secrets
Server authorization    the REAL boundary                  — (without it everything above is useless)`}
        />
      </div>

      <Gotchas
        items={[
          {
            title: "«Ключ API спрятан в .env — значит, в безопасности»",
            code: `// react-native-config / EXPO_PUBLIC_* → значения ВШИВАЮТСЯ в бандл
// strings app.apk | grep sk_live   ← и ключ найден
// фикс: приватный ключ на бэкенде, клиент ходит через свой API`,
            text: "Проверяют, понимаешь ли ты, что .env в RN — это конфиг сборки, а не секрет-хранилище. В клиенте допустимы только публичные ключи (с ограничениями по bundle id/домену).",
            en: {
              title: "\"The API key is hidden in .env — so it's safe\"",
              code: `// react-native-config / EXPO_PUBLIC_* → values are BAKED into the bundle
// strings app.apk | grep sk_live   ← and the key is found
// fix: the private key lives on the backend, the client goes through your API`,
              text: "Tests whether you understand that .env in RN is build config, not a secret store. Only public keys (restricted by bundle id/domain) are acceptable on the client.",
            },
          },
          {
            title: "MMKV с encryptionKey = безопасное хранилище токенов",
            code: `const storage = new MMKV({ id: "auth", encryptionKey: "hardcoded-key" });
// ключ лежит в бандле → шифрование ничего не защищает
// фикс: токены в Keychain; либо ключ MMKV генерируем и храним в Keychain`,
            text: "Шифрование ровно настолько сильное, насколько защищён ключ. Хардкод ключа = обфускация, а не защита.",
            en: {
              title: "MMKV with encryptionKey = secure token storage",
              code: `const storage = new MMKV({ id: "auth", encryptionKey: "hardcoded-key" });
// the key sits in the bundle → encryption protects nothing
// fix: tokens in the Keychain; or generate the MMKV key and keep it in the Keychain`,
              text: "Encryption is exactly as strong as the protection of its key. A hardcoded key is obfuscation, not protection.",
            },
          },
          {
            title: "«Пиним сертификат сервера — и спим спокойно»",
            code: `// пин на leaf-сертификат, срок 90 дней (Let's Encrypt)
// сертификат обновился → у всех установленных версий сеть умерла
// фикс: пин SPKI ключа + backup pin + expiration + план ротации`,
            text: "Сеньор называет цену pinning, а не только пользу. Ответ без слов «ротация» и «backup pin» — тревожный знак.",
            en: {
              title: "\"We pin the server certificate and sleep well\"",
              code: `// pin on the leaf certificate, 90-day lifetime (Let's Encrypt)
// the certificate renewed → every installed version lost the network
// fix: SPKI key pin + backup pin + expiration + rotation plan`,
              text: "A senior names the cost of pinning, not just the benefit. An answer without the words \"rotation\" and \"backup pin\" is a warning sign.",
            },
          },
          {
            title: "Проверка jailbreak/attestation на клиенте",
            code: `if (JailMonkey.isJailBroken()) blockApp();
// на рутованном устройстве Frida патчит функцию → всегда false
// фикс: attestation-токен уходит на сервер, вердикт проверяет сервер`,
            text: "Всё, что решается на клиенте, атакующий контролирует. Решение о доверии принимает сервер; клиентский детект — лишь UX-сигнал.",
            en: {
              title: "Checking jailbreak/attestation on the client",
              code: `if (JailMonkey.isJailBroken()) blockApp();
// on a rooted device Frida patches the function → always false
// fix: the attestation token goes to the server, the server verifies the verdict`,
              text: "Anything decided on the client is controlled by the attacker. The trust decision is made by the server; client-side detection is just a UX signal.",
            },
          },
          {
            title: "Logout = удалить токен с устройства",
            code: `await Keychain.resetGenericPassword();
// refresh token, украденный раньше, всё ещё работает 30 дней
// фикс: POST /auth/logout → сервер отзывает refresh (и всю цепочку ротации)`,
            text: "Отзыв — серверная операция. Плюс iOS-нюанс: Keychain переживает удаление приложения — чистим на первом запуске.",
            en: {
              title: "Logout = delete the token from the device",
              code: `await Keychain.resetGenericPassword();
// a refresh token stolen earlier still works for 30 days
// fix: POST /auth/logout → the server revokes the refresh (and the whole rotation chain)`,
              text: "Revocation is a server operation. Plus an iOS nuance: the Keychain survives app deletion — wipe it on first launch.",
            },
          },
        ]}
      />

      <div className="redflag">
        <L
          ru={<>
            <b>⚠️ Red flag: «Мы используем Hermes и обфускацию, поэтому ключи в приложении никто не достанет».</b>
            <br />Почему: бинарник целиком у атакующего — байткод Hermes декомпилируется, строки
            видны, а в рантайме значения перехватываются Frida или прокси. Обфускация повышает
            стоимость атаки, но не создаёт границу доверия. Такой ответ показывает, что кандидат
            путает «сложно» и «невозможно».
            <br />Правильно: «В клиенте нет секретов по определению: приватные ключи и
            бизнес-правила — на бэкенде, клиент получает короткоживущие токены с минимальными
            правами, а сервер дополнительно проверяет App Attest / Play Integrity».
          </>}
          en={<>
            <b>⚠️ Red flag: "We use Hermes and obfuscation, so nobody can extract the keys from the app".</b>
            <br />Why: the whole binary is in the attacker's hands — Hermes bytecode is
            decompiled, strings are visible, and at runtime values are intercepted via Frida or a
            proxy. Obfuscation raises the cost of an attack but doesn't create a trust boundary.
            Such an answer shows the candidate confuses "hard" with "impossible".
            <br />Correct: "There are no secrets in the client by definition: private keys and
            business rules live on the backend, the client gets short-lived tokens with minimal
            scope, and the server additionally verifies App Attest / Play Integrity".
          </>}
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="секретов в бандле нет; токены — Keychain/Keystore (короткий access + ротируемый refresh, single-flight refresh, серверный отзыв); сеть — HTTPS/ATS/NSC, pinning только с backup-пином; deep links, WebView и push — недоверенный ввод; attestation проверяет сервер, root-детект и обфускация — лишь слои defense in depth."
          en="no secrets in the bundle; tokens — Keychain/Keystore (short access + rotated refresh, single-flight refresh, server-side revocation); network — HTTPS/ATS/NSC, pinning only with a backup pin; deep links, WebView and push are untrusted input; attestation is verified by the server, root detection and obfuscation are just defense-in-depth layers."
        />
      </div>
    </>
  );
}
