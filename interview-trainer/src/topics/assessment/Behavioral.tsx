import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, L } from "../InterviewBlocks";

// Behavioral-вопросы: STAR + банк из ~15 типовых senior-вопросов.
// Данные — массивом, чтобы карточки были единообразными и двуязычными.

type Bi = { ru: string; en: string };

type BehavioralQ = {
  q: Bi; // как спросят
  evals: Bi; // что на самом деле оценивают
  s: Bi;
  t: Bi;
  a: Bi;
  r: Bi;
};

const QUESTIONS: BehavioralQ[] = [
  {
    q: { ru: "Расскажи о самой сложной задаче / вызове на проекте", en: "Tell me about the biggest technical challenge you've faced" },
    evals: { ru: "Масштаб задач, которые тебе доверяют; умеешь ли декомпозировать неопределённость; глубина технического мышления.", en: "The scale of problems you're trusted with; whether you can break down ambiguity; depth of technical thinking." },
    s: { ru: "RN-приложение на 300k MAU, экран ленты дропал кадры до 30 FPS на средних Android.", en: "An RN app with 300k MAU; the feed screen dropped to 30 FPS on mid-range Android devices." },
    t: { ru: "Я взял на себя performance-инициативу: цель — стабильные 55+ FPS без редизайна.", en: "I owned the performance initiative: target a stable 55+ FPS without a redesign." },
    a: { ru: "Замерил Perf Monitor + Flipper/Systrace, нашёл лишние ре-рендеры и тяжёлые картинки; перевёл список на FlashList, мемоизировал item, ресайз картинок на CDN.", en: "Profiled with Perf Monitor and Systrace, found extra re-renders and oversized images; moved the list to FlashList, memoized items, resized images on the CDN." },
    r: { ru: "FPS 30 → 57, жалобы на лаги в сторе ушли; сделал perf-бюджет частью code review. Сейчас начал бы с метрик в проде, а не с локальных замеров.", en: "FPS went from 30 to 57, lag complaints in store reviews stopped; I made a perf budget part of code review. Today I'd start with production metrics rather than local profiling." },
  },
  {
    q: { ru: "Расскажи о конфликте с коллегой", en: "Tell me about a conflict with a colleague" },
    evals: { ru: "Эмоциональная зрелость, умение отделять человека от проблемы, договариваться через данные, а не через статус.", en: "Emotional maturity, separating the person from the problem, resolving things with data rather than status." },
    s: { ru: "Коллега в code review систематически блокировал PR-ы из-за стиля, релизы задерживались.", en: "A colleague kept blocking PRs over style nits in code review, and releases were slipping." },
    t: { ru: "Нужно было разблокировать поток, не испортив отношения.", en: "I needed to unblock the flow without damaging the relationship." },
    a: { ru: "Поговорил 1:1, выяснил его мотив (боялся деградации качества); предложил вынести стиль в ESLint/Prettier, а в review смотреть логику; договорились о SLA на review.", en: "Talked 1:1 and learned his motive (fear of quality drifting); proposed moving style into ESLint/Prettier and focusing reviews on logic; we agreed on a review SLA." },
    r: { ru: "Время до merge упало с 3 дней до 1; он сам стал владельцем lint-конфига. Вывод: сначала понять мотив, потом спорить о решении.", en: "Time to merge dropped from 3 days to 1; he became the owner of the lint config. Lesson: understand the motive before arguing about the solution." },
  },
  {
    q: { ru: "Расскажи о своей ошибке / провале", en: "Tell me about a mistake or failure" },
    evals: { ru: "Ownership и честность: признаёшь ли ошибку без оправданий и что изменил в процессе, чтобы она не повторилась.", en: "Ownership and honesty: whether you admit the mistake without excuses and what you changed in the process so it doesn't repeat." },
    s: { ru: "Я выкатил миграцию стора (AsyncStorage → MMKV) без fallback-а.", en: "I shipped a storage migration (AsyncStorage → MMKV) without a fallback." },
    t: { ru: "После релиза у ~2% пользователей слетела авторизация — это мой недосмотр.", en: "After the release ~2% of users got logged out — that was my oversight." },
    a: { ru: "Сразу признал в канале инцидента, выключил миграцию feature flag-ом, выпустил OTA-фикс с повторной миграцией и чтением из старого стора.", en: "Owned it right away in the incident channel, disabled the migration with a feature flag, shipped an OTA fix that retried the migration and read from the old store." },
    r: { ru: "Пострадавшие восстановлены за 6 часов; добавил в чеклист релиза пункт «миграции данных — только с fallback и staged rollout».", en: "Affected users were restored within 6 hours; I added 'data migrations only with a fallback and staged rollout' to the release checklist." },
  },
  {
    q: { ru: "Был ли случай, когда ты не согласен с лидом / PM?", en: "Tell me about a time you disagreed with your lead or PM" },
    evals: { ru: "Умеешь ли спорить аргументами и при этом принять решение команды (disagree & commit), а не саботировать.", en: "Whether you can argue with evidence and then accept the team's decision (disagree and commit) instead of sabotaging it." },
    s: { ru: "PM хотел выпустить оффлайн-режим за спринт «как есть».", en: "The PM wanted to ship offline mode in one sprint 'as is'." },
    t: { ru: "Я видел риск конфликтов синхронизации и потери данных.", en: "I saw a risk of sync conflicts and data loss." },
    a: { ru: "Принёс короткий документ: 3 варианта (read-only offline, очередь мутаций, полный sync) с оценками и рисками; предложил MVP — read-only.", en: "Brought a short doc: 3 options (read-only offline, mutation queue, full sync) with estimates and risks; proposed read-only as the MVP." },
    r: { ru: "Выбрали read-only, выпустили в срок, полный sync — следующим кварталом без инцидентов. Если бы выбрали иначе — я бы закоммитился и снижал риски.", en: "We picked read-only and shipped on time; full sync came next quarter with no incidents. Had they chosen otherwise, I'd have committed and mitigated the risks." },
  },
  {
    q: { ru: "Расскажи о жёстком дедлайне", en: "Tell me about working under a tight deadline" },
    evals: { ru: "Приоритизация и прозрачность: режешь скоуп осознанно и рано сигналишь, а не геройствуешь по ночам молча.", en: "Prioritization and transparency: cutting scope deliberately and flagging early, not silently pulling all-nighters." },
    s: { ru: "Партнёрская интеграция с фиксированной датой запуска маркетинга, 3 недели.", en: "A partner integration tied to a fixed marketing launch date, 3 weeks out." },
    t: { ru: "Оценка была 5 недель; дату сдвинуть нельзя.", en: "The estimate was 5 weeks; the date couldn't move." },
    a: { ru: "Разбил на must/should/could с PM, вынес could за релиз, распараллелил с бэкендом через mock-контракт, ежедневно показывал burn-down.", en: "Split the scope into must/should/could with the PM, moved 'could' past the release, parallelized with backend via a mocked contract, shared a daily burn-down." },
    r: { ru: "Выпустили must-скоуп в срок, остаток — через 2 недели. Вывод: прозрачность про риски с первого дня снимает панику.", en: "We shipped the must-have scope on time, the rest two weeks later. Lesson: being transparent about risk from day one removes the panic." },
  },
  {
    q: { ru: "Как ты менторил кого-то?", en: "Tell me about mentoring someone" },
    evals: { ru: "Умеешь ли растить людей (multiplier), а не только писать код сам.", en: "Whether you grow people (a multiplier), not just write code yourself." },
    s: { ru: "Пришёл junior из web, не знал RN и нативной части.", en: "A junior joined from web with no RN or native experience." },
    t: { ru: "Нужно было сделать его самостоятельным за квартал.", en: "The goal was to make him independent within a quarter." },
    a: { ru: "Составил онбординг-план, парное программирование 2 раза в неделю, давал задачи с растущим скоупом, в review — вопросы вместо готовых ответов.", en: "Built an onboarding plan, paired twice a week, gave tasks of growing scope, and in reviews asked questions instead of handing over answers." },
    r: { ru: "Через 3 месяца он сам вёл фичу end-to-end; онбординг-план стал шаблоном для команды.", en: "After 3 months he was driving a feature end to end; the onboarding plan became the team template." },
  },
  {
    q: { ru: "Как ты продвинул техническое решение?", en: "Tell me about a technical decision you drove" },
    evals: { ru: "Влияние без формальной власти: RFC, PoC, данные, вовлечение несогласных.", en: "Influence without authority: RFCs, PoCs, data, bringing skeptics along." },
    s: { ru: "Глобальный стейт на Redux с бойлерплейтом и ручным кэшированием API.", en: "Global state in Redux with lots of boilerplate and hand-rolled API caching." },
    t: { ru: "Я считал, что серверный стейт надо вынести в TanStack Query / RTK Query.", en: "I believed server state should move to TanStack Query / RTK Query." },
    a: { ru: "Написал RFC с trade-off таблицей, сделал PoC на одном экране, замерил объём кода и баги кэша, собрал фидбек скептиков.", en: "Wrote an RFC with a trade-off table, built a PoC on one screen, measured code size and cache bugs, gathered feedback from skeptics." },
    r: { ru: "Команда приняла, мигрировали инкрементально; −40% кода в data-слое, баги кэша практически исчезли.", en: "The team agreed and we migrated incrementally; 40% less data-layer code, and cache bugs nearly disappeared." },
  },
  {
    q: { ru: "Как ты действуешь в условиях неопределённости?", en: "How do you handle ambiguity?" },
    evals: { ru: "Самостоятельность: превращаешь размытую задачу в план, задаёшь правильные вопросы, не ждёшь идеального ТЗ.", en: "Autonomy: turning a vague ask into a plan, asking the right questions, not waiting for a perfect spec." },
    s: { ru: "Задача «сделать приложение быстрее» без метрик и критериев.", en: "The task was 'make the app faster' with no metrics or criteria." },
    t: { ru: "Нужно было определить, что такое «быстрее», и выбрать, что делать.", en: "I had to define what 'faster' means and decide what to do." },
    a: { ru: "Поговорил с PM и саппортом, выбрал метрики (cold start, TTI ключевых экранов), снял baseline, предложил план из 3 итераций.", en: "Talked to the PM and support, picked metrics (cold start, TTI of key screens), took a baseline, proposed a 3-iteration plan." },
    r: { ru: "Cold start 3.8s → 2.1s; метрики остались на дашборде и стали частью релизного контроля.", en: "Cold start went from 3.8s to 2.1s; the metrics stayed on a dashboard and became part of release checks." },
  },
  {
    q: { ru: "Каким проектом ты гордишься?", en: "What project are you most proud of?" },
    evals: { ru: "Что ты считаешь ценным (impact vs «крутая технология»), твоя личная роль, влияние на бизнес.", en: "What you value (impact vs 'cool tech'), your personal role, the business impact." },
    s: { ru: "Запуск нового платёжного флоу в RN-приложении.", en: "Launching a new payments flow in an RN app." },
    t: { ru: "Я был техлидом мобильной части, 3 разработчика.", en: "I was the mobile tech lead with 3 developers." },
    a: { ru: "Спроектировал state machine флоу, договорился с бэкендом о контракте, ввёл e2e на критичный путь, staged rollout.", en: "Designed the flow as a state machine, agreed the contract with backend, added e2e tests on the critical path, used a staged rollout." },
    r: { ru: "Конверсия оплаты +12%, ноль P1-инцидентов на запуске. Горжусь больше процессом, чем кодом.", en: "Payment conversion up 12%, zero P1 incidents at launch. I'm prouder of the process than the code." },
  },
  {
    q: { ru: "Расскажи о критическом фидбеке, который ты получил", en: "Tell me about critical feedback you received" },
    evals: { ru: "Coachability: умеешь ли слышать фидбек без защиты и реально меняться.", en: "Coachability: whether you can hear feedback without getting defensive and actually change." },
    s: { ru: "На ревью полугода лид сказал, что мои PR-ы слишком большие и их тяжело ревьюить.", en: "In a half-year review my lead said my PRs were too big and hard to review." },
    t: { ru: "Нужно было изменить привычку, не замедлив доставку.", en: "I needed to change the habit without slowing down delivery." },
    a: { ru: "Поблагодарил, попросил примеры; начал резать фичи на stacked PR-ы до ~300 строк, за feature flag-ом.", en: "Thanked him and asked for examples; started splitting features into stacked PRs under ~300 lines, behind feature flags." },
    r: { ru: "Время review сократилось вдвое, меньше багов уходит в прод. Теперь сам учу этому новичков.", en: "Review time halved and fewer bugs reach production. Now I teach this to newcomers myself." },
  },
  {
    q: { ru: "Как ты приоритизируешь, когда всё срочно?", en: "How do you prioritize when everything is urgent?" },
    evals: { ru: "Системность: impact/effort, вовлечение стейкхолдеров, умение сказать «не сейчас».", en: "A system: impact vs effort, involving stakeholders, the ability to say 'not now'." },
    s: { ru: "Одновременно: краш в проде, фича к демо и запрос от sales.", en: "All at once: a production crash, a feature for a demo, and a request from sales." },
    t: { ru: "Я один мобильный senior на потоке.", en: "I was the only senior mobile dev on that stream." },
    a: { ru: "Краш — сразу (влияет на всех пользователей); собрал PM и sales на 15 минут, показал trade-off, договорились сдвинуть запрос sales на неделю.", en: "Took the crash first (it affected every user); pulled the PM and sales into a 15-minute call, showed the trade-off, and we agreed to push the sales request by a week." },
    r: { ru: "Краш закрыт за день, демо прошло. Решение о приоритете принимал не я один — это снимает конфликт.", en: "The crash was fixed within a day and the demo went fine. I didn't make the priority call alone — that defuses conflict." },
  },
  {
    q: { ru: "Расскажи о продакшн-инциденте", en: "Tell me about a production incident" },
    evals: { ru: "Хладнокровие, порядок действий (mitigate → fix → postmortem), коммуникация, blameless-культура.", en: "Composure, the order of actions (mitigate → fix → postmortem), communication, blameless culture." },
    s: { ru: "После релиза 4.2 crash-free sessions упали с 99.8% до 97%.", en: "After release 4.2, crash-free sessions dropped from 99.8% to 97%." },
    t: { ru: "Я был on-call и владельцем релиза.", en: "I was on call and owned the release." },
    a: { ru: "Остановил staged rollout, по Sentry + source maps нашёл краш в новой версии библиотеки на Android 10, откатил фичу флагом, отправил статус-апдейты каждые 30 минут.", en: "Halted the staged rollout, found via Sentry and source maps a crash in a new library version on Android 10, disabled the feature by flag, posted status updates every 30 minutes." },
    r: { ru: "Восстановили 99.8% за 3 часа; blameless postmortem → алерт на crash-free и обязательный rollout 1% → 10% → 100%.", en: "Back to 99.8% within 3 hours; blameless postmortem → an alert on crash-free rate and a mandatory 1% → 10% → 100% rollout." },
  },
  {
    q: { ru: "Как ты быстро освоил что-то новое?", en: "Tell me about learning something new quickly" },
    evals: { ru: "Learning agility: как ты учишься (документация, PoC, эксперты), а не просто «я быстро учусь».", en: "Learning agility: how you learn (docs, PoCs, experts), not just 'I'm a fast learner'." },
    s: { ru: "Нужен был нативный модуль для BLE-устройства, опыта Kotlin/Swift мало.", en: "We needed a native module for a BLE device, and I had little Kotlin/Swift experience." },
    t: { ru: "Две недели на рабочий прототип.", en: "Two weeks to a working prototype." },
    a: { ru: "Прочитал гайд по TurboModules / Expo Modules API, сделал минимальный PoC, договорился о 2 сессиях с iOS-разработчиком из соседней команды.", en: "Read the TurboModules / Expo Modules API guides, built a minimal PoC, set up two sessions with an iOS dev from a neighbouring team." },
    r: { ru: "Прототип за 9 дней, модуль в проде; записал внутренний гайд, чтобы следующий шёл быстрее.", en: "Prototype in 9 days, the module went to production; I wrote an internal guide so the next person would be faster." },
  },
  {
    q: { ru: "Как ты улучшил процесс в команде?", en: "Tell me about improving a team process" },
    evals: { ru: "Проактивность и влияние за пределами своих тикетов.", en: "Proactivity and impact beyond your own tickets." },
    s: { ru: "Релиз в сторы занимал день ручной работы и часто ломался.", en: "A store release took a full day of manual work and often broke." },
    t: { ru: "Никто этим не владел; я вызвался.", en: "Nobody owned it; I volunteered." },
    a: { ru: "Автоматизировал сборку и выкладку через Fastlane/EAS в CI, кэш Gradle/Pods, автогенерацию changelog.", en: "Automated build and upload with Fastlane/EAS in CI, cached Gradle/Pods, auto-generated the changelog." },
    r: { ru: "Релиз — 40 минут без участия человека, релизимся раз в неделю вместо раза в месяц.", en: "A release now takes 40 minutes hands-off, and we ship weekly instead of monthly." },
  },
  {
    q: { ru: "Почему уходишь? Почему ты считаешь себя senior?", en: "Why are you leaving? Why do you consider yourself a senior?" },
    evals: { ru: "Мотивация к росту (не бегство), отсутствие негатива о прошлом работодателе; понимание senior как scope + impact + влияния.", en: "Motivation to grow (not running away), no badmouthing the previous employer; understanding senior as scope + impact + influence." },
    s: { ru: "На текущем проекте я вырос до владельца мобильной платформы.", en: "On my current project I grew into owning the mobile platform." },
    t: { ru: "Хочу больший масштаб: больше пользователей, сложнее продукт.", en: "I want a bigger scale: more users, a more complex product." },
    a: { ru: "Senior для меня — это когда я владею областью end-to-end, принимаю технические решения и делаю команду сильнее.", en: "To me, senior means owning an area end to end, making technical decisions and making the team stronger." },
    r: { ru: "Примеры: перф-инициатива, CI для релизов, менторство. «Ухожу не от чего-то, а к чему-то».", en: "Examples: the perf initiative, release CI, mentoring. 'I'm not running from something, I'm moving toward something.'" },
  },
];

