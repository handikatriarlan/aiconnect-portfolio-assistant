# AI Connect portfolio assistant

A small demo built with [TensorPass AI Connect](https://github.com/tensorpass/aiconnect):
a portfolio page whose chat answers on each visitor's own AI account, grounded in real
project data served through an MCP tool instead of the model's guesses.

## How it works

- `index.html` — no build step. One script tag loads
  `@tensorpass/aiconnect-elements` from jsDelivr and defines `<aiconnect-chat>`,
  pointed at `/api/mcp` with a system prompt that requires searching before answering.
- `server.mjs` — a tiny Node server that serves the page and a stateless MCP server
  (Streamable HTTP) at `/api/mcp`.
- `projects.mjs` — the portfolio data plus `search_projects`, the single MCP tool:
  keyword/stack/sector search over five projects (DiGasss, SIMPRODI, SIMRS API,
  POS/attendance/cooperative, TF-IDF chatbot).

## Run it

```bash
npm install
npm start          # http://localhost:7108
npm test           # unit tests for the search tool
```

Open the page in a browser with the AI Wallet extension installed (or sign in to
OpenRouter from the chat) and ask e.g. "What has Arlan built with Laravel?".

## Site key

Free answers for visitors without a wallet need a TensorPass site key:

```bash
npx @tensorpass/aiconnect site-key your-domain.example
```

Then set `data-site-key="tpk_..."` on the script tag in `index.html`, or try locally
with `http://localhost:7108/?siteKey=tpk_...`.

## Notes

- The chat never sees a provider API key from this site; answers run on the visitor's
  own ChatGPT/Claude/Gemini/OpenRouter account through AI Wallet.
- Without an MCP server behind the `mcp` attribute every question would fail, so the
  attribute and `server.mjs` ship together.
