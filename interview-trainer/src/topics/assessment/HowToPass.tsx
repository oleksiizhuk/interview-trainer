// «Как пройти ассессмент» — стратегия для панели из 3 интервьюеров.
// Структура опирается на лист оценки интервьюера (~/Downloads/temp.xlsx):
// Submitted/Proposed level, оценка по темам, Green/Red flags, Overall impression.
import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, L } from "../InterviewBlocks";
import { useLang } from "../../LangContext";

type Bi = { ru: string; en: string };

function BiList({ items, ordered = false }: { items: Bi[]; ordered?: boolean }) {
  const lang = useLang();
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag style={{ margin: "6px 0", paddingLeft: 22 }}>
      {items.map((it, i) => (
        <li key={i} style={{ margin: "4px 0" }}>{lang === "en" ? it.en : it.ru}</li>
      ))}
    </Tag>
  );
}

type Persona = {
  icon: string;
  role: Bi;
  checks: Bi;
  asks: Bi[];
  win: Bi;
};

const PERSONAS: Persona[] = [
  {
    icon: "🛠️",
    role: { ru: "Технический эксперт (RN / mobile)", en: "Technical expert (RN / mobile)" },
    checks: {
      ru: "Глубину: понимаешь ли ты, КАК работает платформа, а не только как ею пользоваться.",
      en: "Depth: do you understand HOW the platform works, not just how to use it.",
    },
    asks: [
      { ru: "New Architecture: JSI, Fabric, TurboModules, Hermes — что изменилось и зачем?", en: "New Architecture: JSI, Fabric, TurboModules, Hermes — what changed and why?" },
      { ru: "Приложение тормозит / долго стартует — как будешь искать причину?", en: "The app is janky / starts slowly — how do you find the cause?" },
      { ru: "Нативные модули, OS-specific код, навигация, списки, анимации.", en: "Native modules, OS-specific code, navigation, lists, animations." },
      { ru: "JS Core и React под капотом: event loop, closures, reconciliation, хуки.", en: "JS Core and React internals: event loop, closures, reconciliation, hooks." },
      { ru: "Live coding: async-задача, работа со строками/массивами.", en: "Live coding: an async task, string/array manipulation." },
    ],
    win: {
      ru: "Отвечай слоями: суть за 20–30 секунд → механизм → когда применяю и когда НЕТ → пример из проекта. Он будет копать «почему?» — это нормально, это проверка глубины, а не придирка.",
      en: "Answer in layers: the gist in 20–30 seconds → the mechanism → when I use it and when NOT → an example from a project. They will keep asking 'why?' — that's a depth check, not nitpicking.",
    },
  },
  {
    icon: "🏛️",
    role: { ru: "Архитектор / EnginX-эксперт", en: "Architect / engineering-practices expert" },
    checks: {
      ru: "Инженерную зрелость: решения, компромиссы, качество, процессы, AI-практики.",
      en: "Engineering maturity: decisions, trade-offs, quality, processes, AI practices.",
    },
    asks: [
      { ru: "Как структурируешь большое RN-приложение? Где живёт server state, где client state?", en: "How do you structure a large RN app? Where does server state live vs client state?" },
      { ru: "Design patterns / antipatterns, SOLID, testing pyramid, static analysis.", en: "Design patterns / antipatterns, SOLID, the testing pyramid, static analysis." },
      { ru: "CI/CD для мобайла, релизы, OTA, feature flags, мониторинг.", en: "Mobile CI/CD, releases, OTA, feature flags, monitoring." },
      { ru: "Безопасность: OWASP, хранение токенов, pinning.", en: "Security: OWASP, token storage, pinning." },
      { ru: "Как используешь AI в разработке и как контролируешь качество AI-кода?", en: "How do you use AI in development and how do you control the quality of AI code?" },
      { ru: "System design: «спроектируй чат / ленту с offline-режимом».", en: "System design: 'design a chat / feed with offline support'." },
    ],
    win: {
      ru: "Ключевое слово — trade-off. На любое «что выберешь?» отвечай: «зависит от X и Y; при X — вот это, потому что…, цена — вот такая». Называй критерии выбора, а не любимую библиотеку.",
      en: "The keyword is trade-off. For any 'what would you choose?' answer: 'it depends on X and Y; with X I'd pick this, because…, and the cost is…'. Name the selection criteria, not your favourite library.",
    },
  },
  {
    icon: "🤝",
    role: { ru: "People / Delivery (менеджер, RM, лид)", en: "People / Delivery (manager, RM, lead)" },
    checks: {
      ru: "Поведение senior: ответственность, влияние на команду, коммуникация, работа с бизнесом.",
      en: "Senior behaviour: ownership, influence on the team, communication, working with the business.",
    },
    asks: [
      { ru: "Расскажи о самой сложной проблеме на проекте и как ты её решил.", en: "Tell me about the hardest problem on your project and how you solved it." },
      { ru: "Конфликт с коллегой / несогласие с лидом или PM — как разрулил?", en: "A conflict with a colleague / disagreement with a lead or PM — how did you handle it?" },
      { ru: "Сорванный дедлайн, ошибка в проде — что сделал и чему научился?", en: "A missed deadline, a production bug — what did you do and what did you learn?" },
      { ru: "Менторство, онбординг, code review, как поднимаешь планку команды.", en: "Mentoring, onboarding, code review, how you raise the team's bar." },
      { ru: "Оценки, «нет» бизнесу, техдолг, приоритеты.", en: "Estimates, saying 'no' to the business, tech debt, priorities." },
      { ru: "Как AI изменил твою работу и работу команды?", en: "How has AI changed your work and your team's work?" },
    ],
    win: {
      ru: "Только STAR и только конкретика: «Я сделал…», цифры результата, вывод «что сделал бы иначе». Готовые истории — во вкладке «Мои истории». Одна история может закрыть несколько вопросов.",
      en: "STAR and specifics only: 'I did…', numbers in the result, a lesson 'what I'd do differently'. Prepared stories live in 'My stories'. One story can cover several questions.",
    },
  },
];

