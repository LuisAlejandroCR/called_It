<!-- devpost/README.md: el paquete de envío al Codex x TwitchCon Hackathon — descripción en inglés
     para pegar en Devpost, guion del video de 3 minutos y checklist de entrega. Se distingue del
     README.md raíz, que explica cómo ejecutar y los límites técnicos; aquí solo va lo que se envía.
     Cierre: 2026-11-02, 17:00 EST. -->

# Called It — Devpost submission

## Tagline

Chat calls it. The streamer settles it. Every call leaves a receipt.

## Description (paste into Devpost)

**Inspiration.** Chat already predicts what is about to happen on stream ("he's going to burn it",
"the boss falls"). Those calls vanish in the scroll, and nobody can prove who called it. Native
Twitch Predictions need the broadcaster to type every question by hand.

**What it does.** Called It turns a chat message into a tracked call with a receipt:

1. A viewer types `!call <prediction>` in chat. A signed EventSub `channel.chat.message`
   notification creates a proposal.
2. The streamer (or a configured moderator) accepts or rejects it from an operator panel, opens
   participation and closes it before the outcome.
3. The outcome is declared `CORRECT`, `INCORRECT` or `UNCLEAR`, always confirmed by a human.
4. A receipt stores the accepted text, close time, declaration time and confirmer role. Viewer IDs
   are stored only as deterministic pseudonyms.

A second, local track lets the camera help: the streamer selects a zone of a fixed camera, the
browser samples only that crop, and a deterministic rule suggests `YES` or `UNKNOWN`. The image
never leaves the browser; only metrics and a SHA-256 hash are sent. `UNKNOWN` cancels the call and
is never turned into `NO`.

**How we built it.** Node 20 server with no runtime dependencies, a React + Vite streamer
dashboard and an Expo client, all built in Codex threads with a `npm run verify` gate on every
cycle. Twitch adapters cover Helix token validation and Predictions, Extension JWT verification,
OAuth authorization code flow and EventSub webhook signature verification (HMAC over ID +
timestamp + raw body, replay window, deduplication, revocation handling).

**Challenges.** Being honest about what a camera can prove. A hash and a receipt record the
evidence and the rule used; they do not prove the scene was real. That is why every resolution
needs streamer confirmation and doubt resolves to `UNKNOWN`.

**Accomplishments.** A judge can clone the repo and run the full flow offline: `npm run verify`
replays recorded calls without a camera, network or Twitch account. 34 server tests plus web and
mobile suites cover signatures, duplicates, stale timestamps, cross-channel events, restarts and
concurrency.

**What's next.** Phase 2 anchors the call zone to an object with AR instead of a fixed camera, and
calibrates the vision rule against held-out human-reviewed cases before any automatic resolution.

**Built with:** Codex, Node.js, React, Vite, Expo, Twitch EventSub, Twitch Helix, Twitch
Extensions.

## Video script (≤ 3:00, upload to YouTube)

```text
0:00–0:15  Promise: "Chat calls it. The streamer settles it." Show the dashboard over a stream.
0:15–1:15  The loop: !call in chat → proposal in the panel → accept → open → close → CORRECT → receipt.
1:15–1:45  The failure: camera covered or no camera → UNKNOWN → cancelled, never a false NO.
1:45–2:15  Codex: the main thread, one cycle going from red tests to green with npm run verify.
2:15–2:45  Phase 2: the same call anchored to an object with AR — shown as the destination, not done.
2:45–3:00  Close: what works today (offline replay, signed chat flow) and what still needs a live test.
```

## Delivery checklist

- [ ] PR #6 merged into `main`
- [ ] Repository public
- [ ] Clean clone passes `npm run verify`, `verify:web`, `verify:mobile`
- [ ] Video uploaded to YouTube (public or unlisted), ≤ 3:00
- [ ] Codex session ID of the main build thread pasted into the form
- [ ] Form submitted before 15:00 EST on 2026-11-02 (2 h margin)
