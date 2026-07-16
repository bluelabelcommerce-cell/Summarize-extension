const apiKeyInput = document.getElementById("apiKey");
const statusEl = document.getElementById("status");

chrome.storage.local.get("openaiApiKey", ({ openaiApiKey }) => {
  if (openaiApiKey) {
    apiKeyInput.value = openaiApiKey;
  }
});

document.getElementById("save").addEventListener("click", () => {
  const value = apiKeyInput.value.trim();
  chrome.storage.local.set({ openaiApiKey: value }, () => {
    statusEl.textContent = "Saved.";
    setTimeout(() => (statusEl.textContent = ""), 1500);
  });
});
