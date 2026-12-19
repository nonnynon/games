# Moderator-only target cues — 2026-12-14

Supersedes the earlier full-song note that removed cues from both stages. Yellow target marker and 3-decimal target time are dynamically created only for the moderator. They appear for a valid target in a loaded track and update on target edits; invalid targets and file unloading clear them. Audience creates neither node. Setup is hidden in initial HTML and revealed only for the moderator, preventing startup target-time flash.

Full-song first-hit scoring, onset worklet, mic diagnostics, uninterrupted playback and storage keys retained. core.mjs and onset-worklet.js unchanged from the full-song version.

Verification: baseline 37/37; revised suite 39/39 (node --test *.test.mjs). Role rendering tested with Node VM DOM stubs and static HTML/CSS assertions; no real-browser paint, real microphone or HDMI test in this revision. Target data still exists in same-origin state/storage; this is audience UI suppression, not a security boundary.

Install cumulative patch: back up existing game files; close both game tabs; extract the ZIP and replace app.mjs, index.html, onset-worklet.js and style.css in the existing whitney-drum-challenge folder. Keep core.mjs and other files. Use the same existing http://127.0.0.1:8001 origin and game path, hard-refresh moderator and reopen audience. Do not clear browser storage or switch to localhost/another port (scores are origin-specific). If using the bundled server, launch PORT=8001 node serve.mjs from the game folder and open http://127.0.0.1:8001/games/whitney-drum-challenge/. No installation or deployment performed.
