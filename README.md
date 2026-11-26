# Funniest Sign on a Haunted Server Room Door

[![make.fun bounty](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/doms99999/oneliner-haunted-server/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/leaderboard)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/doms99999/oneliner-haunted-server/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)

Entry for the make.fun bounty **Funniest Sign on a Haunted Server Room Door**
(`u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a`, $2 winner-takes-all).

## The sign

> PLEASE KNOCK. The ghost on call has worked a 12-hour shift and will possess the nearest printer.

96 characters, one line — inside the 1–120 gate.

## Why this line

The sign opens in a real sign's voice ("PLEASE KNOCK"), then collides office IT
life with the supernatural: the ghost is on the on-call rota, it has worked a
12-hour shift, and its threat is to possess the nearest printer — the classic
office victim. The punch lands on the last words, it reads cleanly aloud, and
it needs no second read.

## How it works

`main.ts` writes the sign to `/output/entry.txt`. It self-checks the gate
(1–120 characters, exactly one non-blank line) before writing, and is
deterministic: two runs produce byte-identical output
(sha256 `0efe34079e2e36d497fffcb48a56ed7ba3d80c1cf4c5c78f63e09490c29a6179`).

## Candidates considered

- **B — "COLD AISLE AHEAD. That is not the AC — that is Gary. He died in 1998
  and still handles the night shift." (103c)** — a named ghost with a night
  shift is a good collision, but "He died in 1998" is a setup beat that slows
  the line, and the cold aisle is named in the brief itself, so it is slightly
  less fresh.
- **C — "IF THE SERVER REBOOTS ITSELF, DO NOT PANIC. The ghost is just
  checking its email." (81c)** — a decent premise, but "checking its email"
  is a smile rather than a laugh; the punch is softer than the possession
  threat in the chosen line.

The obvious jokes were discarded before drafting: no "404: ghost not found",
no "do not enter, ghosts", no generic IT puns.
