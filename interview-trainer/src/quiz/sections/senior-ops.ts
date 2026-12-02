// Вопросы квиза: Senior RN — релиз и качество, мобильная безопасность, mobile system design
// Формат и правила — см. скилл .claude/skills/quiz-questions/SKILL.md

import type { Question } from "../types";

export const SENIOR_OPS_QUESTIONS: Question[] = [
  // ═══ Release & OTA ═══
  {
    t: "Senior · Release",
    q: "В прод ушла 2.14 (Play staged rollout 20%), crash-free упал с 99.8% до 97%. Причина — новая фича в нативном модуле. Что делаешь первым?",
    o: [
      "Откатываю релиз на 2.13 в Play Console — пользователи вернутся на прошлую версию",
      "Останавливаю rollout и выключаю фичу remote-флагом, параллельно готовлю 2.14.1",
      "Выкатываю OTA-апдейт, который исправит нативный модуль у всех установленных версий",
      "Повышаю rollout до 100%, чтобы быстрее собрать статистику крашей и найти причину",
    ],
    a: 1,
    e: "Мобильный бинарник откатить нельзя: halt останавливает новые установки, а уже обновившимся помогает только kill switch-флаг. OTA не меняет нативный код. Фикс — новый бинарник с большим versionCode.",
    en: {
      t: "Senior · Release",
      q: "2.14 went to production (Play staged rollout 20%), crash-free dropped from 99.8% to 97%. The cause is a new feature in a native module. What do you do first?",
      o: [
        "Roll the release back to 2.13 in Play Console — users return to the previous version",
        "Halt the rollout and turn the feature off with a remote flag, prepare 2.14.1 in parallel",
        "Ship an OTA update that fixes the native module on all installed versions",
        "Raise the rollout to 100% to collect crash statistics faster and find the cause",
      ],
      e: "You can't roll back a mobile binary: halting stops new installs, and only a kill-switch flag helps those already updated. OTA doesn't change native code. The fix is a new binary with a higher versionCode.",
    },
  },
  {
    t: "Senior · Release",
    q: "Чем versionCode (Android) / CFBundleVersion (iOS) отличается от versionName / CFBundleShortVersionString?",
    o: [
      "Ничем: это синонимы, стор берёт любое из двух полей и показывает его пользователю",
      "versionCode задаёт минимальную версию ОС, а versionName — версию самого приложения",
      "versionCode/build number — монотонно растущий номер сборки, versionName — видимая версия",
      "versionName должен расти при каждой загрузке, а versionCode меняют только в мажорах",
    ],
    a: 2,
    e: "Build number — для стора: каждая загрузка обязана иметь больший номер, повтор отклоняется. Его выдаёт CI (номер прогона, autoIncrement EAS). versionName (2.14.0) видит пользователь.",
    en: {
      t: "Senior · Release",
      q: "How does versionCode (Android) / CFBundleVersion (iOS) differ from versionName / CFBundleShortVersionString?",
      o: [
        "No difference: they're synonyms, the store takes either field and shows it to users",
        "versionCode sets the minimum OS version, while versionName is the app's own version",
        "versionCode/build number is a monotonically increasing build number, versionName is the visible version",
        "versionName must grow with every upload, while versionCode changes only on majors",
      ],
      e: "The build number is for the store: every upload must have a higher number, a duplicate is rejected. CI issues it (run number, EAS autoIncrement). versionName (2.14.0) is what the user sees.",
    },
  },
  {
    t: "Senior · Release",
    q: "Что верно про App Store phased release?",
    o: [
      "Он гарантирует, что новую версию за 7 дней получит строго заданный процент пользователей",
      "Он позволяет откатить уже установленную версию у пользователей при росте крашей",
      "Он работает только для TestFlight-сборок и не применяется к публичным релизам",
      "Он касается только автообновлений: вручную обновиться может любой пользователь",
    ],
    a: 3,
    e: "Phased release растягивает автообновления на 7 дней и ставится на паузу, но пользователь, нажавший «Обновить», получает версию сразу. Отката нет — поэтому нужны флаги и алерты.",
    en: {
      t: "Senior · Release",
      q: "What's true about App Store phased release?",
      o: [
        "It guarantees that a strictly defined percentage of users get the new version over 7 days",
        "It lets you roll back an already installed version for users when crashes grow",
        "It works only for TestFlight builds and doesn't apply to public releases",
        "It affects only automatic updates: any user can still update manually",
      ],
      e: "Phased release spreads automatic updates over 7 days and can be paused, but a user who taps \"Update\" gets the version immediately. There's no rollback — hence flags and alerts.",
    },
  },
  {
    t: "Senior · OTA",
    q: "Что можно доставить OTA-апдейтом (EAS Update) без нового бинарника?",
    o: [
      "Исправление JS-логики экрана и замену картинки в ассетах бандла",
      "Новый нативный модуль камеры вместе с его JS-обёрткой и типами",
      "Новое permission в Info.plist и AndroidManifest для доступа к геолокации",
      "Обновление React Native с 0.79 до 0.80 вместе со всеми зависимостями",
    ],
    a: 0,
    e: "OTA меняет только JS-бандл и ассеты. Нативный код, permissions, версия RN — только через стор. И даже JS-фикс нельзя использовать, чтобы обойти ревью и сменить назначение приложения.",
    en: {
      t: "Senior · OTA",
      q: "What can you deliver via an OTA update (EAS Update) without a new binary?",
      o: [
        "A fix to a screen's JS logic and a replaced image in the bundle's assets",
        "A new native camera module together with its JS wrapper and types",
        "A new permission in Info.plist and AndroidManifest for location access",
        "An upgrade of React Native from 0.79 to 0.80 with all its dependencies",
      ],
      e: "OTA changes only the JS bundle and assets. Native code, permissions, the RN version — store release only. And even a JS fix must not be used to bypass review or change the app's purpose.",
    },
  },
  {
    t: "Senior · OTA",
    q: "После OTA-апдейта приложение падает на старте только у пользователей старых сборок. Какой механизм должен был это предотвратить?",
    o: [
      "Phased release в App Store, который ограничивает долю получивших апдейт пользователей",
      "runtimeVersion: бандл получают только бинарники с совместимой нативной частью",
      "Hermes-байткод, который проверяет совместимость нативных модулей при загрузке",
      "Code signing апдейта, который отклоняет бандл, если подпись не совпадает с App Store",
    ],
    a: 1,
    e: "Новый JS вызвал нативный метод, которого нет в старом бинарнике. runtimeVersion (policy fingerprint/appVersion) связывает апдейт с совместимыми сборками; плюс мониторинг crash-free по updateId.",
    en: {
      t: "Senior · OTA",
      q: "After an OTA update the app crashes at launch, but only for users on older builds. Which mechanism should have prevented it?",
      o: [
        "App Store phased release, which limits the share of users who get the update",
        "runtimeVersion: only binaries with a compatible native side receive the bundle",
        "Hermes bytecode, which checks native module compatibility while loading",
        "Update code signing, which rejects a bundle whose signature doesn't match the App Store",
      ],
      e: "New JS called a native method missing from the old binary. runtimeVersion (policy fingerprint/appVersion) ties the update to compatible builds; plus monitoring crash-free by updateId.",
    },
  },
  {
    t: "Senior · Quality",
    q: "Какой инструмент e2e-тестирования RN описан так: «gray-box, синхронизируется с простоем приложения (сеть, анимации, таймеры), тесты на JS»?",
    o: [
      "Maestro — сценарии в YAML, работает как black-box поверх accessibility-дерева",
      "React Native Testing Library — рендерит компоненты в Jest с замоканным нативом",
      "Detox — запускает приложение на симуляторе и ждёт, пока RN-приложение станет idle",
      "Appium — универсальный WebDriver-драйвер, ничего не знающий о внутренностях RN",
    ],
    a: 2,
    e: "Detox — gray-box: знает о состоянии RN и ждёт idle, отсюда меньше флейков, но сложнее setup. Maestro — black-box YAML, быстрее писать. RNTL — это компонентные, а не e2e-тесты.",
    en: {
      t: "Senior · Quality",
      q: "Which RN e2e tool is described as: \"gray-box, synchronizes with app idleness (network, animations, timers), tests in JS\"?",
      o: [
        "Maestro — scenarios in YAML, works as a black box on top of the accessibility tree",
        "React Native Testing Library — renders components in Jest with mocked native code",
        "Detox — runs the app on a simulator and waits until the RN app becomes idle",
        "Appium — a generic WebDriver driver that knows nothing about RN internals",
      ],
      e: "Detox is gray-box: it knows RN's state and waits for idle, hence fewer flakes but a harder setup. Maestro is black-box YAML, faster to write. RNTL is component testing, not e2e.",
    },
  },

  // ═══ Security ═══
  {
    t: "Senior · Security",
    q: "Где хранить refresh token в RN-приложении?",
    o: [
      "В AsyncStorage — песочница приложения изолирована, другие приложения её не прочитают",
      "В MMKV с encryptionKey, захардкоженным в коде, — шифрование AES защищает данные",
      "В Redux-сторе с redux-persist — так токен доступен синхронно из любого места",
      "В Keychain/Keystore (react-native-keychain / expo-secure-store) с флагом THIS_DEVICE_ONLY",
    ],
    a: 3,
    e: "Песочница не спасает на рутованном устройстве и в бэкапах; захардкоженный ключ MMKV лежит в бандле. Keychain/Keystore — аппаратная защита; THIS_DEVICE_ONLY не даёт токену уехать в бэкап.",
    en: {
      t: "Senior · Security",
      q: "Where should a refresh token be stored in an RN app?",
      o: [
        "In AsyncStorage — the app sandbox is isolated, other apps can't read it",
        "In MMKV with an encryptionKey hardcoded in the code — AES encryption protects the data",
        "In the Redux store with redux-persist — so the token is synchronously available anywhere",
        "In the Keychain/Keystore (react-native-keychain / expo-secure-store) with a THIS_DEVICE_ONLY flag",
      ],
      e: "The sandbox doesn't help on a rooted device or in backups; a hardcoded MMKV key sits in the bundle. Keychain/Keystore is hardware-backed; THIS_DEVICE_ONLY keeps the token out of backups.",
    },
  },
  {
    t: "Senior · Security",
    q: "Пять параллельных запросов одновременно получили 401. Сервер использует refresh token rotation. Что произойдёт без single-flight refresh?",
    o: [
      "Пять refresh-запросов: первый получит новую пару, остальные пришлют уже отозванный токен — сессия может быть сброшена",
      "Ничего плохого: сервер распознает одинаковые refresh-запросы и вернёт на все пять одну и ту же новую пару токенов",
      "Клиент получит пять валидных пар токенов, сохранит в Keychain последнюю, а остальные четыре пары просто истекут сами",
      "Сетевой слой RN сам объединит одинаковые параллельные POST-запросы в один, так что refresh уйдёт на сервер один раз",
    ],
    a: 0,
    e: "При ротации повторное использование старого refresh — сигнал кражи, сервер отзывает цепочку → внезапный logout. Решение: общий промис refresh-а, остальные 401 ждут его и ретраятся один раз.",
    en: {
      t: "Senior · Security",
      q: "Five parallel requests got 401 at the same time. The server uses refresh token rotation. What happens without a single-flight refresh?",
      o: [
        "Five refresh calls: the first gets a new pair, the rest send a revoked token — the session may be killed",
        "Nothing bad: the server recognizes identical refresh requests and returns the same new token pair to all five",
        "The client gets five valid token pairs, stores the last one in the Keychain, and the other four simply expire",
        "RN's networking layer merges identical parallel POST requests into one, so refresh reaches the server only once",
      ],
      e: "With rotation, reusing an old refresh signals theft and the server revokes the chain → sudden logout. Fix: a shared refresh promise; other 401s await it and retry once.",
    },
  },
  {
    t: "Senior · Security",
    q: "Главный риск certificate pinning в мобильном приложении?",
    o: [
      "Pinning отключает проверку цепочки сертификатов, и приложение начинает доверять любому CA",
      "Pinning заметно замедляет каждый HTTPS-запрос, поэтому его включают только для логина",
      "Ротация сертификата без backup-пина ломает сеть у всех установленных версий приложения",
      "Pinning запрещён правилами App Store, и приложение с ним не пройдёт ревью Apple",
    ],
    a: 2,
    e: "Пользователи обновляются неделями, поэтому неверный пин = «кирпич». Пиним SPKI-ключ, держим backup pin, ставим expiration и удалённый выключатель; pinning — для действительно чувствительных доменов.",
    en: {
      t: "Senior · Security",
      q: "What's the main risk of certificate pinning in a mobile app?",
      o: [
        "Pinning disables certificate chain validation, so the app starts trusting any CA",
        "Pinning noticeably slows every HTTPS request, so it's enabled only for login",
        "Rotating the certificate without a backup pin breaks the network on every installed version",
        "Pinning is forbidden by App Store rules, and an app using it won't pass Apple review",
      ],
      e: "Users take weeks to update, so a wrong pin means a bricked app. Pin the SPKI key, keep a backup pin, set an expiration and a remote off switch; pin only truly sensitive domains.",
    },
  },
  {
    t: "Senior · Security",
    q: "Как правильно использовать Play Integrity API / App Attest?",
    o: [
      "Проверить вердикт на клиенте и заблокировать UI, если устройство не прошло проверку",
      "Отправить attestation-токен на свой сервер, который проверяет его и решает, доверять ли запросу",
      "Использовать их вместо авторизации пользователя — подлинное приложение не нуждается в токенах",
      "Вызывать их один раз при установке и сохранить результат в AsyncStorage на все сессии",
    ],
    a: 1,
    e: "Всё, что решает клиент, атакующий патчит (Frida). Attestation ценен только с серверной проверкой и как дополнительный слой к обычной авторизации, а не замена ей.",
    en: {
      t: "Senior · Security",
      q: "What's the right way to use the Play Integrity API / App Attest?",
      o: [
        "Check the verdict on the client and block the UI if the device fails the check",
        "Send the attestation token to your own server, which verifies it and decides whether to trust the request",
        "Use them instead of user authentication — a genuine app doesn't need tokens",
        "Call them once at install time and keep the result in AsyncStorage for all sessions",
      ],
      e: "Anything the client decides, an attacker patches (Frida). Attestation is valuable only with server-side verification and as an extra layer on top of normal auth, not a replacement.",
    },
  },
  {
    t: "Senior · Security",
    q: "Приложение открывает ссылку acme://transfer?to=123&amount=500 и сразу выполняет перевод. В чём проблема?",
    o: [
      "Только в формате: нужно передавать amount в копейках, иначе возможны ошибки округления",
      "Только в том, что custom scheme медленнее universal links и экран откроется с задержкой",
      "Только в навигации: экран перевода нужно открыть модально, а не через стек навигатора",
      "Параметры ссылки — недоверенный ввод: нужны allow-list, валидация, auth-гейт и подтверждение",
    ],
    a: 3,
    e: "Custom scheme может вызвать любое приложение или веб-страница. Ссылка максимум предзаполняет форму; действие — только после подтверждения пользователя, а права проверяет сервер.",
    en: {
      t: "Senior · Security",
      q: "The app opens the link acme://transfer?to=123&amount=500 and performs the transfer immediately. What's the problem?",
      o: [
        "Only the format: amount should be passed in cents, otherwise rounding errors are possible",
        "Only that a custom scheme is slower than universal links, so the screen opens with a delay",
        "Only navigation: the transfer screen should open as a modal, not through the navigator stack",
        "Link params are untrusted input: you need an allow-list, validation, an auth gate and confirmation",
      ],
      e: "Any app or web page can invoke a custom scheme. A link may at most prefill a form; the action happens only after user confirmation, and the server checks permissions.",
    },
  },

  // ═══ System design & Offline ═══
  {
    t: "Senior · Offline",
    q: "Зачем в outbox-очереди отправки сообщений нужен idempotency key?",
    o: [
      "Чтобы ретрай после потерянного ответа не создал на сервере дубликат сообщения",
      "Чтобы сервер мог отсортировать сообщения в чате по времени их создания на клиенте",
      "Чтобы зашифровать содержимое сообщения перед отправкой по незащищённому каналу",
      "Чтобы ограничить частоту отправки и не превысить rate limit серверного API",
    ],
    a: 0,
    e: "Запрос мог дойти, а ответ потеряться — клиент ретраит. Ключ (UUID, созданный один раз) позволяет серверу вернуть результат первой попытки: at-least-once + идемпотентность = effectively once.",
    en: {
      t: "Senior · Offline",
      q: "Why does an outbox queue for sending messages need an idempotency key?",
      o: [
        "So a retry after a lost response doesn't create a duplicate message on the server",
        "So the server can sort the chat's messages by their creation time on the client",
        "To encrypt the message content before sending it over an insecure channel",
        "To throttle the sending rate and avoid exceeding the server API's rate limit",
      ],
      e: "The request may have arrived while the response got lost — the client retries. The key (a UUID created once) lets the server return the first attempt's result: at-least-once + idempotency = effectively once.",
    },
  },
  {
    t: "Senior · Offline",
    q: "Тысячи клиентов теряют сеть и одновременно её получают. Какая стратегия ретраев правильная?",
    o: [
      "Ретраить каждую секунду без ограничений, пока запрос не пройдёт успешно",
      "Экспоненциальный backoff с jitter и потолком, без ретраев для 4xx кроме 408/429",
      "Ретраить сразу и ровно три раза, затем навсегда удалить запрос из очереди",
      "Не ретраить вовсе, а просить пользователя вручную повторить каждое действие",
    ],
    a: 1,
    e: "Без jitter все клиенты синхронно бьют сервер (thundering herd). 4xx — ошибка запроса, повтор не поможет; 408/429/5xx/сеть — временные. Триггеры дрейна: online, foreground, старт.",
    en: {
      t: "Senior · Offline",
      q: "Thousands of clients lose the network and regain it at the same moment. Which retry strategy is right?",
      o: [
        "Retry every second without limits until the request finally succeeds",
        "Exponential backoff with jitter and a cap, no retries for 4xx except 408/429",
        "Retry immediately exactly three times, then drop the request from the queue forever",
        "Don't retry at all, and ask the user to manually repeat every action instead",
      ],
      e: "Without jitter all clients hit the server in sync (thundering herd). 4xx is a request error, a repeat won't help; 408/429/5xx/network are transient. Drain triggers: online, foreground, launch.",
    },
  },
  {
    t: "Senior · System design",
    q: "Лента чата подгружает историю страницами, а новые сообщения приходят постоянно. Какую пагинацию выбрать?",
    o: [
      "Offset/limit (page=2) — проще всего реализовать и легко кэшировать на CDN по номеру страницы",
      "Загрузку всей истории одним запросом при открытии чата и фильтрацию на клиенте",
      "Cursor-пагинацию по стабильному ключу (seq/id) — вставки не сдвигают страницы",
      "Offset-пагинацию с перезагрузкой всех страниц при каждом новом сообщении в чате",
    ],
    a: 2,
    e: "При offset новое сообщение сверху сдвигает страницы → дубли и пропуски. Курсор стабилен; для синхронизации добавляем delta pull с последнего курсора с tombstones для удалений.",
    en: {
      t: "Senior · System design",
      q: "A chat feed loads history in pages while new messages keep arriving. Which pagination do you pick?",
      o: [
        "Offset/limit (page=2) — simplest to implement and easy to cache on a CDN by page number",
        "Load the whole history in one request when the chat opens and filter on the client",
        "Cursor pagination by a stable key (seq/id) — inserts don't shift the pages",
        "Offset pagination that reloads every page whenever a new message arrives in the chat",
      ],
      e: "With offset, a new message on top shifts the pages → duplicates and gaps. A cursor is stable; for syncing add a delta pull from the last cursor with tombstones for deletions.",
    },
  },
  {
    t: "Senior · System design",
    q: "Как доставлять новые сообщения чата, когда приложение в фоне на iOS?",
    o: [
      "Держать WebSocket открытым в фоне — iOS сохраняет сетевые соединения приостановленных приложений",
      "Запустить setInterval-polling каждые 10 секунд — таймеры JS продолжают работать в фоне",
      "Через push (APNs): в фоне ОС приостанавливает приложение; при возврате — reconnect и delta pull",
      "Через silent push как основной транспорт — ОС гарантирует доставку каждого data-only уведомления",
    ],
    a: 2,
    e: "В фоне сокет и JS-таймеры не живут. Видимый push — канал для фона; silent push ОС троттлит, это оптимизация, а не транспорт. В foreground — reconnect и delta pull с последнего курсора.",
    en: {
      t: "Senior · System design",
      q: "How do you deliver new chat messages while the app is in the background on iOS?",
      o: [
        "Keep the WebSocket open in the background — iOS preserves network connections of suspended apps",
        "Start a setInterval poll every 10 seconds — JS timers keep running in the background",
        "Via push (APNs): the OS suspends the app in background; on return — reconnect and delta pull",
        "Via silent push as the main transport — the OS guarantees delivery of every data-only notification",
      ],
      e: "Neither the socket nor JS timers survive in the background. Visible push is the background channel; the OS throttles silent push, it's an optimization, not a transport. In foreground — reconnect and delta pull from the last cursor.",
    },
  },
];
