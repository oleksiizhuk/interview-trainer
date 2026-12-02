import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, L } from "../InterviewBlocks";

// Коммуникация и конфликты: оценки, «нет» и переговоры о скоупе,
// разногласия, фидбек (SBI), смежники, удалёнка, инциденты, эскалация.

type Bi = { ru: string; en: string };

const thStyle = { padding: "6px 10px", textAlign: "left" as const, fontSize: 13, color: "#667" };
const tdStyle = { padding: "6px 10px", borderTop: "1px solid #e3e5ee", verticalAlign: "top" as const };

const PARTNERS: { who: string; how: Bi }[] = [
  { who: "PM", how: { ru: "Говорю на языке impact и рисков; приношу варианты с оценками; рано сигналю об угрозе срокам; участвую в discovery, а не только получаю тикеты.", en: "I speak in terms of impact and risk; bring options with estimates; flag schedule risks early; join discovery instead of just receiving tickets." } },
  { who: "Design", how: { ru: "Подключаюсь на этапе макетов: платформенные паттерны iOS/Android, состояния loading/empty/error, a11y, стоимость анимаций; общий design system / токены.", en: "I join at the mockup stage: iOS/Android platform patterns, loading/empty/error states, a11y, the cost of animations; a shared design system / tokens." } },
  { who: "QA", how: { ru: "Даю контекст рисков фичи и тестовые сборки рано; договариваемся, что автоматизировать (e2e критичных путей), а что проверять руками; баг — не «вина QA», а сигнал процесса.", en: "I give QA the feature's risk context and early test builds; we agree what to automate (e2e on critical paths) and what to test manually; a bug isn't 'QA's fault', it's a process signal." } },
  { who: "Backend", how: { ru: "Contract-first: согласуем API-схему (OpenAPI / GraphQL schema) до разработки, работаю на моках; обратная совместимость — старые версии приложения живут месяцами.", en: "Contract-first: we agree the API schema (OpenAPI / GraphQL schema) before building, I work against mocks; backward compatibility — old app versions live for months." } },
];

const PHRASES: Bi[] = [
  { en: "My estimate is 5 to 8 days; the main uncertainty is…", ru: "Моя оценка 5–8 дней; основная неопределённость в…" },
  { en: "I'd like to do a one-day spike before committing to a date.", ru: "Хочу сделать спайк на день, прежде чем называть дату." },
  { en: "We can hit the date if we cut X, or keep X and ship a week later. Which matters more?", ru: "Успеем к дате, если уберём X, или оставим X и выпустим на неделю позже. Что важнее?" },
  { en: "Here's what I can commit to by Friday.", ru: "Вот что я могу гарантировать к пятнице." },
  { en: "I see it differently — can I walk you through my reasoning?", ru: "Я вижу это иначе — можно объясню ход мыслей?" },
  { en: "I disagree, but I'll commit to the decision and help make it work.", ru: "Я не согласен, но принимаю решение и помогу его реализовать." },
  { en: "Can I share some feedback on yesterday's demo?", ru: "Можно дам фидбек по вчерашнему демо?" },
  { en: "Heads-up: this is at risk because…, and here's my plan.", ru: "Предупреждаю: это под риском из-за…, и вот мой план." },
  { en: "Current status: mitigated. Next update in 30 minutes.", ru: "Текущий статус: последствия устранены. Следующий апдейт через 30 минут." },
  { en: "I need a decision on X by Wednesday to keep the timeline.", ru: "Мне нужно решение по X до среды, чтобы сохранить сроки." },
];