const SCORECARD: Bi[] = [
  { ru: "Submitted level → Proposed level: заявленный уровень vs тот, который тебе поставят по итогу.", en: "Submitted level → Proposed level: the level you applied for vs the one you end up with." },
  { ru: "Tech skills check: по каждой теме (JS Core, React, Redux, Native, GraphQL, TS, EnginX, Live coding) — уровень + Good points / Bad points.", en: "Tech skills check: per topic (JS Core, React, Redux, Native, GraphQL, TS, EnginX, Live coding) — a level + good points / bad points." },
  { ru: "Green flags / Red flags: короткие пометки по ходу. Каждый ответ добавляет либо зелёный, либо красный флаг.", en: "Green flags / red flags: short notes during the interview. Every answer adds either a green or a red flag." },
  { ru: "Overall impression + Proceed: итоговое впечатление, ради которого и стоит работать над подачей.", en: "Overall impression + proceed: the final impression — the reason delivery matters as much as knowledge." },
];

const SENIOR_VS_MIDDLE: { topic: Bi; middle: Bi; senior: Bi }[] = [
  {
    topic: { ru: "Технический вопрос", en: "Technical question" },
    middle: { ru: "Даёт определение и пример API.", en: "Gives a definition and an API example." },
    senior: { ru: "Механизм + когда НЕ использовать + цена решения + случай из практики.", en: "Mechanism + when NOT to use it + the cost + a real case." },
  },
  {
    topic: { ru: "Выбор технологии", en: "Choosing a technology" },
    middle: { ru: "«Мы используем Redux, он хороший».", en: "'We use Redux, it's good.'" },
    senior: { ru: "Критерии, альтернативы, почему отказались от них, как откатиться.", en: "Criteria, alternatives, why they were rejected, how to roll back." },
  },
  {
    topic: { ru: "Проблема на проекте", en: "A problem on the project" },
    middle: { ru: "«Был баг, я его пофиксил».", en: "'There was a bug, I fixed it.'" },
    senior: { ru: "Измерил → нашёл root cause → исправил → предотвратил повтор (тест, линт, процесс).", en: "Measured → found the root cause → fixed → prevented recurrence (test, lint, process)." },
  },
  {
    topic: { ru: "Масштаб влияния", en: "Scope of impact" },
    middle: { ru: "Свои задачи.", en: "Own tasks." },
    senior: { ru: "Фича целиком, команда, процесс, бизнес-метрика.", en: "The whole feature, the team, the process, a business metric." },
  },
  {
    topic: { ru: "Неопределённость", en: "Ambiguity" },
    middle: { ru: "Ждёт уточнённую задачу.", en: "Waits for a clarified task." },
    senior: { ru: "Сам задаёт вопросы, предлагает варианты, делает spike, фиксирует допущения.", en: "Asks the questions, proposes options, runs a spike, writes down the assumptions." },
  },
];

