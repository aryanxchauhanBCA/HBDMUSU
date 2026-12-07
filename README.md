# A Little World Made for Musu ❤️

A responsive, nine-page birthday surprise built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Open the `Musu-Birthday-Website` folder in VS Code.
2. Install/enable the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.
4. Start at `index.html` and choose **Enter My World**.

## Pages
- `index.html` — welcome screen
- `birthday.html` — birthday home and countdown
- `memories.html` — scrapbook photo gallery and lightbox
- `reasons.html` — 30 reveal-on-click cards
- `letter.html` — animated envelope and typed letter
- `journey.html` — editable relationship timeline placeholders
- `cake.html` — interactive candle wish
- `wishes.html` — flip cards and gift reveal
- `surprise.html` — final celebration

## Personalise it
- **Photos:** put images in `images/memories/`. In `memories.html`, replace each `.placeholder-photo` element with an image, e.g. `<img src="images/memories/photo-1.jpg" alt="Our favourite memory">`. Keep the `figure` and `figcaption` structure. The lightbox works with actual images.
- **Captions:** edit the `figcaption` text in `memories.html`.
- **Letter:** edit the sample message in `js/interactions.js` and the personal paragraph in `letter.html`.
- **Journey:** edit the date, title, description and photo placeholders in `journey.html`.
- **Reasons and wishes:** edit the card text in `reasons.html` and `wishes.html`.
- **Countdown:** in `js/countdown.js`, set `CONFIG.year` to a four-digit year. Leave it `null` to automatically use the next upcoming 9 December.
- **Music:** add your own MP3 named `birthday-music.mp3` inside `audio/`. The player starts only after the play button is clicked. Browsers do not guarantee music continues across full-page navigation; use the player again on the next page if needed.
- **Password:** the welcome page includes a fun password gate. Change `SECRET_PASSWORD` near the top of `js/main.js` (default: `musu123`). It unlocks the pages for the current browser tab. This is client-side only and can be bypassed by inspecting the code; do not use it to protect private information. Real protection needs server-side authentication.
- **Birthday year:** set `CONFIG.year` in `js/countdown.js` when you want a fixed year.

## Notes
- The audio file is intentionally not included; add a licensed/owned MP3 yourself.
- External Google Fonts are loaded online; system fallbacks are provided.
- No personal dates, photos or relationship events have been invented.
- For accessibility, keyboard users can activate the reveal cards and reduced-motion preferences are respected.
