const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Включить светлую тему" : "Включить ночную тему",
  );
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeLabel.textContent = isDark ? "Светлая тема" : "Ночной режим";
}

applyTheme(localStorage.getItem("gamesense-theme") === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("gamesense-theme", nextTheme);
  applyTheme(nextTheme);
});

const topicContent = {
  focus: {
    title: "Навык в игре ≠ навык везде",
    copy: "Тренировка внимания внутри игры не гарантирует такой же эффект в учёбе или повседневных задачах.",
    link: "#science",
  },
  mood: {
    title: "Отдых должен оставаться отдыхом",
    copy: "Игра может приносить удовольствие и помогать переключиться. Важно, чтобы она не вытесняла общение и другие способы отдыха.",
    link: "#balance",
  },
  sleep: {
    title: "Сон — часть игрового баланса",
    copy: "Если из-за игры регулярно не хватает сна или страдают повседневные дела, это сигнал пересмотреть режим.",
    link: "#balance",
  },
};

const topicButtons = document.querySelectorAll(".topic-button");
const topicTitle = document.querySelector("#topic-title");
const topicCopy = document.querySelector("#topic-copy");
const topicSource = document.querySelector("#topic-source");

topicButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const topic = topicContent[button.dataset.topic];
    if (!topic) return;

    topicButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    topicTitle.textContent = topic.title;
    topicCopy.textContent = topic.copy;
    topicSource.href = topic.link;
  });
  button.setAttribute(
    "aria-pressed",
    String(button.classList.contains("selected")),
  );
});

const infoDialog = document.querySelector("#info-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogBody = document.querySelector("#dialog-body");

document.querySelectorAll(".open-dialog").forEach((button) => {
  button.addEventListener("click", () => {
    const template = document.getElementById(button.dataset.dialog);
    if (!template) {
      throw new Error(`Missing dialog content: ${button.dataset.dialog}`);
    }

    const heading = template.content.querySelector("h3");
    if (!heading) {
      throw new Error(`Dialog has no heading: ${button.dataset.dialog}`);
    }

    dialogTitle.textContent = heading.textContent;
    dialogBody.replaceChildren(
      ...Array.from(template.content.children)
        .filter((element) => element !== heading)
        .map((element) => element.cloneNode(true)),
    );
    infoDialog.showModal();
  });
});

document
  .querySelector(".dialog-close")
  .addEventListener("click", () => infoDialog.close());

infoDialog.addEventListener("click", (event) => {
  if (event.target === infoDialog) infoDialog.close();
});

const eras = {
  "1958": {
    label: "Первые эксперименты",
    title: "Игра на экране осциллографа",
    copy: "В лаборатории Brookhaven физик William Higinbotham создал Tennis for Two: посетители играли в электронный теннис с помощью отдельных контроллеров.",
    source: "Источник: Brookhaven National Laboratory",
    href: "https://www.bnl.gov/about/history/firstvideo.php",
  },
  "1977": {
    label: "Игры приходят домой",
    title: "Домашняя игровая система",
    copy: "Nintendo выпустила TV Game 15 и TV Game 6 — свои первые домашние игровые системы. Игры постепенно стали частью домашнего досуга.",
    source: "Источник: история Nintendo",
    href: "https://www.nintendo.co.jp/corporate/en/history/index.html",
  },
  "1983": {
    label: "Новая эра консолей",
    title: "Появляется Famicom",
    copy: "Nintendo запустила Family Computer в Японии. За пределами страны система стала известна как Nintendo Entertainment System (NES).",
    source: "Источник: история Nintendo",
    href: "https://www.nintendo.co.jp/corporate/en/history/index.html",
  },
  "1994": {
    label: "3D и игры на CD",
    title: "Дебют PlayStation",
    copy: "Первая PlayStation вышла в Японии в декабре 1994 года. CD-формат и возможности 3D помогли создавать более крупные и кинематографичные игровые миры.",
    source: "Источник: история PlayStation",
    href: "https://www.playstation.com/en-us/playstation-history/",
  },
  today: {
    label: "Сейчас",
    title: "Игры — это ещё и сообщества",
    copy: "Сегодня люди играют на консолях, ПК и телефонах, создают свои игры, смотрят трансляции и встречаются на турнирах по всему миру.",
    source: "Пример: международные игровые турниры Evo",
    href: "https://www.evo.gg/",
  },
};

const eraTabs = [...document.querySelectorAll(".era-tab")];
const eraYear = document.querySelector("#era-year");
const eraLabel = document.querySelector("#era-label");
const eraTitle = document.querySelector("#era-title");
const eraCopy = document.querySelector("#era-copy");
const eraSource = document.querySelector("#era-source");

function selectEra(tab) {
  const era = eras[tab.dataset.era];
  if (!era) return;

  eraTabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("selected", selected);
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });

  eraYear.textContent = tab.textContent;
  eraYear.classList.toggle("era-year-label", tab.dataset.era === "today");
  eraLabel.textContent = era.label;
  eraTitle.textContent = era.title;
  eraCopy.textContent = era.copy;
  eraSource.textContent = era.source;
  eraSource.href = era.href;
}

eraTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectEra(tab));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + eraTabs.length) % eraTabs.length;
    eraTabs[nextIndex].focus();
    selectEra(eraTabs[nextIndex]);
  });
  tab.tabIndex = tab.classList.contains("selected") ? 0 : -1;
});

const metricData = {
  revenue: {
    period:
      "Финансовый год до марта 2025 · Valve: внешняя оценка за 2025 · млрд долларов США",
    caveat:
      "Nintendo и Sony пересчитаны по среднему курсу ¥152,48 за $1. Оценка Valve внешняя, за 2025 год, неофициальная и не подтверждена аудированной отчётностью. Это выручка, а не чистая прибыль; Nintendo показывает всю компанию, Sony — игровой сегмент.",
    companies: [
      {
        name: "Nintendo",
        value: "$7,64 млрд",
        amount: 7.64,
        context: "Около $7,64 млрд консолидированной выручки за год до марта 2025.",
        detail:
          "Публичная выручка всей Nintendo за год. Сумма приблизительно пересчитана в доллары по среднему курсу ¥152,48 за $1.",
        source: "https://www.nintendo.co.jp/ir/en/finance/highlight/index.html",
        sourceLabel: "Финансовые данные Nintendo",
      },
      {
        name: "Sony · игровой сегмент",
        value: "$30,63 млрд",
        amount: 30.63,
        context: "Около $30,63 млрд у игрового сегмента за год до марта 2025.",
        detail:
          "Это выручка игрового сегмента Sony Group, а не всей Sony. Сумма приблизительно пересчитана по среднему курсу ¥152,48 за $1.",
        source:
          "https://www.sony.com/en/SonyInfo/IR/library/presen/er/archive.html",
        sourceLabel: "Финансовые отчёты Sony",
      },
      {
        name: "Valve · Steam",
        value: "≈$4 млрд+*",
        amount: 4,
        context:
          "Оценка Alinea Analytics на 13 ноября 2025 года: Steam-доля Valve, не официальный годовой отчёт.",
        detail:
          "Tom's Hardware цитирует оценку руководителя аналитической фирмы Alinea Analytics: более $4 млрд Valve получила от Steam к 13 ноября 2025 года. Это внешняя оценка, а не подтверждённая отчётность Valve; валовые продажи Steam (около $16,2 млрд на тот момент) — не то же самое, что доход Valve.",
        source:
          "https://www.tomshardware.com/video-games/pc-gaming/valve-makes-almost-usd50-million-per-employee-raking-in-more-cash-per-person-than-google-amazon-or-microsoft-gaming-giants-350-employees-on-track-to-generate-usd17-billion-this-year",
        sourceLabel: "Tom's Hardware об оценке Alinea Analytics",
      },
    ],
  },
  activity: {
    period: "Последние доступные официальные показатели · разные типы метрик",
    caveat:
      "Эти цифры нельзя сравнивать как рейтинг: продажи устройств не равны активным аккаунтам, а живой счётчик Steam показывает онлайн в конкретный момент.",
    companies: [
      {
        name: "Nintendo",
        value: "183,55 млн устройств",
        amount: null,
        context:
          "Switch + Switch 2 продано суммарно к 30 сентября 2026 года; это не число активных игроков.",
        detail:
          "Nintendo сообщает продажи устройств: 157,20 млн Nintendo Switch и 26,35 млн Nintendo Switch 2. Проданные консоли не означают, что все владельцы активны сейчас.",
        source: "https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html",
        sourceLabel: "Продажи устройств Nintendo",
      },
      {
        name: "PlayStation",
        value: "127 млн MAU",
        amount: null,
        context:
          "Ежемесячно активные пользователи на 30 сентября 2026 года; оценка SIE.",
        detail:
          "Sony Interactive Entertainment оценивает аудиторию PlayStation в 127 млн Monthly Active Users на 30 сентября 2026 года.",
        source: "https://sonyinteractive.com/en/our-company/",
        sourceLabel: "Показатели Sony Interactive Entertainment",
      },
      {
        name: "Steam · Valve",
        value: "Live · онлайн сейчас",
        amount: null,
        context:
          "Официальный счётчик Steam и список самых играемых игр обновляются в реальном времени.",
        detail:
          "Steam показывает текущих пользователей онлайн и игровые чарты. Это моментальный показатель сервиса, не уникальные игроки за месяц.",
        source: "https://store.steampowered.com/charts/",
        sourceLabel: "Открыть Steam Charts",
      },
    ],
  },
};

