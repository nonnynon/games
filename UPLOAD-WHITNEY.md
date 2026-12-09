# Upload Whitney into nonnynon/games

LOCAL ONLY: no push or deployment performed.
Base: https://github.com/nonnynon/games @ f7f134ecbfc5a8c4dbdd51f694231528a885294e

## Delta contents / changed files

Modified existing files (additions only):
- index.html — 23-line Whitney card before Scorekeeper
- README.md — one new game row

New files:
- UPLOAD-WHITNEY.md
- whitney-drum-challenge/index.html
- whitney-drum-challenge/style.css
- whitney-drum-challenge/app.mjs
- whitney-drum-challenge/core.mjs
- whitney-drum-challenge/onset-worklet.js
- whitney-drum-challenge/README.md
- whitney-drum-challenge/core.test.mjs
- whitney-drum-challenge/integration.test.mjs
- whitney-drum-challenge/serve.mjs
- whitney-drum-challenge/TEST-REPORT.md

The ZIP is a delta, NOT a full repository. No old games, .git, browser profiles, screenshots, nested archives, dependencies or music are included.

## Upload using GitHub web

1. Back up your repository and export any existing Whitney scores to CSV.
2. Check the target branch against the base commit above. If index.html or README.md changed since that commit, merge ONLY the new Whitney card/row instead of replacing newer changes.
3. Extract the ZIP locally. Do NOT upload the ZIP itself.
4. At the ROOT of nonnynon/games choose Add file → Upload files. Drag the extracted index.html, README.md, UPLOAD-WHITNEY.md and whitney-drum-challenge folder into the upload area. Do not add an extra enclosing folder.
5. Review: exactly two existing files modified, plus the new files listed above. Do not delete or replace old game directories. Commit manually when satisfied.
6. Keep the existing Pages configuration. No build, npm install, new service or paid dependency is needed. If Pages already deploys this branch/root, let the usual GitHub deployment run.
7. Open https://nonnynon.github.io/games/ then click the Whitney card. Expected moderator URL: https://nonnynon.github.io/games/whitney-drum-challenge/
8. Check back-to-hub, audience popup, DEMO and audience reload. Audience must not show moderator controls or the hub link. Check Network for missing CSS/modules/worklet.

## Local verification

Overlay the delta onto the existing repository first (old games are intentionally absent from ZIP). With Node already installed, run from repository root:

```sh
node --test whitney-drum-challenge/*.test.mjs
node whitney-drum-challenge/serve.mjs
```

Open http://localhost:8080/games/ to simulate the Pages subpath. Do not use file://. serve.mjs is only a local preview; GitHub Pages does not run Node.

## Important limitations

- Choose your own licensed audio and set its actual target beat; no music is bundled or uploaded.
- Storage keys: whitney-drum-v1, whitney-drum-v1-live; channel: whitney-drum-v1; window: whitney-audience. No collision found with existing games. The original namespace is preserved for existing same-origin scores. Use only ONE Whitney moderator per origin, including standalone copies. Scores from localhost/another domain do not migrate automatically.
- Local browser navigation was blocked by tool policy in this run. No new screenshots or integration browser-interaction verification; see TEST-REPORT.md.
- No physical microphone/drum/speaker/HDMI tests. Calibrate and run the game README checklist before a real event.
- Existing hub Tailwind CDN and Google Fonts are unchanged. Whitney adds no network dependency.

## Rollback

Revert your upload commit, or remove only the added Whitney card/README row and new files. Do not clear all origin storage, which other games also use.
