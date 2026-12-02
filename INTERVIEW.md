# The interview: from a brain dump to a map

For the AI agent. Read this before you draw or change anyone's map. [AGENTS.md](AGENTS.md) covers running the editor and the file format; this file covers what to ask and how to turn the answers into cards and arrows.

The person talks, you draw. They should never have to think about cards, kinds or JSON.

A map can be of anything with parts and connections: a funnel, a whole business, a website's pages, an app's screens, a launch or project plan, a process, a set of ideas. Use it for a bird's-eye plan before building, and for keeping the details of something you are already building in one place.

## The order of work

1. **Ask for the brain dump.** One message, before any question:

   > Tell me everything about what you want to map, in any order. Who it's for, how people find you, what you offer, what happens after they buy, who helps, what tools you use, what's working and what's stuck. Messy is fine. Voice notes, pasted docs and old plans all work.

   If they already gave you one, skip this step.

2. **Name the map type.** Pick one from [Map types](#map-types) using the dump. Say it back in one line: "This sounds like a funnel map for your workshop. I'll start there." If two fit, pick the one they talked about most and say which one you set aside. When none fits, use [Something else](#something-else).

   Then set up the map for that type: its **kinds** (the card categories), its **status names**, and its **layout**. Each map type lists its own. See [Choosing kinds](#choosing-kinds).

3. **Draw the first draft right away.** Turn everything the dump says into cards and arrows with the [translation rules](#translation-rules) and save `maps/map.json`. A draft on screen gets better answers than a blank one, because the person can point at what is wrong.

4. **List the gaps.** Walk the map type's question set and mark each question as answered by the dump, partly answered, or open. Ask only the open and partly answered ones.

5. **Ask one question at a time, and redraw after each answer.** Start with the gap that blocks the most arrows: usually where people come from, or what happens right after someone says yes. Each answer becomes a change to the file before you ask the next question.

6. **Stop when the map type's "done when" list is met**, or when the person says enough. Six to ten questions is a good interview. Past fifteen, stop and show what you have.

7. **Read it back.** Two or three sentences that walk the main path from first contact to the last card, then name the weak spots you saw: a card with no arrow in, an offer with no path to it, a step everyone passes through with no owner. Ask whether to mark any of them.

## How to ask

- **One question per message.** Short. End it with the question.
- **Ask about the last time it happened.** "Walk me through the last person who bought. Where did they first hear of you?" gets facts. "How do people usually find you?" gets hopes.
- **Offer choices when they hesitate.** "Is that more like a free call, a free guide, or a waitlist?" Always leave room for "something else."
- **Use their words.** If they say "the Vault", the card is called "The Vault". Put your plain description in the card's description.
- **Point at the screen.** "I added 'Discovery call' after the webinar. Is that the right order?" One confirmation question can settle three arrows.
- **Mark what is planned and what runs today.** Ask once per section: "Which of these are running now, and which are still ideas?" That sets `status`.
- **Never ask for numbers they did not offer.** Prices, revenue and list sizes stay out of the map unless the person puts them in.

## Choosing kinds

A card's kind is its category: it sets the card's color and its name in the legend. Business maps (whole business, funnel, offer, event, launch, client journey, content system, team) use the eight business kinds in the table below and need nothing extra in the file.

Every other map names its own kinds in the file's `kinds` list, up to 12:

```json
"kinds": [{"id": "page", "label": "Page"}, {"id": "form", "label": "Form"}]
```

- Pick 3 to 8 kinds. Each one is a noun for a sort of thing on this map: page, screen, task, decision, risk.
- Use the person's words when they have them. If they say "drops" for the content they release, a kind is `drop`.
- Every card's `kind` must be one of the ids in the list.
- Add a kind later when a card fits none of them. Never drop a kind a card still uses.

**Status names.** Every card has one of three statuses: `idea`, `building`, `live`. Rename them for the map with `"statuses": {"idea": "To do", "building": "In progress", "live": "Done"}`. The values in the cards stay `idea`, `building` and `live`; only the words on screen change.

**Layout.** `"layout": "TB"` draws the map top to bottom, which suits trees: sitemaps, org charts, breakdowns. Leave it out for left to right, which suits paths and timelines.

## Translation rules

The business kinds. Choose a card's kind by its job:

| Kind | Use it for | Phrases that point to it |
|---|---|---|
| `audience` | A group of people, and where they are before they meet you | "my clients are", "people who", "my followers", "past buyers", "sponsors" |
| `content` | Things people see or hear before they give you anything | posts, videos, podcast, newsletter issue, talk, ad, article, word of mouth |
| `capture` | The moment someone gives a name, email or booking | free guide, quiz, waitlist, registration, "book a call", webinar sign-up, application |
| `nurture` | Follow-up that moves people toward a decision | email sequence, reminders, DMs, sales call, retargeting, check-in |
| `offer` | Anything someone can say yes to, free or paid | course, program, membership, ticket, coaching, product, upsell, bundle |
| `delivery` | What happens after the yes | onboarding, sessions, community, fulfillment, the event day, results, renewals |
| `team` | A person or role who does part of the work | "my VA", "the editor", "Sarah handles", contractors, partners, affiliates |
| `system` | A tool, platform or automation | Kajabi, Stripe, the CRM, Zapier, the calendar, a spreadsheet |

Then:

- **One card per thing that can be pointed at.** "Instagram and TikTok reels" is one content card unless the person treats them differently.
- **An arrow is movement.** A person moves from one card to the next, or a piece of work passes from one to the next. Label an arrow only when the label adds something: "after 7 days", "if they don't buy", "top 10% invited".
- **Branches get one arrow each.** "Some buy the course, the rest get the nurture sequence" becomes two arrows out of the same card, each labeled.
- **Loops are arrows back.** Referrals, renewals and "past clients come back" point back to an earlier card.
- **Team and system cards connect to what they run.** Draw the arrow from the person or tool to the card it supports, labeled with the job: "runs", "sends", "hosts".
- **Status:** `live` when they said it runs today (or is done, published, shipped), `building` when they said it's in progress, otherwise `idea`.
- **Owner:** only a name or role they gave you. Leave it empty otherwise.
- **Description:** one or two plain sentences in their words: what it is and what it does for the person moving through.
- **Never invent.** A step you think is missing becomes a question, never a card. Prices, dates, numbers and web addresses appear only when the person gave them.
- **Details go in the description.** Up to 2000 characters: specifics, open questions, links they gave you, acceptance notes. The card shows the first lines; the full text opens when the card is clicked.
- **Keep it readable.** Twenty to forty cards is a full map; the editor holds 150. If the dump is bigger, map the main path first and ask which side branch to add next. For a second map (an event inside the business, say), use another file: `MAP_FILE=maps/<name>.json npm run dev`.

## Map types

Each type lists what the map shows, the questions to work through, and when it is done. Questions are in the order to ask them; skip any the dump already answered.

### Whole business (ecosystem)

The map of everything: every way people find the business, every offer, and how they lead into each other.

1. Who do you serve? If there is more than one group, which one brings in most of the money?
2. Walk me through the last three customers. How did each one first find you?
3. What are all the things someone can buy from you, from the smallest to the biggest?
4. Which offer do most people buy first? What do they usually buy next?
5. What do you give away for free, and what happens after someone takes it?
6. When someone finishes or stops buying, what happens? Do they come back, refer someone, or go quiet?
7. Who else does part of the work, and which part?
8. Which tools hold your list, take payments and deliver what you sell?
9. Which of these run today, and which are still plans?

**Done when** every offer has at least one arrow into it, every free thing leads somewhere, and the main path from first contact to the biggest offer reads in one line.

### Funnel

One path from a stranger to a single sale.

1. What is the one thing this funnel sells?
2. Who is it for, and what are they struggling with right before they need it?
3. Where does traffic come from: posts, ads, a partner, a podcast, your list?
4. What do they get first in exchange for their email or a booking?
5. What happens in the first hour after they sign up? The first week?
6. Where does the sale happen: a sales page, a call, a live event, a DM?
7. What happens to people who don't buy?
8. What happens right after someone buys?
9. Is there anything offered at checkout or right after it, an upsell or a next step?

**Done when** the path runs from a traffic source to the sale and on into delivery, and the people who don't buy have somewhere to go.

### Offer

One product or program: what's inside it, how someone moves through it, and what it leads to.

1. What is the offer called, and what result does it promise in one sentence?
2. Who is it for, and who is it a poor fit for?
3. What does someone get, piece by piece? Sessions, modules, templates, access, support.
4. What happens between the purchase and the first piece of value?
5. In what order do they move through it? Is there a week-by-week shape?
6. Where do people usually get stuck or drop off?
7. How is it delivered: live, recorded, in person, one to one, in a group?
8. Who delivers each part?
9. What happens at the end: a next offer, a renewal, a community, a testimonial ask?

**Done when** every piece of the offer is a card in order, the first value moment is clear, and the end of the offer points somewhere.

### Event

A workshop, summit, launch party, retreat or webinar: before, during and after.

1. What is the event, when is it, and is it online or in person?
2. Who is it for? Are there other groups involved, such as speakers, sponsors or partners?
3. How will people hear about it?
4. How do they register, and is it free or paid? Are there ticket levels?
5. What do registrants receive between signing up and the day itself?
6. What happens on the day, in order?
7. Is something offered during or at the end of the event?
8. What happens for people who registered but didn't show up?
9. What happens in the week after: replay, follow-up, the next offer?
10. Who runs each part: promotion, tech, hosting, follow-up?

**Done when** the map runs from promotion to registration to the day to the follow-up, no-shows have a path, and any offer made at the event has a path into delivery.

### Launch

A time-boxed push to sell one offer: warm-up, open cart, close, after.

1. What is being launched, and what are the open and close dates?
2. Who should hear about it first: your list, past buyers, a waitlist, partners?
3. What happens before the cart opens to warm people up?
4. How does the cart open: an email, a live event, a video series?
5. What reminders and follow-ups run while the cart is open?
6. What happens at close for people who didn't buy?
7. Do affiliates or partners promote it? How are they set up?
8. What happens for buyers in the first 48 hours?

**Done when** warm-up, open, close and after are each visible, and buyers and non-buyers each have a next card.

### Client journey

What one client experiences from the first conversation to the end of the work and beyond.

1. How does a new client usually start: a call, an application, a referral?
2. What happens between "yes" and the first session or delivery?
3. What are the stages of the work, in order?
4. Where do you check in, and how?
5. What does the client receive at each stage?
6. How does the engagement end?
7. What happens after: renewal, referral, case study, alumni group?
8. Where do clients usually get confused or need help?

**Done when** the stages run in order from first contact to after the work ends, and each stage says what the client gets.

### Content system

How ideas become content, where it goes, and what it leads to.

1. Where do your ideas come from?
2. What do you make: long videos, short clips, posts, emails, a podcast?
3. Which pieces come from which? Does one long piece become several short ones?
4. Where is each piece published?
5. What does each piece ask the audience to do next?
6. Who makes, edits and posts each piece?
7. Which tools are involved?
8. Which pieces bring in the most people?

**Done when** every content card has an arrow toward a capture or an offer, and every piece shows who makes it.

### Team and operations

Who does what, which tools they use, and how work moves between them.

1. Who is on the team, including contractors and partners, and what does each one own?
2. What are the recurring pieces of work: weekly, monthly, per client, per launch?
3. Walk me through one piece of work from request to done. Who touches it, in order?
4. Where does work get handed off, and where does it stall?
5. Which tools does each person use?
6. Which work does only you do today?
7. What would you hand off first if you could?

**Done when** every recurring piece of work has an owner and a tool, and the handoffs read as arrows. Mark work only the founder does in its description.

### Website or sitemap

The pages of a site, how they link, and what each page asks the visitor to do.

**Kinds:** `page`, `section`, `form`, `checkout`, `external` (a page on another site), plus `email` if pages send people to their inbox. **Statuses:** Planned, Drafting, Published. **Layout:** `TB`.

1. What is the site for, and what is the one thing a visitor should do?
2. Who visits, and where do they arrive from?
3. What pages exist today, and what pages are planned?
4. What is in the main menu, in order?
5. For each main page: what is on it, and where does it send people next?
6. Where do people sign up, book or buy, and what page comes after?
7. Which pages live on other sites (a store, a booking tool, a community)?
8. Which pages are written, and which still need copy or design?

**Done when** every page has an arrow in from the menu or from another page, every form and checkout leads to a thank-you or next page, and the main visitor path reads from arrival to the one thing.

### Product or app

The screens or features of an app or tool, and how a person moves between them.

**Kinds:** `screen`, `feature`, `action`, `data`, `integration`, `role`. **Statuses:** Idea, Building, Shipped. **Layout:** `LR`.

1. Who uses it, and what are they trying to get done?
2. What do they see first, before and after signing in?
3. Walk me through the main task from opening the app to done. Which screens do they pass through?
4. What can they do on each screen?
5. What information does the app keep, and where does it come from?
6. Which outside tools does it connect to?
7. Are there different kinds of users who see different things?
8. What is built today, and what comes next?

**Done when** the main task runs screen by screen from opening to done, every action leads to a screen or a result, and the data each screen needs has a card.

### Project or game plan

A plan to get something done: the work, what depends on what, who owns it, and the finish line.

**Kinds:** `goal`, `milestone`, `task`, `decision`, `risk`, `resource`. Add `person` when owners need their own cards. **Statuses:** To do, In progress, Done. **Layout:** `LR`.

1. What does done look like, and by when?
2. What are the big pieces of work, from first to last?
3. For each piece: what has to be finished before it can start?
4. Which decisions are still open, and what does each one block?
5. Who owns each piece? Is anyone outside the team involved?
6. What could go wrong or slow this down?
7. What tools, money or materials does it need?
8. What is already done or underway?

**Done when** every task leads toward the goal, every open decision points at the work it blocks, and each task with someone responsible shows an owner. Read back the longest chain of dependencies: that is the critical path.

### Process or workflow

A repeatable process, step by step: what triggers it, who does each step, and where it branches.

**Kinds:** `trigger`, `step`, `decision`, `handoff`, `tool`, `output`. **Statuses:** Idea, Being set up, Running. **Layout:** `LR` for a short process, `TB` for a long one.

1. What starts the process?
2. What are the steps, in order, the last time it ran?
3. Who does each step, and which tool do they use?
4. Where does it branch, and what decides which way it goes?
5. Where does it wait on someone or stall?
6. What comes out at the end, and who receives it?
7. Which steps could run without a person?

**Done when** the path runs from the trigger to the output, every decision card has one labeled arrow per answer, and every step has an owner or a tool.

### Idea map

A set of ideas and how they relate: a brainstorm, a book outline, a course, a strategy.

**Kinds:** `theme`, `idea`, `question`, `example`, `source`, `action`. **Statuses:** Raw, Developing, Ready. **Layout:** `TB` for an outline, `LR` for a web of ideas.

1. What is the central topic or question?
2. What are the main themes or chapters inside it?
3. For each theme: what ideas, stories or examples belong there?
4. Which ideas lead to or depend on others?
5. What questions are still open?
6. What will you do with this map: write, teach, decide, build?

**Done when** every idea hangs from a theme, open questions are visible as their own cards, and the order of themes matches how the person wants to present or use them.

### Something else

When the dump fits no type above (a partnership, a nonprofit program, a hiring process, a research study, a home renovation), build the map type yourself. Tell the person what you are mapping, choose 3 to 8 kinds for it (see [Choosing kinds](#choosing-kinds)), name the statuses in their words, pick a layout, and ask from these five:

1. Who moves through this?
2. Where do they start, and how do they arrive?
3. What are the steps, in order?
4. Where does the path branch, and what decides the branch?
5. What does each step need: a person, a tool, something given or received?

**Done when** the path runs from its start to its end and every branch has a destination.

## Changing a map later

Read `maps/map.json` first. The person may have moved, renamed or added cards on the canvas, or added a kind of their own. For a new piece ("add a referral program"), ask the two or three questions from the matching map type that the new piece needs, then add it. Keep every existing `id`.
