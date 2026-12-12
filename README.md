# DanielVerse Creator Template Packs

Insert animated cards, hooks, charts and timelines into your notes, or copy standalone HTML for OBS and screen recording.

**58 ready-made templates, all free in this plugin.** Pick a template, change the words or the numbers, watch it animate in reading view, then record it, stream it through OBS, or export the HTML into your editing workflow.

No motion-design software. No starting from a blank timeline. Just pick, edit, preview, export.

## The three packs

### Pack A — Knowledge, teaching and SaaS (18 templates)

For English teachers, knowledge YouTubers, indie developers, and consultants who explain ideas on camera.

- Kinetic typography: word pop, quote card, core concept, big-number reveal, English vocabulary card
- Comparisons: Before vs. After, Myth vs. Fact, Two Options, Wrong vs. Right
- 3-step and 5-step breakdowns, an animated checklist, and an episode recap card
- Browser, app, and SaaS dashboard mockup frames, a feature-tag frame, and a cursor zoom callout

![Pack A kinetic typography](images/pack-a-kinetic.png)

### Pack B — Short-video hooks, badges and transitions (24 templates)

For Reels, Shorts, and TikTok creators who need the first three seconds to land — and a visual change every few seconds after that.

- 8 hook titles: high-contrast, highlighter sweep, magnifier focus, question hook, number list, warning, result-first, and word-by-word subtitle style
- 8 pop-up badges: key note, wrong vs. right, progress bar, pro tip, save this, comment prompt, price tag, and countdown
- 8 transition previews: whip, zoom in, zoom out, spin, slide-up, glitch, flash, and blur focus

![Pack B short-video hook](images/pack-b-hook.png)

### Pack C — Faceless channel story and data visuals (16 templates)

For faceless YouTube and TikTok channels, finance and tech explainers, and podcast clip editors with no footage to shoot.

- Article highlight reveal, news headline frame, quote frame, source frame, and key-sentence reveal
- Animated bar, line, growth, share, and ranking charts — type your numbers and the animation runs itself
- History, company, event, roadmap, and biography timelines

![Pack C animated chart](images/pack-c-chart.png)

## Installation

### From Community Plugins (once listed)

1. Open **Settings → Community plugins** and turn off Restricted mode if needed.
2. Select **Browse**, search for **DanielVerse Creator Template Packs**, then select **Install** and **Enable**.

### Manual installation

1. Download `main.js`, `manifest.json`, and `styles.css` from the latest GitHub release.
2. Create a folder named `danielverse-creator-template-packs` inside your vault's `.obsidian/plugins/` folder and put the three files in it.
3. Reload Obsidian and enable the plugin in **Settings → Community plugins**.

## Usage

- Click the ribbon icon, or run the command **Open template picker**, then search or filter by Pack A, B, or C.
- Select **插入 (Insert)** to add the template to the current note as a `creator-card` code block, or **複製 HTML (Copy HTML)** to copy standalone HTML for OBS or screen recording.
- There are also 13 insert commands, one per card type (kinetic, comparison, steps, checklist, mockup, hook, badge, progress, transition, article, bar, line, timeline). No default hotkeys are assigned; add your own in **Settings → Hotkeys** if you like.

### Editing a card

Cards are plain code blocks, so they stay editable and portable. JSON form:

````markdown
```creator-card
{
  "template": "c-chart-growth",
  "type": "bar",
  "title": "Revenue growth",
  "body": "Quarter over quarter",
  "numbers": [12, 28, 45, 80],
  "labels": ["Q1", "Q2", "Q3", "Q4"],
  "accent": "#f59e0b"
}
```
````

Key-value form also works. Use `|` between list items and commas between numbers:

````markdown
```creator-card
template: a-steps-3
type: steps
title: Three steps to a better hook
items: Name the problem | Show the result | Give the first step
accent: #f59e0b
```
````

Useful fields: `title`, `body`, `items`, `numbers`, `labels`, `percent`, `unit`, `source`, `highlight`, `url`, `leftTitle`, `leftBody`, `rightTitle`, `rightBody`, and `accent` (a hex color such as `#f59e0b`).

## Settings

- **Accent color** — default highlight color for cards.
- **Animation speed** — slow, normal, or fast.
- **Default pack** — which pack the picker opens on.

## Privacy

This plugin makes no network requests, collects no data, and contains no analytics, advertising, or telemetry. No account is required. Settings are stored locally in your vault by Obsidian.

## Payment disclosure

This plugin is **free**, and all 58 templates are fully usable with no license key, paywall, or locked features.

Optional commercial editions for other platforms (for example browser and note-app editions sold as Pack A $24, Pack B $19, Pack C $35, or a $59 bundle) are sold separately on the author's store page. They are not required to use this plugin, and nothing in this plugin checks for or requires a purchase.

## Please read before you install

- These are **animated HTML/CSS templates**, not native Premiere Pro, CapCut, or DaVinci Resolve presets. You record them, stream them through OBS, or export the HTML.
- Template names are in English, with some Traditional Chinese default text and picker labels. Edit the text in the code block to your own language.
- Sound cues are marked with placeholders only; no audio files are included.
- Mockup frames are display frames — you overlay your own screen recording.

## Development

```bash
npm install
npm run build
```

This type-checks with TypeScript and bundles `main.ts` to `main.js` with esbuild in production mode.

## License

MIT — see [LICENSE](LICENSE).
