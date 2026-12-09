// Трек «Здоровье и энергия». Никаких медицинских советов, доз и названий препаратов —
// только шаги «обсудить с врачом» и бытовые привычки.
// id шагов/этапов/привычек — ключи прогресса на сервере: НЕ переименовывать.
import type { Bi, PathTrack } from "../types";

const t = (ru: string, en: string): Bi => ({ ru, en });

export const HEALTH_TRACK: PathTrack = {
  id: "health",
  title: t("Здоровье и энергия", "Health and energy"),
  subtitle: t(
    "Зал, прогулки, сон и ментальное здоровье — фундамент, на котором держится учёба.",
    "Gym, walks, sleep and mental health — the foundation that keeps learning going."
  ),
  emoji: "💪",
  accent: "#4ade80",
  stages: [
    /* ---------------- База ---------------- */
    {
      id: "health-s0-base",
      title: t("База", "Baseline"),
      emoji: "🩺",
      goal: t(
        "Понять стартовую точку: анализы в порядке, сон по расписанию.",
        "Know the starting point: check-up done, sleep on a schedule."
      ),
      steps: [
        {
          id: "health-checkup",
          title: t("Чек-ап у врача", "Check-up with a doctor"),
          kind: "life",
          why: t(
            "Перед возвращением к нагрузкам полезно знать, что с организмом всё в порядке. Анализы — объективная точка отсчёта, с которой потом можно сравнивать.",
            "Before getting back to training it helps to know your body is fine. Lab results are an objective baseline to compare against later."
          ),
          tasks: [
            t(
              "Записаться к терапевту / семейному врачу на плановый осмотр",
              "Book a routine check-up with a GP / family doctor"
            ),
            t(
              "Сдать анализы, которые назначит врач (общий анализ крови и то, что он сочтёт нужным)",
              "Do the lab tests the doctor orders (a complete blood count and whatever else they consider necessary)"
            ),
            t(
              "Спросить врача, есть ли ограничения для силовых тренировок",
              "Ask the doctor whether there are any restrictions for strength training"
            ),
            t(
              "Сохранить результаты в одну папку, поставить напоминание о повторном чек-апе через год",
              "Keep the results in one folder and set a reminder for the next check-up in a year"
            ),
          ],
          done: t(
            "Приём состоялся, результаты на руках, рекомендации врача записаны.",
            "The appointment happened, results are in hand and the doctor's recommendations are written down."
          ),
          estimate: t("1–2 недели (с ожиданием записи)", "1–2 weeks (including waiting for an appointment)"),
        },
        {
          id: "health-sleep-routine",
          title: t("Режим сна", "Sleep routine"),
          kind: "life",
          why: t(
            "Недосып съедает память и концентрацию сильнее, чем кажется: учёба после 5 часов сна почти не усваивается. Стабильное время отбоя проще, чем «спать больше».",
            "Sleep loss hurts memory and focus more than it seems: studying after 5 hours of sleep barely sticks. A consistent bedtime is easier than “sleeping more”."
          ),
          tasks: [
            t(
              "Выбрать фиксированное время отбоя и подъёма (±30 минут, в том числе в выходные)",
              "Pick a fixed bedtime and wake-up time (±30 minutes, weekends included)"
            ),
            t(
              "Поставить напоминание за 45 минут до сна: экраны в сторону, свет приглушить",
              "Set a reminder 45 minutes before bed: screens away, lights dimmed"
            ),
            t(
              "Не пить кофе после 15:00 в течение двух недель и сравнить самочувствие",
              "Skip coffee after 3 pm for two weeks and compare how you feel"
            ),
            t(
              "Отмечать сон 7+ часов в трекере привычек ниже",
              "Mark 7+ hours of sleep in the habit tracker below"
            ),
          ],
          done: t(
            "Две недели подряд минимум 5 ночей из 7 — сон 7+ часов.",
            "Two weeks in a row with at least 5 of 7 nights at 7+ hours of sleep."
          ),
          estimate: t("2 недели", "2 weeks"),
        },
      ],
    },

    /* ---------------- Зал ---------------- */
    {
      id: "health-s1-gym",
      title: t("Зал", "Gym"),
      emoji: "🏋️",
      goal: t(
        "Стабильно 3 тренировки в неделю по простой full-body программе с прогрессом в весах.",
        "A steady 3 workouts a week on a simple full-body program with progress in the weights."
      ),
      steps: [
        {
          id: "health-gym-restart",
          title: t("Возвращение: 3 раза в неделю", "Comeback: 3 times a week"),
          kind: "life",
          why: t(
            "Самое сложное — регулярность, а не программа. Фиксированные дни в календаре убирают ежедневный выбор «идти или нет».",
            "The hardest part is consistency, not the program. Fixed days in the calendar remove the daily “go or not” decision."
          ),
          tasks: [
            t(
              "Выбрать 3 фиксированных дня (например, пн/ср/пт) и внести в календарь как встречи",
              "Pick 3 fixed days (e.g. Mon/Wed/Fri) and add them to the calendar as meetings"
            ),
            t(
              "Первые 2 недели работать с лёгкими весами — цель вернуть привычку, а не рекорды",
              "Use light weights for the first 2 weeks — the goal is the habit, not records"
            ),
            t(
              "Собрать сумку с вечера перед тренировкой",
              "Pack the gym bag the evening before"
            ),
          ],
          done: t(
            "4 недели подряд по 3 тренировки без пропусков.",
            "4 weeks in a row with 3 workouts and no misses."
          ),
          estimate: t("4 недели", "4 weeks"),
        },
        {
          id: "health-gym-program",
          title: t("Full-body программа и техника", "Full-body program and technique"),
          kind: "life",
          why: t(
            "Простая программа из базовых движений (присед, жим, тяга, подтягивания) даёт результат и не требует часов в зале. Техника важнее веса — она защищает от травм.",
            "A simple program of compound lifts (squat, press, row, pull-ups) delivers results without hours in the gym. Technique matters more than weight — it prevents injuries."
          ),
          tasks: [
            t(
              "Составить программу A/B: по 4–5 базовых упражнений, 3 подхода по 8–12 повторений",
              "Write an A/B program: 4–5 compound exercises each, 3 sets of 8–12 reps"
            ),
            t(
              "Взять 1–2 занятия с тренером, чтобы поставить технику в базовых движениях",
              "Book 1–2 sessions with a coach to set up technique in the main lifts"
            ),
            t(
              "Снимать на видео рабочий подход раз в неделю и сравнивать технику",
              "Film a working set once a week and compare technique"
            ),
          ],
          done: t(
            "Программа записана, техника базовых упражнений проверена тренером.",
            "The program is written down and the main lifts' technique is checked by a coach."
          ),
          estimate: t("1–2 недели", "1–2 weeks"),
        },
        {
          id: "health-gym-progress",
          title: t("Прогрессия нагрузок и дневник", "Progressive overload and a log"),
          kind: "life",
          why: t(
            "Без записи веса прогресс — это ощущения. Дневник показывает, когда добавить вес, а когда отдохнуть.",
            "Without logging weights, progress is just a feeling. A log shows when to add weight and when to rest."
          ),
          tasks: [
            t(
              "Записывать каждую тренировку: упражнение, вес, повторения (приложение или таблица)",
              "Log every workout: exercise, weight, reps (an app or a spreadsheet)"
            ),
            t(
              "Правило: сделал все подходы на верхней границе повторений — добавить минимальный шаг веса",
              "Rule: when all sets hit the top of the rep range, add the smallest weight step"
            ),
            t(
              "Раз в 6–8 недель — разгрузочная неделя с меньшим объёмом",
              "Every 6–8 weeks — a deload week with less volume"
            ),
          ],
          done: t(
            "За 8 недель рабочие веса в базовых упражнениях выросли, и это видно в дневнике.",
            "Over 8 weeks the working weights in the main lifts went up, and the log shows it."
          ),
          estimate: t("8 недель", "8 weeks"),
        },
      ],
    },

    /* ---------------- Движение ---------------- */
    {
      id: "health-s2-movement",
      title: t("Движение и отдых мозга", "Movement and brain rest"),
      emoji: "🚶",
      goal: t(
        "Каждый день на улице, а учёба идёт блоками с прогулками между ними.",
        "Outdoors every day, and studying happens in blocks with walks in between."
      ),
      steps: [
        {
          id: "health-daily-walk",
          title: t("Ежедневная прогулка", "Daily walk"),
          kind: "life",
          why: t(
            "Прогулка на свежем воздухе снижает стресс и улучшает сон. Дневной свет утром помогает выровнять режим.",
            "A walk outdoors lowers stress and improves sleep. Morning daylight helps keep the sleep schedule steady."
          ),
          tasks: [
            t(
              "Выбрать постоянное время для прогулки 30+ минут (утро или обед)",
              "Choose a fixed time for a 30+ minute walk (morning or lunch)"
            ),
            t(
              "Поставить цель по шагам (например, 8 000 в день) и смотреть недельное среднее, а не каждый день",
              "Set a step goal (e.g. 8,000 a day) and track the weekly average, not each day"
            ),
            t(
              "Раз в неделю гулять с другом и обсуждать прогресс по плану",
              "Once a week walk with your friend and discuss progress on the plan"
            ),
          ],
          done: t(
            "Недельное среднее по шагам выше цели 3 недели подряд.",
            "The weekly step average is above the goal 3 weeks in a row."
          ),
          estimate: t("3 недели", "3 weeks"),
          links: [
            { label: "WHO: physical activity", url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity" },
          ],
        },
        {
          id: "health-study-rhythm",
          title: t("Ритм 50/10 с прогулкой", "50/10 rhythm with a walk"),
          kind: "life",
          why: t(
            "Мозг устаёт от непрерывной концентрации: перерыв на ходьбу без телефона даёт ему разгрузиться, и следующий блок проходит продуктивнее.",
            "The brain tires from continuous focus: a walking break without the phone lets it reset, and the next block goes better."
          ),
          tasks: [
            t(
              "Учиться блоками по 50 минут с таймером",
              "Study in 50-minute blocks with a timer"
            ),
            t(
              "В 10-минутный перерыв — встать и пройтись (улица, лестница), без телефона и ленты",
              "In the 10-minute break — stand up and walk (outside, stairs), no phone, no feeds"
            ),
            t(
              "После 3 блоков — длинный перерыв 30 минут с едой или прогулкой",
              "After 3 blocks — a long 30-minute break with food or a walk"
            ),
          ],
          done: t(
            "Неделю все учебные сессии прошли в ритме 50/10, отмечено в трекере привычек.",
            "For a week every study session followed the 50/10 rhythm, marked in the habit tracker."
          ),
          estimate: t("1 неделя на привыкание", "1 week to get used to it"),
        },
      ],
    },

    /* ---------------- Ментальное здоровье ---------------- */
    {
      id: "health-s3-mental",
      title: t("Ментальное здоровье", "Mental health"),
      emoji: "🧠",
      goal: t(
        "Спокойно и под контролем врача закрыть вопрос с антидепрессантами — в своём темпе и безопасно.",
        "Close the antidepressant question calmly and under a doctor's supervision — at your own pace and safely."
      ),
      steps: [
        {
          id: "health-mental-appointment",
          title: t("Запись к своему врачу", "Booking your doctor"),
          kind: "life",
          why: t(
            "Решение продолжать, менять или постепенно заканчивать лечение принимается только вместе с психиатром или лечащим врачом. Записаться — уже половина дела.",
            "Deciding to continue, adjust or gradually finish treatment is made only together with your psychiatrist or treating doctor. Booking the visit is already half the work."
          ),
          tasks: [
            t(
              "Записаться к своему психиатру / лечащему врачу (или найти нового, если прежний недоступен)",
              "Book your psychiatrist / treating doctor (or find a new one if the previous one isn't available)"
            ),
            t(
              "До визита ничего не менять в лечении самостоятельно",
              "Don't change anything in your treatment on your own before the visit"
            ),
            t(
              "Поставить дату визита в календарь и напоминание за день",
              "Put the visit date in the calendar with a reminder a day before"
            ),
          ],
          done: t(
            "Дата приёма назначена и стоит в календаре.",
            "The appointment date is set and in the calendar."
          ),
          estimate: t("1 вечер", "1 evening"),
        },
        {
          id: "health-mental-questions",
          title: t("Подготовить вопросы к визиту", "Prepare questions for the visit"),
          kind: "life",
          why: t(
            "На приёме легко растеряться и забыть главное. Список вопросов и короткие заметки о самочувствии помогают врачу принять решение вместе с тобой.",
            "It's easy to get flustered at an appointment and forget the main points. A list of questions and short notes on how you feel help the doctor decide together with you."
          ),
          tasks: [
            t(
              "Записать, как ты себя чувствуешь последние 2–4 недели: настроение, сон, энергия",
              "Write down how you've felt over the last 2–4 weeks: mood, sleep, energy"
            ),
            t(
              "Подготовить вопросы: продолжать ли лечение, нужна ли корректировка, возможно ли постепенное завершение и как оно будет выглядеть",
              "Prepare questions: whether to continue, whether an adjustment is needed, whether a gradual finish is possible and what it would look like"
            ),
            t(
              "Спросить, какие изменения самочувствия нормальны, а при каких нужно сразу связаться с врачом",
              "Ask which changes in how you feel are expected and which mean you should contact the doctor right away"
            ),
            t(
              "Спросить, как связаться с врачом между визитами",
              "Ask how to reach the doctor between visits"
            ),
          ],
          done: t(
            "Заметки и список вопросов готовы и лежат в телефоне к дню визита.",
            "Notes and the question list are ready on your phone for the day of the visit."
          ),
          estimate: t("1 вечер", "1 evening"),
        },
        {
          id: "health-mental-plan",
          title: t("Следовать согласованному плану", "Follow the agreed plan"),
          kind: "life",
          why: t(
            "Резкая самостоятельная отмена может вызвать неприятные симптомы и откат, поэтому любые изменения идут только по плану врача и под его наблюдением.",
            "Stopping abruptly on your own can cause unpleasant symptoms and a setback, so any change follows only the doctor's plan and under their supervision."
          ),
          tasks: [
            t(
              "Записать план, согласованный с врачом, своими словами (что, когда, следующий контроль)",
              "Write down the plan agreed with the doctor in your own words (what, when, next check-in)"
            ),
            t(
              "Никогда не прекращать приём резко и не менять схему самостоятельно",
              "Never stop abruptly or change the regimen on your own"
            ),
            t(
              "Вести короткий дневник самочувствия (1–2 строки в день) — пригодится на контрольном визите",
              "Keep a short wellbeing journal (1–2 lines a day) — useful at the follow-up visit"
            ),
            t(
              "Рассказать близкому человеку или другу о плане, чтобы было с кем поговорить",
              "Tell someone close or your friend about the plan so you have someone to talk to"
            ),
          ],
          done: t(
            "План записан, ты следуешь ему и ведёшь дневник самочувствия.",
            "The plan is written down, you follow it and keep the wellbeing journal."
          ),
          estimate: t("Сколько скажет врач", "As long as the doctor says"),
          links: [{ label: "WHO: depression", url: "https://www.who.int/news-room/fact-sheets/detail/depression" }],
        },
        {
          id: "health-mental-followup",
          title: t("Контрольный визит и сигналы", "Follow-up visit and warning signs"),
          kind: "life",
          why: t(
            "Контрольный визит показывает, работает ли план. Просить помощи раньше срока — нормально и правильно, а не слабость.",
            "A follow-up visit shows whether the plan works. Asking for help before it's due is normal and right, not a weakness."
          ),
          tasks: [
            t(
              "Записаться на контрольный визит в срок, который назвал врач",
              "Book the follow-up visit at the time the doctor named"
            ),
            t(
              "Связаться с врачом раньше, если настроение, сон или тревога заметно ухудшились на несколько дней",
              "Contact the doctor earlier if mood, sleep or anxiety noticeably worsen for several days"
            ),
            t(
              "Сохранить в телефоне номер экстренной помощи и кризисной линии своей страны — при мыслях о том, чтобы навредить себе, звонить сразу",
              "Save your country's emergency number and crisis line on your phone — call right away if you have thoughts of harming yourself"
            ),
          ],
          done: t(
            "Контрольный визит состоялся, и вопрос закрыт так, как вы решили вместе с врачом.",
            "The follow-up visit happened, and the question is closed the way you and the doctor decided together."
          ),
          estimate: t("По графику врача", "On the doctor's schedule"),
        },
      ],
    },
  ],
  habits: [
    {
      id: "health-habit-gym",
      title: t("Зал", "Gym"),
      emoji: "🏋️",
      perWeek: 3,
      hint: t("Full-body тренировка по программе, записать веса в дневник.", "A full-body workout from the program; log the weights."),
    },
    {
      id: "health-habit-walk",
      title: t("Прогулка на улице 30+ мин", "Outdoor walk 30+ min"),
      emoji: "🌳",
      perWeek: 7,
      hint: t("Лучше утром или в обед, при дневном свете.", "Ideally in the morning or at lunch, in daylight."),
    },
    {
      id: "health-habit-study-breaks",
      title: t("Прогулки между учёбой (50/10)", "Walks between study blocks (50/10)"),
      emoji: "🚶",
      perWeek: 5,
      hint: t("В каждом перерыве встать и пройтись без телефона.", "Every break: stand up and walk, no phone."),
    },
    {
      id: "health-habit-sleep",
      title: t("Сон 7+ часов", "Sleep 7+ hours"),
      emoji: "😴",
      perWeek: 7,
      hint: t("Отбой в одно и то же время, экраны — за 45 минут до сна.", "Same bedtime every night; screens off 45 minutes before."),
    },
    {
      id: "health-habit-screen-off",
      title: t("Вечер без экранов", "Screen-free evening"),
      emoji: "📵",
      perWeek: 4,
      hint: t("Последний час перед сном — книга, растяжка или разговор, без телефона.", "The last hour before bed — a book, stretching or a chat, no phone."),
    },
  ],
};
