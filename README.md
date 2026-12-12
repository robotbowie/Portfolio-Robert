# Robert Bowie AI Engineer Portfolio

A portfolio with an optional Node.js backend for open-ended AI chat. Project case studies are data driven.

## Preview

Use Node.js 22 or newer and run `node server/local.mjs` from this directory. Open [the local preview](http://127.0.0.1:4180/). The command starts both the preview and llama.cpp on loopback. If the model is still loading, close and reopen the assistant to check again.

Place the Windows llama.cpp distribution in the sibling folder `portfolio-local-ai/llama/`. The launcher prefers Qwen3-4B at `portfolio-local-ai/portfolio-model.gguf` and can also use a compact GGUF model at `portfolio-local-ai/portfolio-small.gguf`. These files sit outside the Git checkout. Each request passes up to four recent exchanges plus the new question to the local model.

To use the OpenAI backend instead, set `ASSISTANT_PROVIDER=openai` and `OPENAI_API_KEY` in the server environment, then run `node server/preview.mjs`. `OPENAI_MODEL` optionally overrides `gpt-5-mini`.

## Build the interactive components

Run `tsc -p tsconfig.json` after changing the engineering brief in `src/robot.ts` or the animated sky and hologram in `src/depth.ts`.

## Add a project

Edit `dist/projects.js` and add a project object to `window.portfolioProjects`. Fields are `title`, `summary`, `kind`, `stack` (array), `outcome`, and optional `links` (array of `{label, href}`).

## Site plan

See [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md) for the content plan and the information needed to turn each placeholder into a case study.

## Hosting

The current Sites configuration serves static files from `dist/`. Hosted AI replies require a server deployment with a same-origin `/api/assistant` endpoint and access to a model. The local Node and llama.cpp servers bind to loopback for preview.
