const moduleTabs = document.querySelectorAll(".module-tab");
const modulePanels = document.querySelectorAll(".module-panel");

moduleTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedModule = tab.dataset.module;

    moduleTabs.forEach((item) => {
      item.setAttribute("aria-selected", String(item === tab));
    });

    modulePanels.forEach((panel) => {
      panel.hidden = panel.id !== `${selectedModule}-panel`;
    });
  });

  const listeningQuestions = [
    {
      text: "A community garden is mainly described as an area where residents can:",
      options: ["Hold public meetings", "Grow plants", "Build houses"],
    },
    {
      text: "What can urban gardens provide in addition to food?",
      options: ["More traffic", "More garden rules", "Opportunities to meet neighbours"],
    },
    {
      text: "Which benefit is mentioned for planned gardens?",
      options: ["Lower local temperatures only", "Improved air quality", "Free transport"],
    },
    {
      text: "What is necessary for a garden project to succeed?",
      options: ["Ongoing participation", "Large parking areas", "Private ownership"],
    },
    {
      text: "A garden may be neglected when:",
      options: ["Too many residents participate", "Only a small group takes responsibility", "The garden produces flowers"],
    },
  ];

  const readingQuestions = [
    {
      text: "Urban gardening has become less popular in recent years.",
      options: ["True", "False", "Not given"],
    },
    {
      text: "Community gardens can be created on unused city land.",
      options: ["True", "False", "Not given"],
    },
    {
      text: "Gardening is mentioned as a source of fresh food.",
      options: ["True", "False", "Not given"],
    },
    {
      text: "All community gardens receive free government funding.",
      options: ["True", "False", "Not given"],
    },
    {
      text: "Stress may be reduced by carefully planned gardens.",
      options: ["True", "False", "Not given"],
    },
  ];

  const mockStart = document.querySelector("#mock-start");
  const mockTest = document.querySelector("#mock-test");
  const mockResult = document.querySelector("#mock-result");
  const startMockButton = document.querySelector("#start-mock");
  const restartMockButton = document.querySelector("#restart-mock");
  const mockTime = document.querySelector("#mock-time");
  let mockSeconds = 60 * 60;
  let mockTimer;

  function renderQuestions(containerId, questions, prefix) {
    const container = document.querySelector(containerId);
    container.innerHTML = questions
      .map(
        (question, index) => `
          <fieldset class="mock-question">
            <legend><span>${index + 1}</span>${question.text}</legend>
            <div class="mock-options">
              ${question.options
                .map(
                  (option, optionIndex) => `
                    <label>
                      <input type="radio" name="${prefix}-${index}" value="${optionIndex}" />
                      <span>${option}</span>
                    </label>
                  `,
                )
                .join("")}
            </div>
          </fieldset>
        `,
      )
      .join("");
  }

  function formatMockTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  function stopMockTimer() {
    if (mockTimer) window.clearInterval(mockTimer);
  }

  function submitMock() {
    stopMockTimer();

    const listeningAnswers = [1, 2, 1, 0, 1];
    const readingAnswers = [2, 0, 0, 2, 0];
    let score = 0;

    listeningAnswers.forEach((answer, index) => {
      const selected = document.querySelector(`input[name="listening-${index}"]:checked`);
      if (selected && Number(selected.value) === answer) score += 1;
    });

    readingAnswers.forEach((answer, index) => {
      const selected = document.querySelector(`input[name="reading-${index}"]:checked`);
      if (selected && Number(selected.value) === answer) score += 1;
    });

    document.querySelector("#mock-score").textContent = `${score} / 10`;
    document.querySelector("#mock-result-text").textContent =
      score >= 8
        ? "Ajoyib natija! Listening va Reading bo‘yicha kuchli tayyorgarlik ko‘rsatdingiz."
        : "Natija yaxshilanishi mumkin. Savollarda kamchiliklar bor bo‘lgan bo‘limlarni qayta mashq qiling.";
    mockTest.hidden = true;
    mockResult.hidden = false;
    mockResult.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  renderQuestions("#listening-questions", listeningQuestions, "listening");
  renderQuestions("#reading-questions", readingQuestions, "reading");

  startMockButton.addEventListener("click", () => {
    mockSeconds = 60 * 60;
    mockTime.textContent = formatMockTime(mockSeconds);
    mockStart.hidden = true;
    mockTest.hidden = false;
    mockTest.scrollIntoView({ behavior: "smooth", block: "start" });

    mockTimer = window.setInterval(() => {
      mockSeconds -= 1;
      mockTime.textContent = formatMockTime(Math.max(mockSeconds, 0));
      if (mockSeconds <= 0) {
        stopMockTimer();
        submitMock();
      }
    }, 1000);
  });

  mockTest.addEventListener("submit", (event) => {
    event.preventDefault();
    submitMock();
  });

  restartMockButton.addEventListener("click", () => {
    mockTest.reset();
    mockTest.hidden = true;
    mockResult.hidden = true;
    mockStart.hidden = false;
    mockSeconds = 60 * 60;
    mockTime.textContent = formatMockTime(mockSeconds);
    mockStart.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();

    const tabs = Array.from(moduleTabs);
    const currentIndex = tabs.indexOf(tab);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = tabs[(currentIndex + direction + tabs.length) % tabs.length];
    nextTab.focus();
    nextTab.click();
  });
});