const metricTabs = [...document.querySelectorAll(".metric-tab")];
const metricRows = document.querySelector("#metric-rows");
const metricPeriod = document.querySelector("#metric-period");
const metricCaveat = document.querySelector("#metric-caveat");
const metricDetailTitle = document.querySelector("#metric-detail-title");
const metricDetailCopy = document.querySelector("#metric-detail-copy");
const metricDetailSource = document.querySelector("#metric-detail-source");

function renderMetric(mode) {
  const data = metricData[mode];
  if (!data) return;

  metricTabs.forEach((tab) => {
    const selected = tab.dataset.metric === mode;
    tab.classList.toggle("selected", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
  metricPeriod.textContent = data.period;
  metricCaveat.textContent = data.caveat;
  metricRows.classList.toggle("activity-mode", mode === "activity");

  const rows = data.companies.map((company, index) => {
    const button = document.createElement("button");
    button.className = "metric-row";
    button.type = "button";
    button.setAttribute("aria-pressed", String(index === 0));
    if (index === 0) button.classList.add("selected");

    const name = document.createElement("span");
    name.className = "metric-company";
    name.textContent = company.name;

    const track = document.createElement("span");
    track.className = "metric-track";
    const fill = document.createElement("i");
    const highest = Math.max(
      ...data.companies.map((item) => item.amount || 0),
    );
    fill.style.width =
      mode === "revenue" && company.amount !== null
        ? `${(company.amount / highest) * 100}%`
        : "0";
    track.append(fill);

    const value = document.createElement("strong");
    value.className = "metric-value";
    value.textContent = company.value;

    const context = document.createElement("small");
    context.className = "metric-context";
    context.textContent = company.context;

    button.append(name, track, value, context);
    button.addEventListener("click", () => {
      metricRows.querySelectorAll(".metric-row").forEach((row) => {
        row.classList.toggle("selected", row === button);
        row.setAttribute("aria-pressed", String(row === button));
      });
      metricDetailTitle.textContent = company.name;
      metricDetailCopy.textContent = company.detail;
      metricDetailSource.href = company.source;
      metricDetailSource.textContent = company.sourceLabel;
    });
    return button;
  });

  metricRows.replaceChildren(...rows);
  rows[0].click();
}

metricTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderMetric(tab.dataset.metric));
});
renderMetric("revenue");

