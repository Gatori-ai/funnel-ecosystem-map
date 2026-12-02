<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-night.png">
    <img src="assets/banner.png" alt="Funnel and Ecosystem Map. Describe your business. Get a map you can edit. Brought to you by Gatori.ai" width="100%">
  </picture>
</p>

A map of anything with parts and connections: your funnel or your whole business, a website's pages, an app's screens, a launch plan, a process, a set of ideas. Use it for the bird's-eye plan before you build, and to keep every detail of the work in one place while your AI builds. It runs on your own computer, and the map is a file in this folder. Your AI assistant (Claude Code, Codex, Cursor) reads that file and changes it while you watch the map redraw. You can edit the same map by hand. No account and no API key.

<p align="center"><img src="assets/demo.gif" alt="A funnel map: a card is edited, the layout switches to top to bottom, and the map is shown in presentation mode." width="100%"></p>

## Start in one sentence

Download this folder (green **Code** button, then **Download ZIP**), unzip it, open it in Claude Code, Codex or Cursor, and say:

> Read AGENTS.md and map my business.

The assistant starts the editor in your browser and asks for a brain dump: everything about what you want to map, in any order. Talk, paste old notes, drop in a voice-note transcript. It draws a first map from that, then asks only what the dump left out, one question at a time, and the map grows with each answer.

It can map a whole business, a funnel, an offer, an event, a launch, a client journey, a content system, a team, a website, an app, a project plan, a process or an idea map, and it builds its own map type for anything else. Each map gets card categories, status names and a layout that fit it: a sitemap has pages and forms, drawn top to bottom; a plan has tasks, decisions and risks, marked To do, In progress and Done. The questions it uses are in [INTERVIEW.md](INTERVIEW.md); read them yourself if you want to prepare a dump.

After that, ask for any change in plain words: "Add a referral loop after the workshop." "Mark the podcast as live." The map on screen follows.

