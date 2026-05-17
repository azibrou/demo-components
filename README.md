# demo-components

Portable **Bolt Food / Kalep** UI reference extracted from the [Demo](../Demo) app.

Use this repo as context for **Claude Code** or **Claude Design**: attach `CLAUDE.md`, `catalog.json`, and individual component `README.md` files.

## Quick start

1. Attach this folder to your Claude project (or add as a git submodule).
2. Read [`CLAUDE.md`](./CLAUDE.md) for conventions (**component** vs **block**, tokens, assets).
3. Pick an entry from [`catalog.json`](./catalog.json) and import its styles before rendering.

## Refresh from Demo

```bash
cd ../Demo
npm run components:export
```

Source commit at last export: `83d1a21` (2026-05-17T19:58:48.522Z)

## Layout

| Path | Purpose |
|------|---------|
| `src/components/` | Leaf UI (FAB, pills, thumbnails, tab bar) |
| `src/blocks/` | Page sections (`*Block` naming) |
| `foundation/tokens/` | Kalep design tokens (do not edit `colors-and-type.css`) |
| `foundation/styles/` | Split CSS from Demo + `demo-full.css` fallback |
| `public/figma/` | Local Figma MCP assets |
| `public/bolt/` | Sample content images for blocks |
| `examples/` | Minimal usage snippets |


> Warning: 88 Figma asset(s) missing — run `npm run figma:sync` in Demo and re-export.

