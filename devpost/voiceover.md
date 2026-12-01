<!-- devpost/voiceover.md: el guion de voz en off en inglés para ElevenLabs del video de 3 minutos,
     escena por escena, con lo que se muestra en pantalla. Se distingue de devpost/README.md, que
     tiene la descripción de Devpost y el checklist; aquí solo va lo que se narra y se graba. -->

# Called It — voiceover (ElevenLabs)

About 390 words, roughly 2:40 at a normal pace. One paragraph per scene; generate each one as its own
clip so the cuts are easy.

| # | Time | On screen |
|---|---|---|
| 1 | 0:00–0:15 | Dashboard, "Called It" logo |
| 2 | 0:15–0:40 | Fill in the question, zone x/y/w/h, press Create proposal |
| 3 | 0:40–1:10 | Pending call → Enable camera / Capture zone → suggestion → Confirm |
| 4 | 1:10–1:40 | Use UNKNOWN without camera → receipt reads UNKNOWN · canceled |
| 5 | 1:40–2:05 | Chat anticipations panel; README runbook for EventSub |
| 6 | 2:05–2:30 | Codex thread, `npm run verify` going red to green |
| 7 | 2:30–2:55 | Recent receipts; title card |

## Script

**1 — Hook**
Chat always calls it. "He's going to burn it." "The boss falls." Seconds later, those calls are gone
in the scroll. Called It gives every call a receipt.

**2 — Proposal**
A call starts as a closed question about one zone of the stream. Here: is the selected zone strongly
red? The streamer picks the zone and the rule, written in code, not improvised by a model. Then they
approve it.

**3 — The camera checks**
When the moment comes, the browser samples only that crop of the camera. The image never leaves the
machine. Only the metrics and a SHA-256 hash go to the server. The rule suggests an answer, and
nothing is final until the streamer confirms it.

**4 — The honest failure**
If the camera is covered, too dark, or missing, the answer is UNKNOWN. UNKNOWN cancels the call. It
is never turned into a NO. A wrong verdict costs more trust than no verdict at all.

**5 — Twitch chat**
On Twitch, a viewer types "bang call" followed by a prediction. A signed EventSub chat message creates the
proposal. The server checks the signature, rejects stale or duplicated events, and stores viewers
only as pseudonyms. The streamer accepts, opens, and closes it before the outcome, then declares it
correct, incorrect, or unclear.

**6 — Built with Codex**
We built it in Codex threads, with one rule: nothing is done until npm run verify passes. Codex wrote
each Twitch contract from the live docs, and a test pinned it. Thirty-four server tests, plus the
web and mobile suites, run from a clean clone.

**7 — Close**
Every call leaves a receipt: the question, the zone, the time, the evidence hash, the rule, and who
confirmed it. Next, we take it live on a real channel and anchor calls to real objects. Called It.
Chat calls it. The receipt settles it.

## Pronunciation notes

- "bang call" is written as words so the voice reads `!call` correctly; show `!call` on screen.
- "SHA-256" reads as "shah two fifty-six"; if the voice says it wrong, write it like that.
- "npm" reads as "N P M".
