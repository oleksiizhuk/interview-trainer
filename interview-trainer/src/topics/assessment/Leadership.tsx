import { InterviewQuestion, ModelAnswer, SectionTitle, Gotchas, L } from "../InterviewBlocks";

// Senior как лидер без формальной власти: менторство, review-культура,
// делегирование, ownership, технические решения, техдолг, планка качества.

type Bi = { ru: string; en: string };

const thStyle = { padding: "6px 10px", textAlign: "left" as const, fontSize: 13, color: "#667" };
const tdStyle = { padding: "6px 10px", borderTop: "1px solid #e3e5ee", verticalAlign: "top" as const };

const LEVELS: { axis: Bi; middle: Bi; senior: Bi }[] = [
  {
    axis: { ru: "Scope", en: "Scope" },
    middle: { ru: "Фича / задача целиком", en: "A whole feature or task" },
    senior: { ru: "Область продукта или платформа (навигация, релизы, перф), кросс-командные задачи", en: "A product area or platform (navigation, releases, perf), cross-team work" },
  },
  {
    axis: { ru: "Autonomy", en: "Autonomy" },
    middle: { ru: "Нужна чёткая задача; спрашивает «как?»", en: "Needs a well-defined task; asks 'how?'" },
    senior: { ru: "Сам превращает размытую проблему в план; спрашивает «зачем?» и «что важнее?»", en: "Turns a vague problem into a plan; asks 'why?' and 'what matters most?'" },
  },
  {
    axis: { ru: "Impact", en: "Impact" },
    middle: { ru: "Свой код качественный и в срок", en: "Own code is high-quality and on time" },
    senior: { ru: "Метрики продукта и команды: crash-free, скорость доставки, время онбординга", en: "Product and team metrics: crash-free rate, delivery speed, onboarding time" },
  },
  {
    axis: { ru: "Influence", en: "Influence" },
    middle: { ru: "Внутри своей задачи", en: "Within own task" },
    senior: { ru: "Решения команды, стандарты, найм, рост других; влияет без формальной власти", en: "Team decisions, standards, hiring, growing others; influence without formal authority" },
  },
  {
    axis: { ru: "Risk", en: "Risk" },
    middle: { ru: "Видит риски в своём коде", en: "Sees risks in own code" },
    senior: { ru: "Предвидит системные риски (миграции, релизы, зависимости) и закладывает план Б", en: "Anticipates systemic risks (migrations, releases, dependencies) and plans a fallback" },
  },
];

const TRADEOFF: { crit: Bi; a: string; b: string; c: string }[] = [
  { crit: { ru: "Производительность списков", en: "List performance" }, a: "+++", b: "++", c: "+" },
  { crit: { ru: "Стоимость миграции", en: "Migration cost" }, a: "−−", b: "−", c: "0" },
  { crit: { ru: "Зрелость / поддержка", en: "Maturity / support" }, a: "++", b: "+++", c: "+++" },
  { crit: { ru: "Риск для релиза", en: "Release risk" }, a: "−", b: "0", c: "0" },
];

