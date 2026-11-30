const moduleTabs = document.querySelectorAll(".module-tab");
const modulePanels = document.querySelectorAll(".module-panel");

const readingMockLibrary = document.querySelector(".reading-mock-library");
const readingMockView = document.querySelector("#reading-mock-view");
const readingMockStart = document.querySelector("#reading-mock-start");
const readingMockFrame = document.querySelector("#reading-mock-frame");
const closeReadingMock = document.querySelector("#close-reading-mock");
const startReadingMock = document.querySelector("#start-reading-mock");

document.querySelectorAll("[data-open-reading-mock]").forEach((button) => {
  button.addEventListener("click", () => {
    readingMockFrame.dataset.source = button.dataset.openReadingMock;
    readingMockFrame.removeAttribute("src");
    readingMockFrame.hidden = true;
    readingMockStart.hidden = false;
    readingMockLibrary.hidden = true;
    readingMockView.hidden = false;
    readingMockView.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

closeReadingMock.addEventListener("click", () => {
  readingMockFrame.removeAttribute("src");
  readingMockFrame.hidden = true;
  readingMockStart.hidden = false;
  readingMockView.hidden = true;
  readingMockLibrary.hidden = false;
  readingMockLibrary.scrollIntoView({ behavior: "smooth", block: "start" });
});

startReadingMock.addEventListener("click", () => {
  readingMockFrame.src = readingMockFrame.dataset.source;
  readingMockStart.hidden = true;
  readingMockFrame.hidden = false;
  readingMockFrame.focus();
});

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
