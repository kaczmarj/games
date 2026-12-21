# Jakub's Games

A collection of cat-themed browser games that installs on a phone as one app (a PWA).
Plain HTML, CSS and JavaScript, served by GitHub Pages straight from `main`. There is no build step, no dependencies and no server.

`README.md` has the steps for adding a game. Follow them exactly.

## Priorities

1. **It works underground.** Everything is offline-first.
2. **It feels great on an iPhone**, and just as good on a desktop.
3. **It's cute, polished and fun.**

## Offline first

These games are played on the subway, where the signal comes and goes between stations and tunnels. A weak signal is worse than none: requests hang instead of failing.

- Never make the player wait for the network. Pages open from the saved copy first, and updates download in the background (`sw.js`).
- Games make no network requests while playing. No CDNs, web fonts, analytics, remote images or audio files, accounts or online features.
- Don't trust `navigator.onLine`. It can say yes in a tunnel where nothing loads.
- Losing the connection at any moment must be harmless, including halfway through a download or an update.
- Every file a game needs goes in `FILES` in `sw.js`. Files besides the page and cover also go in `data-files` in the root `index.html`. A file missing from these lists works at home and breaks underground.
- Keep files small, because they download over bad connections.
- An update can arrive one file at a time, so in a multi-file game an old page may briefly meet a newer file. Skip what the code doesn't recognise instead of crashing.
- Changes to `sw.js` affect every game. Test them with care: first visit, offline, a connection that hangs, and an update from the previous version.

## Phones and desktop

Main targets: **iPhone 15 (393×852) and iPhone 17 (402×874)**, in portrait, both in Safari and as the installed app. Safari's bars make the visible page shorter than those sizes. Desktop Chrome, Safari and Firefox matter too.

- Fill the screen. No big empty areas at the bottom, and make the cat large: it's the most important thing to see.
- Use `viewport-fit=cover` and `env(safe-area-inset-*)`. Draw nothing important under the Dynamic Island or the home indicator.
- Size with `100dvh`, with `100vh` as a fallback, so Safari's address bar doesn't cut anything off.
- Everything works by touch alone, with targets of at least 44px. Nothing depends on hover. Desktop also gets mouse and keyboard controls.
- Prefer tapping to typing. The player may have one hand free on a moving train.
- Stop accidental scrolling, zooming, text selection and pull-to-refresh during play.
- Base movement on elapsed time, not frames, because screens run at 60 or 120Hz. Clamp long gaps between frames.
- Keep canvases sharp but cap their resolution (about 2 to 2.5x). Don't drain the battery with animation while paused or hidden.
- Landscape and small windows must not break, even if portrait is the best way to play.

## Every game

- Lives in its own directory as `index.html`, with a 540×960 `cover.jpg`. Keep it to one self-contained file unless it's too big for that, like Kocia Szkoła.
- Is named "{VERB} the Cat" by default. A name Jakub gives wins (Downhill Cats, Cat-doku, Kocia Szkoła).
- Has its own look and personality. Art is drawn in code (SVG or canvas) and sounds are made with Web Audio.
- Always shows an **All games** link to `../` on its home screen. The installed app has no back button on iPhone, so every other screen needs a way out too.
- Pauses and saves when the phone locks or the player switches apps. Never resume action without a tap.
- Saves to `localStorage` under its own prefix, because all games share one origin. Wrap access in `try`/`catch` and tolerate missing or damaged data. Don't change prefixes or saved formats in a way that loses progress without asking.
- Starts sound only after a tap, has a mute button, and is fully playable on mute.
- Respects `prefers-reduced-motion`, labels its buttons, and never relies on color alone.
- Has small interactive surprises where they fit, like the Twirl button in Dress the Cat's runway show.

## Kocia Szkoła

- It's for people who speak Polish from home but are shaky on grammar. The interface is Polish, with full English explanations that can be hidden.
- Medical lessons are from the **provider's** side: the learner takes the history, examines and explains. Patient phrases are there to be understood.
- The Polish must be correct. If unsure about an item, leave it out.
- Questions are answered by tapping, never by typing. Wrong choices should be tempting but clearly wrong, such as the right word in the wrong case.
- All lessons stay unlocked.
- `CONTENT.md` is generated. Edit `content/`, then run `node kocia-szkola/check.mjs --write`.

### Never lose players' progress

Kocia Szkoła has real users. Their progress exists only in their own browser's `localStorage`, with no backup, so a loss can't be undone.

- Never change, remove or reuse an item `id` or unit `id`. Progress is saved under them. Compare the ids with `main` before calling a change finished.
- Keep the `kocia-szkola:` prefix, the saved keys and their formats. If a format must change, convert old saves on load, and remember that old and new files can meet during an update.
- Test updates with a save made by the live version, as well as from a fresh start.
- Changing the site's domain would reset everyone, because `localStorage` belongs to the address. Raise this before any such move.
- If a change can't avoid losing progress, stop and ask Jakub first.

## Checking a change

Run `python3 -m http.server` in the repository root and open `http://localhost:8000`. The service worker needs localhost or https, but each game should also open straight from its file.

The service worker shows the saved copy first, so **a change appears on the second load**. Reload twice before deciding that it didn't work.

Before calling something finished:

- Play it at 393×852 and 402×874 with touch, and in a desktop window. Look at screenshots, including the shorter height with Safari's bars.
- Check that there are no console errors.
- For new or renamed files: load the menu, wait for **✓ Saved. Every game works offline.**, stop the server, then open and play the game.
- For Kocia Szkoła: `node kocia-szkola/check.mjs` passes.

An emulated iPhone doesn't show the real safe areas or Safari's bars. Say what was only emulated, so Jakub can try it on a phone.

## Git

- Work on a branch and show the result, with how to try it, before merging. `main` is the live site, so **always ask Jakub before merging or pushing to it**. Praise for the work isn't a yes to merging, and each yes covers only that batch of changes.
- "Clean up" means removing the merged branch and its worktree.
- Write short commit messages that say what changed for the player.
- When a game's features change, update its descriptions in `README.md` and the root `index.html`.
