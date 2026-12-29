# BINGO (75 balls)

## Install (not deployed)
Copy the entire bingo-75/ folder into the existing games repository root and apply the root index.html hub addition. On the same baseline, replace root index.html with the packaged one; on a newer hub, merge ONLY the new BINGO (75 balls) card. Keep bingo/ and all other games unchanged. Serve through GitHub Pages HTTPS (not file://). No build, account, purchase or private backend is needed.

## Run a party
1. Mod opens bingo-75/ and chooses Create party. Keep that tab/device awake and online. If refreshed, choose Recover saved party on the same origin/browser/profile. Authority is checkpointed locally, not on a server.
2. Share its QR/link once. Players enter their name once, reaching the party lobby. Mod creates one waiting room. Players explicitly Join room; nobody silently joins subsequent rooms.
3. Players can reroll freely while waiting. Lock & start freezes admission/rerolls immediately and starts a 5-second host-clock countdown. Late arrivals remain in the lobby.
4. Draw manually, or select an interval and Resume auto. Pause/resume remains under Mod control. Players manually mark only drawn numbers.
5. BINGO validates a marked row, column, or either diagonal (12 possible lines). No corners. A valid claim pauses auto immediately, stores host receive time and an immutable sheet/line snapshot, and opens a closable cumulative popup on every connected device. Pending is NOT verified. Mod confirms presence/award or marks absent. Close the popup to continue; explicitly resume auto if desired. Same sheets and marks remain.
6. Close room returns all players to the same lobby with name and connection intact. Create the next waiting room; same QR, explicit Join again.
7. Open center display on the SAME browser/profile/device, move it to the projector, then Fullscreen. This window only receives public snapshots via BroadcastChannel; it cannot control Mod. Mod must remain open. Separate display is not a remote device route.

## Network, privacy and recovery
- PeerJS 1.5.4 is vendored, matching the existing werewolf-modulator dependency; public PeerJS signaling is used. WebRTC data channels carry game state. Google/Cloudflare STUN only. The existing werewolf game has public OpenRelay TURN credentials, but their availability/authorization/quality is unproven; they were deliberately not imported. No TURN success or cross-carrier guarantee is claimed. Test the venue's Wi-Fi/mobile combination before using this for prizes.
- GitHub Pages is static hosting, not a game server. Public signaling and STUN still require Internet. Restrictive NAT/firewalls may prevent connections. No infrastructure configuration was changed.
- Same player/browser reconnects with a random browser-stored identity, restoring the exact host-held sheet/marks. This identity is a bearer capability: keep browser storage private. Name is not authentication. A second tab for the same identity supersedes the older connection. Clearing storage/changing browser/device creates a different player; after lock that player must wait.
- This is a trusted small-party game, not anti-cheat identity verification. One sheet per browser identity; a person can use another browser, so Mod verifies presence/award in person. No custom cryptography.
- Host mutations are saved synchronously to localStorage before acknowledgments; storage-write failure rolls them back. Reload recovery retains party ID, room serial, deck/order, sheets, marks and claims. Auto is always paused on recovery; an interrupted countdown restarts a full five seconds, without unlocking admission. Web Locks excludes a second Mod tab in the same browser. Choose Recover saved party after reload; wait/retry if signaling has not released the old peer ID. This is not host migration, a backup, or protection against storage deletion, eviction, disk/power failure or hostile same-origin scripts. Keep the original browser/profile and origin. Background/mobile suspension may delay timers, never fast-forward many automatic draws.
- Designed for a small party (under 20 concurrent players), not load-tested for large events. There is no arbitrary lifetime identity cap: abandoned identities do not prevent replacements joining. Identities remain stored to preserve reconnect state; storage is finite.
- Names and claim snapshots are shared with the party. Only each player's own private sheet is sent before a claim; the remaining draw deck and bearer identities are not broadcast. No analytics, music or external image source.

## Tests
Node 22+: node --test bingo-75/tests/*.test.mjs
- Engine: all 12 wins, corners rejected, 1000 board range/uniqueness samples, 75-ball exhaustion, authority checks, lock/countdown, late joining, claims/time/idempotency/snapshots, auto races, two-room identity flow.
- Transport: separate worker contexts and MessageChannel exercise the actual HostTransport/ClientTransport protocol. SIMULATED transport, not real WebRTC.
- UI: simulated DOM executes the actual app module and actions; popup reopen/accumulation, retained interval, disconnected vs no room, explicit marks. Not real browser interaction evidence.
See VERIFICATION.md for actual results and remaining device checks.

## Manual pre-event acceptance checklist
- [ ] HTTPS deployed at expected path; QR scans to PARTY URL, not room URL.
- [ ] Two phones plus Mod on venue network connect; repeat Wi-Fi ↔ mobile if required. Failure means do not rely on that network combination.
- [ ] Name once, room 1 join, reroll, lock, late arrival waits, synchronized countdown.
- [ ] Draw/mark/claim: all screens see popup, time and highlighted line; auto stops. Dismiss locally; next distinct claim reopens cumulative list.
- [ ] Pending vs verified/absent; resume with sheets preserved. Duplicate claim does not reopen.
- [ ] Player airplane mode/sleep/reload restores exact board and marks; disconnected status is distinct from no rooms.
- [ ] Close room; all return to lobby; room 2 appears using same QR/name; each chooses Join.
- [ ] Center display fullscreen and reconnect; keyboard focus, 320/390px phones, long names, Safari/Chrome.

Suggested commit (NOT performed): feat: add separate 75-ball bingo with persistent party lobby

## Provenance
Own bingo/index.html supplied the neon background/theme tokens and sheet interaction direction; own root hub card duplicated. New authority/protocol code is separate because original bingo has no PeerJS multiplayer engine. No EGAT source or protected music used. PeerJS MIT license: vendor/PEERJS-LICENSE. QR generator 1.4.4 by Kazuhiko Arase: original copyright notice retained in vendor/qrcode.js; full MIT terms in vendor/QRCODE-LICENSE.

## Safe hub installation on a diverged checkout
Back up the current hub. Copy only bingo-75/. From the target repository root run `git apply --check bingo-75/tests/hub.patch`; only if it succeeds and the card is not already present, run `git apply bingo-75/tests/hub.patch`. If the check fails, manually merge the single BINGO (75 balls) card from that patch. Never replace a newer hub wholesale. Do not overwrite bingo/ or other games.

Recovery stores private player bearer identities locally on the Mod origin; do not share/export browser storage. Only public snapshots go to the center display. The 75-number board uses checkmarks as well as color for drawn numbers.
