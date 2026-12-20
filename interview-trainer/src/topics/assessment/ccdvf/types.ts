export type LangText = { ru: string; en: string };

export const CCDVF_DOMAINS = [
  "agents",
  "applications",
  "claude-code",
  "evals",
  "models",
  "prompt-context",
  "security",
  "tools-mcp",
] as const;

export type CcdvfDomain = (typeof CCDVF_DOMAINS)[number];

export type CcdvfQuestion = {
  id: string;
  domain: CcdvfDomain;
  objective: LangText;
  scenario: LangText;
  question: LangText;
  options: [LangText, LangText, LangText, LangText];
  correct: number[];
  explanation: LangText;
  source: string;
  blueprintVersion: "1.1";
  reviewedAt: string;
  /** Не перемешивать варианты: у вопросов из NEST позиции уже случайны, а пояснение может ссылаться на букву. */
  fixedOrder?: true;
};

export type DomainInfo = {
  label: LangText;
  weight: number;
};

export const DOMAIN_INFO: Record<CcdvfDomain, DomainInfo> = {
  agents: { label: { ru: "Агенты и workflows", en: "Agents and Workflows" }, weight: 17 },
  applications: { label: { ru: "Приложения и интеграция", en: "Applications and Integration" }, weight: 20 },
  "claude-code": { label: { ru: "Claude Code", en: "Claude Code" }, weight: 8 },
  evals: { label: { ru: "Evals, тестирование и debugging", en: "Eval, Testing, and Debugging" }, weight: 10 },
  models: { label: { ru: "Выбор и оптимизация моделей", en: "Model Selection and Optimization" }, weight: 12 },
  "prompt-context": { label: { ru: "Prompt и context engineering", en: "Prompt and Context Engineering" }, weight: 15 },
  security: { label: { ru: "Безопасность и safety", en: "Security and Safety" }, weight: 8 },
  "tools-mcp": { label: { ru: "Tools и MCP", en: "Tools and MCP" }, weight: 10 },
};
