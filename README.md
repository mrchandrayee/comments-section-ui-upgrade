# Comments Section UI Upgrade

Runnable recreation of the supplied 12-second video: Basic Comments UI and Premium Comments UI.

## Included
- Basic comment list and compact composer.
- Premium comment cards with timeline connector, reply indentation, verified marker and sort control.
- Add comments, like comments, and reply-to-comment input helper.
- Responsive desktop/mobile layout.
- HTML, CSS and vanilla JavaScript only; no external packages.

## Run
Open `index.html` directly, or run a local server:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project layout
```text
comments-section-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source extraction note
The source-code panels in the video are visible only at a very small resolution and cannot be transcribed accurately character-for-character. This project reproduces the visible UI and working interactions as a clean implementation; it is not claimed to be the original video's exact source code. Comments are held in browser memory and reset on refresh; there is no backend or persistent database.