const PHRASES: Bi[] = [
  { en: "The context was… / We were facing…", ru: "Контекст был такой… / Мы столкнулись с…" },
  { en: "My responsibility was to…", ru: "Моей задачей было…" },
  { en: "I took ownership of…", ru: "Я взял на себя ответственность за…" },
  { en: "I started by measuring / gathering data on…", ru: "Я начал с замеров / сбора данных о…" },
  { en: "I weighed a few options: … The trade-off was…", ru: "Я рассматривал несколько вариантов: … Компромисс был в том, что…" },
  { en: "I aligned with the PM / backend on…", ru: "Я согласовал с PM / бэкендом…" },
  { en: "As a result, X went from … to …", ru: "В результате X изменился с … до …" },
  { en: "Looking back, I'd do … differently.", ru: "Оглядываясь назад, я бы сделал … иначе." },
  { en: "The key lesson for me was…", ru: "Главный урок для меня…" },
  { en: "To be honest, that was my mistake — here's what I changed.", ru: "Честно — это была моя ошибка, вот что я изменил." },
  { en: "Let me give you a concrete example.", ru: "Приведу конкретный пример." },
  { en: "Could you clarify whether you mean … or …?", ru: "Уточните, пожалуйста, вы имеете в виду … или …?" },
];

const thStyle = { padding: "6px 10px", textAlign: "left" as const, fontSize: 13, color: "#667" };
const tdStyle = { padding: "6px 10px", borderTop: "1px solid #e3e5ee", verticalAlign: "top" as const };

