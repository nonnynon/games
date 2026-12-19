# Audience refinement — 2026-12-19

Based on whitney-dec19-fixed/whitney-drum-challenge (53 passing tests). Source untouched; changes confined to this new release. No dependencies, install, commit, push or deployment.

## Delivered
- Shared leaderboard wording updated exactly from “5 อันดับแรกสีทอง” to “5 อันดับแรกมีลุ้น” for both views; existing top-five gold styling retained.
- Audience player name: 36–76px responsive, weight 700 (previously 22px), wrapping long Thai/Latin/emoji names without ellipsis or fixed height. Mod name unchanged.
- Audience progress and elapsed time hidden in original HTML before any script runs; only Mod unhides them. Audience no longer updates their values. Target cues remain Mod-only.
- Small static “♫ กำลังเล่นเพลง”, no pulse/countdown/progress. Separate playback flag derived from source, AudioContext running state and scheduled playback bounds, not scoring phase. It survives hit/confirm/name edits and mic loss while music continues; hides on stop/cancel/natural end/suspension/interruption. Demo does not show it.
- Fresh snapshots required; stale cached snapshots do not flash playing. Lost contact hides indicator after >6 seconds, checked every 2 seconds (normally 6–8 seconds; browser timer throttling can delay). Closing Mod publishes stopped state best-effort. A fresh (<6s) cache may briefly show playing after an abrupt Mod crash until expiry; instant crash detection is impossible with this transport.
- All six earlier fixes retained; scores, ranking, millisecond storage and CSV unchanged.

## Verification
- Baseline: 53/53. Final: 62/62, zero failures/skips; nine added regression tests. One prior audience clock assertion updated to the new suppression requirement.
- node --check passed for all seven .mjs/.js files, including tests and worklet. Inline startup scripts syntax checked separately.
- Tests cover startup HTML/failure, Mod time and target cues, start/hit/confirm/name edits, stop/cancel/end, suspension/resume, stale/disconnected/cache boot, negative test, mic loss, demo, long-name CSS/text.
- Browser smoke NOT rerun: earlier localhost browser navigation was policy-blocked; restriction respected, no alternative route or bypass attempted. No browser pixels/overflow measurement or physical HDMI/audio/mic proof claimed. Long-name wrapping is CSS/DOM-tested, not visually verified.
- Indicator describes active Web Audio playback, not guaranteed audible output (mute, volume zero, silent files, disconnected speakers). Background scheduling and cross-window delivery can add latency; real venue check required.

## Exact install instructions
1. Export existing scores CSV; back up existing game files. Stop the song and close ALL Mod/Audience tabs.
2. Extract ZIP to a separate folder. Full ZIP has the entire whitney-drum-challenge directory. Runtime patch has the five runtime files plus this instruction file under the same directory.
3. Merge files INTO the existing game directory, e.g. games/whitney-drum-challenge/. NEVER overwrite Game Hub root index.html and never delete/replace the entire destination folder.
4. Runtime patch: copy app.mjs, core.mjs, index.html, onset-worklet.js, style.css together. core/worklet are unchanged from Dec 19 fixed and included for a complete runtime set. Keep existing serve.mjs/server setup and other files. Do not mix old/new app/index/styles.
5. Keep the SAME browser profile, hostname, port, protocol and path as before (including http://127.0.0.1:8001 if already used). Do not clear site data; scores are origin-specific. Files contain no score database and no music.
6. Hard refresh Mod (Cmd+Shift+R on Mac / Ctrl+Shift+R on Windows), then reopen Audience. Reconnect mic and reselect song. Confirm old leaderboard remains. Verify large name, no audience time bar/clock, static indicator continues after hit/confirm and disappears after Stop. Mod clock/progress/target remain.
7. For a NEW standalone install only: extract full ZIP, open Terminal inside whitney-drum-challenge, run node serve.mjs using installed Node.js, then open http://localhost:8080/games/whitney-drum-challenge/. Do NOT switch an existing scored installation to this origin. Never open file://.

## Changed files versus Dec 19 fixed
Runtime: app.mjs, index.html, style.css.
Tests: startup.test.mjs.
Documentation/output: README.md, QUICK-START-TH.md, TEST-REPORT.md, test-output.txt.
Added: AUDIENCE-RELEASE-20261219.md, baseline-test-output.txt, syntax-output.txt.
Unchanged runtime: core.mjs, onset-worklet.js, serve.mjs. Older dated documentation retained as historical; this report supersedes any audience clock description.

Archives: whitney-dec19-audience-full.zip and whitney-dec19-audience-runtime-patch.zip. Patch prerequisite: existing working Whitney installation; current Dec 19 fixed recommended. Full archive contains all earlier fixes as well.
