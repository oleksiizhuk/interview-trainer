// Learn Path: smoke-тест UI без входа и без сервера — контент читается,
// чекбоксы выключены с подсказкой, RU/EN переключает тексты.
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { LangContext } from "../LangContext";
import Overview from "../learnpath/Overview";
import TrackPage from "../learnpath/TrackPage";
import type { PathTrack } from "../learnpath/types";

const bi = (ru: string, en: string) => ({ ru, en });
const TRACK: PathTrack = {
  id: "t",
  title: bi("Трек", "Track"),
  subtitle: bi("Подзаголовок", "Subtitle"),
  emoji: "🧪",
  accent: "#61dafb",
  stages: [
    {
      id: "t-s1",
      title: bi("Этап один", "Stage one"),
      emoji: "1️⃣",
      goal: bi("Цель", "Goal"),
      steps: [
        {
          id: "t-step",
          title: bi("Шаг", "Step"),
          kind: "vibe",
          why: bi("Зачем", "Why"),
          tasks: [bi("Задача 1", "Task 1"), bi("Задача 2", "Task 2")],
          done: bi("Готово, когда…", "Done when…"),
          tools: ["Expo"],
          code: "npx create-expo-app",
          links: [{ label: "Expo docs", url: "https://docs.expo.dev" }],
        },
      ],
    },
  ],
  habits: [{ id: "t-run", title: bi("Бег", "Run"), emoji: "🏃", perWeek: 3, hint: bi("30 мин", "30 min") }],
};

describe("Learn Path UI (без входа)", () => {
  test("страница трека: контент виден, чекбоксы выключены", () => {
    render(<TrackPage trackId="t" tracks={[TRACK]} />);
    expect(screen.getByRole("heading", { name: "Трек" })).toBeInTheDocument();
    expect(screen.getAllByText(/Войди, чтобы отмечать/).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: /Шаг/ }));
    const boxes = screen.getAllByRole("checkbox");
    expect(boxes).toHaveLength(2);
    boxes.forEach((b) => expect(b).toBeDisabled());
    expect(screen.getByText("npx create-expo-app").tagName).toBe("PRE");
    expect(screen.getByText("Expo")).toBeInTheDocument();
    // привычки: 7 дней, все выключены без входа
    expect(screen.getAllByRole("button", { name: /^Бег — / })).toHaveLength(7);
  });

  test("неизвестный трек — заглушка, а не падение", () => {
    render(<TrackPage trackId="nope" tracks={[TRACK]} />);
    expect(screen.getByText(/скоро появится/)).toBeInTheDocument();
  });

  test("обзор на английском", () => {
    render(
      <LangContext.Provider value="en">
        <Overview tracks={[TRACK]} />
      </LangContext.Provider>,
    );
    expect(screen.getByRole("heading", { name: "Track" })).toBeInTheDocument();
    expect(screen.getByText("Log in to see shared progress")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument();
  });
});
