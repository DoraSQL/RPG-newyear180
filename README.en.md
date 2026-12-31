<div align="center">

[繁體中文](README.md) ｜ **English**

# 🌠 180 Minutes to Midnight｜BACKSTAGE PASS 🎫

**`21:00 ──► 24:00`　Save the show backstage on New Year's Eve ・ A pure front-end text adventure RPG**

`Plain HTML / JS` ・ `No backend / No API key` ・ `10 endings` ・ `11 achievements` ・ `116 BPM City Pop BGM`

<br>

<a href="https://dorasql.github.io/RPG-newyear180/"><img src="docs/play-button.svg" width="236" alt="Play online"></a>

</div>

A New Year's Eve text adventure RPG that runs entirely in the browser. No backend, no API key and nothing to install: just open it on your phone or computer and play.

- **Visual style**: Stage crew work orders and printed backstage passes, with upbeat 116 BPM City Pop music
- **Deployment**: Works as a static site on GitHub Pages, or opens offline straight from your computer

💫 If this little thing makes waiting for the New Year's countdown a bit more fun, that's good enough for me XD

> **Language note:** The game itself, including its story and buttons, is in Traditional Chinese.

## 📋 Story

It's 9 p.m., and midnight is only **180 minutes** away. You've been thrown in at the last minute to run the backstage of a New Year's Eve show, and three big problems hit at once: the key to the fireworks control room is missing, the headline singer Luna can't be reached, and the big stage screen could go black at any moment.

Everything you do uses up time on the countdown. You can't do it all, so you have to decide what to save first.

## ✨ Features

- **Countdown pressure**: The clock runs from `21:00` to `24:00`, with a red-light warning once less than 30 minutes remain.
- **Three partner routes**: **Xiaokui** (小葵, a live streamer), **Azhe** (阿哲, a fireworks technician) and **Niangao** (年糕, an orange cat, named after New Year rice cake). Each has their own shortcuts and their own perfect ending.
- **Stat checks and random events**: Roll dice against your stamina, calm, popularity and money. Backstage surprises and warm-up results change every time you play.
- **Side stories and Easter eggs**: Beyond the three main crises, you'll meet Ade (阿德), a man in a suit hoping to propose at midnight, and there's a way to make things right if you scare Luna off.
- **Made for replaying**: **10 endings** (2 hidden) and **11 achievements** (including hidden ones and ones that span several runs), plus an ending gallery and hints for what to unlock next.
- **Music switch**: The looping BGM (`bgm.mp3`) loads only after you click, so it doesn't slow down the start. Turn it on or off from the title screen or status bar, and your choice is remembered.
- **Easy to read and tap on phones**: Buttons are at least 44px, common ones 48px, and story text is 19px on phones. Choose standard, large or extra large text in the menu, and your choice is remembered.
- **One hand-drawn icon style**: All interface icons use the same set of thick-line SVGs, so they look the same on every phone and computer.
- **Read at your own pace**: Four typing speeds (slow, medium, fast, instant), or tap the screen to show the full text.
- **Keyboard friendly**: Number keys pick options, Space or Enter skips the typing effect, and Esc closes windows.
- **Accessibility**: Supports screen readers and turns off animations if your system is set to "reduce motion".
- **Autosave**: Progress is saved in your browser's `localStorage` each time you enter a new scene. Finishing the game clears your progress for a fresh start, but your ending gallery and achievements are kept. If the browser doesn't allow saving (such as in private mode), you can still play that session normally.

## 📸 Screenshots

### Desktop

| Title screen | Choosing a partner | Endings and achievements |
|:---:|:---:|:---:|
| <img src="docs/screenshots/01-title.png" width="270" alt="Title screen styled as a backstage pass, with buttons for a new game and the ending gallery"> | <img src="docs/screenshots/02-choose-partner.png" width="270" alt="Opening story, choosing one partner from Xiaokui, Azhe and Niangao"> | <img src="docs/screenshots/03-gallery.png" width="270" alt="Ending and achievement gallery, with question marks and hints for locked endings"> |

### Mobile

| Backstage command center | Unlocking an achievement | Trying your luck at the warm-up |
|:---:|:---:|:---:|
| <img src="docs/screenshots/04-mobile-backstage.png" width="230" alt="Backstage command center on mobile, listing three problems to solve and the available actions"> | <img src="docs/screenshots/05-mobile-achievement.png" width="230" alt="Fixing the countdown screen on mobile and unlocking an achievement"> | <img src="docs/screenshots/06-mobile-luck.png" width="230" alt="Trying your luck at the warm-up on mobile, exciting the crowd and unlocking an achievement"> |

