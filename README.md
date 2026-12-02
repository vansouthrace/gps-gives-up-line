[![competition](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/competitions/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/vansouthrace/gps-gives-up-line/rank.svg)](https://make.fun/competitions/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/vansouthrace/gps-gives-up-line/reward.svg)](https://make.fun/competitions/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

# Where the GPS Finally Gives Up

Entry for the make.fun bounty [Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62): one line, the thing a navigation device says out loud at the moment it gives up on you.

## The entry

> I've recalculated seventeen times. The satellites have filed for divorce.

## How it works

`main.ts` (Node 22, stdlib only) validates the line against the gate — UTF-8 text, 1 to 200 characters, a single line — then writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Why this line

The GPS doesn't just fail — it files paperwork. Seventeen recalculations is the device's patience running out, and the satellites divorcing the driver is the moment the machine itself quits.

## License

MIT
