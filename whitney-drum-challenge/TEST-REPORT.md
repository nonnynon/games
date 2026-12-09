# Integration verification — 2026-12-08

Base: nonnynon/games @ f7f134ecbfc5a8c4dbdd51f694231528a885294e.
Repository README and actual tree read before edits; no repository AGENTS.md found.

## Passed locally

- Node built-in tests: 8/8 (6 unchanged core tests + 2 integration tests).
- Core: timing/correction sign, ranking/ties/nonmutation, >5 scores, display, CSV escaping, score validation.
- Actual HTTP GETs under /games/: hub, four old game entry pages, moderator, audience query (directory and index.html), CSS, app/core modules and worklet all 200; JavaScript MIME correct.
- Directory redirect retains prefix; root-domain game asset returns 404; preview blocks .git.
- Static assertions: relative hub link/imports, hidden-by-default moderator link and audience CSS guard, worklet URL based on import.meta.url, correct back/audience URL resolution.
- git diff --check clean. Existing changes only index.html +23/-0 and README.md +1/-0.
- Namespace scan: no whitney-drum-v1 or whitney-audience in old games. Existing names include werewolf_chan_*, ww_*, drinktalk_players, bingo_game_state_50 and bingo_sheet_state_50.
- Source directory read-only; copied only allowlisted source files, no profiles/audio/archive/screenshots.

## Not verified / blocked

Browser status was not running. Attempting local preview navigation returned “browser navigation blocked by policy”; no alternate route was used to bypass it. No new screenshots, visual inspection, browser interaction results, live popup/channel/fullscreen or runtime AudioWorklet-loading claims for this integration. Manual browser checks remain required.
No physical microphone, drum, speaker, audio latency/calibration or HDMI tests. No copyrighted audio bundled. No remote writes, push or deployment.

Run: node --test whitney-drum-challenge/*.test.mjs
Preview: node whitney-drum-challenge/serve.mjs → http://localhost:8080/games/
