# bestprompt

A proof-of-concept AI chat interface that lets you annotate your prompts with
comments the model never sees — so you can document your reasoning and intent
right alongside the prompt itself, for other humans (or future you) to read.

## Concept

When you're iterating on prompts, the *why* behind a phrasing choice gets lost —
it either lives in your head or in a separate doc disconnected from the actual
prompt text. bestprompt lets you inline that context directly in the input box
using `//` comments:

```
// trying a more direct instruction here since the model kept hedging
Give me a one-sentence answer, no caveats.

// added this line after it kept ignoring word count
Keep it under 20 words.
```

Lines starting with `//` are stripped out before the prompt is sent to the model,
but they stay visible in your input for anyone reading over the prompt — a form
of self-documenting prompt engineering.

## Features

- Chat interface for prompting Google's Gemini (`gemini-2.5-flash` via `@google/generative-ai`)
- `//` comment syntax: annotate intent/reasoning inline, comments are filtered out
  before the request is sent to the model
- Client-side warning banner if no API key is configured

## Prerequisites

- Node.js (v20+ recommended)
- A Gemini API key — get one free at https://aistudio.google.com/app/apikey

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file in the project root with your API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Scripts

| Command           | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Start the Vite dev server with HMR   |
| `npm run build`     | Type-check and build for production  |
| `npm run lint`      | Run ESLint                           |
| `npm run preview`   | Preview the production build locally |

## Project structure

```
src/
  App.tsx       # Main chat component (state, comment stripping, Gemini API calls, UI)
  App.css       # Chat UI styles
  main.tsx      # React entry point
  index.css     # Global styles
  assets/       # Static assets (images, icons)
public/         # Static files served as-is (favicon, icons)
```

## Tech stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai)
- ESLint (flat config) with React Hooks / React Refresh plugins

## Status

Early-stage proof of concept. Comment-stripping works on send; comments aren't yet
visually distinguished in the input, and there's no way to view a past message's
original text-with-comments after it's sent. No routing, no persistence, no tests.

## Ideas for later

- Syntax-highlight `//` comment lines in the textarea
- Store and display the original (uncommented) prompt alongside the sent version
- Support block comments or other annotation styles
- Per-message toggle to show/hide comments in the chat history

## Notes

- The API key is a client-side env var (`VITE_...`), so it ships in the built JS
  bundle — fine for local/personal use, not safe for a public deployment.
  `.env.local` is gitignored.
- This project is not yet under version control (no git repo initialized).

## License

[MIT](./LICENSE)
