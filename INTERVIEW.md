# The interview: from a brain dump to a map

For the AI agent. Read this before you draw or change anyone's map. [AGENTS.md](AGENTS.md) covers running the editor and the file format; this file covers what to ask and how to turn the answers into cards and arrows.

The person talks, you draw. They should never have to think about cards, kinds or JSON.

## The order of work

1. **Ask for the brain dump.** One message, before any question:

   > Tell me everything about what you want to map, in any order. Who it's for, how people find you, what you offer, what happens after they buy, who helps, what tools you use, what's working and what's stuck. Messy is fine. Voice notes, pasted docs and old plans all work.

   If they already gave you one, skip this step.

2. **Name the map type.** Pick one from [Map types](#map-types) using the dump. Say it back in one line: "This sounds like a funnel map for your workshop. I'll start there." If two fit, pick the one they talked about most and say which one you set aside.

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

## Translation rules

Every map uses the same eight kinds. Choose a card's kind by its job, whatever the map type:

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
- **Status:** `live` when they said it runs today, `building` when they said it's in progress, otherwise `idea`.
- **Owner:** only a name or role they gave you. Leave it empty otherwise.
- **Description:** one or two plain sentences in their words: what it is and what it does for the person moving through.
- **Never invent.** A step you think is missing becomes a question, never a card. Prices, dates, numbers and web addresses appear only when the person gave them.
- **Keep it readable.** Twenty to thirty cards is a full map; the editor holds 60. If the dump is bigger, map the main path first and ask which side branch to add next. For a second map (an event inside the business, say), use another file: `MAP_FILE=maps/<name>.json npm run dev`.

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

### Something else

When the dump fits no type above (a partnership, a nonprofit program, a school, a hiring process), build the question set yourself from these five and tell the person what you are mapping:

1. Who moves through this?
2. Where do they start, and how do they arrive?
3. What are the steps, in order?
4. Where does the path branch, and what decides the branch?
5. What does each step need: a person, a tool, something given or received?

**Done when** the path runs from its start to its end and every branch has a destination.

## Changing a map later

Read `maps/map.json` first. The person may have moved, renamed or added cards on the canvas. For a new piece ("add a referral program"), ask the two or three questions from the matching map type that the new piece needs, then add it. Keep every existing `id`.
