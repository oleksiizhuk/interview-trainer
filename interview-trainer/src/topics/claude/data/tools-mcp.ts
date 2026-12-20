import type { Lecture } from "../types";

const lecture: Lecture = {
  domain: "tools-mcp",
  emoji: "🧰",
  idea: {
    ru: "Tool — функция вашего кода, описанная для модели. Claude **просит** её вызвать, а выполняет ваше приложение. MCP — общий стандарт, чтобы подключать готовые tools к разным приложениям.",
    en: "A tool is a function in your code, described for the model. Claude **asks** to call it, and your app runs it. MCP is a shared standard for plugging ready-made tools into different apps.",
  },
  map: {
    nodes: [
      { id: "user", x: 110, y: 130, icon: "user", name: { ru: "Пользователь", en: "User" }, text: { ru: "Задаёт вопрос обычными словами и не знает, какие tools есть у приложения.", en: "Asks in plain words and does not know which tools the app has." } },
      { id: "app", x: 390, y: 130, icon: "server", name: { ru: "Ваше приложение", en: "Your app" }, text: { ru: "Хранит историю, отправляет её в API и **выполняет** tools. Здесь же проверяются права.", en: "Keeps the history, sends it to the API and **runs** the tools. Permissions are checked here too." } },
      { id: "claude", x: 790, y: 130, icon: "claude", name: { ru: "Claude", en: "Claude" }, text: { ru: "Видит описания tools и решает, какой вызвать и с какими аргументами.", en: "Sees the tool definitions and decides which one to call and with what arguments." } },
      { id: "db", x: 150, y: 390, icon: "database", name: { ru: "База заказов", en: "Orders database" }, text: { ru: "Реальные данные. Claude не имеет к ним прямого доступа.", en: "The real data. Claude has no direct access to it." } },
      { id: "mcp", x: 520, y: 390, icon: "robot", name: { ru: "MCP-сервер", en: "MCP server" }, text: { ru: "Отдельная программа, которая отдаёт tools, resources и prompts по общему протоколу.", en: "A separate program that offers tools, resources and prompts over a shared protocol." } },
      { id: "github", x: 850, y: 390, icon: "tower", name: { ru: "Внешний сервис", en: "External service" }, text: { ru: "Например, GitHub. Его API знает только MCP-сервер, а не ваше приложение.", en: "GitHub, for example. Only the MCP server knows its API; your app does not." } },
    ],
    roads: [
      { from: "user", to: "app" },
      { from: "app", to: "claude" },
      { from: "app", to: "db" },
      { from: "app", to: "mcp" },
      { from: "mcp", to: "github" },
    ],
    scenes: [
      {
        id: "tool-call",
        name: { ru: "Обычный tool call", en: "A plain tool call" },
        steps: [
          { from: "user", to: "app", cargo: { ru: "Где заказ 42?", en: "Order 42?" }, text: { ru: "Пользователь спрашивает о заказе.", en: "The user asks about an order." } },
          { from: "app", to: "claude", cargo: { ru: "вопрос + tools", en: "question + tools" }, text: { ru: "Приложение отправляет вопрос и описания tools.", en: "The app sends the question and the tool definitions." } },
          { from: "claude", to: "app", cargo: { ru: "tool_use", en: "tool_use" }, text: { ru: "Claude отвечает со `stop_reason: \"tool_use\"`: вызови `get_order` с `id: 42`.", en: "Claude replies with `stop_reason: \"tool_use\"`: call `get_order` with `id: 42`." } },
          { from: "app", to: "db", cargo: { ru: "SELECT …", en: "SELECT …" }, text: { ru: "Запрос выполняет **ваш код**, не модель.", en: "**Your code** runs the query, not the model." } },
          { from: "db", to: "app", cargo: { ru: "статус: в пути", en: "status: in transit" }, text: { ru: "База возвращает статус заказа вашему коду.", en: "The database returns the order status to your code." } },
          { from: "app", to: "claude", cargo: { ru: "tool_result", en: "tool_result" }, text: { ru: "Код отправляет результат Claude. `tool_use_id` показывает, на какой вызов это ответ.", en: "The code sends the result to Claude. `tool_use_id` shows which call it answers." } },
          { from: "claude", to: "app", cargo: { ru: "end_turn", en: "end_turn" }, text: { ru: "Данных хватает: Claude пишет ответ. `end_turn` значит «я закончил».", en: "There is enough data, so Claude writes the answer. `end_turn` means “I am done”." } },
        ],
      },
      {
        id: "mcp",
        name: { ru: "Вызов через MCP", en: "A call through MCP" },
        steps: [
          { from: "app", to: "mcp", cargo: { ru: "tools/list", en: "tools/list" }, text: { ru: "Ваше приложение здесь — MCP-клиент. Оно спрашивает сервер, какие tools у него есть.", en: "Here your app is the MCP client. It asks the server which tools it has." } },
          { from: "app", to: "claude", cargo: { ru: "вопрос + tools", en: "question + tools" }, text: { ru: "Пользователь просит завести задачу в GitHub. Для Claude tools с сервера выглядят как обычные.", en: "The user wants a new GitHub issue. To Claude, the server's tools look like any others." } },
          { from: "claude", to: "app", cargo: { ru: "tool_use", en: "tool_use" }, text: { ru: "Claude просит вызвать `create_issue` — создать задачу.", en: "Claude asks to call `create_issue`." } },
          { from: "app", to: "mcp", cargo: { ru: "tools/call", en: "tools/call" }, text: { ru: "Приложение передаёт вызов MCP-серверу.", en: "The app passes the call to the MCP server." } },
          { from: "mcp", to: "github", cargo: { ru: "HTTP-запрос", en: "HTTP request" }, text: { ru: "Сервер сам работает с API сервиса. Модель не видит ни этот запрос, ни ключи доступа.", en: "The server talks to the service API. The model sees neither this request nor the access keys." } },
          { from: "mcp", to: "app", cargo: { ru: "задача создана", en: "issue created" }, text: { ru: "Результат возвращается приложению. При сбое сервер ставит `isError: true` и объясняет причину.", en: "The result returns to the app. On failure the server sets `isError: true` and explains why." } },
          { from: "app", to: "claude", cargo: { ru: "tool_result", en: "tool_result" }, text: { ru: "Дальше всё как в обычном tool call.", en: "From here on it is a plain tool call." } },
        ],
      },
      {
        id: "error",
        name: { ru: "Tool упал", en: "The tool failed" },
        steps: [
          { from: "claude", to: "app", cargo: { ru: "tool_use", en: "tool_use" }, text: { ru: "Claude просит найти заказ с `id: \"Иван\"`.", en: "Claude asks for the order with `id: \"Ivan\"`." } },
          { from: "app", to: "db", cargo: { ru: "SELECT …", en: "SELECT …" }, text: { ru: "Код ищет такой `id` в базе.", en: "The code looks for that `id` in the database." } },
          { from: "db", to: "app", cargo: { ru: "0 строк", en: "0 rows" }, text: { ru: "Такого `id` нет: вместо номера пришло имя.", en: "There is no such `id`: a name came instead of a number." } },
          { from: "app", to: "claude", cargo: { ru: "is_error: true", en: "is_error: true" }, text: { ru: "Не глотайте ошибку: верните её с подсказкой, что делать.", en: "Do not swallow the error: return it with a hint on what to do." } },
          { from: "claude", to: "app", cargo: { ru: "уточнение", en: "clarification" }, text: { ru: "Claude видит причину и просит у пользователя номер заказа.", en: "Claude sees the cause and asks the user for the order number." } },
        ],
      },
    ],
  },
  sections: [
    {
      title: { ru: "Описание tool — это prompt", en: "A tool description is a prompt" },
      points: [
        { ru: "Модель выбирает tool по `name`, `description` и `input_schema`. Код самого tool она не видит.", en: "The model picks a tool by its `name`, `description` and `input_schema`. It does not see the code behind it." },
        { ru: "Напишите, **когда** вызывать tool, когда не вызывать, формат аргументов и что делать, если данных нет.", en: "Say **when** to call the tool, when not to, the argument format, and what to do if data is missing." },
        { ru: "`strict: true` гарантирует, что аргументы соответствуют схеме. Правильность значений он не гарантирует.", en: "`strict: true` guarantees that arguments match the schema. It does not guarantee that the values are right." },
        { ru: "Результат tool тоже занимает контекст. Возвращайте только нужные поля, добавьте фильтры и выдачу по страницам. Если данные обрезаны, скажите об этом.", en: "A tool result takes up context too. Return only the fields you need, add filters and pagination. If data is cut, say so." },
      ],
    },
    {
      title: { ru: "Три примитива MCP: что отдаёт сервер", en: "The three MCP primitives: what a server offers" },
      points: [
        { ru: "**Tools** — действия. Когда вызвать, решает модель.", en: "**Tools** are actions. The model decides when to call them." },
        { ru: "**Resources** — данные для чтения. Что добавить в контекст, решает приложение.", en: "**Resources** are data to read. The application decides what goes into the context." },
        { ru: "**Prompts** — готовые шаблоны. Запускает их пользователь, например slash-командой.", en: "**Prompts** are ready-made templates. The user starts them, for example with a slash command." },
      ],
    },
    {
      title: { ru: "Когда что выбрать", en: "Which one to choose" },
      points: [
        { ru: "Tool нужен одному приложению — опишите его прямо в запросе к API.", en: "One app needs the tool: define it right in the API request." },
        { ru: "Нужен нескольким приложениям или его ведёт другая команда — сделайте MCP-сервер.", en: "Several apps need it, or another team owns it: build an MCP server." },
        { ru: "Нужны инструкции, а не действие — это Skill: папка с инструкциями, которую Claude читает, когда они нужны.", en: "You need instructions, not an action: that is a Skill, a folder of instructions Claude reads when it needs them." },
      ],
    },
    {
      title: { ru: "Ошибки и кто выполняет", en: "Errors and who runs the tool" },
      points: [
        { ru: "MCP: запись не найдена или аргумент неверный — это результат с `isError: true`, его читает модель. Неизвестный tool или сломанный запрос — protocol error, то есть ошибка самого обмена.", en: "MCP: a missing record or a bad argument is a result with `isError: true`, which the model reads. An unknown tool or a malformed request is a protocol error: the exchange itself failed." },
        { ru: "Исключение: server tools, например web search, выполняет не ваш код, а Anthropic.", en: "An exception: server tools such as web search are run by Anthropic, not by your code." },
      ],
    },
  ],
  examples: [
    {
      title: { ru: "Описание, по которому модель не ошибётся", en: "A description the model will not get wrong" },
      bad: {
        ru: `{
  name: "get_order",
  description: "Получает заказ",
  input_schema: { type: "object", properties: { id: { type: "string" } } }
}`,
        en: `{
  name: "get_order",
  description: "Gets an order",
  input_schema: { type: "object", properties: { id: { type: "string" } } }
}`,
      },
      code: {
        ru: `const getOrder: Anthropic.Tool = {
  name: "get_order",
  description:
    "Возвращает статус и дату доставки одного заказа. " +
    "Вызывай, когда пользователь назвал номер заказа. " +
    "Если есть только имя — не вызывай, спроси номер.",
  strict: true,
  input_schema: {
    type: "object",
    properties: {
      order_id: { type: "string", description: "Номер вида ORD-12345" },
    },
    required: ["order_id"],
    additionalProperties: false,
  },
};`,
        en: `const getOrder: Anthropic.Tool = {
  name: "get_order",
  description:
    "Returns the status and delivery date of one order. " +
    "Call it when the user has given an order number. " +
    "If you only have a name, do not call it: ask for the number.",
  strict: true,
  input_schema: {
    type: "object",
    properties: {
      order_id: { type: "string", description: "Number like ORD-12345" },
    },
    required: ["order_id"],
    additionalProperties: false,
  },
};`,
      },
      note: { ru: "Если модель передаёт не те аргументы, чините описание. Лимит длины ответа `max_tokens` тут ни при чём.", en: "If the model passes the wrong arguments, fix the description. The reply length limit, `max_tokens`, has nothing to do with it." },
    },
    {
      title: { ru: "Цикл tool use целиком", en: "The whole tool-use loop" },
      code: {
        ru: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const messages: Anthropic.MessageParam[] = [
  { role: "user", content: "Где мой заказ ORD-12345?" },
];

for (let turn = 0; turn < 10; turn++) {           // жёсткий лимит шагов
  const response = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    tools: [getOrder], // описание из первого примера
    messages,
  });
  messages.push({ role: "assistant", content: response.content });
  if (response.stop_reason !== "tool_use") break; // вызовов больше нет

  const calls = response.content.filter((b) => b.type === "tool_use");
  const results = await Promise.all(calls.map(runTool));
  messages.push({ role: "user", content: results }); // все результаты — одним сообщением
}`,
        en: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const messages: Anthropic.MessageParam[] = [
  { role: "user", content: "Where is my order ORD-12345?" },
];

for (let turn = 0; turn < 10; turn++) {           // hard step limit
  const response = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    tools: [getOrder], // the definition from the first example
    messages,
  });
  messages.push({ role: "assistant", content: response.content });
  if (response.stop_reason !== "tool_use") break; // no more calls

  const calls = response.content.filter((b) => b.type === "tool_use");
  const results = await Promise.all(calls.map(runTool));
  messages.push({ role: "user", content: results }); // all results in one message
}`,
      },
      note: { ru: "Цикл управляется `stop_reason`, а не наличием текста: в одном ответе бывает и то и другое. Функция `runTool` — в следующем примере.", en: "`stop_reason` drives the loop, not the presence of text: one reply can hold both. The `runTool` function is in the next example." },
    },
    {
      title: { ru: "Ошибка, из которой модель может выбраться", en: "An error the model can recover from" },
      code: {
        ru: `async function runTool(call: Anthropic.ToolUseBlock): Promise<Anthropic.ToolResultBlockParam> {
  const fail = (content: string): Anthropic.ToolResultBlockParam =>
    ({ type: "tool_result", tool_use_id: call.id, is_error: true, content });
  try {
    const order = await findOrder(call.input); // ваш запрос к базе; null — заказа нет
    if (order) {
      return { type: "tool_result", tool_use_id: call.id, content: JSON.stringify(order) };
    }
    return fail("Заказ не найден. Проверь формат ORD-12345 или спроси номер у пользователя.");
  } catch {
    return fail("База заказов недоступна. Не повторяй вызов, сообщи об этом пользователю.");
  }
}`,
        en: `async function runTool(call: Anthropic.ToolUseBlock): Promise<Anthropic.ToolResultBlockParam> {
  const fail = (content: string): Anthropic.ToolResultBlockParam =>
    ({ type: "tool_result", tool_use_id: call.id, is_error: true, content });
  try {
    const order = await findOrder(call.input); // your database query; null: no such order
    if (order) {
      return { type: "tool_result", tool_use_id: call.id, content: JSON.stringify(order) };
    }
    return fail("Order not found. Check the ORD-12345 format or ask the user for the number.");
  } catch {
    return fail("The orders database is down. Do not repeat the call; tell the user.");
  }
}`,
      },
      note: { ru: "Текст ошибки читает модель. «Error 500» ей не поможет, а подсказка — поможет.", en: "The model reads the error text. “Error 500” does not help it; a hint does." },
    },
  ],
  traps: [
    { wrong: { ru: "«Claude сам сходил в базу».", en: "“Claude queried the database itself.”" }, right: { ru: "Запрос к базе выполнил ваш код. Поэтому и права проверяются в коде, а не в prompt.", en: "Your code ran the query. So permissions are checked in code, not in the prompt." } },
    { wrong: { ru: "Вернуть три результата тремя отдельными сообщениями.", en: "Return three results in three separate messages." }, right: { ru: "Все `tool_result` одного хода — в одном сообщении `user`.", en: "All `tool_result` blocks of one turn go in a single `user` message." } },
    { wrong: { ru: "Подключить 180 tools «на всякий случай».", en: "Connect 180 tools “just in case”." }, right: { ru: "Описания занимают контекст, а после 30–50 tools модель чаще ошибается с выбором. Уберите лишние или включите tool search: модель сама найдёт нужное описание.", en: "Definitions take up context, and past 30–50 tools the model picks wrong more often. Remove extras or use tool search: the model finds the definition it needs." } },
  ],
  check: [
    { q: { ru: "Каталог документов только для чтения — это tool или resource?", en: "A read-only document catalog: a tool or a resource?" }, a: { ru: "**Resource**: это данные, и приложение решает, что добавить в контекст. Tool нужен для действия, например `publish_report`.", en: "A **resource**: it is data, and the application decides what to add to the context. A tool is for an action such as `publish_report`." } },
    { q: { ru: "Tool не нашёл запись. Что вернуть модели?", en: "The tool did not find the record. What do you return to the model?" }, a: { ru: "`tool_result` с `is_error: true` и подсказкой. Если промолчать, модель может повторить тот же вызов или выдумать ответ.", en: "A `tool_result` with `is_error: true` and a hint. If you stay silent, the model may repeat the call or make up an answer." } },
    { q: { ru: "Почему в цикле нужен лимит шагов?", en: "Why does the loop need a step limit?" }, a: { ru: "Модель может повторять неудачный вызов без конца. Лимит ограничивает цену и время, даже если всё остальное не сработало.", en: "The model may repeat a failing call forever. The limit caps cost and time even if everything else fails." } },
  ],
  links: [
    { title: "Tool use", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview" },
    { title: "Model Context Protocol", url: "https://modelcontextprotocol.io/docs/getting-started/intro" },
  ],
};

export default lecture;
