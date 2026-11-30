# Troca de Turno | Shift handover
A one-week React and TypeScript portfolio demo for Marcos Solutions. A support agent prepares a shift handover across two teams. The next person needs to know who owns each open case and what to do next. A queue filter should never silently remove an already selected case from the note.

![Handover with a selected ticket outside the current filter](media/plantao.png)

[Watch the 14-second demo](media/fluxo.mp4) · [Five-day guide (PT)](docs/ESTUDO.md) · [LinkedIn draft (PT)](docs/LINKEDIN.md)

## Try it
Open **DEMO.html** in a desktop browser after extracting the ZIP. It contains the compiled application and needs no server or network. Select CH-041, filter by Expedição, select CH-043, then download the TXT. The note should still include both cases, in priority and ID order. Refresh to reset.

## Develop locally
Use Node 24 and npm. From the folder containing package.json:
```sh
npm ci
npm run dev
```
Open the address printed by Vite. To test and build:
```sh
npm test
npm run build
node scripts/offline.mjs
```
To reproduce the separate browser scenario, install Python 3 and run the following in a virtual environment from this directory:
```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```
Optionally set CHROMIUM_PATH to a local Chromium executable. The script tests the built DEMO.html and saves desktop and mobile screenshots in media/.

## Design decisions
- **View vs selection:** React stores the filter values and selected IDs. The queue, hidden count and handover note are derived. Using visible rows as the export source would silently lose work when switching teams.
- **Deterministic ordering:** open tickets are sorted by priority, then ID. The output is reproducible regardless of click order. Closed or unrecognized IDs never generate an entry.
- **Plain text:** a Blob download works without a clipboard permission or server. A second action selects the preview for manual copying. No messages are sent.
- **Small surface:** queue.ts holds fixtures and pure rules, main.tsx handles interaction, style.css handles layout. Six Node tests exercise domain rules. A Playwright scenario covers the cross-team flow and checks the actual downloaded bytes decoded as text.

## Validation and boundaries
Executed 30 November 2026: clean npm install with lockfile, TypeScript check, Vite production build, six passing unit tests and one passing browser scenario (Chromium 158). Logs in docs/. The scenario also checks keyboard selection, hidden count, selecting text, horizontal page overflow at 390px and reset on refresh. Screenshots and the silent recording use fictional fixtures in the running UI.

A single-user, in-memory demo. No real incidents, backend, authentication, SLA calculations, editing, messaging or shared shift history. No screen-reader audit, WCAG conformance, Safari/Firefox verification or operational impact is claimed.
