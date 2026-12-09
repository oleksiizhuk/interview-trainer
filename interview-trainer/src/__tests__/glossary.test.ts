// Словарь терминов + разбивка ответов на тезисы
import { describe, expect, test } from "vitest";
import { splitTerms, toPoints } from "../glossary/Terms";
import { TERMS } from "../glossary/glossary";
import { MOCK_ANSWERS } from "../topics/assessment/mockAnswers";

const termsIn = (text: string) =>
  splitTerms(text).flatMap((p) => (typeof p === "string" ? [] : [p.text]));

const CICD =
  "На PR — линт, tsc и тесты как обязательные проверки. Сборка через Fastlane или EAS, подпись — секреты в CI. " +
  "Дистрибуция: TestFlight и internal track → staged rollout в сторах. OTA (EAS Update) — только JS и ассеты, " +
  "совместимость по runtimeVersion. Feature flags и kill switch — чтобы выключить проблемную фичу без релиза. " +
  "Мониторинг: Sentry или Crashlytics с source maps, crash-free rate, ANR, время старта.";

describe("glossary", () => {
  test("в ответе про CI/CD находятся ключевые термины", () => {
    const found = termsIn(CICD);
    for (const t of ["OTA", "EAS Update", "runtimeVersion", "Fastlane", "TestFlight", "staged rollout", "kill switch", "Sentry", "ANR", "source maps"]) {
      expect(found).toContain(t);
    }
  });

  test("термин подсвечивается один раз, внутри слов не ловится", () => {
    expect(termsIn("OTA и снова OTA")).toEqual(["OTA"]);
    expect(termsIn("NOTARY, ANRX, Sentryish")).toEqual([]);
    expect(termsIn("через OTA-обновление")).toEqual(["OTA"]);
    // обычные слова не должны становиться терминами
    expect(termsIn("my current scope, calls can be sync, subscriptions and timers, controlled by the PM, a generic name, green flag, зелёный флаг, heap snapshot, lazy screens")).toEqual([]);
  });

  test("у словаря: описание на обоих языках, ссылки https, написания без дублей", () => {
    const seen = new Set<string>();
    for (const t of TERMS) {
      expect(t.ru && t.en).toBeTruthy();
      if (t.url) expect(t.url.startsWith("https://")).toBe(true);
      for (const a of t.as) {
        expect(seen.has(a)).toBe(false);
        seen.add(a);
      }
    }
  });

  test("тезисы: e.g. не режет предложение", () => {
    expect(toPoints("I bring data: e.g. 'every feature is slow'. Then I act.")).toHaveLength(2);
    expect(toPoints("Кэш, т. е. Данные. Потом всё.")).toHaveLength(2);
    // кавычки снимаются только парой
    expect(toPoints("«Не знаю» — тоже честный ответ.")[0]).toBe("«Не знаю» — тоже честный ответ.");
    expect(toPoints("«Сначала меряю. Потом чиню.»")).toEqual(["Сначала меряю.", "Потом чиню."]);
  });

  test("тезисы: ответ CI/CD → 6 пунктов", () => {
    expect(toPoints(CICD)).toHaveLength(6);
  });

  test("тезисы: эталонные ответы режутся на осмысленные пункты", () => {
    for (const a of Object.values(MOCK_ANSWERS)) {
      for (const text of [a.ru, a.en]) {
        const pts = toPoints(text);
        expect(pts.length).toBeGreaterThan(1);
        for (const p of pts) expect(p.length).toBeGreaterThan(12);
      }
    }
  });
});
