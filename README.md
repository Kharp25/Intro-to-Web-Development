# Browser Studies Milestone 3

Nine HTML pages, one shared stylesheet, one external JavaScript file, and local diagram assets.
Open index.html after extracting the source archive. Upload the folder contents to the existing repository root for GitHub Pages.

## Responsive implementation
Desktop uses a sidebar and article grid. At 60rem (960 CSS px with the default root size), navigation becomes a three-column grid above the article. At 36rem (576 CSS px), it becomes two columns with larger touch targets. The page-load diagram has a text equivalent for small screens, and the history table scrolls within its own keyboard-focusable region.
Inputs use at least 16px text and controls have 44px minimum height. Zoom is not disabled.

## Quiz
quiz.js scores two text answers, seven radio questions, and one checkbox question. Each question is worth one point. Seven out of ten is a pass. The timer submits automatically at ten minutes. Results stay in the browser; no scores or personal information are sent or stored.

## Testing
See the accompanying report for observed desktop and simulated-device checks. The required actual iPhone Safari test must be completed separately; a simulated viewport is not a physical phone test.
