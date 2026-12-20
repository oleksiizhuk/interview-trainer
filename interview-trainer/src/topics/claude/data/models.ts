import type { Lecture } from "../types";

const lecture: Lecture = {
  domain: "models",
  emoji: "⚖️",
  idea: {
    ru: "Берите самую дешёвую пару «модель + `effort`» (сколько сил модель тратит на ответ), которая проходит **ваши** evals — тесты на ваших задачах. Цену считайте за решённую задачу, а повторяющееся начало prompt кешируйте.",
    en: "Choose the cheapest pair of model and `effort` (how much work goes into a reply) that passes **your** evals, the tests on your own tasks. Count the price per solved task, and cache the start of the prompt that repeats.",
  },
  map: {
    nodes: [
      { id: "app", x: 110, y: 250, icon: "server", name: { ru: "Приложение", en: "Your app" }, text: { ru: "Собирает запрос: модель, `effort`, tools, system и сообщения. Почти вся экономия начинается здесь.", en: "Builds the request: model, `effort`, tools, system and messages. Almost all savings start here." } },
      { id: "cache", x: 400, y: 70, icon: "clock", name: { ru: "Кеш", en: "Cache" }, text: { ru: "Хранит обработанное начало prompt. По умолчанию живёт 5 минут, и каждое чтение продлевает срок.", en: "Stores the processed start of the prompt. It lives 5 minutes by default, and every read renews it." } },
      { id: "opus", x: 690, y: 210, icon: "claude", name: { ru: "Opus 5.5", en: "Opus 5.5" }, text: { ru: "Для сложной работы: код, агенты, анализ. $4 за 1M входных tokens и $20 за 1M выходных.", en: "For complex work: code, agents, analysis. $4 per 1M input tokens and $20 per 1M output tokens." } },
      { id: "haiku", x: 690, y: 430, icon: "robot", name: { ru: "Haiku 5.5", en: "Haiku 5.5" }, text: { ru: "Самая быстрая и дешёвая: метки, извлечение данных, большой поток. От $0,10 за 1M входных tokens.", en: "The fastest and cheapest: labels, data extraction, high volume. From $0.10 per 1M input tokens." } },
      { id: "evals", x: 910, y: 340, icon: "checks", name: { ru: "Evals", en: "Evals" }, text: { ru: "Набор ваших задач с ожидаемыми ответами. Он решает, какая модель подходит, а не публичный рейтинг (benchmark).", en: "A set of your own tasks with expected answers. It decides which model fits, not a public ranking (benchmark)." } },
      { id: "bill", x: 910, y: 90, icon: "mail", name: { ru: "Счёт", en: "Bill" }, text: { ru: "Складывается из четырёх частей: обычный вход, запись в кеш, чтение из кеша и выход.", en: "Made of four parts: regular input, cache writes, cache reads and output." } },
    ],
    roads: [
      { from: "app", to: "cache" },
      { from: "cache", to: "opus" },
      { from: "app", to: "opus" },
      { from: "app", to: "haiku" },
      { from: "haiku", to: "evals" },
      { from: "opus", to: "evals" },
      { from: "evals", to: "app" },
      { from: "opus", to: "bill" },
    ],
    scenes: [
      {
        id: "choose",
        name: { ru: "Выбор модели", en: "Choosing a model" },
        steps: [
          { from: "app", to: "haiku", cargo: { ru: "метки для заявок", en: "ticket labels" }, text: { ru: "Простая массовая задача. Начинаем с самой дешёвой модели.", en: "A simple high-volume task. Start with the cheapest model." } },
          { from: "haiku", to: "evals", cargo: { ru: "ответы", en: "answers" }, text: { ru: "Ответы проверяются на вашем наборе задач.", en: "The answers are checked on your own task set." } },
          { from: "evals", to: "app", cargo: { ru: "97%: хватает", en: "97%: enough" }, text: { ru: "Порог 95% пройден (числа условные). Более дорогая модель здесь не нужна.", en: "The 95% threshold is met (numbers are made up). A more expensive model is not needed here." } },
          { from: "app", to: "haiku", cargo: { ru: "анализ договоров", en: "contract analysis" }, text: { ru: "Другая задача, сложнее. Её проверяем отдельно.", en: "A different, harder task. It gets its own test." } },
          { from: "haiku", to: "evals", cargo: { ru: "ответы", en: "answers" }, text: { ru: "Для договоров свой набор задач с ожидаемыми ответами.", en: "Contracts have their own set of tasks with expected answers." } },
          { from: "evals", to: "app", cargo: { ru: "70%: мало", en: "70%: too low" }, text: { ru: "Порог не пройден, значит, дешёвая модель тут не подходит.", en: "Below the threshold, so the cheap model does not fit here." } },
          { from: "app", to: "opus", cargo: { ru: "анализ договоров", en: "contract analysis" }, text: { ru: "Эту задачу отдаём Opus, а метки остаются на Haiku.", en: "This task goes to Opus, while the labels stay on Haiku." } },
        ],
      },
      {
        id: "hit",
        name: { ru: "Кеш экономит", en: "The cache saves" },
        steps: [
          { from: "app", to: "cache", cargo: { ru: "policy + вопрос", en: "policy + query" }, text: { ru: "В начале 20 000 tokens policy — правил, которые не меняются. В конце вопрос. Между ними **точка кеша**: `cache_control` на блоке policy.", en: "20,000 tokens of policy, rules that do not change, come first. The question is last. Between them is a **cache breakpoint**: `cache_control` on the policy block." } },
          { from: "cache", to: "opus", cargo: { ru: "запись × 1,25", en: "write × 1.25" }, text: { ru: "Первый запрос записывает policy в кеш. Это дороже обычного входа.", en: "The first request writes the policy to the cache. This costs more than regular input." } },
          { from: "opus", to: "bill", cargo: { ru: "$0,10", en: "$0.10" }, text: { ru: "Policy обошлась в $0,10 вместо $0,08 без кеша.", en: "The policy costs $0.10 instead of $0.08 without a cache." } },
          { from: "app", to: "cache", cargo: { ru: "другой вопрос", en: "a new question" }, text: { ru: "Через минуту приходит новый вопрос, а начало запроса то же самое.", en: "A minute later a new question arrives, and the start of the request is the same." } },
          { from: "cache", to: "opus", cargo: { ru: "чтение × 0,05", en: "read × 0.05" }, text: { ru: "Начало совпало, и policy берётся из кеша.", en: "The start matches, so the policy is read from the cache." } },
          { from: "opus", to: "bill", cargo: { ru: "$0,004", en: "$0.004" }, text: { ru: "Та же policy теперь стоит $0,004. Запись окупилась уже после одного чтения.", en: "The same policy now costs $0.004. The write has paid off after a single read." } },
        ],
      },
      {
        id: "miss",
        name: { ru: "Кеш не работает", en: "The cache misses" },
        steps: [
          { from: "app", to: "cache", cargo: { ru: "время + policy", en: "time + policy" }, text: { ru: "Первая строка system — текущее время. В каждом запросе она новая.", en: "The first line of system is the current time. It is new in every request." } },
          { from: "cache", to: "opus", cargo: { ru: "нет совпадения", en: "no match" }, text: { ru: "Кеш сравнивает prompt **с самого начала**. Первая строка другая, и вся policy идёт мимо.", en: "The cache compares the prompt **from the very start**. The first line differs, so the whole policy misses." } },
          { from: "opus", to: "bill", cargo: { ru: "снова $0,10", en: "$0.10 again" }, text: { ru: "Каждый запрос платит за запись и ничего не читает. `cache_read_input_tokens` равен 0.", en: "Every request pays for a write and reads nothing. `cache_read_input_tokens` is 0." } },
          { from: "app", to: "cache", cargo: { ru: "policy + время", en: "policy + time" }, text: { ru: "Время перенесли в последнее сообщение, после точки кеша.", en: "The time moves to the last message, after the cache breakpoint." } },
          { from: "cache", to: "opus", cargo: { ru: "чтение × 0,05", en: "read × 0.05" }, text: { ru: "Начало снова одинаковое, и со второго запроса кеш срабатывает.", en: "The start is stable again, and from the second request on the cache hits." } },
          { from: "opus", to: "bill", cargo: { ru: "$0,004", en: "$0.004" }, text: { ru: "Проверяйте это по `usage` в ответе, а не по наличию `cache_control` в коде.", en: "Verify it in the response `usage`, not by the presence of `cache_control` in the code." } },
        ],
      },
      {
        id: "migrate",
        name: { ru: "Миграция", en: "Migration" },
        steps: [
          { from: "app", to: "opus", cargo: { ru: "temperature: 0", en: "temperature: 0" }, text: { ru: "В старом коде поменяли только имя модели на `claude-opus-5-5`.", en: "In the old code, only the model name was changed to `claude-opus-5-5`." } },
          { from: "opus", to: "app", cargo: { ru: "ошибка 400", en: "400 error" }, text: { ru: "Новая модель не принимает старый параметр. Это описано в migration guide.", en: "The new model rejects the old parameter. The migration guide covers this." } },
          { from: "app", to: "opus", cargo: { ru: "effort: medium", en: "effort: medium" }, text: { ru: "Старые параметры убрали, `effort` задали явно.", en: "The old parameters are gone, and `effort` is set explicitly." } },
          { from: "opus", to: "evals", cargo: { ru: "ответы", en: "answers" }, text: { ru: "Новая модель решает весь набор evals с теми же prompts.", en: "The whole eval set runs on the new model with the same prompts." } },
          { from: "evals", to: "app", cargo: { ru: "оценка и цена", en: "score and cost" }, text: { ru: "Сравниваем со старой моделью качество, задержку и цену за решённую задачу.", en: "Compare quality, latency and cost per solved task with the old model." } },
          { from: "app", to: "opus", cargo: { ru: "10% трафика", en: "10% of traffic" }, text: { ru: "Переводим сначала часть трафика, чтобы можно было быстро вернуться.", en: "Move part of the traffic first, so that you can roll back quickly." } },
        ],
      },
    ],
  },
  sections: [
    {
      title: { ru: "Модель и effort", en: "Model and effort" },
      points: [
        { ru: "Много простых запросов, и ответ нужен быстро — начните с Haiku. Модель мощнее берите, только если evals не проходят. Задача сложная — начните с Opus, затем удешевляйте.", en: "Many simple requests that need fast answers: start with Haiku and move to a stronger model only if evals fail. A complex task: start with Opus, then make it cheaper." },
        { ru: "`effort` — сколько работы модель вкладывает в ответ: размышления, текст и вызовы tools. Уровни: `low`, `medium`, `high`, `xhigh`, `max`.", en: "`effort` is how much work the model puts into a reply: thinking, text and tool calls. Levels: `low`, `medium`, `high`, `xhigh`, `max`." },
        { ru: "Качество отличное, но дорого и медленно — сначала снизьте `effort` и проверьте evals. Часто это лучше, чем менять модель.", en: "Quality is great but it is slow and expensive: lower `effort` first and re-run the evals. It often works better than switching models." },
      ],
    },
    {
      title: { ru: "Как устроен кеш", en: "How the cache works" },
      points: [
        { ru: "Совпасть должно всё начало prompt до точки кеша. Порядок такой: **tools → system → messages**.", en: "The whole start of the prompt up to the breakpoint must match. The order is **tools → system → messages**." },
        { ru: "Изменили tool — сбросился весь кеш. Изменили system — сбросились system и messages.", en: "Change a tool and the whole cache resets. Change system and both system and messages reset." },
        { ru: "Сначала то, что не меняется, потом то, что меняется редко, в конце — новое. Точек кеша может быть до четырёх.", en: "Put what never changes first, then what changes rarely, and new content last. You can set up to four breakpoints." },
        { ru: "Слишком короткое начало не кешируется, и ошибки не будет. Минимум для Opus 5.5 — 512 tokens, для других моделей — до 4096.", en: "A start that is too short is not cached, and there is no error. The minimum is 512 tokens for Opus 5.5 and up to 4,096 for other models." },
      ],
    },
    {
      title: { ru: "Когда кеш выгоден", en: "When caching pays off" },
      points: [
        { ru: "На 5 минут: запись × 1,25 от цены входа, окупается после одного чтения. На 1 час: запись × 2, окупается после двух.", en: "5 minutes: a write costs 1.25× the input price and pays off after one read. 1 hour: a write costs 2× and pays off after two." },
        { ru: "Чтение у Opus 5.5 стоит × 0,05, у большинства моделей — × 0,1.", en: "A read costs 0.05× on Opus 5.5 and 0.1× on most models." },
        { ru: "Запросы чаще, чем раз в 5 минут, — хватит обычного кеша. Паузы от 5 минут до часа — берите `ttl: \"1h\"`.", en: "Requests more often than every 5 minutes: the default is enough. Gaps between 5 minutes and an hour: use `ttl: \"1h\"`." },
        { ru: "Отчёт раз в сутки: запись никто не прочитает, и кеш только добавит расходов. Если ждать ответа не нужно, дешевле Batch API: скидка 50%.", en: "A daily report: nobody reads the write, so caching only adds cost. If the answer can wait, the Batch API is cheaper: 50% off." },
      ],
    },
    {
      title: { ru: "Цена и миграция", en: "Cost and migration" },
      points: [
        { ru: "**Цена за задачу** = все расходы, включая неудачные попытки, разделить на число решённых задач.", en: "**Cost per task** = all spending, failed attempts included, divided by the number of solved tasks." },
        { ru: "Порядок миграции: migration guide → правка параметров и prompts → подбор `effort` → evals → часть трафика → весь трафик.", en: "Migration order: migration guide → fix parameters and prompts → tune `effort` → evals → part of the traffic → all of it." },
        { ru: "Одинаковый запрос может дать разные ответы, и даже `temperature: 0` на старых моделях этого не исключала. Сравнивайте модели по доле успехов, а не по одному запуску.", en: "The same request can give different answers; even `temperature: 0` on older models never ruled that out. Compare models by pass rate, not by a single run." },
      ],
    },
  ],
  examples: [
    {
      title: { ru: "Кеш: постоянное в начале, новое в конце", en: "Caching: stable first, new content last" },
      bad: {
        ru: `system: [{
  type: "text",
  text: \`Сейчас \${new Date().toISOString()}\\n\${RULES}\\n\${dailyPolicy}\`,
  cache_control: { type: "ephemeral" }, // каждый раз новая запись, чтений нет
}]`,
        en: `system: [{
  type: "text",
  text: \`Now: \${new Date().toISOString()}\\n\${RULES}\\n\${dailyPolicy}\`,
  cache_control: { type: "ephemeral" }, // a new write every time, never a read
}]`,
      },
      code: {
        ru: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function ask(RULES: string, dailyPolicy: string, question: string) {
  const response = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    system: [
      // не меняется месяцами
      { type: "text", text: RULES, cache_control: { type: "ephemeral" } },
      // меняется раз в день: RULES при этом остаются в кеше
      { type: "text", text: dailyPolicy, cache_control: { type: "ephemeral" } },
    ],
    // меняется в каждом запросе, поэтому стоит после обеих точек
    messages: [{ role: "user", content: \`Сейчас \${new Date().toISOString()}\\n\\n\${question}\` }],
  });

  const { cache_creation_input_tokens, cache_read_input_tokens, input_tokens } = response.usage;
  console.log({ cache_creation_input_tokens, cache_read_input_tokens, input_tokens });
  return response;
}`,
        en: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function ask(RULES: string, dailyPolicy: string, question: string) {
  const response = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    system: [
      // does not change for months
      { type: "text", text: RULES, cache_control: { type: "ephemeral" } },
      // changes once a day, while RULES stay cached
      { type: "text", text: dailyPolicy, cache_control: { type: "ephemeral" } },
    ],
    // changes in every request, so it comes after both breakpoints
    messages: [{ role: "user", content: \`Now: \${new Date().toISOString()}\\n\\n\${question}\` }],
  });

  const { cache_creation_input_tokens, cache_read_input_tokens, input_tokens } = response.usage;
  console.log({ cache_creation_input_tokens, cache_read_input_tokens, input_tokens });
  return response;
}`,
      },
      note: { ru: "Отправьте два запроса подряд: во втором `cache_read_input_tokens` должен быть больше нуля. Если там 0, ищите, что меняется в начале prompt.", en: "Send two requests in a row: the second should have `cache_read_input_tokens` above zero. If it is 0, look for what changes at the start of the prompt." },
    },
    {
      title: { ru: "Цена за решённую задачу", en: "Cost per solved task" },
      bad: {
        ru: `// сравнили только цену одного запроса
const cheaper = priceA < priceB ? "A" : "B";`,
        en: `// compares only the price of one request
const cheaper = priceA < priceB ? "A" : "B";`,
      },
      code: {
        ru: `import type Anthropic from "@anthropic-ai/sdk";

// Opus 5.5, $ за 1M tokens (декабрь 2026; проверьте страницу Pricing)
const PRICE = { input: 4, cacheWrite5m: 5, cacheRead: 0.2, output: 20 };

export function requestCost(usage: Anthropic.Usage): number {
  return (
    usage.input_tokens * PRICE.input +
    (usage.cache_creation_input_tokens ?? 0) * PRICE.cacheWrite5m +
    (usage.cache_read_input_tokens ?? 0) * PRICE.cacheRead +
    usage.output_tokens * PRICE.output
  ) / 1_000_000;
}

// attempts — все попытки, включая неудачные
export function costPerSolved(attempts: { cost: number; solved: boolean }[]): number {
  const total = attempts.reduce((sum, attempt) => sum + attempt.cost, 0);
  const solved = attempts.filter((attempt) => attempt.solved).length;
  return solved === 0 ? Infinity : total / solved;
}

// Условно. A: $0.01 за попытку, нужно 3 попытки → $0.03 за задачу
//          B: $0.02 за попытку, хватает одной   → $0.02 за задачу, и это дешевле`,
        en: `import type Anthropic from "@anthropic-ai/sdk";

// Opus 5.5, $ per 1M tokens (December 2026; check the Pricing page)
const PRICE = { input: 4, cacheWrite5m: 5, cacheRead: 0.2, output: 20 };

export function requestCost(usage: Anthropic.Usage): number {
  return (
    usage.input_tokens * PRICE.input +
    (usage.cache_creation_input_tokens ?? 0) * PRICE.cacheWrite5m +
    (usage.cache_read_input_tokens ?? 0) * PRICE.cacheRead +
    usage.output_tokens * PRICE.output
  ) / 1_000_000;
}

// attempts: every attempt, failed ones included
export function costPerSolved(attempts: { cost: number; solved: boolean }[]): number {
  const total = attempts.reduce((sum, attempt) => sum + attempt.cost, 0);
  const solved = attempts.filter((attempt) => attempt.solved).length;
  return solved === 0 ? Infinity : total / solved;
}

// Made up. A: $0.01 per attempt, 3 attempts needed → $0.03 per task
//          B: $0.02 per attempt, one is enough     → $0.02 per task, which is cheaper`,
      },
      note: { ru: "`input_tokens` — только та часть входа, что идёт после последней точки кеша. Tokens из кеша лежат в отдельных полях.", en: "`input_tokens` covers only the input after the last cache breakpoint. Cached tokens are reported in separate fields." },
    },
    {
      title: { ru: "Подбор effort на своих evals", en: "Tuning effort on your own evals" },
      code: {
        ru: `const LEVELS = ["low", "medium", "high"] as const;
type Effort = (typeof LEVELS)[number];
type Score = { passRate: number; costPerSolved: number };

// runEval прогоняет ваш eval set и передаёт effort в output_config: { effort }
type RunEval = (effort: Effort) => Promise<Score>;

export async function pickEffort(runEval: RunEval, threshold: number) {
  const results: (Score & { effort: Effort })[] = [];
  for (const effort of LEVELS) results.push({ effort, ...(await runEval(effort)) });
  console.table(results);

  // из тех, кто прошёл порог, берём самый дешёвый
  return results
    .filter((result) => result.passRate >= threshold)
    .sort((a, b) => a.costPerSolved - b.costPerSolved)[0]?.effort;
}`,
        en: `const LEVELS = ["low", "medium", "high"] as const;
type Effort = (typeof LEVELS)[number];
type Score = { passRate: number; costPerSolved: number };

// runEval runs your eval set and passes effort in output_config: { effort }
type RunEval = (effort: Effort) => Promise<Score>;

export async function pickEffort(runEval: RunEval, threshold: number) {
  const results: (Score & { effort: Effort })[] = [];
  for (const effort of LEVELS) results.push({ effort, ...(await runEval(effort)) });
  console.table(results);

  // of those that met the threshold, take the cheapest
  return results
    .filter((result) => result.passRate >= threshold)
    .sort((a, b) => a.costPerSolved - b.costPerSolved)[0]?.effort;
}`,
      },
      note: { ru: "Вернулся `undefined` — порог не прошёл ни один уровень: пробуйте `xhigh`, другую модель или меняйте prompt.", en: "`undefined` means no level met the threshold: try `xhigh`, another model, or a better prompt." },
    },
    {
      title: { ru: "Миграция на Opus 5.5: что убрать", en: "Moving to Opus 5.5: what to remove" },
      bad: {
        ru: `await client.messages.create({
  model: "claude-opus-5-5",
  max_tokens: 1000,                                   // размышления тоже входят в лимит
  temperature: 0,                                     // 400
  thinking: { type: "enabled", budget_tokens: 8000 }, // 400
  tool_choice: { type: "any" },                       // 400
  tools,
  messages,
});`,
        en: `await client.messages.create({
  model: "claude-opus-5-5",
  max_tokens: 1000,                                   // thinking counts toward this limit too
  temperature: 0,                                     // 400
  thinking: { type: "enabled", budget_tokens: 8000 }, // 400
  tool_choice: { type: "any" },                       // 400
  tools,
  messages,
});`,
      },
      code: {
        ru: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export function send(tools: Anthropic.Tool[], messages: Anthropic.MessageParam[]) {
  return client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    output_config: { effort: "medium" }, // задаём явно: default у моделей разный
    system: "Если нужны данные о заказе, вызови get_order.", // вместо tool_choice: any
    tools,
    messages,
  });
}`,
        en: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export function send(tools: Anthropic.Tool[], messages: Anthropic.MessageParam[]) {
  return client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    output_config: { effort: "medium" }, // set it explicitly: defaults differ by model
    system: "If you need order data, call get_order.", // instead of tool_choice: any
    tools,
    messages,
  });
}`,
      },
      note: { ru: "У Opus 5 `effort` по умолчанию `high`, у Opus 5.5 — `medium`. Не задали явно — поведение поменяется без всякой ошибки.", en: "Opus 5 defaults to `high` effort and Opus 5.5 to `medium`. If you do not set it, behavior changes without any error." },
    },
  ],
  traps: [
    { wrong: { ru: "Уменьшить `max_tokens`, чтобы ответы стали дешевле.", en: "Cut `max_tokens` to make replies cheaper." }, right: { ru: "Ответ оборвётся посередине, и запрос придётся повторить. Снижайте `effort`.", en: "The reply is cut off mid-way and you pay for a retry. Lower `effort` instead." } },
    { wrong: { ru: "Поставить `cache_control` на последний блок с вопросом пользователя.", en: "Put `cache_control` on the last block, with the user's question." }, right: { ru: "Если каждый запрос новый, совпадений не будет. Точка нужна на последнем **неизменном** блоке.", en: "If every request is new, nothing will match. Put the breakpoint on the last **unchanging** block." } },
    { wrong: { ru: "Новая модель выше в benchmark, значит, можно сразу переключать production.", en: "The new model tops the benchmark, so production can switch right away." }, right: { ru: "Сначала migration guide и свои evals: старые параметры могут вернуть 400, а prompts — сработать иначе.", en: "First the migration guide and your own evals: old parameters may return a 400, and prompts may behave differently." } },
  ],
  check: [
    { q: { ru: "Начало prompt в 30 000 tokens нужно раз в сутки. Стоит ли включать кеш на 5 минут?", en: "A 30,000-token prompt start is used once a day. Should you turn on the 5-minute cache?" }, a: { ru: "Нет. Запись стоит × 1,25, а до следующего запуска кеш исчезнет. Получится на 25% дороже за эту часть.", en: "No. The write costs 1.25×, and the entry expires long before the next run. That part ends up 25% more expensive." } },
    { q: { ru: "В кешированный агент добавили один tool в начало списка. Что станет с кешем?", en: "One tool is added to the start of a cached agent's tool list. What happens to the cache?" }, a: { ru: "Сбросится весь: tools стоят в самом начале, перед system и messages.", en: "All of it resets: tools come at the very start, before system and messages." } },
    { q: { ru: "Метки ставятся идеально, но медленно и дорого. Что попробовать первым?", en: "Labels are perfect but slow and expensive. What do you try first?" }, a: { ru: "Снизить `effort` и снова прогнать evals. Затем проверить модель поменьше.", en: "Lower `effort` and re-run the evals. Then test a smaller model." } },
  ],
  links: [
    { title: "Choosing a model", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model" },
    { title: "Effort", url: "https://platform.claude.com/docs/en/build-with-claude/effort" },
    { title: "Prompt caching", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching" },
    { title: "Pricing", url: "https://platform.claude.com/docs/en/about-claude/pricing" },
    { title: "Optimizing for cost and intelligence", url: "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence" },
    { title: "Migration guides", url: "https://platform.claude.com/docs/en/about-claude/models/migration-guide" },
  ],
};

export default lecture;
