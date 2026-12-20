// Чистая логика экзамена (без React) — покрыта ccdvf.test.ts.
import { DOMAIN_INFO, type CcdvfDomain, type CcdvfQuestion } from "./types";

export type Answer = { question: CcdvfQuestion; selected: number[]; ok: boolean };

export const shuffle = <T,>(values: readonly T[]): T[] => {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

/** Multi-select засчитывается только при полном совпадении. */
export const sameAnswer = (a: number[], b: number[]) => a.length === b.length && a.every((index) => b.includes(index));

export const toAnswer = (question: CcdvfQuestion, selected: number[]): Answer =>
  ({ question, selected, ok: sameAnswer(selected, question.correct) });

/** В офлайн-банке верные варианты записаны первыми — без перемешивания ответ виден по позиции. */
export function shuffleOptions(question: CcdvfQuestion): CcdvfQuestion {
  if (question.fixedOrder) return question;
  const order = shuffle([0, 1, 2, 3]);
  const { options } = question;
  return {
    ...question,
    options: [options[order[0]], options[order[1]], options[order[2]], options[order[3]]],
    correct: question.correct.map((index) => order.indexOf(index)).sort((a, b) => a - b),
  };
}

/** Один ответ — клик заменяет выбор; несколько — добавляет, пока не набран лимит. */
export function toggleOption(selected: number[], option: number, limit: number): number[] {
  if (selected.includes(option)) return selected.filter((item) => item !== option);
  if (limit === 1) return [option];
  return selected.length < limit ? [...selected, option] : selected;
}

/** Время полного экзамена вышло: текущий вопрос — как отмечен, все следующие — без ответа (неверно). */
export const answersOnTimeout = (exam: CcdvfQuestion[], index: number, selected: number[]): Answer[] =>
  exam.slice(index).map((question, offset) => toAnswer(question, offset === 0 ? selected : []));

/** Квоты по весам, метод наибольших остатков: сумма ровно count, последний домен не обрезается. */
export function domainQuotas(count: number, domains: CcdvfDomain[]): Map<CcdvfDomain, number> {
  const total = domains.reduce((sum, domain) => sum + DOMAIN_INFO[domain].weight, 0);
  const shares = domains.map((domain) => {
    const exact = (count * DOMAIN_INFO[domain].weight) / total;
    return { domain, base: Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  const left = count - shares.reduce((sum, share) => sum + share.base, 0);
  const extra = new Set([...shares].sort((a, b) => b.rest - a.rest).slice(0, left).map((share) => share.domain));
  return new Map(shares.map(({ domain, base }) => [domain, base + (extra.has(domain) ? 1 : 0)]));
}

export function pickWeighted(bank: CcdvfQuestion[], count: number, domains: CcdvfDomain[]): CcdvfQuestion[] {
  const pool = shuffle(bank.filter((question) => domains.includes(question.domain)));
  if (count >= pool.length) return pool;
  const picked = [...domainQuotas(count, domains)].flatMap(([domain, quota]) =>
    pool.filter((question) => question.domain === domain).slice(0, quota));
  const used = new Set(picked.map((question) => question.id));
  // В домене не хватило вопросов — добираем из остальных
  const rest = pool.filter((question) => !used.has(question.id)).slice(0, count - picked.length);
  return shuffle([...picked, ...rest]);
}
