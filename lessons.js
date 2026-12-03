const moduleTabs = document.querySelectorAll(".module-tab");
const modulePanels = document.querySelectorAll(".module-panel");

const readingMockLibrary = document.querySelector(".reading-mock-library");
const readingMockView = document.querySelector("#reading-mock-view");
const readingMockStart = document.querySelector("#reading-mock-start");
const readingMockFrame = document.querySelector("#reading-mock-frame");
const closeReadingMock = document.querySelector("#close-reading-mock");
const startReadingMock = document.querySelector("#start-reading-mock");

const readingMockTitle = document.querySelector("#reading-mock-title");
const readingMockStartTitle = document.querySelector("#reading-mock-start-title");
const readingMockDay = document.querySelector("#reading-mock-day");
const readingMockProgress = document.querySelector("#reading-mock-progress");
const readingMockButtons = Array.from(document.querySelectorAll("[data-open-reading-mock]"));
const readingMockProgressKey = "edu-star-reading-mock-highest-unlocked";
const savedUnlockedMock = Number(window.localStorage.getItem(readingMockProgressKey));
let highestUnlockedMock = Number.isInteger(savedUnlockedMock) && savedUnlockedMock > 0
  ? Math.min(savedUnlockedMock, readingMockButtons.length)
  : 1;

function updateReadingMockLocks() {
  readingMockButtons.forEach((button) => {
    const mockIndex = Number(button.dataset.mockIndex);
    const isLocked = mockIndex > highestUnlockedMock;
    const card = button.closest(".reading-mock-card");

    button.disabled = isLocked;
    button.setAttribute("aria-disabled", String(isLocked));
    button.firstChild.textContent = isLocked ? "Qulflangan " : "Testni boshlash ";
    button.lastElementChild.textContent = isLocked ? "🔒" : "↗";
    card.classList.toggle("is-locked", isLocked);
  });

  readingMockProgress.textContent = highestUnlockedMock < readingMockButtons.length
    ? `Keyingi testni ochish uchun DAY ${highestUnlockedMock} dan kamida 6.0 band oling.`
    : "Barcha mocklar ochiq.";
}

updateReadingMockLocks();

document.querySelectorAll("[data-open-reading-mock]").forEach((button) => {
  button.addEventListener("click", () => {
    readingMockFrame.dataset.source = button.dataset.openReadingMock;
    readingMockFrame.dataset.mockIndex = button.dataset.mockIndex;
    readingMockTitle.textContent = button.dataset.mockTitle;
    readingMockStartTitle.textContent = button.dataset.mockTitle;
    readingMockDay.textContent = `FULL MOCK · ${button.dataset.mockDay}`;
    readingMockFrame.title = `IELTS ${button.dataset.mockTitle}`;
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

window.addEventListener("message", (event) => {
  if (event.source !== readingMockFrame.contentWindow || !event.data) return;
  if (event.data.type !== "reading-mock-result") return;

  const mockIndex = Number(event.data.mockIndex);
  const band = Number(event.data.band);
  if (
    !Number.isInteger(mockIndex)
    || mockIndex < 1
    || mockIndex > readingMockButtons.length
    || mockIndex !== Number(readingMockFrame.dataset.mockIndex)
    || !Number.isFinite(band)
    || mockIndex > highestUnlockedMock
  ) return;

  if (band < 6) {
    readingMockProgress.textContent = mockIndex === highestUnlockedMock
      ? `Natijangiz ${band.toFixed(1)} band. Keyingi mockni ochish uchun kamida 6.0 band kerak.`
      : `Natijangiz ${band.toFixed(1)} band. Avval ochilgan mocklar ochiq qoladi.`;
    return;
  }

  const previousHighestUnlockedMock = highestUnlockedMock;
  highestUnlockedMock = Math.max(highestUnlockedMock, Math.min(readingMockButtons.length, mockIndex + 1));
  window.localStorage.setItem(readingMockProgressKey, String(highestUnlockedMock));
  updateReadingMockLocks();

  if (mockIndex === readingMockButtons.length) {
    readingMockProgress.textContent = `Tabriklaymiz! DAY ${mockIndex} natijangiz ${band.toFixed(1)} band. Barcha mocklar ochiq.`;
  } else if (highestUnlockedMock > previousHighestUnlockedMock) {
    readingMockProgress.textContent = `Tabriklaymiz! DAY ${mockIndex} natijangiz ${band.toFixed(1)} band. DAY ${mockIndex + 1} ochildi.`;
  } else {
    readingMockProgress.textContent = `DAY ${mockIndex} natijangiz ${band.toFixed(1)} band. Keyingi mock avval ochilgan.`;
  }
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
