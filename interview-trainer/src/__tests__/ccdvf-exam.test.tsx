import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CcdvfExam from "../topics/assessment/ccdvf/CcdvfExam";
import { CCDVF_EXTRA_QUESTIONS } from "../topics/assessment/ccdvf/questionsExtra";
import { CCDVF_QUESTIONS } from "../topics/assessment/ccdvf/questions";

let root: Root;
let host: HTMLDivElement;
const button = (text: string) => {
  const found = [...host.querySelectorAll("button")].find((item) => item.textContent?.includes(text));
  if (!found) throw new Error(`no button: ${text}`);
  return found;
};
const click = (item: HTMLElement) => act(async () => item.click());
const options = () => [...host.querySelectorAll("button")].filter((item) => /^[☐☑]/.test(item.textContent ?? ""));
const currentQuestion = () => {
  const title = host.querySelector("h3")?.textContent;
  const scenario = host.querySelector(".explain")?.textContent;
  const found = CCDVF_QUESTIONS.find((item) => item.question.en === title && item.scenario.en === scenario);
  if (!found) throw new Error("unknown question");
  return found;
};

beforeEach(async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  vi.useFakeTimers();
  host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  await act(async () => root.render(<CcdvfExam />));
});
afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("full exam is available offline and scores skipped questions as wrong on timeout", async () => {
  await click(button("· 70"));
  const { correct, options: source } = currentQuestion();
  for (const index of correct) await click(button(`. ${source[index].en}`));
  await click(button("Подтвердить"));
  await act(async () => { vi.advanceTimersByTime(120 * 60 * 1000); });
  expect(host.querySelector("h2")?.textContent).toContain("1/70 (1%)");
  expect(host.textContent).toContain("69 без ответа");
});

it("lets a single choice be changed with one click", async () => {
  await click(button("· 50"));
  while (currentQuestion().correct.length !== 1) {
    await click(options()[0]); await click(options()[1]);
    await click(button("Подтвердить")); await click(button("Далее"));
  }
  await click(options()[0]);
  await click(options()[2]);
  expect(options().map((item) => item.textContent?.[0])).toEqual(["☐", "☐", "☑", "☐"]);
});

it("the correct single option is not usually the longest one", () => {
  const single = CCDVF_EXTRA_QUESTIONS.filter((item) => item.correct.length === 1);
  const longest = single.filter((item) => {
    const lengths = item.options.map((option) => option.en.length);
    return lengths[item.correct[0]] === Math.max(...lengths);
  });
  expect(longest.length / single.length).toBeLessThan(0.5);
});
