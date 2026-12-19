# Verification — 2026-12-19

Original baseline: 39/39 passed before modification. Final: 53/53 passed, 0 failed/skipped. Command: `node --check app.mjs && node --check onset-worklet.js && node --test *.test.mjs`. Raw output: test-output.txt.

All 39 original cases retained; changed expectations only for shared provisional results and seconds formatting. Added 14 cases covering identical Mod/Audience results and cancellation; legacy ms storage and CSV headers; failed persistence; deferred read/decode across mic connection/restart; rapid reselection with stale success/failure; latest-loading lock; same-file retry and picker cancellation; empty selection; headings/order/role controls; Stop before/after hit/confirmation, elapsed freeze, stale callbacks, and fresh starts.

Application tests execute actual app source in Node VM with stub DOM/Web Audio/timers/storage/BroadcastChannel. Six onset tests execute actual worklet with deterministic synthetic sample data. These are not browser or physical audio tests.

Real browser smoke ATTEMPTED: browser available; navigation to http://127.0.0.1:18089/games/whitney-drum-challenge/ blocked by policy. No bypass attempted. Temporary server stopped. Browser rendering, real codec decode, permissions, native file-picker behavior, cross-window delivery timing, microphone/speakers, acoustic rejection, latency calibration and HDMI remain unverified.

No installation, commit, push or deployment. See RELEASE-20261219.md for exact files and install steps.