const questions = [
  {
    prompt: "Как ты обычно себя чувствуешь после игры?",
    answers: [
      { label: "Отдохнул(а)", value: "good" },
      { label: "По-разному", value: "neutral" },
      { label: "Устал(а)", value: "bad" },
    ],
  },
  {
    prompt: "Игра мешает сну, учёбе или делам?",
    answers: [
      { label: "Почти никогда", value: "good" },
      { label: "Иногда", value: "neutral" },
      { label: "Часто", value: "bad" },
    ],
  },
  {
    prompt: "Ты можешь остановиться, когда запланировал(а)?",
    answers: [
      { label: "Да", value: "good" },
      { label: "Не всегда", value: "neutral" },
      { label: "Трудно", value: "bad" },
    ],
  },
];

const quizQuestion = document.querySelector("#quiz-question");
const answerRow = document.querySelector("#answer-row");
const quizResult = document.querySelector("#quiz-result");
const quizStepLabel = document.querySelector("#quiz-step-label");
const quizProgressFill = document.querySelector("#quiz-progress-fill");
const quizRestart = document.querySelector("#quiz-restart");
const quizAnswers = [];
let currentQuestion = 0;

function renderQuestion() {
  const question = questions[currentQuestion];
  quizStepLabel.textContent = `Вопрос ${currentQuestion + 1} из ${questions.length}`;
  quizProgressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  quizQuestion.textContent = question.prompt;
  quizResult.textContent = "";
  answerRow.replaceChildren(
    ...question.answers.map(({ label, value }) => {
      const button = document.createElement("button");
      button.className = "answer";
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => chooseAnswer(value));
      return button;
    }),
  );
}

function chooseAnswer(value) {
  quizAnswers.push(value);

  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    return;
  }

  const concerns = quizAnswers.filter((answer) => answer === "bad").length;
  const mixed = quizAnswers.filter((answer) => answer === "neutral").length;
  quizStepLabel.textContent = "Твой результат";
  quizQuestion.textContent = "Небольшой ориентир, не диагноз";
  quizProgressFill.style.width = "100%";
  answerRow.replaceChildren();
  quizRestart.hidden = false;

  if (concerns >= 2) {
    quizResult.textContent =
      "Попробуй заранее определить время окончания, отложить игру перед сном и обсудить ситуацию с близким человеком, если играть трудно остановиться.";
  } else if (concerns === 1 || mixed > 0) {
    quizResult.textContent =
      "Понаблюдай неделю за сном, настроением и делами после игры. Так будет проще понять, какой режим подходит именно тебе.";
  } else {
    quizResult.textContent =
      "Похоже, игры пока хорошо помещаются в твой день. Продолжай чередовать их с отдыхом, движением и общением.";
  }
}

quizRestart.addEventListener("click", () => {
  currentQuestion = 0;
  quizAnswers.length = 0;
  quizRestart.hidden = true;
  renderQuestion();
});

renderQuestion();

const navigationLinks = [...document.querySelectorAll(".nav a")];
const trackedSections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const progressFill = document.querySelector("#reading-progress-fill");
let scrollScheduled = false;

function updatePagePosition() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressFill.style.width = `${progress}%`;

  let activeSection = trackedSections[0];
  let activeSectionTop = Number.NEGATIVE_INFINITY;
  trackedSections.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    if (top <= 150 && top > activeSectionTop) {
      activeSection = section;
      activeSectionTop = top;
    }
  });

  navigationLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${activeSection.id}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  scrollScheduled = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollScheduled) {
      window.requestAnimationFrame(updatePagePosition);
      scrollScheduled = true;
    }
  },
  { passive: true },
);
window.addEventListener("resize", updatePagePosition);
updatePagePosition();