const TECH_FORMULA: Bi[] = [
  { ru: "Суть одной фразой (20–30 сек) — интервьюер сразу видит, что ты знаешь ответ.", en: "The gist in one sentence (20–30 s) — the interviewer immediately sees you know it." },
  { ru: "Как это работает под капотом — 2–3 предложения механизма.", en: "How it works under the hood — 2–3 sentences of mechanism." },
  { ru: "Когда применяю и когда НЕ применяю — trade-offs, альтернативы.", en: "When I use it and when I DON'T — trade-offs, alternatives." },
  { ru: "Пример из своего проекта (лучше с цифрой).", en: "An example from my own project (ideally with a number)." },
  { ru: "Подводный камень, на котором обычно ошибаются — это сильный green flag.", en: "A pitfall people usually miss — a strong green flag." },
  { ru: "Стоп и «Раскрыть подробнее какой-то аспект?» — не монолог больше 2–3 минут.", en: "Stop and ask 'Shall I go deeper into any part?' — no monologues over 2–3 minutes." },
];

const DONT_KNOW: Bi[] = [
  { ru: "«С этим я на практике не сталкивался, но рассуждал бы так: …» — и логика от первых принципов.", en: "'I haven't dealt with this in practice, but I'd reason like this: …' — then logic from first principles." },
  { ru: "«Точный API не вспомню, но идея такая: … В работе я бы сверился с документацией».", en: "'I don't remember the exact API, but the idea is: … At work I'd check the docs.'" },
  { ru: "«Ближайшее, с чем я работал, — X; думаю, здесь похожий механизм, потому что…»", en: "'The closest thing I've worked with is X; I'd expect a similar mechanism here, because…'" },
  { ru: "НЕ выдумывать. Уверенный неверный ответ — red flag хуже, чем честное «не знаю, но…».", en: "Do NOT make things up. A confident wrong answer is a worse red flag than an honest 'I don't know, but…'." },
];

const GREEN: Bi[] = [
  { ru: "Говорит о trade-offs и называет цену своих решений.", en: "Talks about trade-offs and names the cost of their decisions." },
  { ru: "Начинает с измерений («сначала профилирую»), а не с догадок.", en: "Starts with measurement ('first I profile'), not guesses." },
  { ru: "Истории с «я», цифрами и выводами.", en: "Stories with 'I', numbers and lessons learned." },
  { ru: "Думает о команде: ревью, менторство, стандарты, документация.", en: "Thinks about the team: reviews, mentoring, standards, documentation." },
  { ru: "Связывает технику с бизнесом: метрики, пользователи, сроки, риски.", en: "Connects tech with business: metrics, users, deadlines, risks." },
  { ru: "Осознанно использует AI и проверяет его результат.", en: "Uses AI deliberately and verifies its output." },
  { ru: "Задаёт уточняющие вопросы перед ответом на открытую задачу.", en: "Asks clarifying questions before answering an open-ended task." },
];

const RED: Bi[] = [
  { ru: "«Мы сделали…» без единого «я» — непонятен твой вклад.", en: "'We did…' without a single 'I' — your contribution is unclear." },
  { ru: "Обвинять команду, PM, бэкенд, прошлую компанию.", en: "Blaming the team, the PM, the backend, the previous company." },
  { ru: "Одна «любимая» технология на все случаи, без альтернатив.", en: "One 'favourite' technology for everything, no alternatives." },
  { ru: "Уверенный ответ, который оказывается неверным.", en: "A confident answer that turns out to be wrong." },
  { ru: "Монолог на 5 минут не по вопросу.", en: "A 5-minute monologue that misses the question." },
  { ru: "«AI пишет за меня весь код» или «AI не пользуюсь вообще».", en: "'AI writes all my code' or 'I don't use AI at all'." },
  { ru: "Нет результата в истории — проблема была, а чем закончилось, неясно.", en: "No result in the story — there was a problem, but how it ended is unclear." },
  { ru: "Спорить с интервьюером ради победы вместо обсуждения.", en: "Arguing with the interviewer to win instead of discussing." },
];

