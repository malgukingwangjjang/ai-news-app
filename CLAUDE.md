# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Planned architecture

`PRD.md` (Korean) is the source of truth for requirements. It describes a single-user app run on the local PC, with a Korean UI:

- A button click (not a schedule) fetches the RSS feeds listed in `PRD.md`.
- The Gemini API (`GOOGLE_GEMINI_API_KEY`, free tier) translates, summarizes and categorizes the articles. All AI calls live in `src/lib/ai/gemini.ts`. `GEMINI_MODEL` overrides the model.
- Neon + Drizzle store `articles` and `categories`; Clerk handles login, restricted to the owner's account.
- Saving an article to Notion goes through a self-run Notion MCP server with an integration token.

Constraints from the PRD:

- Nothing may require additional payment.

Section 6 of the PRD lists open questions (Notion MCP server maintenance, target Notion database). Check it before building on those assumptions.

## UI guide

`ui.md` (Korean) defines the layout, colors, typography, components and screen states. Read it before building or changing any UI, and follow its Tailwind classes.

## Feature workflow

`/news-workflow [branch-name]` (`.claude/commands/news-workflow.md`) is the command for developing a new feature: it creates a branch from `main`, and after the user types `완료` or `done`, commits with their confirmation, merges into `main` and summarizes the work. It does not push.

## Framework configuration

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, which change how data fetching, caching and rendering work. Read the matching guides in `node_modules/next/dist/docs/` before adding dynamic data or auth.