## 🕹️ Play

### Online (GitHub Pages)
Open it on your phone or computer: <https://dorasql.github.io/RPG-newyear180/>

> Want to host your own copy? Fork this project, then go to **Settings → Pages** and enable the `main` branch (`/ (root)`).

### Offline
Download this project and double-click `index.html` to open it in your browser. No server needed.

## 📁 Files

| File | Description |
|---|---|
| `index.html` | Main game page, work order styles, SVG icons and music player |
| `game.js` | Game engine (typing effect, stat checks, inventory, achievements, gallery and autosave) |
| `story.json` | Full script, stats, items, endings and achievements |
| `story.js` | Backup generated from `story.json`, used when you open `index.html` by double-clicking |
| `bgm.mp3` | Looping 116 BPM City Pop music |
| `tools/sync-story.js` | Script that checks for broken links between nodes, simulates whether endings can be reached and updates `story.js` |
| `docs/` | Play button and screenshots used in the README |
| `style.css` | Older styles, not currently used |

## 🧪 Testing

The game was played through to its endings automatically in a simulated browser, at three widths (320, 375 and 1280px) and three text sizes. A total of 547 screens were checked for broken layouts, button size and a working music switch. (This was simulated on a computer and doesn't cover every physical phone.)

## 🛠️ Write Your Own Story

The engine and the script are separate. To change the plot or switch to another theme, you only need to edit `story.json`, not `game.js`.

> **Using a new emoji?** Add its icon to `S` (the drawings) and `EMOJI_MAP` (the lookup table) in `index.html`, or it will appear as the default star.

After editing `story.json`, run this in the project folder (requires Node.js):

```bash
node tools/sync-story.js
```

The script does three things:
1. Checks that every option and condition points to a valid node.
2. Runs random simulations to confirm that every ending can be reached.
3. Updates `story.js`, so opening `index.html` offline also uses the latest script.

> **Why is `story.js` needed?**  
> For security reasons, browsers don't let a double-clicked `index.html` use `fetch` to read `story.json` from the same folder, so offline mode reads `story.js` instead. On GitHub Pages, the game reads `story.json` directly.

<details open>
<summary><code>story.json</code> field reference</summary>

### Node structure

```json
"cafe": {
  "title": "Scene title",
  "scene": "☕",
  "text": [
    "A normal story paragraph.",
    { "if": { "items": ["old_key"] }, "text": "A paragraph shown only when the condition is met." }
  ],
  "onFirstEnter": { "stats": { "hp": 1 } },
  "onEnter": {},
  "choices": []
}
```

- For an ending node, add `"ending": "ending_id"`. It doesn't need `choices`.
- Use `{time}` or `{money}` in text to insert the current value. Add `.raw` (such as `{time.raw}`) to show the raw number.

### Common option fields

| Field | Description |
|---|---|
| `next` | ID of the node to go to |
| `effects` | Change stats (`stats`), set values (`set`), add or remove items (`addItems` / `removeItems`), and set or clear flags (`setFlags` / `clearFlags`) |
| `require` | Locks the option and shows a hint until the condition is met |
| `showIf` | Hides the option until the condition is met |
| `lockedHint` | Custom hint for a locked option (recommended when the condition uses `flags`) |
| `risk` | Shows a risk warning label |
| `check` | Stat check (roll 1–10 plus the chosen stat; succeeds if the total is at least `dc`) |
| `random` | Picks the result and next node at random, based on `weight` |

### Advanced features

- **`onEnterRandom`**: Triggers a surprise event on entering a node, with probability `chance` (use `skipFirst: true` to skip the first visit).
- **`route`**: A node that branches automatically. It checks conditions from top to bottom and jumps to the first match, often used to decide the midnight ending.
- **`format: "clock"`**: Shows the remaining minutes as a countdown clock. If `zeroNode` points to a node that isn't an ending, that node needs `"ignoreZero": true`.
- **`achievements`**: Supports conditions within a single run and `endingsUnlocked` conditions across runs. Add `"hidden": true` to make an achievement hidden.

</details>


😺 If you find this project helpful, feel free to leave a ⭐ Star!