const PANEL_TIPS: Bi[] = [
  { ru: "В начале запомни имена и роли всех троих — по роли понятно, какие вопросы будут дальше.", en: "At the start, note the names and roles of all three — the role tells you what's coming." },
  { ru: "Отвечай тому, кто спросил, но периодически смотри на всех (в онлайне — в камеру).", en: "Answer the person who asked, but look at everyone from time to time (online — into the camera)." },
  { ru: "Если вопрос размытый — уточни: «Вы имеете в виду X или Y?». Это плюс, а не слабость.", en: "If a question is vague, clarify: 'Do you mean X or Y?'. It's a plus, not a weakness." },
  { ru: "Пауза 3–5 секунд на обдумывание — нормально. Можно сказать «Дайте секунду подумать».", en: "A 3–5 second pause to think is fine. You can say 'Give me a second to think'." },
  { ru: "После длинного ответа: «Ответил на вопрос или раскрыть подробнее?»", en: "After a long answer: 'Did that answer your question, or shall I go deeper?'" },
  { ru: "Перебили — значит, услышали достаточно. Не обижайся, переходи к их вопросу.", en: "If they interrupt, they've heard enough. Don't take offence — move to their question." },
  { ru: "Вопросы будут прыгать между темами и людьми — это специально. Сбросил контекст, ответил.", en: "Questions will jump between topics and people — on purpose. Reset context, answer." },
  { ru: "Можно держать перед собой лист с 5–6 ключевыми историями (заголовки, не текст).", en: "You may keep a sheet with 5–6 key stories in front of you (headlines, not scripts)." },
];

const INTRO: Bi[] = [
  { ru: "Кто я: «React Native-разработчик, N лет в коммерческой разработке, из них M — на RN».", en: "Who I am: 'A React Native developer, N years in commercial development, M of them on RN.'" },
  { ru: "Масштаб: домены, размер приложений/аудитории, размер команды.", en: "Scale: domains, size of apps/audience, team size." },
  { ru: "Моя зона ответственности сейчас: фичи целиком, архитектура, релизы, ревью, менторство.", en: "My current scope: whole features, architecture, releases, reviews, mentoring." },
  { ru: "1–2 достижения с цифрами (ускорил старт на X%, снизил крэши до Y%).", en: "1–2 achievements with numbers (cut startup time by X%, brought crashes down to Y%)." },
  { ru: "Как использую AI в работе — одной фразой (это точно спросят).", en: "How I use AI at work — one sentence (they will ask)." },
  { ru: "Почему senior: «уже работаю на этом уровне — вот примеры» (не «хочу расти»).", en: "Why senior: 'I'm already working at this level — here are examples' (not 'I want to grow')." },
];

const ASK_THEM: Bi[] = [
  { ru: "Что для вас отличает сильного senior от middle в этой команде/проекте?", en: "What distinguishes a strong senior from a middle on this team/project for you?" },
  { ru: "Какие ожидания от senior через 3–6 месяцев?", en: "What would you expect from a senior after 3–6 months?" },
  { ru: "Какие главные технические вызовы сейчас у проекта?", en: "What are the main technical challenges on the project right now?" },
  { ru: "Как устроены релизы и code review в команде?", en: "How do releases and code review work in the team?" },
  { ru: "Как в компании относятся к AI-инструментам — есть политика, корпоративные аккаунты?", en: "What's the company stance on AI tools — is there a policy, enterprise accounts?" },
  { ru: "Будет ли фидбек по итогам ассессмента — и в каком формате?", en: "Will I get feedback after the assessment — and in what form?" },
];

