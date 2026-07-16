let popupEl = null;
let lastSelectionRect = null;

document.addEventListener("selectionchange", () => {
  const sel = window.getSelection();
  if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
    lastSelectionRect = sel.getRangeAt(0).getBoundingClientRect();
  }
});

function removePopup() {
  if (popupEl) {
    popupEl.remove();
    popupEl = null;
  }
}

function createPopup() {
  removePopup();

  popupEl = document.createElement("div");
  popupEl.className = "ss-summary-popup";

  const rect = lastSelectionRect;
  const top = rect ? window.scrollY + rect.bottom + 8 : window.scrollY + 100;
  const left = rect ? window.scrollX + rect.left : window.scrollX + 100;

  popupEl.style.top = `${top}px`;
  popupEl.style.left = `${left}px`;

  const closeBtn = document.createElement("button");
  closeBtn.className = "ss-summary-popup__close";
  closeBtn.textContent = "×";
  closeBtn.setAttribute("aria-label", "Close");
  closeBtn.addEventListener("click", removePopup);

  const content = document.createElement("div");
  content.className = "ss-summary-popup__content";

  popupEl.appendChild(closeBtn);
  popupEl.appendChild(content);
  document.body.appendChild(popupEl);

  return content;
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "SHOW_LOADING") {
    const content = createPopup();
    content.textContent = "Summarizing…";
  } else if (message.type === "SHOW_SUMMARY") {
    const content = popupEl?.querySelector(".ss-summary-popup__content") || createPopup();
    content.textContent = message.summary;
  } else if (message.type === "SHOW_ERROR") {
    const content = popupEl?.querySelector(".ss-summary-popup__content") || createPopup();
    content.textContent = `Error: ${message.error}`;
    popupEl.classList.add("ss-summary-popup--error");
  }
});

document.addEventListener("click", (e) => {
  if (popupEl && !popupEl.contains(e.target)) {
    removePopup();
  }
});
