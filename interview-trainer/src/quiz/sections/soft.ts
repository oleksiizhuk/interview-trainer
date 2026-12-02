// Вопросы квиза: секция Soft (soft skills для senior-ассессмента)
// Формат и правила — см. скилл .claude/skills/quiz-questions/SKILL.md
// В основном situational judgement: сценарий → 4 правдоподобных поведения.

import type { Question } from "../types";

export const SOFT_QUESTIONS: Question[] = [
  // ═══ STAR ═══
  {
    t: "Soft · STAR",
    q: "На какую часть STAR-ответа senior должен тратить больше всего времени?",
    o: [
      "Situation — подробно описать компанию, продукт, команду и всю предысторию",
      "Task — детально перечислить все требования и ограничения задачи",
      "Action — что лично ты сделал, какие варианты взвешивал и почему выбрал этот",
      "Result — перечислить все метрики проекта, даже не связанные с твоей работой",
    ],
    a: 2,
    e: "Action — ~60% ответа: именно там видно твоё инженерное мышление и вклад. Situation/Task — 1–2 предложения, Result — цифры до/после + lesson learned.",
    en: {
      t: "Soft · STAR",
      q: "Which part of a STAR answer should a senior spend the most time on?",
      o: [
        "Situation — describe the company, product, team and the full backstory in great detail",
        "Task — list every requirement and constraint of the task in detail",
        "Action — what you personally did, which options you weighed and why you chose this one",
        "Result — list every project metric, even ones unrelated to your work",
      ],
      e: "Action is ~60% of the answer: that's where your engineering thinking and contribution show. Situation/Task take 1–2 sentences; Result is before/after numbers plus a lesson learned.",
    },
  },
  {
    t: "Soft · STAR",
    q: "Ты рассказываешь историю и постоянно говоришь «мы сделали, мы решили». Интервьюер перебивает: «А что сделал лично ты?». Как правильно было строить ответ?",
    o: [
      "Говорить «я» о своих действиях, а команду упоминать как контекст",
      "Продолжать говорить «мы» — это показывает, что ты командный игрок",
      "Говорить «я» обо всём проекте целиком, чтобы выглядеть сильнее",
      "Сказать, что в agile-команде личный вклад выделять некорректно",
    ],
    a: 0,
    e: "Оценивают твой вклад: «я предложил, я замерил, я договорился с бэкендом». Присваивать чужое — тоже ошибка: на follow-up вскроется. Командность показывается через то, как ты работал с людьми.",
    en: {
      t: "Soft · STAR",
      q: "You're telling a story and keep saying 'we did, we decided'. The interviewer cuts in: 'What did YOU do?' How should you have framed the answer?",
      o: [
        "Say 'I' about your own actions and mention the team as context",
        "Keep saying 'we' — it shows you're a team player",
        "Say 'I' about the entire project so you look stronger",
        "Say that in an agile team singling out personal contribution is wrong",
      ],
      e: "They're evaluating your contribution: 'I proposed, I measured, I aligned with backend'. Claiming others' work is also a mistake — follow-ups expose it. Teamwork shows through how you worked with people.",
    },
  },
  {
    t: "Soft · STAR",
    q: "Ты не помнишь точных цифр результата своей перф-оптимизации. Как лучше поступить на интервью?",
    o: [
      "Назвать впечатляющую круглую цифру — всё равно никто не проверит",
      "Пропустить Result и сразу перейти к следующей истории",
      "Сказать, что метрики на проекте не собирались вообще",
      "Честно дать порядок: «примерно вдвое, по данным профайлера»",
    ],
    a: 3,
    e: "Выдуманная точность разваливается на follow-up «как мерили?» и подрывает доверие ко всему интервью. Честный порядок величины + источник данных — нормальный senior-ответ.",
    en: {
      t: "Soft · STAR",
      q: "You don't remember the exact numbers from your perf optimization. What's the best move in the interview?",
      o: [
        "Give an impressive round number — nobody is going to check it anyway",
        "Skip the Result and move straight to the next story",
        "Say that the project didn't collect any metrics at all",
        "Honestly give the magnitude: 'roughly halved, per the profiler'",
      ],
      e: "Invented precision breaks on the follow-up 'how did you measure?' and undermines trust in the whole interview. An honest order of magnitude plus the data source is a solid senior answer.",
    },
  },
  {
    t: "Soft · STAR",
    q: "«Расскажи о своей ошибке». Какой ответ сильнее всего для senior?",
    o: [
      "«Я перфекционист и слишком много работаю — это моя главная слабость»",
      "Реальная своя ошибка, прямое признание и что ты изменил в процессе",
      "История, где ошибся бэкенд, а ты героически всё исправил ночью",
      "«Серьёзных ошибок не припомню, я всегда тщательно всё проверяю»",
    ],
    a: 1,
    e: "Проверяют ownership и способность учиться. Сильный ответ: умеренная реальная ошибка, без оправданий, 60% — про изменения в процессе (чеклист, флаг, staged rollout), чтобы не повторилось.",
    en: {
      t: "Soft · STAR",
      q: "'Tell me about a mistake you made.' Which answer is strongest for a senior?",
      o: [
        "'I'm a perfectionist and I work far too much — that's my biggest weakness'",
        "A real mistake of yours, owned plainly, plus what you changed in the process",
        "A story where backend messed up and you heroically fixed it all overnight",
        "'I can't recall serious mistakes, I always check everything carefully'",
      ],
      e: "This tests ownership and the ability to learn. A strong answer: a real, moderate mistake, no excuses, 60% about process changes (a checklist, a flag, staged rollout) so it doesn't repeat.",
    },
  },

  // ═══ Conflicts ═══
  {
    t: "Soft · Conflicts",
    q: "Коллега в code review регулярно блокирует твои PR-ы из-за стилистических мелочей, релизы задерживаются. Что делаешь первым?",
    o: [
      "Мержишь в обход review, раз замечания всё равно несущественные и мелкие",
      "Жалуешься тимлиду, что коллега тормозит всю команду",
      "Говоришь с ним 1:1, выясняешь мотив и предлагаешь вынести стиль в линтер",
      "Молча исправляешь все замечания, чтобы не обострять отношения с коллегой",
    ],
    a: 2,
    e: "Senior сначала решает напрямую и ищет причину (часто — страх за качество), затем системное решение: стиль — в ESLint/Prettier, в review — логика, плюс SLA на review. Эскалация — только если не помогло.",
    en: {
      t: "Soft · Conflicts",
      q: "A colleague keeps blocking your PRs over style nits, and releases are slipping. What do you do first?",
      o: [
        "Merge around the review, since the comments are trivial anyway",
        "Complain to the team lead that this colleague is slowing everyone down",
        "Talk to him 1:1, learn his motive and propose moving style into the linter",
        "Silently fix every comment so as not to escalate the relationship",
      ],
      e: "A senior first resolves it directly and looks for the cause (often a fear for quality), then a systemic fix: style goes to ESLint/Prettier, reviews focus on logic, plus a review SLA. Escalate only if that fails.",
    },
  },
  {
    t: "Soft · Conflicts",
    q: "Ты аргументированно предлагал вариант A, но лид выбрал вариант B. Решение принято. Что дальше?",
    o: [
      "Реализуешь B качественно, фиксируешь риски и следишь за метриками",
      "Реализуешь B, но в ретро подчёркиваешь, что предупреждал об этом",
      "Тихо делаешь A, раз уверен, что он лучше для продукта",
      "Поднимаешь вопрос снова на каждом созвоне, пока лид не передумает",
    ],
    a: 0,
    e: "Disagree and commit: аргументировал → решение принято → выполняешь хорошо, без саботажа и «я же говорил». Риски записаны — если они сработают, это повод пересмотреть решение по данным.",
    en: {
      t: "Soft · Conflicts",
      q: "You argued for option A with evidence, but the lead chose B. The decision is made. What next?",
      o: [
        "Implement B well, record the risks and keep an eye on the metrics",
        "Implement B, but stress in the retro that you warned everyone about it",
        "Quietly build A instead, since you're sure it's better for the product",
        "Raise it again on every call until the lead changes their mind",
      ],
      e: "Disagree and commit: you argued → a decision was made → you execute well, with no sabotage and no 'I told you so'. The risks are recorded — if they materialise, that's a data-driven reason to revisit.",
    },
  },
  {
    t: "Soft · Conflicts",
    q: "Два разработчика спорят: Redux Toolkit или Zustand для нового модуля. Спор идёт третий день. Ты senior. Что делаешь?",
    o: [
      "Выбираешь сам, потому что у тебя больше опыта, и сразу закрываешь вопрос",
      "Предлагаешь сначала договориться о критериях, потом сравнить варианты по ним",
      "Предлагаешь использовать обе библиотеки в разных частях нового модуля",
      "Не вмешиваешься — пусть решат сами, это хорошая практика автономии команды",
    ],
    a: 1,
    e: "Спорить надо о критериях (размер бандла, бойлерплейт, devtools, опыт команды), а не о решениях — тогда выбор часто очевиден. Нужны данные — короткий PoC; решение фиксируется в ADR.",
    en: {
      t: "Soft · Conflicts",
      q: "Two developers have argued for three days: Redux Toolkit or Zustand for a new module. You're the senior. What do you do?",
      o: [
        "Pick one yourself since you're more experienced, and close the topic for good",
        "Get them to agree on criteria first, then compare the options against them",
        "Suggest using both libraries in different parts of the new module",
        "Stay out of it — let them decide, that's good practice for team autonomy",
      ],
      e: "Argue about criteria (bundle size, boilerplate, devtools, team experience), not solutions — then the choice is often obvious. If data is needed, a short PoC; record the decision in an ADR.",
    },
  },

  // ═══ Leadership ═══
  {
    t: "Soft · Leadership",
    q: "Ты хочешь перевести серверный стейт с самописного Redux-кэша на TanStack Query. Команда скептична. Какой путь самый senior?",
    o: [
      "Мигрировать всё за выходные, чтобы показать результат делом",
      "Попросить менеджера просто обязать всю команду перейти на новый подход",
      "Отложить идею — раз команда против, значит, это не нужно",
      "RFC с trade-offs, PoC на одном экране с цифрами, обсуждение возражений",
    ],
    a: 3,
    e: "Влияние без формальной власти: проблема с данными, альтернативы, PoC, учёт скептиков, инкрементальная миграция. Big-bang и «сверху» убивают доверие, а молчаливый отказ — не ownership.",
    en: {
      t: "Soft · Leadership",
      q: "You want to move server state from a hand-rolled Redux cache to TanStack Query. The team is skeptical. What's the most senior path?",
      o: [
        "Migrate everything over one weekend to prove the point by actually doing it",
        "Ask the manager to simply mandate the new approach for the whole team",
        "Drop the idea — if the team is against it, it probably isn't needed at all",
        "An RFC with trade-offs, a PoC on one screen with numbers, address objections",
      ],
      e: "Influence without authority: the problem backed by data, alternatives, a PoC, bringing skeptics along, incremental migration. Big-bang and top-down mandates kill trust, and silently giving up isn't ownership.",
    },
  },
  {
    t: "Soft · Leadership",
    q: "Срочная задача: ты сделаешь за 1 день, junior — за 3 с твоей помощью. Срок — неделя. Что выбирает senior?",
    o: [
      "Делегировать junior-у с контекстом, критерием успеха и чекпоинтами",
      "Сделать самому — быстрее, а junior пусть займётся чем-то попроще",
      "Отдать junior-у без пояснений — пусть учится разбираться сам",
      "Сделать самому, а junior-у потом показать готовый код на созвоне",
    ],
    a: 0,
    e: "Запас по сроку есть — значит, это возможность роста. Senior — multiplier: делегирует проблему + контекст + критерии, держит риски и review. «Проще самому» делает тебя bottleneck-ом.",
    en: {
      t: "Soft · Leadership",
      q: "An urgent task: you'd do it in 1 day, a junior in 3 with your help. The deadline is a week away. What does a senior choose?",
      o: [
        "Delegate to the junior with context, success criteria and checkpoints",
        "Do it yourself — it's faster, and the junior can take something simpler",
        "Hand it to the junior with no explanation — let them figure it out",
        "Do it yourself and show the junior the finished code on a call later",
      ],
      e: "There's slack in the deadline — so it's a growth opportunity. A senior is a multiplier: delegates the problem + context + criteria, keeps the risks and the review. 'Easier to do it myself' makes you a bottleneck.",
    },
  },
  {
    t: "Soft · Leadership",
    q: "Как лучше всего «продать» бизнесу рефакторинг легаси-модуля оплаты?",
    o: [
      "Объяснить, что код написан плохо и его стыдно показывать новичкам",
      "Сделать рефакторинг тайком, заложив его в оценки других задач",
      "Показать цену: фичи в модуле на 30% дольше, 2 инцидента за квартал",
      "Предложить переписать модуль с нуля на новом стеке за один квартал",
    ],
    a: 2,
    e: "Бизнес слышит деньги и риски, а не «некрасиво». Привязка к метрикам (скорость фич, инциденты), инкрементальный план и рефакторинг вместе с фичей. Скрытые работы и big-bang rewrite — red flags.",
    en: {
      t: "Soft · Leadership",
      q: "What's the best way to 'sell' a refactor of a legacy payments module to the business?",
      o: [
        "Explain that the code is badly written and embarrassing to show newcomers",
        "Do the refactor secretly by padding the estimates of other tasks",
        "Show the cost: features there take 30% longer, 2 incidents last quarter",
        "Propose rewriting the module from scratch on a new stack in one quarter",
      ],
      e: "The business hears money and risk, not 'ugly'. Tie it to metrics (feature speed, incidents), an incremental plan, refactoring alongside a feature. Hidden work and big-bang rewrites are red flags.",
    },
  },
  {
    t: "Soft · Leadership",
    q: "Что лучше всего отличает senior от middle в глазах интервьюера?",
    o: [
      "Знание большего числа библиотек, нативных API и SDK React Native",
      "Скорость: senior закрывает тикеты заметно быстрее",
      "Стаж — как правило, от пяти лет коммерческой разработки",
      "Scope, autonomy, impact и влияние за пределами своих задач",
    ],
    a: 3,
    e: "Senior владеет областью end-to-end, превращает размытые проблемы в план, меряет успех метриками продукта/команды и растит людей. На «почему ты senior?» отвечай примерами по этим осям, не стажем.",
    en: {
      t: "Soft · Leadership",
      q: "What best distinguishes a senior from a middle in an interviewer's eyes?",
      o: [
        "Knowing more React Native libraries and APIs",
        "Speed: a senior closes tickets noticeably faster",
        "Years in the industry — usually five or more commercially",
        "Scope, autonomy, impact and influence beyond own tasks",
      ],
      e: "A senior owns an area end to end, turns vague problems into a plan, measures success by product/team metrics and grows people. Answer 'why are you a senior?' with examples on these axes, not years.",
    },
  },

  // ═══ Estimates ═══
  {
    t: "Soft · Estimates",
    q: "PM на созвоне спрашивает: «Сколько займёт интеграция нового платёжного SDK?». Ты ни разу с ним не работал. Лучший ответ?",
    o: [
      "«Три дня» — назвать точную цифру, чтобы PM мог планировать",
      "«Предварительно 1–2 недели; после spike завтра скажу точнее»",
      "«Не знаю, пока не начну делать — оценивать сейчас бессмысленно»",
      "«Сколько нужно бизнесу? Под эту дату мы и подстроимся»",
    ],
    a: 1,
    e: "Неопределённость → диапазон + timeboxed spike + обещание уточнить (и сдержать его). Точная цифра без анализа станет обещанием; «не знаю» не помогает планированию; подстройка под дату — не оценка.",
    en: {
      t: "Soft · Estimates",
      q: "On a call the PM asks: 'How long will integrating the new payments SDK take?' You've never used it. Best answer?",
      o: [
        "'Three days' — give an exact number right away so the PM can plan",
        "'Roughly 1–2 weeks; after a spike tomorrow I'll narrow it down'",
        "'No idea until I start — estimating it right now is pointless'",
        "'How long does the business need? We'll just fit whatever date that is'",
      ],
      e: "Uncertainty → a range + a timeboxed spike + a promise to refine (and keep it). An exact number without analysis becomes a commitment; 'no idea' doesn't help planning; fitting the date isn't an estimate.",
    },
  },
  {
    t: "Soft · Estimates",
    q: "На середине задачи ты понимаешь, что оценка в 5 дней превратится в 9: API отдаёт данные не в том формате. Что делаешь?",
    o: [
      "Работаешь по вечерам и выходным, чтобы уложиться в исходные 5 дней",
      "Сообщаешь в конце, когда задача будет готова и цифра точна",
      "Сразу сообщаешь: новая оценка, причина и варианты (урезать скоуп?)",
      "Тихо упрощаешь реализацию и тесты, чтобы уложиться в исходный срок",
    ],
    a: 2,
    e: "Оценка — живой документ: узнал новое — сразу обновил и сказал, что изменилось, почему, и какие есть варианты. Героизм и тихое срезание качества скрывают риск от тех, кто принимает решения.",
    en: {
      t: "Soft · Estimates",
      q: "Halfway through, you realize a 5-day estimate will become 9: the API returns data in the wrong format. What do you do?",
      o: [
        "Work evenings to still hit the original 5 days",
        "Tell everyone at the end, when it's done and the number is exact",
        "Flag it now: the new estimate, the reason and options (cut scope?)",
        "Quietly simplify the implementation to fit the original timeline",
      ],
      e: "An estimate is a living document: when you learn something, update it immediately and say what changed, why, and what the options are. Heroics and silently cutting quality hide the risk from decision-makers.",
    },
  },
  {
    t: "Soft · Estimates",
    q: "PM требует большую фичу к фиксированной дате маркетингового запуска, по твоей оценке это нереально. Лучшая реакция?",
    o: [
      "Выяснить причину даты и предложить варианты: MVP к дате или полный скоуп позже",
      "Согласиться на дату, а ближе к ней честно сказать, что команда не успела",
      "Твёрдо отказать: оценка есть оценка, и сроки здесь диктует сама разработка",
      "Согласиться, но отключить тесты и code review, чтобы точно успеть к дате",
    ],
    a: 0,
    e: "«Да, если…» вместо «нет»: понять, почему дата важна, дать варианты с trade-offs (MVP + feature flag, сдвиг, перераспределение задач). Качество (краши, данные, безопасность) — не скрытая переменная.",
    en: {
      t: "Soft · Estimates",
      q: "The PM wants a big feature by a fixed marketing launch date; by your estimate it's unrealistic. Best response?",
      o: [
        "Find out why the date matters and offer options: an MVP by then, or full scope later",
        "Agree to the date, then closer to it honestly admit that the team didn't make it",
        "Refuse firmly: an estimate is an estimate, and engineering sets the dates here",
        "Agree, but switch off tests and code review so you definitely make the launch date",
      ],
      e: "'Yes, if…' instead of 'no': understand why the date matters, offer options with trade-offs (MVP + feature flag, a later date, reshuffling work). Quality (crashes, data, security) isn't a hidden variable.",
    },
  },

  // ═══ Feedback ═══
  {
    t: "Soft · Feedback",
    q: "Тебе нужно дать коллеге фидбек: на демо заказчику он дважды перебил PM. Какая формулировка соответствует модели SBI?",
    o: [
      "«Ты всегда перебиваешь людей на встречах, это очень непрофессионально»",
      "«Кажется, некоторым в команде не очень нравится твоя манера общения на созвонах»",
      "«Было бы хорошо, если бы ты в целом был повнимательнее к коллегам и заказчику»",
      "«На вчерашнем демо ты дважды перебил PM, и заказчик решил, что мы не согласованы»",
    ],
    a: 3,
    e: "SBI = Situation (вчерашнее демо) + Behavior (наблюдаемое: перебил дважды) + Impact (вывод заказчика). Без обобщений «всегда», без оценки личности и без анонимного «некоторым не нравится». Дальше — вопрос «как ты это видишь?».",
    en: {
      t: "Soft · Feedback",
      q: "You need to give a colleague feedback: at a client demo he interrupted the PM twice. Which phrasing follows the SBI model?",
      o: [
        "'You always interrupt people in meetings, and honestly it's really unprofessional'",
        "'It seems some people on the team don't really like the way you communicate on calls with them'",
        "'It would be good if you were generally a bit more considerate of colleagues and clients'",
        "'At yesterday's demo you interrupted the PM twice, and the client concluded we weren't aligned'",
      ],
      e: "SBI = Situation (yesterday's demo) + Behavior (observable: interrupted twice) + Impact (the client's conclusion). No 'always', no judging character, no anonymous 'some people don't like it'. Then ask: 'How do you see it?'",
    },
  },
  {
    t: "Soft · Feedback",
    q: "На ревью полугода лид говорит, что твои PR-ы слишком большие и их трудно ревьюить. Ты не согласен. Лучшая реакция?",
    o: [
      "Объяснить, что большие PR-ы — следствие сложности задач, а не твоя вина",
      "Поблагодарить, попросить конкретные примеры и договориться, что попробуешь",
      "Согласиться вслух, но продолжить работать как раньше, раз фичи доставляются",
      "Предложить лиду в ответ тоже поработать над своими слабыми местами",
    ],
    a: 1,
    e: "Coachability: не защищаться, уточнить примеры, попробовать (stacked PR-ы, feature flags) и вернуться с результатом. Несогласие можно обсудить позже — с данными, а не в момент получения фидбека.",
    en: {
      t: "Soft · Feedback",
      q: "In a half-year review your lead says your PRs are too big and hard to review. You disagree. Best reaction?",
      o: [
        "Explain that big PRs come from complex tasks, so it isn't your fault",
        "Thank them, ask for concrete examples, and agree to try a change",
        "Agree out loud but keep working as before, since features still ship",
        "Suggest the lead also work on their own weak spots in return",
      ],
      e: "Coachability: don't get defensive, ask for examples, try it (stacked PRs, feature flags) and come back with results. Disagreement can be discussed later — with data, not in the moment you receive feedback.",
    },
  },

  // ═══ Incidents ═══
  {
    t: "Soft · Incidents",
    q: "Через час после начала staged rollout crash-free упал с 99.7% до 98%. Ты владелец релиза. Что делаешь ПЕРВЫМ?",
    o: [
      "Ставишь rollout на паузу и выключаешь фичу флагом, затем ищешь причину",
      "Сначала находишь root cause в Sentry, чтобы не принимать поспешных решений",
      "Ждёшь до утра — возможно, это временный всплеск на части устройств",
      "Пишешь в общий чат, кто последним мержил изменения в эту часть кода",
    ],
    a: 0,
    e: "Mitigate first: остановить кровотечение (пауза rollout, feature flag, OTA-откат), коммуникация параллельно, root cause — потом. Поиск виноватого противоречит blameless-культуре.",
    en: {
      t: "Soft · Incidents",
      q: "An hour into a staged rollout, crash-free drops from 99.7% to 98%. You own the release. What do you do FIRST?",
      o: [
        "Pause the rollout and kill the feature by flag, then look for the cause",
        "Find the root cause in Sentry first, to avoid making hasty decisions",
        "Wait until morning — it may be a temporary spike on some devices",
        "Ask in the team chat who last merged changes into that part of the code",
      ],
      e: "Mitigate first: stop the bleeding (pause the rollout, feature flag, OTA rollback), communicate in parallel, root cause later. Hunting for a culprit contradicts blameless culture.",
    },
  },
  {
    t: "Soft · Incidents",
    q: "Инцидент устранён. На postmortem выясняется, что краш внёс junior, а review пропустил. Какой фокус у blameless postmortem?",
    o: [
      "Зафиксировать, кто именно внёс баг, чтобы junior сделал выводы на будущее",
      "Запретить junior-у мержить без двух апрувов от senior-разработчиков",
      "Какой процесс позволил ошибке дойти до прода и какие action items это закроют",
      "Не проводить postmortem — инцидент закрыт, обсуждение только демотивирует",
    ],
    a: 2,
    e: "Blameless: люди ошибаются всегда, вопрос — почему система не поймала ошибку (тесты, матрица устройств, алерты, staged rollout). Итог — action items с владельцами и сроками, а не наказание.",
    en: {
      t: "Soft · Incidents",
      q: "The incident is resolved. The postmortem reveals a junior introduced the crash and review missed it. What's the focus of a blameless postmortem?",
      o: [
        "Record who introduced the bug so the junior learns for next time",
        "Forbid the junior from merging without two approvals from seniors",
        "Which process let the error reach production and which action items fix it",
        "Skip the postmortem — the incident is closed and discussing it demotivates",
      ],
      e: "Blameless: people always make mistakes; the question is why the system didn't catch it (tests, device matrix, alerts, staged rollout). The outcome is action items with owners and dates, not punishment.",
    },
  },
  {
    t: "Soft · Incidents",
    q: "Идёт инцидент, ты чинишь. Саппорт и PM каждые 10 минут спрашивают в личке «ну что там?». Как правильно организовать коммуникацию?",
    o: [
      "Отключить уведомления, чтобы не отвлекаться, и написать всем после фикса",
      "Назначить коммуницирующего и давать статус-апдейты по расписанию в одном канале",
      "Отвечать каждому лично, чтобы никто не чувствовал себя проигнорированным",
      "Попросить всех не писать тебе, пока инцидент не будет полностью закрыт",
    ],
    a: 1,
    e: "Роль incident commander / коммуникатора отделена от чинящих; апдейты в одном канале каждые ~30 минут даже без новостей: что знаем, что делаем, когда следующий апдейт. Саппорту — готовый текст для пользователей.",
    en: {
      t: "Soft · Incidents",
      q: "There's an incident and you're fixing it. Support and the PM DM you every 10 minutes: 'any news?' How should communication be organized?",
      o: [
        "Mute notifications to stay focused and post an update after the fix",
        "Assign a communicator and post scheduled status updates in one channel",
        "Reply to each person individually so no one feels ignored",
        "Ask everyone to stop messaging until the incident is fully closed",
      ],
      e: "The incident commander / communicator role is separate from the fixers; updates go to one channel every ~30 minutes even with no news: what we know, what we're doing, when the next update is. Support gets a ready-made message for users.",
    },
  },

  // ═══ Escalation ═══
  {
    t: "Soft · Escalation",
    q: "Бэкенд-команда вторую неделю не отвечает на твой запрос по API, это блокирует релиз. Напрямую ты уже писал. Что дальше?",
    o: [
      "Ждать дальше — давить на другую команду некрасиво и портит отношения",
      "Сделать обходной путь на клиенте и молча захардкодить нужные данные",
      "Написать их менеджеру жалобу, что команда систематически игнорирует запросы мобильных",
      "Эскалировать с фактами, влиянием на релиз и вариантами, сообщив об этом им",
    ],
    a: 3,
    e: "Эскалация — не жалоба, а запрос решения: проблема, влияние, что уже пробовал, варианты, нужный срок. Прозрачно для другой команды. Молчаливые хаки на клиенте создают скрытый долг и риски.",
    en: {
      t: "Soft · Escalation",
      q: "The backend team hasn't answered your API request for two weeks and it's blocking a release. You've already asked them directly. What next?",
      o: [
        "Keep waiting — pushing another team is rude and only hurts the relationship",
        "Build a client-side workaround and quietly hardcode the needed data",
        "Send their manager a complaint that the team systematically ignores mobile's requests",
        "Escalate with facts, release impact and options, and tell them you're doing it",
      ],
      e: "Escalation isn't a complaint, it's a request for a decision: the problem, the impact, what you tried, options, the deadline. Be transparent with the other team. Silent client hacks create hidden debt and risk.",
    },
  },
];