const PLAN: { when: Bi; items: Bi[] }[] = [
  {
    when: { ru: "🌙 Сегодня вечером (2–3 часа, не больше)", en: "🌙 Tonight (2–3 hours, no more)" },
    items: [
      { ru: "30 мин — «Мои истории»: заполнить 5–6 STAR-историй своими цифрами. Это самое важное.", en: "30 min — 'My stories': fill in 5–6 STAR stories with your own numbers. This matters most." },
      { ru: "20 мин — самопрезентация на 90 секунд, проговорить вслух 2–3 раза (RU и EN).", en: "20 min — a 90-second self-intro, say it out loud 2–3 times (RU and EN)." },
      { ru: "40 мин — Senior RN: New Architecture, Performance, Release — пробежать эталонные ответы.", en: "40 min — Senior RN: New Architecture, Performance, Release — skim the model answers." },
      { ru: "20 мин — AI в разработке: сформулировать СВОЙ workflow и пример.", en: "20 min — AI in development: put YOUR workflow and an example into words." },
      { ru: "30 мин — тест ассессмента (средний), разобрать ошибки; устная тренировка — 5–6 вопросов вслух.", en: "30 min — the assessment test (medium), review mistakes; oral practice — 5–6 questions out loud." },
      { ru: "Лечь вовремя. Сон даёт больше баллов, чем ещё одна тема в 2 часа ночи.", en: "Go to bed on time. Sleep earns more points than one more topic at 2 a.m." },
    ],
  },
  {
    when: { ru: "☀️ Утром", en: "☀️ In the morning" },
    items: [
      { ru: "Перечитать заголовки историй и самопрезентацию — не учить новое.", en: "Re-read story headlines and the self-intro — don't learn anything new." },
      { ru: "Проверить камеру, микрофон, интернет, демонстрацию экрана, IDE/песочницу для live coding.", en: "Check camera, mic, internet, screen sharing, IDE/sandbox for live coding." },
      { ru: "Вода, тихое место, уведомления выключены, зарядка подключена.", en: "Water, a quiet place, notifications off, charger plugged in." },
    ],
  },
  {
    when: { ru: "⏱️ За 10 минут", en: "⏱️ 10 minutes before" },
    items: [
      { ru: "Пробежать «Где могут подловить» ниже и список red flags.", en: "Skim 'Common traps' below and the red-flags list." },
      { ru: "Проговорить вслух первую фразу самопрезентации — голос «разогрет».", en: "Say the first sentence of your intro out loud — warm up your voice." },
      { ru: "Установка: это разговор коллег о работе, а не экзамен.", en: "Mindset: this is a conversation between colleagues about work, not an exam." },
    ],
  },
  {
    when: { ru: "🏁 После", en: "🏁 Afterwards" },
    items: [
      { ru: "Сразу записать вопросы, где плавал, — пригодится для следующего раунда и для фидбека.", en: "Right away, write down the questions you struggled with — useful for the next round and feedback." },
      { ru: "Если дадут фидбек — спокойно принять, задать уточняющие вопросы, без споров.", en: "If you get feedback — accept it calmly, ask clarifying questions, don't argue." },
    ],
  },
];

const LIVE_CODING: Bi[] = [
  { ru: "Перескажи задачу своими словами и уточни входы/выходы и edge cases (пустая строка, null, unicode).", en: "Restate the task in your words, clarify inputs/outputs and edge cases (empty string, null, unicode)." },
  { ru: "Сначала простое рабочее решение, потом оптимизация — и проговори сложность O(n).", en: "First a simple working solution, then optimise — and state the complexity O(n)." },
  { ru: "Думай вслух: молчаливые 5 минут — худший сценарий для интервьюера.", en: "Think out loud: 5 silent minutes is the worst scenario for the interviewer." },
  { ru: "Async: Promise.all vs allSettled vs race, обработка ошибок, отмена, порядок вывода event loop.", en: "Async: Promise.all vs allSettled vs race, error handling, cancellation, event-loop output order." },
  { ru: "В конце сам прогони 2–3 теста, включая граничный случай.", en: "At the end, run 2–3 tests yourself, including an edge case." },
];

