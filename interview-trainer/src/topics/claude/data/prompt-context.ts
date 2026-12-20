import type { Lecture } from "../types";

const lecture: Lecture = {
  domain: "prompt-context",
  emoji: "✍️",
  idea: {
    ru: "Хороший запрос — это ясная инструкция и **только нужные** данные. Контекст — всё, что модель видит в запросе, — ограничен: лишний текст мешает найти важное.",
    en: "A good request is a clear instruction plus **only the data it needs**. Context, meaning everything the model sees in the request, is limited: extra text makes the important parts harder to find.",
  },
  map: {
    nodes: [
      { id: "docs", x: 120, y: 130, icon: "archive", name: { ru: "Документы", en: "Documents" }, text: { ru: "Правила магазина, статьи, счета. Все сразу в запрос не кладут: берут то, что нужно для вопроса.", en: "Store policies, articles, invoices. They do not all go into one request: you take what the question needs." } },
      { id: "user", x: 120, y: 390, icon: "user", name: { ru: "Покупатель", en: "Customer" }, text: { ru: "Ждёт точный ответ со ссылкой на правило, а не красивую догадку.", en: "Wants an accurate answer that points to a rule, not a nice-sounding guess." } },
      { id: "app", x: 460, y: 130, icon: "server", name: { ru: "Сборщик запроса", en: "Request builder" }, text: { ru: "Ваш код. Решает, какие инструкции, примеры и документы попадут в контекст и в каком порядке.", en: "Your code. It decides which instructions, examples and documents enter the context, and in what order." } },
      { id: "claude", x: 820, y: 130, icon: "claude", name: { ru: "Claude", en: "Claude" }, text: { ru: "Видит только то, что пришло в запросе. По умолчанию API не помнит прошлые запросы: историю присылаете вы.", en: "Sees only what the request contains. By default the API does not remember earlier requests: you send the history." } },
      { id: "check", x: 460, y: 390, icon: "checks", name: { ru: "Проверка в коде", en: "Check in code" }, text: { ru: "Обычный код без модели. Проверяет смысл: сходится ли сумма, есть ли такой клиент.", en: "Plain code, no model. It checks the meaning: does the total add up, does this customer exist." } },
      { id: "compact", x: 820, y: 390, icon: "sieve", name: { ru: "Compaction", en: "Compaction" }, text: { ru: "Функция API: заменяет старую часть разговора краткой сводкой.", en: "An API feature: it replaces the older part of a conversation with a short summary." } },
    ],
    roads: [
      { from: "user", to: "app" },
      { from: "docs", to: "app" },
      { from: "app", to: "claude" },
      { from: "app", to: "check" },
      { from: "claude", to: "compact" },
    ],
    scenes: [
      {
        id: "grounded",
        name: { ru: "Ответ по документу", en: "Answer from a document" },
        steps: [
          { from: "user", to: "app", cargo: { ru: "Можно вернуть обувь?", en: "Can I return shoes?" }, text: { ru: "Покупатель спрашивает о возврате.", en: "A customer asks about a return." } },
          { from: "app", to: "docs", cargo: { ru: "поиск: возврат", en: "search: returns" }, text: { ru: "Код ищет по индексу — короткому списку «название — о чём», а не грузит все 400 страниц.", en: "The code searches an index, a short “title — what it covers” list, instead of loading all 400 pages." } },
          { from: "docs", to: "app", cargo: { ru: "2 страницы из 400", en: "2 pages out of 400" }, text: { ru: "В контекст попадёт только то, что относится к вопросу.", en: "Only what relates to the question will enter the context." } },
          { from: "app", to: "claude", cargo: { ru: "документы, затем вопрос", en: "docs, then question" }, text: { ru: "Документы — сверху, в тегах. Вопрос и правила ответа — в конце.", en: "Documents go at the top, in tags. The question and answer rules go at the end." } },
          { from: "claude", to: "app", cargo: { ru: "цитата + ответ", en: "quote + answer" }, text: { ru: "Сначала точная цитата, потом вывод из неё. Такой ответ легко проверить.", en: "First an exact quote, then the conclusion. Such an answer is easy to verify." } },
          { from: "app", to: "user", cargo: { ru: "14 дней, раздел 3", en: "14 days, section 3" }, text: { ru: "Покупатель видит ответ и его источник.", en: "The customer sees the answer and its source." } },
        ],
      },
      {
        id: "not-found",
        name: { ru: "Ответа в документах нет", en: "No answer in the documents" },
        steps: [
          { from: "user", to: "app", cargo: { ru: "Доставите в Исландию?", en: "Ship to Iceland?" }, text: { ru: "В правилах про эту страну ничего не сказано.", en: "The policy says nothing about this country." } },
          { from: "app", to: "claude", cargo: { ru: "правила + вопрос", en: "policy + question" }, text: { ru: "В prompt есть выход: «нет ответа в документах — верни `NOT_FOUND`».", en: "The prompt gives a way out: “if the documents have no answer, return `NOT_FOUND`”." } },
          { from: "claude", to: "app", cargo: { ru: "NOT_FOUND", en: "NOT_FOUND" }, text: { ru: "Без этого выхода модель могла бы выдать правдоподобную догадку.", en: "Without this way out, the model might have offered a plausible guess." } },
          { from: "app", to: "user", cargo: { ru: "Спрошу у коллег", en: "I will ask the team" }, text: { ru: "Код видит `NOT_FOUND` и передаёт вопрос человеку.", en: "The code sees `NOT_FOUND` and hands the question to a person." } },
        ],
      },
      {
        id: "wrong-total",
        name: { ru: "JSON верный, сумма — нет", en: "Valid JSON, wrong total" },
        steps: [
          { from: "app", to: "claude", cargo: { ru: "счёт + JSON schema", en: "invoice + JSON schema" }, text: { ru: "Код просит извлечь позиции и итог. JSON schema описывает, какие поля и типы должны быть в ответе.", en: "The code asks for line items and the total. The JSON schema says which fields and types the reply must have." } },
          { from: "claude", to: "app", cargo: { ru: "total: 90", en: "total: 90" }, text: { ru: "Форма идеальна: все поля на месте, типы верные.", en: "The shape is perfect: every field is there with the right type." } },
          { from: "app", to: "check", cargo: { ru: "60 + 40 = 90?", en: "60 + 40 = 90?" }, text: { ru: "Код складывает позиции и **ловит ошибку**: должно быть 100.", en: "The code adds up the items and **catches the error**: it should be 100." } },
          { from: "check", to: "app", cargo: { ru: "сумма не сошлась", en: "total does not match" }, text: { ru: "Счёт не уходит дальше. Схема такую ошибку не заметила бы.", en: "The invoice goes no further. The schema would not have noticed this." } },
          { from: "app", to: "claude", cargo: { ru: "счёт + что не так", en: "invoice + what is wrong" }, text: { ru: "Одна повторная попытка с точной причиной. Не помогло — счёт смотрит человек.", en: "One retry with the exact reason. If that fails, a person looks at the invoice." } },
          { from: "claude", to: "app", cargo: { ru: "total: 100", en: "total: 100" }, text: { ru: "Claude перечитал счёт и исправил итог.", en: "Claude reread the invoice and corrected the total." } },
          { from: "app", to: "check", cargo: { ru: "60 + 40 = 100", en: "60 + 40 = 100" }, text: { ru: "Теперь проверка пройдена, и данные можно сохранять.", en: "Now the check passes and the data can be saved." } },
        ],
      },
      {
        id: "compaction",
        name: { ru: "Разговор стал длинным", en: "The conversation got long" },
        steps: [
          { from: "app", to: "claude", cargo: { ru: "вся история", en: "the whole history" }, text: { ru: "История почти заполнила отведённый объём. В такой массе текста модель хуже находит ранние договорённости.", en: "The history has almost filled the space set for it. In that much text the model finds early agreements less reliably." } },
          { from: "claude", to: "compact", cargo: { ru: "старые сообщения", en: "older messages" }, text: { ru: "API сам сжимает старую часть. Compaction надо заранее включить в запросе.", en: "The API condenses the older part itself. Compaction has to be enabled in the request." } },
          { from: "compact", to: "claude", cargo: { ru: "краткая сводка", en: "short summary" }, text: { ru: "Вместо сотен сообщений — решения, факты и открытые задачи.", en: "Instead of hundreds of messages: decisions, facts and open tasks." } },
          { from: "claude", to: "app", cargo: { ru: "ответ + compaction", en: "reply + compaction" }, text: { ru: "В `content` пришёл не только текст, но и блок `compaction` со сводкой.", en: "`content` holds not only text but also a `compaction` block with the summary." } },
          { from: "app", to: "claude", cargo: { ru: "весь content + вопрос", en: "full content + question" }, text: { ru: "Код вернул `content` **целиком**. Сохрани он только текст — сводка пропала бы.", en: "The code sent `content` back **in full**. Had it kept only the text, the summary would be lost." } },
        ],
      },
    ],
  },
  sections: [
    {
      title: { ru: "Ясная инструкция", en: "A clear instruction" },
      points: [
        { ru: "Проверка: покажите prompt коллеге, который не знает задачу. Если он запутается, запутается и Claude.", en: "A test: show the prompt to a colleague who does not know the task. If they get confused, Claude will too." },
        { ru: "Пишите, **что делать**, и с числами: «2–3 предложения для новичка», а не «не пиши длинно и сложно».", en: "Say **what to do**, with numbers: “2–3 sentences for a beginner”, not “do not write long or complex answers”." },
        { ru: "Объясните причину: «ответ прочитает вслух робот, поэтому без многоточий». Так модель поймёт и похожие случаи.", en: "Give the reason: “a text-to-speech engine reads this aloud, so no ellipses”. Then the model handles similar cases too." },
        { ru: "Правила спорят: «всегда спрашивай» и «никогда не спрашивай»? Оставьте одно и напишите, **когда** оно действует.", en: "Two rules conflict: “always ask” and “never ask”? Keep one and state **when** it applies." },
      ],
    },
    {
      title: { ru: "Примеры, теги и порядок", en: "Examples, tags and order" },
      points: [
        { ru: "**Few-shot** — это примеры прямо в prompt. Обычно хватает 3–5 разных, включая крайние случаи. Одинаковые примеры учат случайным деталям.", en: "**Few-shot** means examples right in the prompt. Usually 3–5 varied ones are enough, edge cases included. Identical examples teach accidental details." },
        { ru: "XML-теги отделяют инструкции от данных: `<instructions>`, `<email>`, `<example>`. Имена любые, лишь бы понятные.", en: "XML tags separate instructions from data: `<instructions>`, `<email>`, `<example>`. Any names work as long as they are clear." },
        { ru: "Длинный запрос (от 20 тысяч tokens, то есть кусочков текста, которыми считает модель): документы **сверху**, вопрос **в конце**. Это заметно улучшает ответы.", en: "A long request (20k+ tokens, the small chunks of text a model counts in): documents **at the top**, the question **at the end**. This noticeably improves answers." },
      ],
    },
    {
      title: { ru: "Structured outputs: форма, а не истина", en: "Structured outputs: shape, not truth" },
      points: [
        { ru: "`output_config.format` с JSON schema задаёт форму ответа: нужные поля и типы. Фраза «верни valid JSON» такой гарантии не даёт.", en: "`output_config.format` with a JSON schema fixes the shape of the reply: fields and types. The phrase “return valid JSON” gives no such guarantee." },
        { ru: "Смысл схема не проверяет. Сумму, даты и существование клиента проверяйте **кодом** до записи в базу.", en: "A schema does not check meaning. Check totals, dates and whether the customer exists **in code** before saving." },
        { ru: "Сначала смотрите `stop_reason`. При `max_tokens` JSON может оборваться, а при `refusal` — не совпасть со схемой.", en: "Look at `stop_reason` first. With `max_tokens` the JSON may be cut off; with `refusal` it may not match the schema." },
      ],
    },
    {
      title: { ru: "Контекст — это бюджет", en: "Context is a budget" },
      points: [
        { ru: "Чем больше tokens, тем хуже модель находит нужное. Это называют **context rot**. Большое окно проблему не отменяет.", en: "The more tokens there are, the worse the model recalls details. This is called **context rot**. A large window does not remove it." },
        { ru: "Загрузка по требованию: держите в контексте только индекс, а полный текст пусть модель открывает через tool — функцию вашего кода.", en: "Load on demand: keep only the index in context and let the model open the full text with a tool, a function in your code." },
        { ru: "Сырые логи урежьте до выводов, длинный разговор сожмите через compaction. Сменилась задача — начните новую сессию.", en: "Trim raw logs down to findings and condense a long conversation with compaction. New task? Start a fresh session." },
      ],
    },
    {
      title: { ru: "Ответ по источникам (grounding)", en: "Answers from sources (grounding)" },
      points: [
        { ru: "Просите отвечать **только** по документам: сначала точные цитаты с источником, а если ответа нет — `NOT_FOUND`. Выдумок станет меньше, но не ноль: важное всё равно проверяйте.", en: "Ask for answers **only** from the documents: exact quotes with the source first, and `NOT_FOUND` if there is no answer. There will be fewer inventions, but not zero, so still verify what matters." },
      ],
    },
  ],
  examples: [
    {
      title: { ru: "Prompt с критериями, тегами и примерами", en: "A prompt with criteria, tags and examples" },
      bad: {
        ru: `Определи тему письма. Не пиши лишнего, не ошибайся и будь внимателен!
Здравствуйте, заказ пришёл разбитым, верните деньги.`,
        en: `Find the topic of the email. Don't write too much, don't make mistakes, be careful!
Hello, my order arrived broken, I want my money back.`,
      },
      code: {
        ru: `<instructions>
Определи тему письма из тега <email>.
Верни одно слово: delivery, refund или other.
Если тем две, выбери ту, где клиент ждёт действия.
</instructions>

<examples>
<example>
<email>Где моя посылка? Жду уже неделю.</email>
<topic>delivery</topic>
</example>
<example>
<email>Посылка опоздала, она мне больше не нужна. Верните деньги.</email>
<topic>refund</topic>
</example>
<example>
<email>Вы ищете сотрудников?</email>
<topic>other</topic>
</example>
</examples>

<email>
{{EMAIL}}
</email>`,
        en: `<instructions>
Find the topic of the email in the <email> tag.
Return one word: delivery, refund or other.
If there are two topics, pick the one where the customer expects an action.
</instructions>

<examples>
<example>
<email>Where is my parcel? I have been waiting for a week.</email>
<topic>delivery</topic>
</example>
<example>
<email>The parcel is late and I no longer need it. Please refund me.</email>
<topic>refund</topic>
</example>
<example>
<email>Are you hiring?</email>
<topic>other</topic>
</example>
</examples>

<email>
{{EMAIL}}
</email>`,
      },
      note: { ru: "Вместо `{{EMAIL}}` код подставит письмо. Второй пример самый полезный: он показывает спорный случай. Теги уменьшают путаницу, но не защищают от prompt injection — команд, спрятанных в чужом тексте.", en: "Your code replaces `{{EMAIL}}` with the email. The second example is the most useful: it shows an ambiguous case. Tags reduce confusion but do not stop prompt injection: commands hidden in someone else's text." },
    },
    {
      title: { ru: "Вопрос к длинному документу", en: "A question about a long document" },
      code: {
        ru: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

async function askPolicy(policy: string, question: string): Promise<Anthropic.Message> {
  return client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    messages: [{
      role: "user",
      content: \`<document>
<source>returns-policy.md</source>
<document_content>
\${policy}
</document_content>
</document>

Ответь на вопрос только по документу выше.
1. Выпиши точные цитаты, которые относятся к вопросу, в тег <quotes>.
2. По этим цитатам дай ответ в 1–3 предложениях в теге <answer>.
Если подходящих цитат нет, верни только NOT_FOUND.

Вопрос: \${question}\`,
    }],
  });
}`,
        en: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

async function askPolicy(policy: string, question: string): Promise<Anthropic.Message> {
  return client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    messages: [{
      role: "user",
      content: \`<document>
<source>returns-policy.md</source>
<document_content>
\${policy}
</document_content>
</document>

Answer the question using only the document above.
1. Copy the exact quotes relevant to the question into a <quotes> tag.
2. Based on those quotes, answer in 1–3 sentences in an <answer> tag.
If there are no relevant quotes, return only NOT_FOUND.

Question: \${question}\`,
    }],
  });
}`,
      },
      note: { ru: "Документ сверху, вопрос внизу. Бонус: одинаковое начало запроса можно кешировать (prompt caching), и повторы будут дешевле.", en: "Document on top, question at the bottom. A bonus: the identical start of the request can be cached (prompt caching), which makes repeats cheaper." },
    },
    {
      title: { ru: "Схема + проверка смысла", en: "Schema + a check of the meaning" },
      code: {
        ru: `import Anthropic from "@anthropic-ai/sdk";
import { jsonSchemaOutputFormat } from "@anthropic-ai/sdk/helpers/json-schema";

const client = new Anthropic();

const invoiceFormat = jsonSchemaOutputFormat({
  type: "object",
  properties: {
    item_cents: { type: "array", items: { type: "integer" } },
    total_cents: { type: "integer" },
  },
  required: ["item_cents", "total_cents"],
  additionalProperties: false,
});

async function readInvoice(invoiceText: string) {
  const response = await client.messages.parse({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    messages: [{
      role: "user",
      content: \`<invoice>\${invoiceText}</invoice>\\nИзвлеки цены позиций и итог в центах.\`,
    }],
    output_config: { format: invoiceFormat },
  });
  const invoice = response.parsed_output;
  if (response.stop_reason !== "end_turn" || !invoice) throw new Error("Нет полного ответа");

  // Схема проверила форму. Смысл проверяем сами.
  const sum = invoice.item_cents.reduce((acc, cents) => acc + cents, 0);
  if (sum !== invoice.total_cents) throw new Error(\`Сумма \${sum}, итог \${invoice.total_cents}\`);
  return invoice;
}`,
        en: `import Anthropic from "@anthropic-ai/sdk";
import { jsonSchemaOutputFormat } from "@anthropic-ai/sdk/helpers/json-schema";

const client = new Anthropic();

const invoiceFormat = jsonSchemaOutputFormat({
  type: "object",
  properties: {
    item_cents: { type: "array", items: { type: "integer" } },
    total_cents: { type: "integer" },
  },
  required: ["item_cents", "total_cents"],
  additionalProperties: false,
});

async function readInvoice(invoiceText: string) {
  const response = await client.messages.parse({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    messages: [{
      role: "user",
      content: \`<invoice>\${invoiceText}</invoice>\\nExtract item prices and the total in cents.\`,
    }],
    output_config: { format: invoiceFormat },
  });
  const invoice = response.parsed_output;
  if (response.stop_reason !== "end_turn" || !invoice) throw new Error("No complete reply");

  // The schema checked the shape. We check the meaning ourselves.
  const sum = invoice.item_cents.reduce((acc, cents) => acc + cents, 0);
  if (sum !== invoice.total_cents) throw new Error(\`Sum \${sum}, total \${invoice.total_cents}\`);
  return invoice;
}`,
      },
      note: { ru: "`parse()` сам превращает ответ в объект с типами. Если JSON оборвался, он сам бросит ошибку. С Zod вместо JSON schema подойдёт `zodOutputFormat`.", en: "`parse()` turns the reply into a typed object. If the JSON was cut off, it throws an error itself. With Zod, use `zodOutputFormat` instead of a JSON schema." },
    },
    {
      title: { ru: "Длинный чат с compaction", en: "A long chat with compaction" },
      bad: {
        ru: `// Блок compaction потерян: сводки в истории больше нет
const text = response.content.find((b) => b.type === "text")?.text ?? "";
messages.push({ role: "assistant", content: text });`,
        en: `// The compaction block is lost: the summary is no longer in the history
const text = response.content.find((b) => b.type === "text")?.text ?? "";
messages.push({ role: "assistant", content: text });`,
      },
      code: {
        ru: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const messages: Anthropic.Beta.BetaMessageParam[] = [];

async function chat(question: string): Promise<string> {
  messages.push({ role: "user", content: question });
  const response = await client.beta.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    betas: ["compact-2026-01-12"],
    context_management: { edits: [{ type: "compact_20260112" }] },
    messages,
  });
  messages.push({ role: "assistant", content: response.content }); // всё, а не только текст
  return response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
}`,
        en: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const messages: Anthropic.Beta.BetaMessageParam[] = [];

async function chat(question: string): Promise<string> {
  messages.push({ role: "user", content: question });
  const response = await client.beta.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    betas: ["compact-2026-01-12"],
    context_management: { edits: [{ type: "compact_20260112" }] },
    messages,
  });
  messages.push({ role: "assistant", content: response.content }); // everything, not just text
  return response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
}`,
      },
      note: { ru: "Здесь API сжимает историю сам, по умолчанию после 150 000 input tokens. Функция в beta, поэтому нужен `betas`. Документация советует начинать с compaction по запросу: там момент сжатия выбираете вы.", en: "Here the API condenses the history itself, by default after 150,000 input tokens. It is in beta, so `betas` is required. The docs suggest starting with on-demand compaction, where you pick the moment." },
    },
  ],
  traps: [
    { wrong: { ru: "Усилить инструкцию капсом: «НИКОГДА не пиши длинно».", en: "Strengthen the instruction with capitals: “NEVER write long answers”." }, right: { ru: "Капс не объясняет, что такое «длинно». Нужен критерий: «до трёх предложений».", en: "Capitals do not define “long”. Give a criterion: “up to three sentences”." } },
    { wrong: { ru: "Модель забывает ранние условия — добавить ещё логов и подробностей.", en: "The model forgets early constraints, so add more logs and details." }, right: { ru: "Наоборот: уберите лишнее, сожмите историю или начните новую сессию с кратким итогом.", en: "The opposite: remove the excess, condense the history, or start a fresh session with a brief summary." } },
    { wrong: { ru: "Правила противоречат друг другу — поставить важное последним.", en: "The rules conflict, so put the important one last." }, right: { ru: "Порядок не решает спор надёжно. Уберите противоречие и опишите условия.", en: "Order does not settle a conflict reliably. Remove the contradiction and describe the conditions." } },
  ],
  check: [
    { q: { ru: "Формат описан подробно, но в крайних случаях ответ всё равно «плывёт». Что добавить?", en: "The format is described in detail, but edge cases still come out differently. What do you add?" }, a: { ru: "Несколько **разных** примеров, в том числе сами крайние случаи. Пример показывает формат точнее, чем ещё один абзац.", en: "A few **varied** examples, including those edge cases. An example shows the format more precisely than another paragraph." } },
    { q: { ru: "У агента 400 страниц wiki. Как дать ему знания и не забить контекст?", en: "An agent has 400 wiki pages. How do you give it the knowledge without filling the context?" }, a: { ru: "Короткий индекс с названиями и описаниями плюс tool для поиска и чтения. Нужные страницы агент откроет сам.", en: "A short index of titles and descriptions plus a tool to search and read. The agent opens the pages it needs." } },
    { q: { ru: "Бот отвечает по правилам компании. Какие два требования обязательны в prompt?", en: "A bot answers from company policy. Which two requirements must be in the prompt?" }, a: { ru: "Указывать источник и честно отвечать «не найдено», если в документах ответа нет.", en: "Cite the source, and honestly answer “not found” when the documents have no answer." } },
  ],
  links: [
    { title: "Prompting best practices", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
    { title: "Structured outputs", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs" },
    { title: "Context windows", url: "https://platform.claude.com/docs/en/build-with-claude/context-windows" },
    { title: "Compaction", url: "https://platform.claude.com/docs/en/build-with-claude/compaction" },
    { title: "Reduce hallucinations", url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" },
  ],
};

export default lecture;
