<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-night.png">
    <img src="assets/banner.png" alt="Project Mapping System. Map anything your AI is working on. Brought to you by Gatori.ai" width="100%">
  </picture>
</p>

A map of anything with parts and connections: your funnel or your whole business, a website's pages, an app's screens, a launch plan, a process, a set of ideas. Use it for the bird's-eye plan before you build, and to keep every detail of the work in one place while your AI builds. It runs on your own computer, and the map is a file in this folder. Your AI assistant (Claude Code, Codex, Cursor) reads that file and changes it while you watch the map redraw. You can edit the same map by hand. Nothing to sign up for, no API key, and nothing hosted: the editor runs on your computer and sends the map nowhere.

<p align="center"><img src="assets/demo.gif" alt="A course launch game plan: the map redraws twice as an AI assistant writes the map file, the cards are arranged, one card is opened for editing, and the map is shown in presentation mode." width="100%"></p>

## Start in one sentence

Download this folder (green **Code** button, then **Download ZIP**), unzip it, open it in Claude Code, Codex or Cursor, and say:

> Read AGENTS.md and map my project.

The assistant starts the editor in your browser and asks for a brain dump: everything about what you want to map, in any order. Talk, paste old notes, drop in a voice-note transcript. It draws a first map from that, then asks only what the dump left out, one question at a time, and the map grows with each answer.

It can map a whole business, a funnel, an offer, an event, a launch, a client journey, a content system, a team, a website, an app, a project plan, a process or an idea map, and it builds its own map type for anything else. Each map gets card categories, status names and a layout that fit it: a sitemap has pages and forms, drawn top to bottom; a plan has tasks, decisions and risks, marked To do, In progress and Done. The questions it uses are in [INTERVIEW.md](INTERVIEW.md); read them yourself if you want to prepare a dump.

After that, ask for any change in plain words: "Add a referral loop after the workshop." "Mark the podcast as live." The map on screen follows.

If your assistant can run commands, it can also fetch the folder for you:

> Clone https://github.com/Gatori-ai/project-mapping-system, start it, and read AGENTS.md.

### Start it without an assistant