export default function HowToPass() {
  const lang = useLang();
  const t = (b: Bi) => (lang === "en" ? b.en : b.ru);

  return (
    <>
      <InterviewQuestion en="How do you pass a senior React Native assessment with a panel of three interviewers?">
        Как пройти senior-ассессмент по React Native, если спрашивают три интервьюера?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "An assessment is not a memory test — it checks whether I <b>already work
            like a senior</b>. So every answer has to show three things: <b>depth</b>{" "}
            (I know how it works, not only how to use it), <b>judgement</b> (I see
            trade-offs and know when NOT to use something) and <b>impact</b> (I
            influence the team, the product and the process, not only my tickets).
            For technical questions I answer in layers: gist → mechanism → when I use
            it and when I don't → an example from my project. For behavioural ones I
            use <b>STAR</b> with 'I', numbers and a lesson learned. If I don't know
            something, I say so honestly and reason out loud instead of guessing. And
            I treat it as a conversation of colleagues: I clarify questions, check that
            I answered what was asked, and don't monologue."
          </>
        }
      >
        «Ассессмент — не проверка памяти, а проверка того, что я <b>уже работаю как
        senior</b>. Поэтому каждый ответ должен показать три вещи: <b>глубину</b>{" "}
        (понимаю, как это работает, а не только как пользоваться), <b>суждение</b>{" "}
        (вижу trade-offs и знаю, когда НЕ применять) и <b>влияние</b> (влияю на
        команду, продукт и процесс, а не только на свои тикеты). На технические
        вопросы отвечаю слоями: суть → механизм → когда применяю и когда нет →
        пример из проекта. На поведенческие — по <b>STAR</b>, с «я», цифрами и
        выводом. Если чего-то не знаю — честно говорю и рассуждаю вслух, а не
        угадываю. И веду это как разговор коллег: уточняю вопросы, проверяю, что
        ответил на то, что спросили, и не ухожу в монолог.»
      </ModelAnswer>

      <SectionTitle en="Who is on the panel and what each one checks">Кто в панели и что проверяет каждый</SectionTitle>
      <p className="hint">
        <L
          ru="Роли — типичная раскладка для senior-ассессмента; на практике они пересекаются, и спросить может любой о чём угодно. По представлению в начале поймёшь, кто есть кто."
          en="These roles are the typical split for a senior assessment; in practice they overlap and anyone can ask anything. You'll tell who is who from the introductions."
        />
      </p>
      {PERSONAS.map((p) => (
        <div className="card" key={p.role.en}>
          <h3>{p.icon} {t(p.role)}</h3>
          <p><b><L ru="Проверяет: " en="Checks: " /></b>{t(p.checks)}</p>
          <p style={{ margin: "8px 0 0" }}><b><L ru="Типичные вопросы:" en="Typical questions:" /></b></p>
          <BiList items={p.asks} />
          <div className="explain"><b><L ru="Как выиграть: " en="How to win: " /></b>{t(p.win)}</div>
        </div>
      ))}

      <SectionTitle en="How they score you">Как тебя оценивают</SectionTitle>
      <div className="card">
        <p>
          <L
            ru={<>У интервьюеров есть лист оценки (он же — твой чек-лист подготовки). В нём:</>}
            en={<>Interviewers fill in a scorecard (the same sheet as your prep checklist). It contains:</>}
          />
        </p>
        <BiList items={SCORECARD} />
        <div className="explain">
          <L
            ru={<>Вывод: важен не только правильный ответ, но и <b>как</b> он подан. Цель каждого ответа — заработать green flag, а не просто «не ошибиться».</>}
            en={<>Takeaway: not only the right answer matters, but <b>how</b> you deliver it. The goal of every answer is to earn a green flag, not just "not to be wrong".</>}
          />
        </div>
      </div>

      <div className="card">
        <h3><L ru="Middle vs Senior: как звучит разница" en="Middle vs Senior: what the difference sounds like" /></h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: 6 }}><L ru="Ситуация" en="Situation" /></th>
                <th style={{ textAlign: "left", padding: 6 }}>Middle</th>
                <th style={{ textAlign: "left", padding: 6 }}>Senior</th>
              </tr>
            </thead>
            <tbody>
              {SENIOR_VS_MIDDLE.map((r) => (
                <tr key={r.topic.en} style={{ borderTop: "1px solid #ddd" }}>
                  <td style={{ padding: 6, fontWeight: 600 }}>{t(r.topic)}</td>
                  <td style={{ padding: 6 }}>{t(r.middle)}</td>
                  <td style={{ padding: 6 }}>{t(r.senior)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SectionTitle en="How to answer">Как отвечать</SectionTitle>
      <div className="card">
        <h3><L ru="🧩 Технический вопрос: формула ответа" en="🧩 Technical question: the answer formula" /></h3>
        <BiList items={TECH_FORMULA} ordered />
        <p className="hint">
          <L
            ru={<>Пример: «Что такое JSI?» → «Это C++-интерфейс, через который JS напрямую держит ссылки на нативные объекты — без сериализации через bridge (суть). Вызовы могут быть синхронными, на нём построены TurboModules и Fabric (механизм). Синхронный вызов тяжёлого нативного метода заблокирует JS-поток — поэтому тяжёлое оставляю async (подвох). На проекте при переходе на New Architecture это дало… (опыт)».</>}
            en={<>Example: "What is JSI?" → "It's a C++ interface that lets JS hold direct references to native objects — no serialization over the bridge (gist). Calls can be synchronous; TurboModules and Fabric are built on it (mechanism). A synchronous call into a heavy native method blocks the JS thread — so I keep heavy work async (pitfall). On my project, moving to the New Architecture gave us… (experience)".</>}
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="⭐ Поведенческий вопрос: STAR за 2 минуты" en="⭐ Behavioural question: STAR in 2 minutes" /></h3>
        <BiList
          ordered
          items={[
            { ru: "Situation (15 сек) — контекст: проект, команда, что было на кону.", en: "Situation (15 s) — context: project, team, what was at stake." },
            { ru: "Task (10 сек) — что требовалось именно от тебя.", en: "Task (10 s) — what was required from YOU." },
            { ru: "Action (60 сек) — что ТЫ сделал, по шагам, с техническими деталями и почему так.", en: "Action (60 s) — what YOU did, step by step, with technical details and why." },
            { ru: "Result (20 сек) — цифры, последствия для команды/бизнеса.", en: "Result (20 s) — numbers, the effect on the team/business." },
            { ru: "+ Lesson (10 сек) — что сделал бы иначе / что внедрил, чтобы не повторилось.", en: "+ Lesson (10 s) — what you'd do differently / what you put in place so it won't recur." },
          ]}
        />
        <p className="hint">
          <L
            ru="Подробности и банк вопросов — на странице «Behavioral и STAR», готовые шаблоны технических историй — «Проблемы и как я их решал», свои истории — «Мои истории»."
            en="Details and the question bank are on 'Behavioral & STAR', ready-made technical story templates are on 'Problems I solved', and your own stories go in 'My stories'."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="🤷 Если не знаешь ответ" en="🤷 If you don't know the answer" /></h3>
        <BiList items={DONT_KNOW} />
      </div>

      <div className="card">
        <h3><L ru="👥 Как вести себя с панелью из трёх человек" en="👥 How to handle a panel of three" /></h3>
        <BiList items={PANEL_TIPS} />
      </div>

      <div className="card">
        <h3><L ru="🎙️ «Расскажи о себе» — 90 секунд" en="🎙️ 'Tell me about yourself' — 90 seconds" /></h3>
        <BiList items={INTRO} ordered />
        <p className="hint">
          <L
            ru="Это первый вопрос почти всегда — и он задаёт тон. Подготовь его заранее и проговори вслух. Заканчивай фразой, которая приглашает к вопросам по твоей сильной стороне."
            en="This is almost always the first question — and it sets the tone. Prepare it and say it out loud beforehand. End with a sentence that invites questions about your strong side."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="💻 Live coding" en="💻 Live coding" /></h3>
        <BiList items={LIVE_CODING} ordered />
        <p className="hint">
          <L ru="Потренироваться: «Тренировка → Live coding» во вкладке RN." en="Practice: 'Practice → Live coding' in the RN tab." />
        </p>
      </div>

      <SectionTitle en="Flags">Флаги</SectionTitle>
      <div className="card">
        <h3>🟢 Green flags</h3>
        <BiList items={GREEN} />
      </div>
      <div className="redflag">
        <b>🔴 Red flags</b>
        <BiList items={RED} />
      </div>

      <div className="card">
        <h3><L ru="❓ Вопросы, которые стоит задать в конце" en="❓ Questions worth asking at the end" /></h3>
        <BiList items={ASK_THEM} />
        <p className="hint">
          <L ru="«Вопросов нет» в конце — упущенный шанс показать интерес и зрелость. Задай 1–2." en="'No questions' at the end is a missed chance to show interest and maturity. Ask 1–2." />
        </p>
      </div>

      <SectionTitle en="Preparation plan">План подготовки</SectionTitle>
      {PLAN.map((p) => (
        <div className="card" key={p.when.en}>
          <h3>{t(p.when)}</h3>
          <BiList items={p.items} />
        </div>
      ))}

      <Gotchas
        items={[
          {
            title: "«Какой у тебя самый большой недостаток?»",
            text: "Проверяют самоосознанность. Назови реальный, но не критичный для роли недостаток + что ты с ним уже делаешь («раньше брал слишком много сам — теперь раньше делегирую и делаю design review до кода»). «Я перфекционист» — шаблон, его не любят.",
            en: {
              title: "'What's your biggest weakness?'",
              text: "They check self-awareness. Name a real weakness that isn't critical for the role + what you already do about it ('I used to take too much on myself — now I delegate earlier and do a design review before coding'). 'I'm a perfectionist' is a cliché they dislike.",
            },
          },
          {
            title: "«Почему ты считаешь, что готов к senior?»",
            text: "Не «хочу расти», а доказательства: «уже веду фичи от оценки до релиза, ревьюю, менторю X человек, принял решение Y — вот результат». Senior — это констатация факта, а не мечта.",
            en: {
              title: "'Why do you think you're ready for senior?'",
              text: "Not 'I want to grow' but evidence: 'I already own features from estimate to release, review code, mentor X people, made decision Y — here's the result'. Senior is a statement of fact, not a dream.",
            },
          },
          {
            title: "«А что бы ты выбрал: Redux или Zustand / FlatList или FlashList?»",
            text: "Ловушка — назвать одно и замолчать. Правильно: критерии («размер команды, объём server state, нужен ли devtools/middleware»), выбор при этих условиях и цена выбора.",
            en: {
              title: "'Which would you pick: Redux or Zustand / FlatList or FlashList?'",
              text: "The trap is naming one and stopping. Correct: criteria ('team size, amount of server state, need for devtools/middleware'), the choice under those conditions and its cost.",
            },
          },
          {
            title: "Уточняющий вопрос «А почему не …?» после твоего ответа",
            text: "Это не значит, что ответ неверный — проверяют, рассматривал ли ты альтернативы. Спокойно: «Рассматривал, отказался, потому что…» или «Хороший вариант при условии X».",
            en: {
              title: "A follow-up 'Why not …?' after your answer",
              text: "It doesn't mean your answer was wrong — they check whether you considered alternatives. Stay calm: 'I considered it and rejected it because…' or 'A good option if X holds'.",
            },
          },
          {
            title: "«Расскажи про ошибку, которую ты допустил»",
            text: "Не отвечай «не припомню» и не рассказывай про чужую ошибку. Нужна реальная своя ошибка, твои действия по исправлению и что изменилось в процессе после неё (тест, чек-лист, мониторинг).",
            en: {
              title: "'Tell me about a mistake you made'",
              text: "Don't say 'I can't recall' and don't tell someone else's mistake. You need a real mistake of yours, your actions to fix it and what changed in the process afterwards (a test, a checklist, monitoring).",
            },
          },
        ]}
      />

      <div className="explain">
        <L
          ru={<>Одной строкой: <b>глубина + trade-offs + влияние</b>, истории по STAR со своими цифрами, честное «не знаю, но рассуждаю так» — и разговор, а не экзамен.</>}
          en={<>In one line: <b>depth + trade-offs + impact</b>, STAR stories with your own numbers, an honest "I don't know, but here's my reasoning" — and a conversation, not an exam.</>}
        />
      </div>
    </>
  );
}
