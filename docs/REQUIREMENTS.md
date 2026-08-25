# Requirements

Living document for what bestprompt is and does. Updated as we design/build.

## Overview

bestprompt is a proof-of-concept AI chat application. Its core idea: let a user
write comments inline in a prompt that are visible to humans but are stripped
out before the prompt is sent to the model — so the *intent* behind a prompt
can live right next to the prompt itself, instead of in a separate doc or
someone's head.

## Implemented

- **Frontend**: React 19 + TypeScript, built/served with Vite.
- **Chat interface**: single-page chat UI — message list, text input, send
  button, loading/typing indicator, timestamps.
- **Model integration**: Google Gemini, via the `@google/generative-ai` SDK,
  using the `gemini-2.5-flash` model.
- **Authentication**: a Gemini API key supplied via the `VITE_GEMINI_API_KEY`
  environment variable (client-side, read at build/runtime by Vite). Stored
  locally in `.env.local` (gitignored, not committed).
- **API key validation**: UI shows a warning banner if no API key is configured;
  send is disabled in that state.
- **Prompt comments**: lines in the input that start with `//` are treated as
  comments. They stay visible in the input box for the human, but are filtered
  out of the text before it's sent to the Gemini API.
- **Error handling**: failed API calls surface an inline error message in the
  chat thread rather than crashing the UI.

## Non-functional

- **Repo**: public GitHub repo at https://github.com/markpawl/bestprompt.
- **License**: MIT (see `/LICENSE`).
- **Deployment**: none yet — local dev only (`npm run dev`). Client-side API
  key means the current setup is not safe to deploy publicly as-is (the key
  would ship in the built JS bundle).
- **Testing**: none yet.
- **Persistence**: none — chat history lives only in in-memory React state and
  is lost on refresh.

## Open questions

- How should comments be visually distinguished in the input (syntax
  highlighting, styling) vs. plain text?
- Should sent messages retain their original (with-comments) text for later
  review, or is stripping permanent/one-way?
- Should this ever move to a server-side API key / backend proxy for public
  deployment?