export default function Behavioral() {
  return (
    <>
      <InterviewQuestion en="How do you answer behavioral questions like 'Tell me about a time when…'?">
        Как отвечать на behavioral-вопросы вида «Расскажи о случае, когда…»?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "I answer with a real story structured as <b>STAR</b>: Situation,
            Task, Action, Result. Situation and Task are short — two sentences
            of context; most of the time goes to <b>Action</b>, and I say{" "}
            <b>"I"</b>, not "we", because they're evaluating my contribution.
            The <b>Result</b> is always <b>measurable</b>: crash-free went from
            97% to 99.8%, review time halved, we shipped on the date. I close
            with a <b>lesson learned</b> — what I'd do differently today. I
            keep the whole story to about <b>two minutes</b> and let the
            interviewer pull on the threads they care about. I prepare 5–6
            stories in advance that can be bent to fit different questions:
            a challenge, a conflict, a failure, leadership, an incident."
          </>
        }
      >
        «Я отвечаю реальной историей по структуре <b>STAR</b>: Situation,
        Task, Action, Result. Situation и Task — коротко, два предложения
        контекста; основное время — на <b>Action</b>, и я говорю{" "}
        <b>«я»</b>, а не «мы», потому что оценивают мой вклад.{" "}
        <b>Result</b> — всегда <b>с цифрами</b>: crash-free с 97% до 99.8%,
        время review вдвое меньше, выпустили в срок. Заканчиваю{" "}
        <b>lesson learned</b> — что сделал бы иначе сегодня. Вся история —
        примерно <b>две минуты</b>, дальше интервьюер сам потянет за нужные
        нити. Заранее готовлю 5–6 историй, которые можно адаптировать под
        разные вопросы: сложная задача, конфликт, провал, лидерство,
        инцидент.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="STAR: из чего состоит ответ и сколько времени на каждую часть" en="STAR: the parts of an answer and how long each takes" /></h3>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={thStyle}><L ru="Часть" en="Part" /></th>
              <th style={thStyle}><L ru="Что сказать" en="What to say" /></th>
              <th style={thStyle}><L ru="Доля" en="Share" /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}><b>S</b>ituation</td>
              <td style={tdStyle}><L ru="Проект, масштаб, проблема — 1–2 предложения. Без истории компании." en="Project, scale, problem — 1–2 sentences. No company history." /></td>
              <td style={tdStyle}>~10%</td>
            </tr>
            <tr>
              <td style={tdStyle}><b>T</b>ask</td>
              <td style={tdStyle}><L ru="Твоя роль и цель: за что отвечал именно ты, какой был критерий успеха." en="Your role and goal: what YOU were responsible for and what success looked like." /></td>
              <td style={tdStyle}>~10%</td>
            </tr>
            <tr>
              <td style={tdStyle}><b>A</b>ction</td>
              <td style={tdStyle}><L ru="Конкретные шаги «я сделал»: как диагностировал, какие варианты рассматривал, почему выбрал этот, с кем договаривался." en="Concrete 'I did' steps: how you diagnosed it, which options you weighed, why you chose this one, who you aligned with." /></td>
              <td style={tdStyle}>~60%</td>
            </tr>
            <tr>
              <td style={tdStyle}><b>R</b>esult</td>
              <td style={tdStyle}><L ru="Цифры (до → после), влияние на бизнес/команду + lesson learned: «сейчас я бы…»." en="Numbers (before → after), impact on the business/team + lesson learned: 'today I would…'." /></td>
              <td style={tdStyle}>~20%</td>
            </tr>
          </tbody>
        </table>
        <p className="hint">
          <L
            ru="Расширение STAR → STARL (L = Learning). Senior-у почти всегда задают follow-up «что бы ты сделал иначе?» — лучше ответить на него заранее."
            en="An extension: STAR → STARL (L = Learning). Seniors almost always get the follow-up 'what would you do differently?' — better to answer it upfront."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="Как подготовить «R» с цифрами" en="How to prepare a Result with numbers" /></h3>
        <ul>
          <li><L ru="Технические: crash-free %, FPS, cold start / TTI (с), размер бандла (MB), время CI (мин), покрытие e2e критичных путей." en="Technical: crash-free %, FPS, cold start / TTI (s), bundle size (MB), CI time (min), e2e coverage of critical paths." /></li>
          <li><L ru="Продуктовые: конверсия, retention, рейтинг в сторе, число тикетов в саппорт." en="Product: conversion, retention, store rating, number of support tickets." /></li>
          <li><L ru="Командные: время до merge, частота релизов, время онбординга, число инцидентов." en="Team: time to merge, release frequency, onboarding time, number of incidents." /></li>
          <li><L ru="Нет точной цифры — честно дай порядок: «примерно вдвое», «с ~3 дней до дня». Выдуманная точность ломается на первом follow-up." en="No exact number? Honestly give the order of magnitude: 'roughly half', 'from ~3 days to one'. Invented precision breaks on the first follow-up." /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Банк историй: 5–6 универсальных историй закрывают ~15 вопросов" en="A story bank: 5–6 versatile stories cover ~15 questions" /></h3>
        <p>
          <L
            ru="Одна сильная история (например, перф-инициатива) отвечает на «сложная задача», «неопределённость», «горжусь» и «продвинул решение» — меняется только акцент. Подготовь матрицу: истории × вопросы."
            en="One strong story (say, a perf initiative) answers 'biggest challenge', 'ambiguity', 'proud of' and 'drove a decision' — only the emphasis changes. Build a matrix: stories × questions."
          />
        </p>
      </div>

      <SectionTitle en="15 common senior behavioral questions">15 частых behavioral-вопросов для senior</SectionTitle>
      <div className="redflag">
        <L
          ru={<><b>Это шаблоны, не твои истории.</b> Цифры и детали ниже — для иллюстрации структуры. Подставь СВОИ реальные случаи: интервьюеры копают follow-up-ами («как именно мерил?», «почему не X?»), и придуманная история разваливается за минуту.</>}
          en={<><b>These are templates, not your stories.</b> The numbers and details below illustrate the structure. Substitute YOUR real cases: interviewers dig with follow-ups ('how exactly did you measure it?', 'why not X?') and an invented story falls apart within a minute.</>}
        />
      </div>

      {QUESTIONS.map((item, i) => (
        <div className="card" key={i}>
          <h3>
            {i + 1}. <L ru={item.q.ru} en={item.q.en} />
          </h3>
          <p className="hint">
            <b><L ru="Что оценивают: " en="What they evaluate: " /></b>
            <L ru={item.evals.ru} en={item.evals.en} />
          </p>
          <ul>
            <li><b>S</b> — <L ru={item.s.ru} en={item.s.en} /></li>
            <li><b>T</b> — <L ru={item.t.ru} en={item.t.en} /></li>
            <li><b>A</b> — <L ru={item.a.ru} en={item.a.en} /></li>
            <li><b>R</b> — <L ru={item.r.ru} en={item.r.en} /></li>
          </ul>
        </div>
      ))}

      <div className="card">
        <h3><L ru="Банк фраз (EN) для behavioral-ответов" en="Phrase bank for behavioral answers" /></h3>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={thStyle}>English</th>
              <th style={thStyle}><L ru="Смысл" en="Russian gloss" /></th>
            </tr>
          </thead>
          <tbody>
            {PHRASES.map((p, i) => (
              <tr key={i}>
                <td style={tdStyle}><i>{p.en}</i></td>
                <td style={tdStyle}>{p.ru}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Gotchas
        items={[
          {
            title: "«А что именно сделал ТЫ?»",
            text: "Если весь рассказ на «мы», интервьюер перебьёт этим вопросом. Говори «я предложил / я замерил / я договорился», а команду упоминай как контекст: «я с бэкендом согласовал контракт».",
            en: {
              title: "\"And what exactly did YOU do?\"",
              text: "If the whole story is 'we', the interviewer will interrupt with this. Say 'I proposed / I measured / I aligned', and mention the team as context: 'I agreed the contract with backend'.",
            },
          },
          {
            title: "«Расскажи о провале» → история, где виноваты другие",
            text: "Проверяют ownership. Выбери настоящую свою ошибку с умеренными последствиями, признай прямо, и 60% времени — на то, что ты изменил в процессе.",
            en: {
              title: "\"Tell me about a failure\" → a story where others were to blame",
              text: "This tests ownership. Pick a real mistake of yours with moderate consequences, own it plainly, and spend 60% of the time on what you changed in the process.",
            },
          },
          {
            title: "«Слабость: я перфекционист»",
            text: "Шаблонный ответ считывается как уклонение. Назови реальную рабочую слабость (большие PR-ы, трудно делегировать) + конкретные шаги, как с ней работаешь.",
            en: {
              title: "\"My weakness is that I'm a perfectionist\"",
              text: "A canned answer reads as dodging. Name a real work weakness (huge PRs, struggling to delegate) plus the concrete steps you take to manage it.",
            },
          },
          {
            title: "5-минутный монолог без результата",
            text: "Длинная Situation и обрыв на Action — частая ошибка. Держи 2 минуты, обязательно дойди до цифр и вывода, потом спроси: «Хотите, расскажу подробнее про техническую часть?»",
            en: {
              title: "A 5-minute monologue with no result",
              text: "A long Situation and a story that stops at Action is a common mistake. Keep it to 2 minutes, always reach the numbers and the lesson, then ask: 'Would you like more detail on the technical side?'",
            },
          },
          {
            title: "Гипотетический ответ на вопрос о прошлом",
            text: "«Tell me about a time…» — это про реальный случай. «Я бы сделал…» звучит как отсутствие опыта. Нет точного случая — скажи честно и приведи ближайший реальный.",
            en: {
              title: "A hypothetical answer to a question about the past",
              text: "'Tell me about a time…' asks for a real event. 'I would do…' sounds like a lack of experience. If you have no exact case, say so and give the closest real one.",
            },
          },
        ]}
      />

      <div className="redflag">
        <b><L ru="Red flags в behavioral-ответах" en="Red flags in behavioral answers" /></b>
        <ul>
          <li>
            <L
              ru={<><b>Говорят:</b> «Бэкенд всё сломал, PM поставил нереальный срок». <b>Почему плохо:</b> перекладывание вины = нет ownership. <b>Правильно:</b> «Контракт API поменялся без уведомления — я предложил contract-тесты, и это больше не повторялось».</>}
              en={<><b>They say:</b> "Backend broke everything, the PM set an impossible deadline." <b>Why it's bad:</b> blaming others = no ownership. <b>Better:</b> "The API contract changed without notice — I proposed contract tests and it never happened again."</>}
            />
          </li>
          <li>
            <L
              ru={<><b>Говорят:</b> «Мы сделали, мы решили, мы выпустили». <b>Почему плохо:</b> непонятен твой вклад. <b>Правильно:</b> «Я предложил подход и сделал PoC, команда реализовала по моему дизайну».</>}
              en={<><b>They say:</b> "We did it, we decided, we shipped." <b>Why it's bad:</b> your contribution is invisible. <b>Better:</b> "I proposed the approach and built the PoC; the team implemented it on my design."</>}
            />
          </li>
          <li>
            <L
              ru={<><b>Говорят:</b> «Ну и в итоге всё заработало». <b>Почему плохо:</b> нет результата и вывода. <b>Правильно:</b> «Crash-free вырос с 97% до 99.8%; урок — staged rollout обязателен».</>}
              en={<><b>They say:</b> "And in the end it all worked." <b>Why it's bad:</b> no result, no lesson. <b>Better:</b> "Crash-free went from 97% to 99.8%; the lesson — staged rollout is mandatory."</>}
            />
          </li>
          <li>
            <L
              ru={<><b>Говорят:</b> выдуманные «ускорили в 10 раз». <b>Почему плохо:</b> на follow-up «как мерили?» история разваливается — и доверие ко всем остальным ответам тоже. <b>Правильно:</b> честные цифры или честное «примерно, точных замеров не было».</>}
              en={<><b>They say:</b> an invented "we made it 10x faster". <b>Why it's bad:</b> the follow-up "how did you measure?" breaks the story — and your credibility for every other answer. <b>Better:</b> honest numbers, or an honest "roughly — we didn't have precise measurements".</>}
            />
          </li>
        </ul>
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="реальная история по STAR за 2 минуты, «я» вместо «мы», результат в цифрах и lesson learned; 5–6 заготовленных историй закрывают почти любой вопрос."
          en="a real story in STAR form in 2 minutes, 'I' instead of 'we', a measurable result and a lesson learned; 5–6 prepared stories cover almost any question."
        />
      </div>
    </>
  );
}
