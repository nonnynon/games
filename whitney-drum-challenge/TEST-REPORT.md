# Verification — 2026-12-14 combined revision

Command: node --check app.mjs && node --check onset-worklet.js && node --test *.test.mjs
Result: 37 tests passed, 0 failed (23 previous cases updated for new rules + 8 scoring/feedback/stage + 6 actual worklet tests).

- Far early 1s vs 11.454s = -10454ms, far late 29s = +17546ms.
- Prestart rejection / exact start acceptance, end boundary and invalid timestamps, correction +/-2000 preserved without changing bounds.
- No timer-based scoring timeout; miss only on natural end. First hit locked; repeats/confirm repeat ignored.
- Continuous source after hit/confirmation, clock and private audience result, storage retained, restart/next player/stale callback, natural end, mic disconnect and suspension regressions.
- Actual onset-worklet.js executed in Node VM with sample data: rising ramp through middle band, selected soft threshold, below-threshold rejection, sustained/ringing suppression, quiet rearm, debounce, peak hold, silent output incl missing input, initial quiet and invalid thresholds.
- Out-of-round hit feedback without score; visible threshold update.
- Browser available but navigation blocked by policy on http://127.0.0.1:18081/games/whitney-drum-challenge/. No alternate route attempted; temporary preview stopped.

App tests mock DOM, AudioContext, source, detector messages, timer, storage and BroadcastChannel. Worklet tests use actual detector code on synthetic samples, not physical audio. Real browser rendering, hardware microphone, acoustic music rejection, codec, latency calibration and HDMI unverified. No discrimination guarantee.

Runtime files changed: app.mjs, index.html, onset-worklet.js, style.css. core.mjs/serve.mjs unchanged. Source package preserved. No installation/deployment/push.

Stage privacy: removed yellow target marker and target timestamp from both moderator and audience stages, including obsolete render writes and marker CSS. Target stays editable in moderator-only setup. File info no longer repeats target time. Elapsed/progress and signed result reveal remain. Regression test passed; this hides visual clues, not developer-tool access to client-side scoring data.