To start it yourself instead, you need [Node 20 or later](https://nodejs.org). In this folder run `npm start`. It installs what it needs and opens the editor.

| If you are | Start with |
|---|---|
| A person who wants to try it | [Start in one sentence](#start-in-one-sentence) |
| A person who wants to look before downloading | [The hosted copy](https://gatori-funnel-map.netlify.app): the same editor, maps kept in your browser |
| A person who wants it online for a team | [Deploy your own copy](#deploy-your-own-copy) |
| An AI agent asked to draw or change someone's map | [AGENTS.md](AGENTS.md) |
| An AI agent asked to change this project | [AGENTS.md, "Working on the code"](AGENTS.md#working-on-the-code) |

## What it does

- **Your AI edits the map file.** The map is saved in `maps/map.json`. When your assistant changes that file, the canvas redraws within a second and says so. A change can be undone with Undo like any other. If the assistant writes something the map cannot use, the editor keeps the map as it was and shows which card and field to fix.
- **Your edits go to the same file.** Drag, rename or connect cards on the canvas and the file is updated, so the assistant always reads the latest map.
- **Maps of anything.** Business maps use eight categories (audience, content, capture, nurture, offer, delivery, team, system). Any other map names its own, up to 12, and you can add one from the card editor. Statuses can be renamed per map, and the layout runs left to right or top to bottom.
- **Maps from a description.** On a deployed copy, describe what you want to map and choose Create map. Each card gets a category, a description, an owner and a status.
- **Changes from a sentence.** "Add a referral loop after the workshop." Cards you renamed or assigned by hand keep your edits.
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
| `MAP_FILE=maps/client.json npm run dev` | Works on another map file; keep one file per business |
| `npm test` | Runs the tests. Providers are mocked, so no key and no cost |

Your maps in `maps/` stay out of git, so updating this folder never touches them.

The built-in AI panel belongs to a deployed copy. On your computer the editor hides it, because your own assistant does that job through the file.

### Connect an API key on a deployed copy

On a deployed copy, open **Tools → Connect your AI**. Choose OpenAI, Claude (Anthropic), or Gemini (Google), follow the link to obtain that provider's API key, paste it, and press **Connect**. Then describe your map. API access and billing are separate from chat subscriptions and may require provider credits or an enabled billing account. The app uses `gpt-4.1-mini`, `claude-sonnet-5-5`, or `gemini-2.5-flash` respectively, unless the site operator sets `MAP_AI_MODEL`, `MAP_CLAUDE_MODEL` or `MAP_GEMINI_MODEL`. Your key must have access to that model.

Your key stays in tab memory until you reload or disconnect. Each request sends it to the site's server and your chosen provider. Only enter a key on a site you trust. The prompt and current map are sent to your provider. **Connect** adds the key to the tab; the first map request checks it with the provider. For other assistants, use the JSON workflow below.

### Deploy your own copy

The Deploy to Netlify button above copies this repository to your GitHub account and builds it. That copy works at once for anyone who brings their own API key. No environment variables are needed.

To deploy by hand instead, build with `npm run build` and publish this folder with the Netlify CLI from inside it, so the functions in `netlify/functions/` go up with the site.

#### Optional: let your site pay for the AI

Skip this unless you want people to use the AI without their own key. It suits one person or a small trusted group.

1. Set function environment variables on the site:
   - `MAP_ACCESS_SECRET`: a long random string. It signs the browser session that is allowed to call the AI.
   - `MAP_AI_MODEL`: the model name. The default is `gpt-4.1-mini`.
2. Give the functions a model provider. With Netlify AI Gateway enabled, the OpenAI SDK picks up its credentials with no further setup. Without it, set `OPENAI_API_KEY` on the site.
3. Copy `.access.example.json` to `.access.json` and fill in your site address and the same secret. This file stays on your computer; git ignores it.
4. Run `npm run unlock`. It opens your site in Chrome with a link that is valid for five minutes and gives that browser a 30-day session.

The session cookie is sent over HTTPS only, so test unlocking on your deployed site. The access scheme suits one person or a small trusted group. Review rate limits and billing before you share your site's address.

## Use it with a chat assistant

An assistant that cannot open this folder, such as ChatGPT or Claude in a browser, can still write the map as a file:

1. Give your assistant the prompt below and save its answer as a `.json` file.
2. In the canvas, press **Import** and choose that file.
3. To revise a map, press **Export JSON**, give the file and your changes to your assistant, and import the result.

For the full interview, paste [INTERVIEW.md](INTERVIEW.md) into the chat first and ask the assistant to follow it. Otherwise, use this prompt:

> Create a business map as JSON for Funnel & Ecosystem Map. Return an object with `title`, `nodes`, and `edges`. Each node needs `id`, `label`, `kind`, `description`, `owner`, and `status`. For a business map, kinds are audience, content, capture, nurture, offer, delivery, team, or system. For anything else, add a `kinds` list of `{id, label}` entries and use those ids. Status is idea, building, or live; to show other words, add `statuses`, for example `{"live": "Done"}`. Use an empty string for an unknown owner. Node IDs may contain only letters, numbers, underscores, and hyphens. Each edge needs a unique `id`, `source`, `target`, and `label`; source and target must match node IDs. Use at most 150 nodes and 300 edges. Here is what I want to map: [describe it].

An assistant that can read this folder gets the same instructions from [AGENTS.md](AGENTS.md).

## AI and privacy

- A personal key is held in tab memory and sent to the site’s server for each request; it is not saved by the app. A site-provided key stays in server environment variables.
- Anyone can use their own OpenAI, Anthropic or Google Gemini API key; a site-funded key requires a signed session. Everyone can edit by hand.
- Requests must come from the site itself. Each address gets five AI requests per minute.
- A description is limited to 6,000 characters and a map to 150 cards and 300 connections.
- The model's answer is checked against a fixed schema before it touches the map. Maps hold text only, and that text is never rendered as HTML.
- If a request fails, the current map is left as it was.

## Limits

- One person at a time. There are no accounts, no shared maps and no live collaboration.
- The current map and the snapshots live in one browser. Export JSON to keep a copy.
- The AI is sent the current map with each request. It does not see earlier requests, so name the card you mean.
- Each AI request uses your provider credits.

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
src/main.jsx           the whole interface: canvas, cards, tools panel, inspector
src/graph.js           the starter map, category colors, layout, model conversion
src/style.css          styles, in the Gatori Ink palette
server/schema.js       the map's shape and its validation, shared by browser and server
server/auth.js         signed tickets and the session cookie
netlify/functions/     generate.js (the AI request), session.js (unlocking a browser)
scripts/unlock.mjs     opens your site with a short-lived signed link
tests/                 function tests with mocked providers (npm test)
INTERVIEW.md           the brain-dump interview: question sets for each map type and how answers become cards
public/                the about page, the mark, robots.txt
assets/                banners and the demo GIF; sources in assets/src/
LICENSE                MIT
netlify.toml           build settings, security headers, the content security policy
```

## License

MIT. See [LICENSE](LICENSE).

<p align="center">Brought to you by <a href="https://gatori.ai">Gatori.ai</a></p>
