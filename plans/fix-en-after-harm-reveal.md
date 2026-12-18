# fix: English after-harm slides show their cards from the start (#181)

## Problem

English flow and points slides reveal items on a fixed schedule. On the slides about what to do after money or information is lost, the narration names a contact (bank, ic3.gov, ReportFraud.ftc.gov) before its card appears. `ReportFraud.ftc.gov` is one long token and spills past narrow flow cards.

## Change

- `itemsAtOnce?: true` on `FlowScene` and `PointsScene`. A flagged slide shows every item when it appears; `itemRevealFrame` in `packages/video/src/reveal.ts` reads the flag, and every unflagged slide keeps the current timing.
- The flag is set on the English slides about what to do after money or information is lost: those whose id is `after`, `after-…` or `contacts`, plus the ones a review found under other names (`if-paid`, `report`, `already-helped`, `evidence` in the real-time phishing course, `record`, `tell-someone`, `approval-gaps`). No Japanese or kids slide carries it.
- `breakAtDots`: in an English flow card label, a long address (`ReportFraud.ftc.gov`) gets a zero-width break chance after each dot; shorter ones (`ic3.gov`) stay whole, and `overflowWrap: anywhere` is the fallback. Other languages are untouched.
- `en/realtimePhishing.ts` chain step 3 label and detail, as noted on the issue (no re-voicing; the card's icon and the web review page follow the new text).

## Not in this change

- The subtitle cue splitter keeping a spoken address within one cue (noted on the issue as "when the splitter is next touched").

## Release

Re-render and republish the English videos together; no re-voicing. Japanese and kids videos are unaffected.

## Checks

- `test/test_item_reveal.ts`: the flag in both directions over generated counts and lengths; the flagged English slides are exactly the expected list; no Japanese or kids slide is flagged; long and short addresses on both sides of the length limit.
- yarn format, lint, typecheck, test, build.
- Still frames rendered from the real composition: an English after-harm flow shows every card one second in, a normal flow is still empty at that point, and a five-card flow carrying `ReportFraud.ftc.gov` spills past the card edge without the change and stays inside with it.
