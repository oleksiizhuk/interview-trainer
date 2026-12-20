// Трек «Карьера»: CV, LinkedIn, портфолио, поиск работы, собеседования, английский.
// id шагов/этапов — ключи прогресса на сервере: НЕ переименовывать.
import type { Bi, PathTrack } from "../types";

const t = (ru: string, en: string): Bi => ({ ru, en });

export const CAREER_TRACK: PathTrack = {
  id: "career",
  title: t("Карьера", "Career"),
  subtitle: t(
    "От сильного CV и LinkedIn до оффера на senior React Native.",
    "From a strong CV and LinkedIn to a senior React Native offer."
  ),
  emoji: "🎯",
  accent: "#f59e0b",
  stages: [
    /* ---------------- CV ---------------- */
    {
      id: "career-s0-cv",
      title: t("CV", "CV"),
      emoji: "📄",
      goal: t(
        "Одностраничное (максимум двухстраничное) CV на английском с измеримыми достижениями, которое читается и человеком, и ATS.",
        "A one-page (two at most) English CV with measurable achievements that reads well for both humans and ATS."
      ),
      steps: [
        {
          id: "career-cv-structure",
          title: t("Структура и ATS-friendly формат", "Structure and an ATS-friendly format"),
          kind: "life",
          why: t(
            "Рекрутер тратит на CV секунды, а ATS не умеет читать колонки, таблицы и картинки. Простая структура проходит обоих.",
            "A recruiter spends seconds on a CV, and ATS can't parse columns, tables or images. A simple structure gets past both."
          ),
          tasks: [
            t(
              "Порядок: заголовок (Senior React Native Engineer), summary 2–3 строки, опыт, навыки, образование",
              "Order: headline (Senior React Native Engineer), a 2–3 line summary, experience, skills, education"
            ),
            t(
              "Одна колонка, стандартные заголовки секций, без таблиц, иконок и фото",
              "One column, standard section headings, no tables, icons or photo"
            ),
            t(
              "Экспортировать в PDF с выделяемым текстом и проверить копированием в блокнот",
              "Export to PDF with selectable text and check it by pasting into a plain text editor"
            ),
          ],
          done: t(
            "Текст CV копируется из PDF в правильном порядке, без поломанных колонок.",
            "The CV text copies out of the PDF in the right order with no broken columns."
          ),
          estimate: t("1 вечер", "1 evening"),
        },
        {
          id: "career-cv-achievements",
          title: t("Достижения с метриками", "Achievements with metrics"),
          kind: "life",
          why: t(
            "«Разрабатывал фичи» не отличает senior от junior. Пункт «сократил cold start на 35% через …» показывает влияние и уровень.",
            "“Developed features” doesn't separate a senior from a junior. “Cut cold start by 35% by …” shows impact and level."
          ),
          tasks: [
            t(
              "Для каждой роли выписать 3–5 пунктов по формуле: действие → как → результат в цифрах",
              "For each role write 3–5 bullets with the formula: action → how → result in numbers"
            ),
            t(
              "Найти метрики: crash-free rate, время старта, время сборки/CI, размер команды, рейтинг в сторе",
              "Find metrics: crash-free rate, startup time, build/CI time, team size, store rating"
            ),
            t(
              "Добавить senior-сигналы: менторинг, архитектурные решения, ревью, работа с продуктом",
              "Add senior signals: mentoring, architecture decisions, reviews, working with product"
            ),
            t(
              "Отдать CV другу на ревью: каждый пункт должен отвечать на вопрос «и что?»",
              "Have your friend review the CV: every bullet must answer “so what?”"
            ),
          ],
          done: t(
            "У каждой роли минимум 2 пункта с цифрами, друг не нашёл «пустых» формулировок.",
            "Every role has at least 2 bullets with numbers, and your friend found no empty wording."
          ),
          estimate: t("2 вечера", "2 evenings"),
        },
        {
          id: "career-cv-tailoring",
          title: t("EN-версия и адаптация под вакансию", "EN version and tailoring per job"),
          kind: "life",
          why: t(
            "Международные компании читают CV на английском. Адаптация под вакансию (ключевые слова из описания) заметно повышает шанс пройти ATS-фильтр.",
            "International companies read CVs in English. Tailoring to the posting (keywords from the description) noticeably improves the odds of passing the ATS filter."
          ),
          tasks: [
            t(
              "Сделать мастер-версию CV на английском и проверить грамматику",
              "Make a master CV in English and check the grammar"
            ),
            t(
              "Для каждой заявки: сверить ключевые слова вакансии и переставить релевантные пункты наверх",
              "For each application: match the posting's keywords and move relevant bullets to the top"
            ),
            t(
              "Называть файлы по шаблону `Name_Surname_RN_Company.pdf`",
              "Name files with the pattern `Name_Surname_RN_Company.pdf`"
            ),
          ],
          done: t(
            "Есть мастер-CV на EN и хотя бы 2 адаптированные версии под реальные вакансии.",
            "There's a master CV in EN and at least 2 versions tailored to real postings."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
        },
      ],
    },

    /* ---------------- LinkedIn ---------------- */
    {
      id: "career-s1-linkedin",
      title: t("LinkedIn", "LinkedIn"),
      emoji: "💼",
      goal: t(
        "Профиль, по которому рекрутер находит тебя сам и сразу понимает уровень.",
        "A profile that recruiters find on their own and that shows your level at a glance."
      ),
      steps: [
        {
          id: "career-linkedin-profile",
          title: t("Дооформить профиль", "Finish the profile"),
          kind: "life",
          why: t(
            "Рекрутеры ищут по headline и навыкам, а заполненный профиль показывается в поиске выше. Это бесплатный входящий поток предложений.",
            "Recruiters search by headline and skills, and complete profiles rank higher in search. It's a free inbound stream of offers."
          ),
          tasks: [
            t(
              "Фото (нейтральный фон, лицо крупно) и баннер по теме (мобильная разработка)",
              "Photo (neutral background, face close up) and a themed banner (mobile development)"
            ),
            t(
              "Headline: «Senior React Native Engineer | TypeScript | React Native CLI | Fastlane | …» — ключевые слова, а не «ищу работу»",
              "Headline: “Senior React Native Engineer | TypeScript | React Native CLI | Fastlane | …” — keywords, not “looking for a job”"
            ),
            t(
              "About: 4–6 строк — кто ты, сильные стороны, чем гордишься, что ищешь",
              "About: 4–6 lines — who you are, strengths, what you're proud of, what you're looking for"
            ),
            t(
              "Опыт — те же пункты с метриками, что и в CV; навыки — топ-3 закрепить (React Native, TypeScript, …)",
              "Experience — the same metric-driven bullets as the CV; skills — pin the top 3 (React Native, TypeScript, …)"
            ),
          ],
          done: t(
            "Профиль заполнен на 100%, друг понимает твой уровень по первому экрану.",
            "The profile is 100% complete, and your friend understands your level from the first screen."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
          links: [{ label: "LinkedIn Help", url: "https://www.linkedin.com/help/linkedin" }],
        },
        {
          id: "career-linkedin-open-to-work",
          title: t("Open to work и рекомендации", "Open to work and recommendations"),
          kind: "life",
          why: t(
            "Настройка Open to work (видимая только рекрутерам) поднимает тебя в их поиске. Рекомендации от коллег — социальное доказательство уровня.",
            "The Open to work setting (visible to recruiters only) boosts you in their search. Recommendations from colleagues are social proof of your level."
          ),
          tasks: [
            t(
              "Включить Open to work: роли, локации/remote, видимость «только рекрутеры»",
              "Turn on Open to work: roles, locations/remote, visibility “recruiters only”"
            ),
            t(
              "Попросить 2–3 рекомендации у тимлида/коллег, предложив им тезисы",
              "Ask 2–3 team leads/colleagues for recommendations, offering them talking points"
            ),
            t(
              "Добавить 30+ релевантных контактов: рекрутеры и инженеры в целевых компаниях",
              "Connect with 30+ relevant people: recruiters and engineers at target companies"
            ),
          ],
          done: t(
            "Open to work включён, есть минимум 2 рекомендации.",
            "Open to work is on, with at least 2 recommendations."
          ),
          estimate: t("1–2 недели (ожидание рекомендаций)", "1–2 weeks (waiting for recommendations)"),
        },
        {
          id: "career-linkedin-posts",
          title: t("Посты про RN-проект", "Posts about the RN project"),
          kind: "life",
          why: t(
            "Посты о реальной работе (как настроили Maestro в CI, как сделали refresh rotation) показывают экспертизу лучше любой строки в профиле.",
            "Posts about real work (how we set up Maestro in CI, how we built refresh rotation) show expertise better than any profile line."
          ),
          tasks: [
            t(
              "Выбрать 4 темы из трека RN (монорепо, E2E, сборки, auth)",
              "Pick 4 topics from the RN track (monorepo, E2E, builds, auth)"
            ),
            t(
              "Писать короткий пост раз в 2 недели: проблема → решение → что узнал, со скриншотом или кодом",
              "Write a short post every 2 weeks: problem → solution → what you learned, with a screenshot or code"
            ),
            t(
              "Отвечать на комментарии и ставить ссылку на репозиторий",
              "Reply to comments and link to the repository"
            ),
          ],
          done: t(
            "Опубликовано 4 поста за 2 месяца.",
            "4 posts published over 2 months."
          ),
          estimate: t("1 час на пост", "1 hour per post"),
        },
      ],
    },

    /* ---------------- Портфолио ---------------- */
    {
      id: "career-s2-portfolio",
      title: t("Портфолио", "Portfolio"),
      emoji: "🗂️",
      goal: t(
        "RN-монорепо на GitHub выглядит как витрина: понятно, что сделано, как устроено и как запустить.",
        "The RN monorepo on GitHub looks like a showcase: clear what's built, how it's structured and how to run it."
      ),
      steps: [
        {
          id: "career-portfolio-readme",
          title: t("README и диаграмма архитектуры", "README and architecture diagram"),
          kind: "life",
          why: t(
            "Интервьюер откроет репозиторий на 2 минуты. README с диаграммой и списком решений показывает senior-мышление быстрее, чем код.",
            "An interviewer opens the repo for 2 minutes. A README with a diagram and a list of decisions shows senior thinking faster than code."
          ),
          tasks: [
            t(
              "README: что это, стек, скриншоты, как запустить, ссылки на ADR",
              "README: what it is, stack, screenshots, how to run it, links to ADRs"
            ),
            t(
              "Нарисовать диаграмму в Mermaid прямо в README (apps, packages, API, CI, Fastlane)",
              "Draw a Mermaid diagram right in the README (apps, packages, API, CI, Fastlane)"
            ),
            t(
              "Добавить бейджи CI и раздел «Что я бы сделал дальше»",
              "Add CI badges and a “What I'd do next” section"
            ),
          ],
          done: t(
            "Незнакомый человек по README понимает архитектуру за 2 минуты.",
            "A stranger understands the architecture from the README in 2 minutes."
          ),
          estimate: t("1 вечер", "1 evening"),
          code: "```mermaid\nflowchart LR\n  mobile[apps/mobile] --> shared[packages/shared]\n  web[apps/web] --> shared\n  api[apps/api] --> shared\n  mobile --> api\n  web --> api\n```",
          links: [
            {
              label: "GitHub: creating diagrams",
              url: "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams",
            },
          ],
        },
        {
          id: "career-portfolio-demo",
          title: t("Демо-видео и профиль GitHub", "Demo video and GitHub profile"),
          kind: "life",
          why: t(
            "Мало кто будет собирать приложение, чтобы его посмотреть, а видео на 60–90 секунд смотрят все. Закреплённый репозиторий в профиле — первое, что видят.",
            "Few people will build the app to see it, but everyone watches a 60–90 second video. A pinned repo on your profile is the first thing they see."
          ),
          tasks: [
            t(
              "Записать видео 60–90 секунд: логин, главные экраны, push, офлайн",
              "Record a 60–90 second video: login, main screens, push, offline"
            ),
            t(
              "Вставить GIF/видео в README и в LinkedIn (раздел Featured)",
              "Embed the GIF/video in the README and in LinkedIn (Featured section)"
            ),
            t(
              "Закрепить репозиторий на GitHub-профиле, добавить profile README",
              "Pin the repo on your GitHub profile and add a profile README"
            ),
          ],
          done: t(
            "Видео есть в README и LinkedIn, репозиторий закреплён.",
            "The video is in the README and on LinkedIn, and the repo is pinned."
          ),
          estimate: t("1 вечер", "1 evening"),
          links: [
            {
              label: "GitHub: profile README",
              url: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme",
            },
          ],
        },
      ],
    },

    /* ---------------- Поиск работы ---------------- */
    {
      id: "career-s3-job-search",
      title: t("Поиск работы", "Job search"),
      emoji: "🔎",
      goal: t(
        "Поиск — это воронка с цифрами: список компаний, трекинг откликов, регулярные действия каждую неделю.",
        "The search is a funnel with numbers: a company list, application tracking and regular weekly actions."
      ),
      steps: [
        {
          id: "career-search-targets",
          title: t("Список целевых компаний", "Target company list"),
          kind: "life",
          why: t(
            "Рассылка CV на всё подряд даёт мало ответов. Список из 20–30 компаний, где реально используют RN, позволяет готовиться точечно.",
            "Sending your CV everywhere yields few replies. A list of 20–30 companies that actually use RN lets you prepare in a targeted way."
          ),
          tasks: [
            t(
              "Составить список 20–30 компаний с RN-приложениями (продукт, remote/локация, вилка)",
              "Build a list of 20–30 companies with RN apps (product, remote/location, salary range)"
            ),
            t(
              "Разбить на 3 уровня: мечта / хорошие / тренировочные",
              "Split into 3 tiers: dream / good / practice"
            ),
            t(
              "Начинать с тренировочных, чтобы разогреться перед компаниями мечты",
              "Start with the practice tier to warm up before the dream companies"
            ),
          ],
          done: t(
            "Список из 20+ компаний с уровнями лежит в таблице.",
            "A list of 20+ companies with tiers is in a spreadsheet."
          ),
          estimate: t("1–2 вечера", "1–2 evenings"),
        },
        {
          id: "career-search-pipeline",
          title: t("Трекинг воронки и outreach", "Funnel tracking and outreach"),
          kind: "life",
          why: t(
            "Трекинг показывает, где воронка «течёт»: нет ответов — проблема в CV, валишься на технике — в подготовке. Рекомендация от сотрудника срабатывает чаще холодного отклика.",
            "Tracking shows where the funnel leaks: no replies means the CV, failing tech rounds means preparation. An employee referral works more often than a cold application."
          ),
          tasks: [
            t(
              "Таблица/доска: компания, дата, источник, статус (applied → screen → tech → final → offer/reject), следующий шаг",
              "A sheet/board: company, date, source, status (applied → screen → tech → final → offer/reject), next step"
            ),
            t(
              "Каждую неделю: 5–10 откликов + 3 личных сообщения инженерам/рекрутерам",
              "Every week: 5–10 applications + 3 personal messages to engineers/recruiters"
            ),
            t(
              "После каждого отказа записывать причину и вывод",
              "After every rejection, note the reason and the takeaway"
            ),
            t(
              "Раз в неделю созвон с другом: цифры воронки и план на следующую неделю",
              "Weekly call with your friend: funnel numbers and next week's plan"
            ),
          ],
          done: t(
            "4 недели подряд таблица обновляется, видна конверсия по этапам.",
            "The sheet is updated 4 weeks in a row, with conversion per stage visible."
          ),
          estimate: t("30 минут в день", "30 minutes a day"),
        },
      ],
    },

    /* ---------------- Собеседования ---------------- */
    {
      id: "career-s4-interviews",
      title: t("Подготовка к собеседованиям", "Interview preparation"),
      emoji: "🎤",
      goal: t(
        "Уверенно проходить технические, live coding и behavioral-раунды на senior-уровне.",
        "Pass technical, live coding and behavioral rounds confidently at a senior level."
      ),
      steps: [
        {
          id: "career-interview-trainer",
          title: t("Теория в интервью-тренажёре", "Theory in the interview trainer"),
          kind: "life",
          why: t(
            "Тренажёр уже покрывает JS Core, React, Redux, RN, TypeScript и senior-ассессмент. Регулярные короткие сессии полезнее редких марафонов.",
            "The trainer already covers JS Core, React, Redux, RN, TypeScript and the senior assessment. Regular short sessions beat rare marathons."
          ),
          tasks: [
            t(
              "Каждый день — квиз на 10 вопросов, разбирать все ошибки",
              "Every day — a 10-question quiz, review every mistake"
            ),
            t(
              "Пройти темы по чеклисту: сначала предсказать ответ, потом проверить",
              "Go through topics by the checklist: predict the answer first, then check"
            ),
            t(
              "Решить live coding задачи и упражнения code review в тренажёре",
              "Solve the live coding tasks and code review exercises in the trainer"
            ),
          ],
          done: t(
            "Квиз на 50 вопросов стабильно проходится на 85%+.",
            "The 50-question quiz is consistently passed at 85%+."
          ),
          estimate: t("20–30 минут в день", "20–30 minutes a day"),
          links: [{ label: "Interview trainer", url: "https://oleksiizhuk.github.io/interview-trainer/" }],
        },
        {
          id: "career-interview-stories",
          title: t("Истории по STAR и system design", "STAR stories and system design"),
          kind: "life",
          why: t(
            "Senior-раунды проверяют не только знания, но и решения: конфликты, ответственность, архитектура. Заготовленные истории избавляют от импровизации под стрессом.",
            "Senior rounds test decisions, not just knowledge: conflicts, ownership, architecture. Prepared stories remove improvisation under stress."
          ),
          tasks: [
            t(
              "Записать 6–8 историй по STAR в разделе «Ассессмент → My stories» тренажёра",
              "Write 6–8 STAR stories in the trainer's “Assessment → My stories” page"
            ),
            t(
              "Подготовить рассказ об архитектуре RN-монорепо на 5 минут: решения и trade-offs",
              "Prepare a 5-minute walkthrough of the RN monorepo architecture: decisions and trade-offs"
            ),
            t(
              "Разобрать 3 задачи mobile system design (лента, чат, офлайн-синхронизация)",
              "Work through 3 mobile system design problems (feed, chat, offline sync)"
            ),
          ],
          done: t(
            "Каждую историю можешь рассказать за 2 минуты без бумажки.",
            "You can tell every story in 2 minutes without notes."
          ),
          estimate: t("1 неделя", "1 week"),
        },
        {
          id: "career-interview-mocks",
          title: t("Mock-собеседования с другом", "Mock interviews with your friend"),
          kind: "life",
          why: t(
            "Знать ответ и сказать его вслух под таймером — разные навыки. Обмен mock-интервью с другом бесплатный и даёт честную обратную связь.",
            "Knowing the answer and saying it out loud under a timer are different skills. Swapping mock interviews with your friend is free and gives honest feedback."
          ),
          tasks: [
            t(
              "Раз в неделю — mock на 45 минут: по очереди интервьюер и кандидат",
              "Weekly — a 45-minute mock: take turns as interviewer and candidate"
            ),
            t(
              "Использовать устную панель с таймером из раздела «Ассессмент»",
              "Use the oral panel with a timer from the Assessment section"
            ),
            t(
              "Записывать фидбэк: что было сильным, что улучшить к следующему разу",
              "Write down feedback: what was strong, what to improve next time"
            ),
          ],
          done: t(
            "Проведено 6 mock-интервью, фидбэк по каждому записан.",
            "6 mock interviews done, with feedback recorded for each."
          ),
          estimate: t("1 час в неделю", "1 hour a week"),
        },
      ],
    },

    /* ---------------- Английский ---------------- */
    {
      id: "career-s5-english",
      title: t("Английский для собеседований", "English for interviews"),
      emoji: "🗣️",
      goal: t(
        "Свободно рассказывать о себе, проектах и технических решениях на английском.",
        "Talk freely about yourself, your projects and technical decisions in English."
      ),
      steps: [
        {
          id: "career-english-pitch",
          title: t("Self-presentation и истории на английском", "Self-presentation and stories in English"),
          kind: "life",
          why: t(
            "Первые 2 минуты собеседования — «Tell me about yourself», и они задают тон всему разговору. Отрепетированный рассказ снимает волнение.",
            "The first 2 minutes of an interview are “Tell me about yourself”, and they set the tone for the whole talk. A rehearsed pitch removes nerves."
          ),
          tasks: [
            t(
              "Написать self-presentation на 90 секунд: опыт, сильные стороны, почему эта роль",
              "Write a 90-second self-presentation: experience, strengths, why this role"
            ),
            t(
              "Перевести 3 главные STAR-истории на английский",
              "Translate your top 3 STAR stories into English"
            ),
            t(
              "Записать себя на видео, пересмотреть, повторить, пока не звучит естественно",
              "Record yourself on video, rewatch, repeat until it sounds natural"
            ),
          ],
          done: t(
            "Self-presentation рассказывается без пауз и бумажки, записано финальное видео.",
            "The self-presentation flows without pauses or notes, and a final video is recorded."
          ),
          estimate: t("1 неделя", "1 week"),
        },
        {
          id: "career-english-practice",
          title: t("Регулярная разговорная практика", "Regular speaking practice"),
          kind: "life",
          why: t(
            "Технический словарь забывается без практики. Короткие регулярные сессии и раздел «Английский» в тренажёре держат язык в тонусе.",
            "Technical vocabulary fades without practice. Short regular sessions and the trainer's English section keep the language in shape."
          ),
          tasks: [
            t(
              "2 раза в неделю — 15 минут карточек и spaced review в разделе «Английский» тренажёра",
              "Twice a week — 15 minutes of cards and spaced review in the trainer's English section"
            ),
            t(
              "Раз в неделю проводить mock с другом полностью на английском",
              "Once a week run the mock with your friend entirely in English"
            ),
            t(
              "Объяснять вслух по-английски одну техническую тему в день (2–3 минуты)",
              "Explain one technical topic out loud in English each day (2–3 minutes)"
            ),
          ],
          done: t(
            "Mock-интервью на английском проходит без перехода на русский.",
            "A mock interview in English goes through without switching to Russian."
          ),
          estimate: t("Постоянно, 2–3 часа в неделю", "Ongoing, 2–3 hours a week"),
        },
      ],
    },
  ],
};