export default function Leadership() {
  return (
    <>
      <InterviewQuestion en="How do you lead as a senior engineer when you're not a manager? What makes you a senior rather than a middle?">
        Как ты проявляешь лидерство как senior, не будучи менеджером? Чем senior отличается от middle?
      </InterviewQuestion>

      <ModelAnswer
        en={
          <>
            "For me, a senior is a <b>leader without formal authority</b>. The
            difference from a middle isn't in knowing more APIs but in{" "}
            <b>scope, autonomy and impact</b>: I own an area end to end, turn
            vague problems into a plan, and measure success by team and
            product metrics, not just my own tickets. I lead through{" "}
            <b>influence</b>: I write an RFC with a trade-off table, back it
            with a PoC and data, and bring the skeptics along instead of
            pushing my opinion. I <b>raise the bar</b> with automation —
            lint, types, CI checks — so quality doesn't depend on my reviews.
            I'm a <b>multiplier</b>: I mentor, onboard and delegate tasks that
            help people grow, even when it'd be faster to do it myself. And I
            treat <b>tech debt</b> as a business conversation: I sell it in
            terms of speed, risk and money, not 'the code is ugly'."
          </>
        }
      >
        «Для меня senior — это <b>лидер без формальной власти</b>. Отличие от
        middle не в знании большего числа API, а в <b>scope, autonomy и
        impact</b>: я владею областью end-to-end, превращаю размытые проблемы
        в план и меряю успех метриками команды и продукта, а не своими
        тикетами. Веду через <b>влияние</b>: пишу RFC с trade-off таблицей,
        подкрепляю PoC и данными, вовлекаю скептиков, а не продавливаю мнение.{" "}
        <b>Поднимаю планку</b> автоматизацией — lint, типы, CI-проверки, —
        чтобы качество не зависело от моих review. Я <b>multiplier</b>:
        менторю, онбордю, делегирую задачи, на которых люди растут, даже если
        самому быстрее. А <b>техдолг</b> обсуждаю на языке бизнеса: скорость,
        риски, деньги — а не „код некрасивый“.»
      </ModelAnswer>

      <SectionTitle>Разбор</SectionTitle>

      <div className="card">
        <h3><L ru="Senior vs Middle: по каким осям оценивают" en="Senior vs Middle: the axes you're judged on" /></h3>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={thStyle}><L ru="Ось" en="Axis" /></th>
              <th style={thStyle}>Middle</th>
              <th style={thStyle}>Senior</th>
            </tr>
          </thead>
          <tbody>
            {LEVELS.map((r, i) => (
              <tr key={i}>
                <td style={tdStyle}><b><L ru={r.axis.ru} en={r.axis.en} /></b></td>
                <td style={tdStyle}><L ru={r.middle.ru} en={r.middle.en} /></td>
                <td style={tdStyle}><L ru={r.senior.ru} en={r.senior.en} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="hint">
          <L
            ru="На вопрос «почему ты senior?» отвечай примерами по этим осям, а не стажем: «я владел релизным процессом», «я провёл миграцию на New Architecture», «двое моих менти выросли до middle»."
            en="When asked 'why are you a senior?', answer with examples along these axes, not years of experience: 'I owned the release process', 'I led the New Architecture migration', 'two of my mentees grew to middle'."
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="Менторство и онбординг" en="Mentoring and onboarding" /></h3>
        <ul>
          <li><L ru={<><b>Онбординг-план</b> на 30/60/90 дней: настройка окружения за день (скрипт / README), первая задача — маленький баг в первую неделю, затем фича с растущим scope.</>} en={<><b>A 30/60/90-day onboarding plan</b>: environment set up in a day (script / README), a small bug fix in week one, then features of growing scope.</>} /></li>
          <li><L ru={<><b>Buddy</b> и регулярные 1:1 первые недели; документ «как у нас устроено»: архитектура, навигация, стейт, релизы.</>} en={<><b>A buddy</b> and regular 1:1s in the first weeks; a 'how things work here' doc: architecture, navigation, state, releases.</>} /></li>
          <li><L ru={<><b>Вопросы вместо ответов</b>: «как думаешь, почему тут ре-рендер?» — человек учится думать, а не копировать.</>} en={<><b>Questions instead of answers</b>: 'why do you think it re-renders here?' — people learn to think, not to copy.</>} /></li>
          <li><L ru={<><b>Pairing</b> на сложных задачах (нативный модуль, отладка краша) — передача неявного знания.</>} en={<><b>Pairing</b> on hard tasks (a native module, debugging a crash) — that's how tacit knowledge transfers.</>} /></li>
          <li><L ru={<><b>Метрика</b>: время до первого PR, до самостоятельной фичи; «через 3 месяца вёл фичу end-to-end».</>} en={<><b>A metric</b>: time to first PR, time to an independent feature; 'after 3 months they drove a feature end to end'.</>} /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Культура code review" en="Code review culture" /></h3>
        <ul>
          <li><L ru="Стиль и форматирование — автоматике (ESLint, Prettier, TS strict), человек смотрит логику, архитектуру, edge cases, тесты." en="Style and formatting go to automation (ESLint, Prettier, strict TS); humans review logic, architecture, edge cases, tests." /></li>
          <li><L ru={<>Префиксы комментариев: <b>blocking / nit / question / suggestion</b> — автор понимает, что обязательно, а что нет.</>} en={<>Comment prefixes: <b>blocking / nit / question / suggestion</b> — the author knows what's mandatory and what isn't.</>} /></li>
          <li><L ru="Маленькие PR (до ~300–400 строк), понятное описание, скриншоты/видео для UI на iOS и Android." en="Small PRs (under ~300–400 lines), a clear description, screenshots/videos of UI on both iOS and Android." /></li>
          <li><L ru="SLA на review (например, первый ответ в течение рабочего дня) — review не должен быть бутылочным горлышком." en="A review SLA (e.g., a first response within a working day) — review mustn't become the bottleneck." /></li>
          <li><L ru="Хвалить хорошие решения в review так же явно, как указывать на проблемы; критиковать код, не человека." en="Praise good decisions in reviews as explicitly as you point out problems; critique the code, not the person." /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Делегирование и ownership" en="Delegation and ownership" /></h3>
        <p>
          <L
            ru={<><b>Делегирование</b>: передаю не «задачу по шагам», а <b>проблему + контекст + критерий успеха</b>, договариваюсь о чекпоинтах. Делегирую задачи на зоне роста человека, а не только скучные. Отпускаю контроль над «как», оставляю за собой «что» и риски.</>}
            en={<><b>Delegation</b>: I hand over not a 'step-by-step task' but <b>a problem + context + success criteria</b>, and agree on checkpoints. I delegate work in the person's growth zone, not only the boring bits. I let go of the 'how' and keep ownership of the 'what' and the risks.</>}
          />
        </p>
        <p>
          <L
            ru={<><b>Ownership</b>: довожу до результата, а не до merge — релиз, метрики после релиза, документация. Вижу проблему вне своей зоны (флаки-тесты, медленный CI) — не жалуюсь, а беру или эскалирую с предложением.</>}
            en={<><b>Ownership</b>: I drive things to an outcome, not just to merge — the release, post-release metrics, docs. When I see a problem outside my area (flaky tests, a slow CI), I don't complain — I take it on or escalate it with a proposal.</>}
          />
        </p>
      </div>

      <div className="card">
        <h3><L ru="Как продвигать технические решения: RFC → PoC → ADR" en="Driving technical decisions: RFC → PoC → ADR" /></h3>
        <ol>
          <li><L ru={<><b>RFC</b> (1–2 страницы): проблема с данными, варианты (минимум 2–3, включая «ничего не делать»), trade-offs, план миграции, риски, rollback.</>} en={<><b>RFC</b> (1–2 pages): the problem with data, options (at least 2–3, including 'do nothing'), trade-offs, migration plan, risks, rollback.</>} /></li>
          <li><L ru={<><b>PoC</b> на одном экране / модуле: снимает спор «а вдруг не взлетит» реальными цифрами.</>} en={<><b>A PoC</b> on one screen or module: settles 'what if it doesn't work' with real numbers.</>} /></li>
          <li><L ru={<><b>Обсуждение</b>: заранее поговорить 1:1 со скептиками, учесть их возражения в документе.</>} en={<><b>Discussion</b>: talk 1:1 with skeptics beforehand and address their objections in the doc.</>} /></li>
          <li><L ru={<><b>ADR</b> (Architecture Decision Record): короткая запись «контекст → решение → последствия» в репо — через год понятно, почему так.</>} en={<><b>ADR</b> (Architecture Decision Record): a short 'context → decision → consequences' note in the repo — a year later everyone knows why.</>} /></li>
        </ol>
        <p className="hint"><L ru="Пример trade-off таблицы: выбор списка для ленты (A = FlashList, B = FlatList + оптимизации, C = ScrollView + пагинация)." en="Example trade-off table: picking a list for the feed (A = FlashList, B = FlatList + optimizations, C = ScrollView + pagination)." /></p>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={thStyle}><L ru="Критерий" en="Criterion" /></th>
              <th style={thStyle}>A</th>
              <th style={thStyle}>B</th>
              <th style={thStyle}>C</th>
            </tr>
          </thead>
          <tbody>
            {TRADEOFF.map((r, i) => (
              <tr key={i}>
                <td style={tdStyle}><L ru={r.crit.ru} en={r.crit.en} /></td>
                <td style={tdStyle}>{r.a}</td>
                <td style={tdStyle}>{r.b}</td>
                <td style={tdStyle}>{r.c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3><L ru="Техдолг: как продать бизнесу" en="Tech debt: how to sell it to the business" /></h3>
        <ul>
          <li><L ru={<>Переводи в <b>деньги и риски</b>: «каждая фича в модуле оплаты занимает +30% времени», «старая версия RN не пройдёт требование стора по target SDK через 4 месяца».</>} en={<>Translate it into <b>money and risk</b>: 'every feature in the payments module takes 30% longer', 'our old RN version won't meet the store's target SDK requirement in 4 months'.</>} /></li>
          <li><L ru={<><b>Привязывай к фичам</b>: рефакторинг навигации — как часть фичи deep links, а не отдельный «проект ради красоты».</>} en={<><b>Tie it to features</b>: refactor navigation as part of the deep-links feature, not as a separate 'beauty project'.</>} /></li>
          <li><L ru={<><b>Бюджет</b>: договорённость ~15–20% спринта на техдолг; реестр долга с оценкой impact/effort.</>} en={<><b>A budget</b>: agree on ~15–20% of each sprint for tech debt; keep a debt register scored by impact/effort.</>} /></li>
          <li><L ru={<><b>Boy scout rule</b>: оставляй код чище, чем нашёл, — небольшими шагами внутри задач.</>} en={<><b>The boy scout rule</b>: leave code cleaner than you found it — in small steps inside regular tasks.</>} /></li>
          <li><L ru={<><b>Показывай результат</b> после: «после рефакторинга время на фичу в модуле упало вдвое» — это кредит доверия на следующий раз.</>} en={<><b>Show the result</b> afterwards: 'after the refactor, feature time in that module halved' — that's credit for the next ask.</>} /></li>
        </ul>
      </div>

      <div className="card">
        <h3><L ru="Поднимать планку и делиться знаниями" en="Raising the bar and sharing knowledge" /></h3>
        <ul>
          <li><L ru="Стандарты кодом, а не wiki: ESLint-правила (exhaustive-deps, no-floating-promises), TS strict, Prettier, pre-commit hooks." en="Standards as code, not a wiki page: ESLint rules (exhaustive-deps, no-floating-promises), strict TS, Prettier, pre-commit hooks." /></li>
          <li><L ru="CI-гейты: typecheck, unit-тесты, e2e на критичных путях (Maestro/Detox), контроль размера бандла, проверка source maps при релизе." en="CI gates: typecheck, unit tests, e2e on critical paths (Maestro/Detox), bundle size checks, source map upload verification on release." /></li>
          <li><L ru="Шаблоны: PR template с чеклистом (iOS + Android проверены, a11y, аналитика), генераторы экранов/модулей." en="Templates: a PR template with a checklist (tested on iOS + Android, a11y, analytics), screen/module generators." /></li>
          <li><L ru="Knowledge sharing: tech talks / demo раз в 2 недели, ADR в репо, postmortem-ы открыты всей команде, ротация on-call и релизов — нет «единственного человека, который умеет релизить»." en="Knowledge sharing: tech talks/demos every two weeks, ADRs in the repo, postmortems open to the whole team, rotating on-call and release duty — no 'only one person knows how to release'." /></li>
        </ul>
      </div>

      <Gotchas
        items={[
          {
            title: "«Senior = 5+ лет опыта»",
            text: "Стаж — не аргумент. Отвечай через scope, autonomy, impact, influence и конкретные примеры, где ты влиял за пределами своих тикетов.",
            en: {
              title: "\"Senior = 5+ years of experience\"",
              text: "Years aren't an argument. Answer through scope, autonomy, impact and influence, with concrete examples of where you made a difference beyond your own tickets.",
            },
          },
          {
            title: "«Мне проще сделать самому»",
            text: "Звучит как bottleneck и отсутствие multiplier-мышления. Правильно: «краткосрочно — да, но я делегирую, чтобы команда росла и не зависела от меня; сам держу риски и ревью».",
            en: {
              title: "\"It's easier to just do it myself\"",
              text: "Sounds like a bottleneck and no multiplier mindset. Better: 'short term, yes — but I delegate so the team grows and doesn't depend on me; I keep the risks and the review'.",
            },
          },
          {
            title: "«Как убедить команду в своём решении?» → «я же senior»",
            text: "Авторитет должности не работает. Ожидают: данные, PoC, RFC с альтернативами, учёт возражений и готовность, что выберут не твой вариант.",
            en: {
              title: "\"How do you convince the team?\" → \"I'm the senior\"",
              text: "Positional authority doesn't work. They expect data, a PoC, an RFC with alternatives, addressing objections — and being ready for the team to choose another option.",
            },
          },
          {
            title: "«Давайте перепишем всё с нуля»",
            text: "Big-bang rewrite — классический red flag. Senior предлагает инкрементальную миграцию (strangler pattern), с метриками и возможностью отката.",
            en: {
              title: "\"Let's rewrite everything from scratch\"",
              text: "A big-bang rewrite is a classic red flag. A senior proposes an incremental migration (strangler pattern) with metrics and a way to roll back.",
            },
          },
        ]}
      />

      <div className="redflag">
        <L
          ru={<><b>Говорят:</b> «Техдолг надо чинить, потому что код ужасный». <b>Почему red flag:</b> бизнес слышит «хочу переписывать вместо фич». <b>Правильно:</b> «Из-за этого модуля каждая фича стоит на 30% дороже и мы получили 2 инцидента за квартал; предлагаю 2 спринта на инкрементальный рефакторинг вместе с фичей X».</>}
          en={<><b>They say:</b> "We need to fix tech debt because the code is terrible." <b>Why it's a red flag:</b> the business hears "I want to rewrite instead of shipping features". <b>Better:</b> "This module makes every feature 30% more expensive and caused 2 incidents last quarter; I propose 2 sprints of incremental refactoring alongside feature X."</>}
        />
      </div>

      <div className="explain">
        <b><L ru="Резюме одной строкой:" en="One-line summary:" /></b>{" "}
        <L
          ru="senior — лидер через влияние: владеет областью, растит людей, продвигает решения через RFC/PoC/данные, поднимает планку автоматикой и говорит о техдолге языком бизнеса."
          en="a senior leads through influence: owns an area, grows people, drives decisions with RFCs/PoCs/data, raises the bar through automation, and talks about tech debt in business terms."
        />
      </div>
    </>
  );
}
