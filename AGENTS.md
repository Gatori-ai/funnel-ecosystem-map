# Project Mapping System: instructions for the agent

Brought to you by [Gatori.ai](https://gatori.ai).

**Start here.** Two kinds of work happen in this folder. Pick yours:

| You were asked to | Read |
|---|---|
| Draw or change a map of anything: a funnel, a business, a website, an app, a plan, a process | "Making a map for someone", then [INTERVIEW.md](INTERVIEW.md) |
| Change this project's code, look or docs | "Working on the code" |

## What this is

A browser app that shows anything with parts and connections as cards and arrows on a canvas: a funnel, a business, a sitemap, an app's screens, a project plan, a process. It runs only on the person's own computer: a React and React Flow editor served by Vite, with a small dev-server plugin that keeps the map file and the canvas in step. The person's AI assistant (you) does the thinking by editing the file. There is no hosted copy and no API key.

## Making a map for someone

The map is the file `maps/map.json` in this folder. The editor watches it: when you save the file, the person's browser redraws the map within a second. When they edit on the canvas, the editor writes the file. You and the person work on the same map.

1. Start the editor if it is not running: `npm start` the first time (it installs packages and opens the browser), `npm run dev` after that. Leave it running in the background. It serves http://127.0.0.1:5173 (or the next free port, which it prints) and opens it in the browser. Once the page has loaded, `maps/map.json` holds an example map. If the file is missing, write it yourself; the editor picks it up. If the person needs Node, send them to https://nodejs.org for the LTS version and wait.
2. Run the interview in [INTERVIEW.md](INTERVIEW.md): ask for a brain dump, name the map type (whole business, funnel, offer, event, launch, client journey, content system, team, website, product or app, project plan, process, idea map, or something else) and set its kinds, status names and layout, draw a first draft from the dump, then ask that type's questions one at a time for what the dump left out. Update the file after every answer so the person watches the map grow.
3. The first time, replace the example map with theirs. Keep the title short.
4. Read the file again before every change. The person may have edited the map on the canvas since you last read it. Change only what they asked for and keep every `id` that exists, so their edits survive.
5. After each save, run `npm run check`. It names the card and field to fix. If the file is invalid, the editor keeps showing the last good map and tells the person.
6. To work on a second map, start the editor with `MAP_FILE=maps/<name>.json npm run dev`. Keep one file per map.

If you cannot run commands in this folder, write the map as a `.json` file in the format below and tell the person to press Import in the editor.

The format, checked by `server/schema.js`:

```json
{
  "title": "up to 120 characters",
  "kinds": [{ "id": "page", "label": "Page" }],
  "statuses": { "idea": "Planned", "building": "Drafting", "live": "Published" },
  "layout": "TB",
  "nodes": [
    { "id": "letters-digits-_-", "label": "up to 100", "kind": "offer", "description": "up to 2000", "owner": "up to 80, or empty", "status": "idea" }
  ],
  "edges": [
    { "id": "e1", "source": "a node id", "target": "a node id", "label": "up to 100, or empty" }
  ]
}
```

- `kinds` is optional, up to 12 entries. Without it, `kind` is one of the business kinds: `audience`, `content`, `capture`, `nurture`, `offer`, `delivery`, `team`, `system`. With it, `kind` is one of its ids. [INTERVIEW.md](INTERVIEW.md) lists kinds for each map type.
- `status` is one of: `idea`, `building`, `live`. A plan someone just described is `idea` until they say otherwise. `statuses` is optional and renames them on screen; the values in the cards stay the same.
- `layout` is optional: `LR` (left to right, the default) or `TB` (top to bottom).
- At most 150 nodes and 300 edges. Node ids are unique. Every edge points at ids that exist.
- Never invent prices, owners, numbers or web addresses. Leave `owner` empty when you were not told.
- Arrows run in the direction a person or a piece of work moves.
- A node may carry `"position": {"x": 0, "y": 0}`. Leave it off cards you add; the editor places them. Keep the positions that are in the file, so the person's layout survives.

## Working on the code

| Path | What it is |
|---|---|
| `src/main.jsx` | The whole interface in one file: state, the canvas, the side panel, the inspector |
| `src/graph.js` | The starter map, category colors (taken in turn by a map's own kinds), Dagre layout, conversion between canvas and model |
| `src/style.css` | All styles. Colors are the Gatori Ink palette; add no new ones |
| `server/schema.js` | `validateGraph`: the map's shape. Used by the editor, the dev server and `npm run check` |
| `tests/` | `npm test`: the schema and the map file round trip |
| `server/map-file.js` | The dev-server plugin behind local mode: `GET` and `PUT /api/map`, and `/api/map/events`, which tells the browser when the file changes |
| `scripts/check-map.mjs` | `npm run check`: validates a map file |
| `public/about.html` | The about page. Plain HTML, no scripts |
| `Start Project Mapping System.command`, `.cmd` | Double-click starters for macOS and Windows: check for Node, then `npm start` |
| `assets/` | Banners and the demo GIF. Sources in `assets/src/` |

Rules for changes:

- `npm test` and `npm run build` must pass on Linux, macOS and Windows; CI runs both on every push.
- The product is local only. Add nothing that needs a server, an account or an API key; the person's own assistant is the AI.
- Local mode exists only under `npm run dev`. A static build has no `/api/map`, so the editor keeps the map in browser storage there and says how to start it properly.
- Never commit a `.env` file or anything in `maps/`; those are the person's own.
- The editor loads nothing from other hosts. Ship any font or script in `public/` or do without.
- Every map read from a file or an import goes through `validateGraph` before use. Keep map text out of `dangerouslySetInnerHTML`.
- HTML files are ASCII with entities.
- A change to the map's shape is made in `server/schema.js` first, then in `src/graph.js`, then in the README and in this file.