You need [Node 20 or later](https://nodejs.org). Then double-click the start file in this folder:

- **macOS:** `Start Project Mapping System.command`. If macOS says it cannot check the file, right-click it and choose Open.
- **Windows:** `Start Project Mapping System.cmd`.

The first start installs what the editor needs, which takes a minute, then opens the map in your browser. Keep the window it opens; closing it stops the editor. From a terminal, `npm start` does the same.

| If you are | Start with |
|---|---|
| A person who wants to try it | [Start in one sentence](#start-in-one-sentence) |
| A person without an AI assistant that opens folders | [Start it without an assistant](#start-it-without-an-assistant), then [Use it with a chat assistant](#use-it-with-a-chat-assistant) |
| An AI agent asked to draw or change someone's map | [AGENTS.md](AGENTS.md) |
| An AI agent asked to change this project | [AGENTS.md, "Working on the code"](AGENTS.md#working-on-the-code) |

## What it does

- **Your AI edits the map file.** The map is saved in `maps/map.json`. When your assistant changes that file, the canvas redraws within a second and says so. A change can be undone with Undo like any other. If the assistant writes something the map cannot use, the editor keeps the map as it was and shows which card and field to fix.
- **Your edits go to the same file.** Drag, rename or connect cards on the canvas and the file is updated, so the assistant always reads the latest map.
- **Maps of anything.** Business maps use eight categories (audience, content, capture, nurture, offer, delivery, team, system). Any other map names its own, up to 12, and you can add one from the card editor. Statuses can be renamed per map, and the layout runs left to right or top to bottom.
- **Changes from a sentence.** Tell your assistant "Add a referral loop after the workshop." Cards you renamed or moved by hand keep your edits.
- **Edits by hand.** Click a card to change it. Drag from one card to another to connect them. Click an arrow to label or delete it.
- **Layout.** Arrange lays the map out left to right or top to bottom.
- **Undo and redo**, including changes the AI made.
- **Present.** Hides the editing panels for showing the map to someone.
- **Saved maps.** Named snapshots in the browser, plus JSON export and import for backups and for moving a map to another device.

## Run it

You need Node 20 or later.

```
npm start
```

This installs the packages, starts the editor at http://127.0.0.1:5173 and opens it. Next time, `npm run dev` skips the install.

| Command | What it does |
|---|---|
| `npm start` | Installs, then starts the editor and opens it |
| `npm run dev` | Starts the editor |
| `npm run check` | Checks `maps/map.json` and names anything to fix |
| `MAP_FILE=maps/launch.json npm run dev` | Works on another map file; keep one file per map |
| `npm test` | Runs the tests |

Your maps in `maps/` stay out of git, so updating this folder never touches them.

## Use it with a chat assistant

An assistant that cannot open this folder, such as ChatGPT or Claude in a browser, can still write the map as a file:

1. Give your assistant the prompt below and save its answer as a `.json` file.
2. In the canvas, press **Import** and choose that file.
3. To revise a map, press **Export JSON**, give the file and your changes to your assistant, and import the result.

For the full interview, paste [INTERVIEW.md](INTERVIEW.md) into the chat first and ask the assistant to follow it. Otherwise, use this prompt:

> Create a map as JSON for Project Mapping System. Return an object with `title`, `nodes`, and `edges`. Each node needs `id`, `label`, `kind`, `description`, `owner`, and `status`. For a business map, kinds are audience, content, capture, nurture, offer, delivery, team, or system. For anything else, add a `kinds` list of `{id, label}` entries and use those ids. Status is idea, building, or live; to show other words, add `statuses`, for example `{"live": "Done"}`. Use an empty string for an unknown owner. Node IDs may contain only letters, numbers, underscores, and hyphens. Each edge needs a unique `id`, `source`, `target`, and `label`; source and target must match node IDs. Use at most 150 nodes and 300 edges. Here is what I want to map: [describe it].

An assistant that can read this folder gets the same instructions from [AGENTS.md](AGENTS.md).

## Privacy

- The editor runs at http://127.0.0.1 on your computer. It sends nothing to any server, and no one else can reach it.
- The map is a file in `maps/`, which git ignores, so it stays out of any copy of this folder you share or publish.
- Your AI assistant reads and writes that file under its own terms, the same as any other file you show it.
- The editor accepts changes only from its own page; a request from another site is refused.

## Limits

- One person at a time, on one computer. There are no accounts and no shared maps; share a map by sending its JSON file.
- A map holds up to 150 cards and 300 connections.
- Saved snapshots live in the browser that made them. The map file is the copy that counts.

## Map format

Export JSON and "View map data" show the same model the AI works with. An exported file also carries each card's `position`, so an import puts the cards back where you left them. `position` is optional; without it the map is laid out automatically. `kinds`, `statuses` and `layout` are optional too; AGENTS.md describes each.

```json
{
  "title": "From first hello to belonging",
  "nodes": [
    { "id": "guide", "label": "Free guide", "kind": "capture", "description": "Give people a useful first result.", "owner": "", "status": "idea" }
  ],
  "edges": [
    { "id": "e1", "source": "podcast", "target": "guide", "label": "" }
  ]
}
```

## Repository map

```
AGENTS.md              instructions for an AI agent (CLAUDE.md points to it)
INTERVIEW.md           the brain-dump interview: question sets for each map type and how answers become cards
Start Project Mapping System.command / .cmd   double-click starters for macOS and Windows
src/main.jsx           the whole interface: canvas, cards, side panel, inspector
src/graph.js           the starter map, category colors, layout, model conversion
src/style.css          styles, in the Gatori Ink palette
server/schema.js       the map's shape and its validation
server/map-file.js     local mode: serves maps/map.json to the editor and reports changes to it
scripts/check-map.mjs  npm run check
tests/                 npm test
maps/                  your maps (ignored by git)
public/                the about page, the mark, robots.txt
assets/                banners and the demo GIF; sources in assets/src/
LICENSE                MIT
```

## License

MIT. See [LICENSE](LICENSE).

<p align="center">Brought to you by <a href="https://gatori.ai">Gatori.ai</a></p>
