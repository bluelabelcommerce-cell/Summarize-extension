# Selection Summarizer

Stop reading walls of text. Highlight any paragraph, article, or page of text on the web, right-click, hit **Summarize**, and get a clean 3-sentence summary in seconds — powered by AI.

Whether it's a long news article, a dense research paper, a legal doc, or a rambling blog post, Selection Summarizer gives you the gist instantly so you can decide what's worth your time.

## How it works

1. Highlight any text on any webpage.
2. Right-click and choose **Summarize** from the menu.
3. A small popup appears right next to your selection with a concise, 3-sentence AI-generated summary.

No new tab, no copy-pasting into another app, no losing your place on the page.

## Install it (Chrome)

1. Download or clone this repo.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select this folder.
5. Click the extension's icon in your toolbar and paste in your OpenAI API key (get one at [platform.openai.com](https://platform.openai.com/api-keys)).
6. Highlight some text on any page, right-click, and choose **Summarize**.

Your API key is stored locally in your own browser — it's never sent anywhere except directly to OpenAI to generate your summary.

## Requirements

- Google Chrome (or any Chromium-based browser: Edge, Brave, etc.)
- An OpenAI API key with active billing

## Tech

Built as a Manifest V3 Chrome extension using the OpenAI Chat Completions API (`gpt-4o-mini`).
