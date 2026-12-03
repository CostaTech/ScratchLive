<p align="center">
  <img src="static/favicon.svg" width="96" alt="">
</p>

<h1 align="center">ScratchLive</h1>

<p align="center">
  <b>The Scratch editor where several people edit the same project, in real time.</b><br>
  Like Google Docs, but for Scratch projects.
</p>

<p align="center">
  👉 <a href="https://costatech.github.io/ScratchLive/"><b>Open ScratchLive</b></a> — free, no sign-up
</p>

---

## What it is for

On Scratch every project has a single author: to work as a group you have to pass the file
back and forth, or make remix after remix and then merge everything by hand.

**ScratchLive** is the same Scratch 3 editor you already know, plus a **Collaborate** button:
you open a room, send the link to your friends or classmates, and from then on you all work
**on the same project, at the same time**. Everyone sees what the others do right away.

It is made for:

- **groups of friends** who want to build a game together;
- **classes and workshops**, where the teacher and the students work on the same project;
- **learners**, who can get help from someone who sees and edits the project live.

When the project is finished you download it as an `.sb3` file and upload it to Scratch to share it.

The editor is available in all the languages Scratch supports, and so are the collaboration buttons.

## How to use it

1. Open **https://costatech.github.io/ScratchLive/**
2. Press **Collaborate** in the purple bar at the top.
3. Press **Copy link** and send it to whoever you like (WhatsApp, email, class chat…).
4. Anyone who opens the link joins the same room: at the top you can see how many people are online.
5. Work together. When you are done: **File → Save to your computer**.
6. To publish it on Scratch: on [scratch.mit.edu](https://scratch.mit.edu) create a new project,
   then **File → Load from your computer** and pick the `.sb3` file.

Without pressing *Collaborate*, ScratchLive works like a normal Scratch editor, only on your computer.

## What gets synced

| ✅ What | Details |
|---|---|
| **Blocks** | adding, moving, snapping, deleting, changing values — even in sprites you are not looking at |
| **Variables, lists and comments** | creating, renaming, deleting; comments on blocks and in the workspace |
| **Sprites** | added from the library, painted, uploaded, renamed, deleted |
| **Costumes and sounds** | from the library, the paint editor, or uploaded from your computer |
| **Backdrops and extensions** | backdrops from the library or painted, extensions such as Pen and Music |
| **Sprite properties** | position (also when dragged on the stage), size, direction, visibility, costume |
| **Who is online** | the number of people in the room; late joiners get the up-to-date project immediately |

Good to know:

- **Running is personal**: when you click the green flag the project runs only on your
  screen; when you stop it, the final sprite positions are shared with the others.
- If two people edit **the same block at the same instant**, one of the two edits may win.
- Adding or changing sprites, costumes and sounds reloads the project for the others (running scripts stop).

## Privacy and safety

- No account needed: every visitor gets an anonymous identity.
- **Anyone with a room's link can see and edit the project.** Share it only with people you want
  working on it, and do not put personal data in the project.
- Rooms cannot be searched or listed: without the link nobody can find them.
- Nobody can write in someone else's name or delete the edit history.
- Always keep a copy: **File → Save to your computer** works at any time.

---

## For developers

ScratchLive is a fork of [`scratch-gui`](https://github.com/scratchfoundation/scratch-gui) with
syncing over **Firebase Realtime Database**. The site is static and hosted on
**GitHub Pages**; everything runs on free tiers.

### Running locally

You need Node.js 20 or newer. Use **npm**, not yarn (the project has a `package-lock.json`).

```bash
npm ci
npm run collab:emulator   # terminal 1: local Firebase (database + auth) — no account needed
npm start                 # terminal 2: editor at http://localhost:8601
```

Locally the collaboration always uses the emulators, never the public database.

### Layout

| file | what it does |
|---|---|
| `src/lib/collab/collab-session.js` | syncing: block events, snapshots, properties, assets, presence |
| `src/lib/collab/collab-messages.js` | translations of the collaboration buttons (one line per language) |
| `src/lib/collab/firebase-config.js` | Firebase project (production) and emulators (development) |
| `src/components/collab-status/` | *Collaborate* / *Copy link* buttons in the menu bar |
| `database.rules.json` | database security rules |
| `.github/workflows/deploy-pages.yml` | builds and publishes to GitHub Pages on every push to `main` |

Architecture, limits and the steps to connect your own Firebase project are in
**[COLLAB.md](COLLAB.md)** (in Italian).

### Deploying

Every push to `main` rebuilds and publishes the site. Database rules are deployed separately:

```bash
npx firebase deploy --only database --project scratchlive-9634a
```

### Translations

To fix or add a language, edit its line in `src/lib/collab/collab-messages.js`
(locale codes are the ones used by `scratch-l10n`, e.g. `pt-br`, `zh-cn`).
Languages without a line fall back to English.

---

## Credits and license

ScratchLive is based on [Scratch](https://scratch.mit.edu), created by the Lifelong Kindergarten Group
at the MIT Media Lab and maintained by the [Scratch Foundation](https://www.scratchfoundation.org/).
The original code of `scratch-gui` and all its libraries (`scratch-vm`, `scratch-blocks`,
`scratch-render`, `scratch-paint`…) is theirs.

**ScratchLive is not affiliated with, sponsored by, or endorsed by Scratch, the Scratch Foundation, or MIT.**
The Scratch trademarks, including the name, logo and Scratch Cat, are owned by MIT
(see [TRADEMARK](TRADEMARK)).

Released under the **[AGPL-3.0](LICENSE)** license, like the original project: you may use, study,
modify and redistribute it, but anyone who publishes a modified version must make its source code available.
