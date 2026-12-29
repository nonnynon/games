# Verification · 2026-12-26

GATE: OFF (no marketing-page build active). The landing-page layout checker was attempted and crashed with "Cannot read properties of undefined (reading 'map')" / "r.sections is not iterable". No checker PASS is claimed and no checker code was changed/bypassed. This is a gameplay interface retaining the existing game's visual direction, not a newly dealt marketing site.

## Repository / scope
- Isolated checkout: /Users/miemini/.openclaw/workspace/nik-files/games-bingo75-20261226
- origin: https://github.com/nonnynon/games.git
- Baseline HEAD: 261461cecfa64ea51b06744b9c1f43a484b720ba
- Two older local checkouts had dirty README/hub/Whitney work. Neither was modified. Fresh public clone was used.
- 382 tracked baseline files hashed before edits. Final comparison: 381 unchanged; only root index.html differs (50 added lines, 0 removed). Original bingo/ and all other games byte-unchanged. Baseline manifest: tests/baseline.sha256. Hub-only merge patch: tests/hub.patch.
- Original bingo/index.html SHA-256: 142d2135be665482f2c8de9c539c7247c4d46e66d018ff74f39a9eb42aa4beb8
- Original bingo/assets/bingo_cover.jpg SHA-256: a5c9d717dc9b969e741de0992c6aec2325484f903753eca17aa7846a795eb148
- Only root hub + new bingo-75/ are deliverable code. No commits, pushes, deployments, purchases or infrastructure edits.

## Automated results
31 tests PASS, 0 failures (node --test bingo-75/tests/*.test.mjs).
22 rules tests including all 12 single-line wins, negative corners, 1000 boards, 75 exhaustion, host validation, lock/countdown/late joins, claim timing/idempotency/cumulative snapshots, auto-draw race/pause, exact reconnect and two-room flow, capacity/scoping and public identity privacy.
2 transport tests: actual protocol classes across separate Worker contexts connected by MessageChannel; anonymous/malformed messages and command identity substitution rejected.
3 simulated-DOM UI tests execute actual app code: lobby/sheet/lock/disconnect, closable cumulative popup/reopen, interval retention and explicit marking commands.
Syntax and git diff --check pass. Fix-test loop corrected interval resetting on heartbeat, focus loss from unchanged heartbeat repaints, and claim snapshot identity exposure. Player reconnect bearer IDs never appear in public snapshots.

## Browser evidence / genuine limits
- Permitted skill screenshot runner rendered the real setup page at 390×844 and 1440×900. Mobile image inspected: readable Thai/English copy, no observed overlap or clipping, large primary button. Evidence files: setup-390.png, setup-1440.png.
- Responsive layout checker crashed as stated above. Its restricted runner does not supply a multi-client interaction scenario. No substitute browser runner/bypass was used. Interactive game layouts, QR scan, fullscreen, physical phones, Safari, live PeerJS/WebRTC, and cross-carrier operation remain UNVERIFIED. Simulated tests are not a substitute for those checks.
- Existing bingo has no multiplayer transport to reuse. Existing werewolf-modulator uses PeerJS 1.5.4 and public STUN/OpenRelay settings. New game vendors the same established PeerJS version and uses STUN only; unverified public TURN credentials were not inherited. Public PeerJS signaling, Internet/NAT behavior and mobile suspension are external limits.
- Revision 2 adds same-origin/browser host checkpoint recovery across refresh (unit-tested; real browser blocked as below). Same browser player identity reconnect restores host-held sheet/marks. No guarantee one physical person cannot use multiple browsers; Mod verifies presence.
- No music fetched/added; no EGAT material. Theme and hub card adapted from the user's own original game.

## Before event use
Complete the manual pre-event checklist in README.md using the intended devices/network. Do not advertise live-network/device verification or guaranteed cross-carrier connectivity from this package.

## Revision 2 follow-up
- Added transactional localStorage checkpoints before acknowledged mutations, exact deck/sheets/marks/claims/serial recovery, paused auto, restarted five-second interrupted countdown, and same-origin Web Lock single-host exclusion. Four additional tests verify persistence, rollback on storage failure, countdown/auto safety and commit-before-transport-ack.
- Removed the lifetime 19-identity cap; this is still intended for small parties, not a large-event capacity claim.
- Added a 75-number drawn board with checkmark and color indicators, including clean center-display mode. Existing cumulative claim board/time/pending/confirmed popup and auto pause remain tested.
- Real browser was available (Chrome, running/CDP ready), but `browser.open` for http://127.0.0.1:8765/bingo-75/ failed with **browser navigation blocked by policy** before a tab was created. Tabs confirmed no test page opened. No alternative driver, tunnel, port/domain trick or policy bypass was attempted. Temporary local server stopped. Thus real PeerJS/WebRTC, host-refresh UI, mobile/desktop gameplay layouts, and physical/carrier checks remain UNVERIFIED. This is a browser policy blocker, NOT evidence of PeerJS/STUN failure. Earlier setup screenshots do not prove revision-2 gameplay layouts.
- No commit/push/deploy or music added. New revision archive is separate from the prior candidate. Installer describes apply --check and manual single-card merge on divergent hubs. QR full MIT terms included.
