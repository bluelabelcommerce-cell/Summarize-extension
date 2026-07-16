const MENU_ID = "summarize-selection";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: "Summarize",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== MENU_ID || !tab?.id) return;

  const selectedText = info.selectionText || "";

  // Tell the content script to show a loading popup immediately.
  chrome.tabs.sendMessage(tab.id, { type: "SHOW_LOADING" });

  try {
    const summary = await summarizeText(selectedText);
    chrome.tabs.sendMessage(tab.id, { type: "SHOW_SUMMARY", summary });
  } catch (err) {
    chrome.tabs.sendMessage(tab.id, {
      type: "SHOW_ERROR",
      error: err.message || "Something went wrong."
    });
  }
});

async function summarizeText(text) {
  if (!text.trim()) {
    throw new Error("No text was selected.");
  }

  const { openaiApiKey } = await chrome.storage.local.get("openaiApiKey");
  if (!openaiApiKey) {
    throw new Error("No OpenAI API key set. Click the extension icon to add one.");
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${openaiApiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You summarize text in exactly three sentences. Be concise and factual. Output only the summary, no preamble."
        },
        {
          role: "user",
          content: text.slice(0, 8000)
        }
      ],
      temperature: 0.3
    })
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `OpenAI API error (${response.status})`);
  }

  const data = await response.json();
  const summary = data?.choices?.[0]?.message?.content?.trim();
  if (!summary) {
    throw new Error("No summary returned by the API.");
  }
  return summary;
}