export default function Stakeholders() {
  return (
    <>
      <InterviewQuestion en="The PM asks for a big feature by a fixed date that you think is unrealistic. What do you do?">
        PM просит большую фичу к фиксированной дате, которая, по-твоему, нереальна. Что ты сделаешь?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "I don't just say 'no' and I don't silently agree. First I try to
            understand <b>why that date</b> matters — a marketing launch, a
            contract, a conference. Then I give an <b>estimate as a range</b>{" "}
            with the main uncertainties named, and if there are unknowns I
            propose a short <b>spike</b>. Instead of refusing I bring{" "}
            <b>options with trade-offs</b>: an MVP by the date with part of the
            scope behind a feature flag; the full scope a week later; or more
            people on a parallel track if the work splits. I'm explicit about
            what we <b>won't compromise</b> — crash-free rate, data integrity,
            security. The final call is the PM's, and I'll{" "}
            <b>disagree and commit</b> if needed. After that I keep re-estimating
            and flag risk <b>early</b>, not the day before release."
          </>
        }
      >
        «Я не говорю просто „нет“ и не соглашаюсь молча. Сначала выясняю,{" "}
        <b>почему именно эта дата</b> — маркетинговый запуск, контракт,
        конференция. Потом даю <b>оценку диапазоном</b> с названными
        неопределённостями, а если неизвестных много — предлагаю короткий{" "}
        <b>spike</b>. Вместо отказа приношу <b>варианты с trade-offs</b>: MVP
        к дате с частью скоупа за feature flag; полный скоуп на неделю позже;
        или параллельный трек, если работа делится. Явно проговариваю, чем{" "}
        <b>не жертвуем</b> — crash-free, целостность данных, безопасность.
        Финальное решение за PM, и если нужно — <b>disagree and commit</b>.
        Дальше регулярно переоцениваю и сигналю о рисках <b>рано</b>, а не
        за день до релиза.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="Оценки в условиях неопределённости" en="Estimating under uncertainty" /></h3>
        <ul>
          <li><L ru={<><b>Диапазон, а не точка</b>: «5–8 дней» честнее, чем «6». Ширина диапазона = степень неопределённости; можно дать 50%/90% уверенности.</>} en={<><b>A range, not a point</b>: '5–8 days' is more honest than '6'. The width of the range shows the uncertainty; you can give 50% / 90% confidence levels.</>} /></li>
          <li><L ru={<><b>Декомпозиция</b>: задачи по 0.5–2 дня; всё, что больше 3 дней, — сигнал, что не понимаешь задачу.</>} en={<><b>Break it down</b>: tasks of 0.5–2 days; anything over 3 days is a sign you don't understand the task yet.</>} /></li>
          <li><L ru={<><b>Spike</b> (timeboxed исследование на 1–2 дня) для неизвестных: новая библиотека, нативный модуль, интеграция со сторонним SDK.</>} en={<><b>A spike</b> (a timeboxed 1–2-day investigation) for unknowns: a new library, a native module, a third-party SDK integration.</>} /></li>
          <li><L ru={<><b>Буферы явно</b>: review, QA, ревью сторов (особенно iOS), регрессия на устройствах, — а не «спрятанный ×2».</>} en={<><b>Explicit buffers</b>: review, QA, app store review (especially iOS), device regression — not a 'hidden ×2'.</>} /></li>
          <li><L ru={<><b>Переоценка</b>: оценка — живой документ; узнал новое — сразу обновил и сообщил, что меняется и почему.</>} en={<><b>Re-estimation</b>: an estimate is a living document; when you learn something new, update it right away and say what changed and why.</>} /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Сказать «нет» = предложить варианты" en="Saying 'no' = offering options" /></h3>
        <p>
          <L
            ru={<>Классический треугольник: <b>scope / time / quality (+ люди)</b>. Если дата фиксирована, гибким должен быть скоуп. Формула: <i>«Да, если…»</i> вместо <i>«нет»</i>.</>}
            en={<>The classic triangle: <b>scope / time / quality (+ people)</b>. If the date is fixed, the scope has to flex. The formula: <i>"Yes, if…"</i> instead of <i>"no"</i>.</>}
          />
        </p>
        <ul>
          <li><L ru="Вариант A: MVP к дате — основной флоу, без редких кейсов, остальное за feature flag следующим релизом." en="Option A: an MVP by the date — the main flow without edge cases, the rest behind a feature flag in the next release." /></li>
          <li><L ru="Вариант B: полный скоуп, но дата +1–2 недели." en="Option B: the full scope, but the date moves by 1–2 weeks." /></li>
          <li><L ru="Вариант C: убрать другую задачу из спринта, чтобы освободить людей." en="Option C: drop another item from the sprint to free people up." /></li>
          <li><L ru="Не вариант: «сделаем всё к дате без тестов» — качество не должно быть скрытой переменной; если его режут, то осознанно и с записанным техдолгом." en="Not an option: 'everything by the date, no tests' — quality mustn't be a hidden variable; if it's cut, it's cut deliberately, with the debt written down." /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Дедлайн vs качество" en="Deadline vs quality" /></h3>
        <p>
          <L
            ru={<>Не всё качество одинаково. <b>Не торгуемся</b>: краши, потеря данных, безопасность, платежи, приватность. <b>Можно отложить</b>: полировку анимаций, редкие edge cases за флагом, рефакторинг (с тикетом техдолга и датой). Решение и риск проговариваются вслух и фиксируются — тогда это trade-off, а не халтура.</>}
            en={<>Not all quality is equal. <b>Non-negotiable</b>: crashes, data loss, security, payments, privacy. <b>Can be deferred</b>: animation polish, rare edge cases behind a flag, refactoring (with a debt ticket and a date). The decision and the risk are stated out loud and recorded — that makes it a trade-off, not a hack job.</>}
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="Разногласие с коллегой или лидом: disagree & commit" en="Disagreeing with a teammate or lead: disagree & commit" /></h3>
        <ol>
          <li><L ru="Сначала понять позицию другого — переформулировать её своими словами («правильно понимаю, что ты боишься…?»)." en="First understand the other position — restate it in your own words ('do I understand right that you're worried about…?')." /></li>
          <li><L ru="Спорить о критериях, а не о решениях: договориться, что важнее (скорость, поддерживаемость, перф), — тогда выбор часто очевиден." en="Argue about criteria, not solutions: agree on what matters most (speed, maintainability, perf) — then the choice is often obvious." /></li>
          <li><L ru="Данные > мнения: PoC, бенчмарк, опыт других команд." en="Data beats opinions: a PoC, a benchmark, other teams' experience." /></li>
          <li><L ru="Не сошлись — решает владелец решения (лид / архитектор / PM). Принимаешь и делаешь качественно, без саботажа и «я же говорил»." en="Still no agreement? The decision owner (lead / architect / PM) decides. You accept it and execute well — no sabotage, no 'I told you so'." /></li>
          <li><L ru="Исключение: этика, безопасность, нарушение закона — тут эскалация, а не commit." en="The exception: ethics, security, legal violations — those you escalate rather than commit to." /></li>
        </ol>
      </div>

      <div className="card">
        <h3><L ru="Фидбек: модель SBI" en="Feedback: the SBI model" /></h3>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <tbody>
            <tr>
              <td style={tdStyle}><b>S</b>ituation</td>
              <td style={tdStyle}><L ru="«На вчерашнем демо для заказчика…»" en="'At yesterday's client demo…'" /></td>
            </tr>
            <tr>
              <td style={tdStyle}><b>B</b>ehavior</td>
              <td style={tdStyle}><L ru="«…ты перебил PM дважды, когда он отвечал на вопрос о сроках…» — наблюдаемое поведение, не оценка личности." en="'…you interrupted the PM twice while he was answering the timeline question…' — observable behaviour, not a judgement of character." /></td>
            </tr>
            <tr>
              <td style={tdStyle}><b>I</b>mpact</td>
              <td style={tdStyle}><L ru="«…заказчик решил, что у нас нет единой позиции». Дальше — вопрос: «Как ты это видишь?»" en="'…and the client concluded we weren't aligned.' Then a question: 'How do you see it?'" /></td>
            </tr>
          </tbody>
        </table>
        <ul>
          <li><L ru="Давать: 1:1, вскоре после события, конкретно; хвалить публично, критиковать приватно." en="Giving: 1:1, soon after the event, specific; praise in public, criticise in private." /></li>
          <li><L ru="Получать: не оправдываться, поблагодарить, уточнить примеры, вернуться с тем, что изменил." en="Receiving: don't get defensive, say thanks, ask for examples, come back with what you changed." /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Работа со смежниками" en="Working with partner functions" /></h3>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <tbody>
            {PARTNERS.map((p) => (
              <tr key={p.who}>
                <td style={{ ...tdStyle, fontWeight: 600, whiteSpace: "nowrap" }}>{p.who}</td>
                <td style={tdStyle}><L ru={p.how.ru} en={p.how.en} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3><L ru="Распределённые и удалённые команды" en="Distributed and remote teams" /></h3>
        <ul>
          <li><L ru="Async-first: решения и контекст — письменно (RFC, ADR, описание PR), а не в устных созвонах, которые полкоманды пропустила." en="Async-first: decisions and context in writing (RFCs, ADRs, PR descriptions), not in calls half the team missed." /></li>
          <li><L ru="Overlap hours для синхронных вопросов; не блокировать коллегу в другом часовом поясе — оставлять полный контекст в сообщении." en="Overlap hours for synchronous questions; never block a colleague in another time zone — leave full context in the message." /></li>
          <li><L ru="Over-communicate статус: что сделал, что дальше, где блокер — особенно когда тебя не видно." en="Over-communicate status: what's done, what's next, where you're blocked — especially when no one can see you working." /></li>
          <li><L ru="Камера и неформальные созвоны для доверия; культурные различия в прямоте фидбека." en="Cameras and informal calls build trust; be aware of cultural differences in how direct feedback is." /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Коммуникация во время инцидента и postmortem" en="Communicating during an incident and the postmortem" /></h3>
        <ul>
          <li><L ru={<><b>Роли</b>: incident commander (координирует и коммуницирует) отдельно от тех, кто чинит.</>} en={<><b>Roles</b>: an incident commander (coordinates and communicates) separate from the people fixing it.</>} /></li>
          <li><L ru={<><b>Mitigate first</b>: остановить staged rollout, выключить фичу флагом, OTA-откат — root cause потом.</>} en={<><b>Mitigate first</b>: halt the staged rollout, kill the feature by flag, roll back via OTA — root cause later.</>} /></li>
          <li><L ru={<><b>Статус-апдейты по расписанию</b> (каждые 30 минут), даже если новостей нет: что знаем, что делаем, когда следующий апдейт. Саппорту — готовый текст для пользователей.</>} en={<><b>Scheduled status updates</b> (every 30 minutes) even with no news: what we know, what we're doing, when the next update is. Give support a ready-made message for users.</>} /></li>
          <li><L ru={<><b>Blameless postmortem</b>: timeline, impact, root cause (5 whys), что сработало / не сработало, action items с владельцами и сроками. Вопрос «какой процесс позволил ошибке дойти до прода?», а не «кто виноват?».</>} en={<><b>A blameless postmortem</b>: timeline, impact, root cause (5 whys), what worked / didn't, action items with owners and dates. The question is 'what process let this reach production?', not 'who's to blame?'.</>} /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Эскалация: когда и как" en="Escalation: when and how" /></h3>
        <p>
          <L
            ru={<><b>Когда</b>: блокер, который ты не можешь снять сам в разумный срок; риск для дедлайна / пользователей / безопасности; конфликт приоритетов между командами; повторяющаяся проблема после попытки решить напрямую.</>}
            en={<><b>When</b>: a blocker you can't remove yourself in reasonable time; a risk to the deadline / users / security; conflicting priorities between teams; a recurring problem after you've tried to resolve it directly.</>}
          />
        </p>
        <p>
          <L
            ru={<><b>Как</b>: сначала напрямую с человеком; затем эскалация с фактами, влиянием и <b>предложением</b>: «Проблема X, влияние Y, я попробовал Z, предлагаю A или B, нужно решение до среды». Эскалация — не жалоба, а запрос решения. Рано — лучше, чем поздно.</>}
            en={<><b>How</b>: first directly with the person; then escalate with facts, impact and <b>a proposal</b>: 'The problem is X, the impact is Y, I tried Z, I propose A or B, I need a decision by Wednesday.' Escalation isn't a complaint, it's a request for a decision. Early beats late.</>}
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="Банк фраз (EN) для разговоров со стейкхолдерами" en="Phrase bank for stakeholder conversations" /></h3>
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
            title: "«Сколько займёт?» → точная цифра сразу",
            text: "Точная оценка без анализа становится обещанием. Правильно: «предварительно 1–2 недели, точнее скажу завтра после spike» — и действительно вернуться завтра.",
            en: {
              title: "\"How long will it take?\" → an exact number on the spot",
              text: "An exact estimate without analysis becomes a promise. Better: 'roughly 1–2 weeks; I'll give you a firmer number tomorrow after a spike' — and actually come back tomorrow.",
            },
          },
          {
            title: "«Ты бы пошёл к менеджеру коллеги?»",
            text: "Эскалация через голову без прямого разговора — red flag. Сначала 1:1, потом — эскалация с фактами и предложением, причём человек знает, что ты эскалируешь.",
            en: {
              title: "\"Would you go to your colleague's manager?\"",
              text: "Escalating over someone's head without talking to them first is a red flag. 1:1 first, then escalate with facts and a proposal — and the person knows you're escalating.",
            },
          },
          {
            title: "«Лид выбрал не твой вариант. Что дальше?»",
            text: "Ждут disagree & commit: аргументировал → решение принято → делаешь качественно, фиксируешь риски, мониторишь. Без «саботажа тишиной».",
            en: {
              title: "\"Your lead picked a different option. What now?\"",
              text: "They want disagree and commit: you argued → a decision was made → you execute well, record the risks, monitor. No silent sabotage.",
            },
          },
          {
            title: "«Срок горит — работал ночами»",
            text: "Героизм не является решением; интервьюер слышит «не умеет сигнализировать риски». Правильно: заметил риск рано, предложил варианты, договорились о скоупе.",
            en: {
              title: "\"The deadline was burning, so I worked nights\"",
              text: "Heroics aren't a solution; the interviewer hears 'can't flag risks'. Better: I spotted the risk early, proposed options, and we agreed on scope.",
            },
          },
          {
            title: "Инцидент: «сначала найду root cause»",
            text: "Сначала остановить кровотечение (rollback / feature flag / пауза rollout), потом расследовать. И коммуникация параллельно, а не после.",
            en: {
              title: "Incident: \"first I'll find the root cause\"",
              text: "Stop the bleeding first (rollback / feature flag / pause the rollout), then investigate. And communicate in parallel, not afterwards.",
            },
          },
        ]}
      />

      <div className="redflag">
        <L
          ru={<><b>Говорят:</b> «PM постоянно меняет требования, с ним невозможно работать». <b>Почему red flag:</b> жалоба без действий, перекладывание ответственности. <b>Правильно:</b> «Требования менялись посреди спринта — я предложил фиксировать скоуп на спринт и вести список изменений; PM согласился, переделок стало заметно меньше».</>}
          en={<><b>They say:</b> "The PM keeps changing requirements, he's impossible to work with." <b>Why it's a red flag:</b> a complaint with no action, shifting responsibility. <b>Better:</b> "Requirements kept changing mid-sprint — I proposed freezing scope per sprint and keeping a change log; the PM agreed and rework dropped noticeably."</>}
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="оценки — диапазоном со spike и переоценкой; вместо «нет» — варианты с trade-offs; спор — данными, потом disagree & commit; фидбек — SBI; инцидент — mitigate, коммуникация, blameless postmortem; эскалация — рано и с предложением."
          en="estimate in ranges with spikes and re-estimation; instead of 'no', offer options with trade-offs; argue with data, then disagree and commit; feedback via SBI; incidents — mitigate, communicate, blameless postmortem; escalate early and with a proposal."
        />
      </div>
    </>
  );
}
