# fix: English after-harm slides show their cards from the start (#181)

## Problem

English flow and points slides reveal items on a fixed schedule. On the slides about what to do after money or information is lost, the narration names a contact (bank, ic3.gov, ReportFraud.ftc.gov) before its card appears. `ReportFraud.ftc.gov` is one long token and spills past narrow flow cards.

## Change

- `itemRevealFrame` in `packages/video/src/reveal.ts`: in English, a flow or points slide whose scene id is `after`, starts with `after-`, or is `contacts` shows every item from the first frame; every other slide, and every Japanese slide, keeps the current timing.
- `breakAtDots`: in a flow card label, a long address (`ReportFraud.ftc.gov`) gets a zero-width break chance after each dot; shorter ones (`ic3.gov`) stay whole. `overflowWrap: anywhere` is the fallback.
- `en/realtimePhishing.ts` chain step 3 label, as noted on the issue (label only, no re-voicing).

## Not in this change

- The subtitle cue splitter keeping a spoken address within one cue (noted on the issue as "when the splitter is next touched").

## Release

Re-render and republish the English videos together; no re-voicing. Japanese and kids videos are unaffected.

## Checks

- `test/test_item_reveal.ts`: the rule in both directions over generated ids, counts and lengths; Japanese never changes; at least one English slide matches.
- yarn format, lint, typecheck, test, build.
- Still frames rendered from the real composition: an English after-harm flow shows every card one second in, a normal flow is still empty at that point, and a five-card flow carrying `ReportFraud.ftc.gov` spills past the card edge without the change and stays inside with it.
