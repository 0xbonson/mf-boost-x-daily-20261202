# Boost make.fun Daily X Entry (2026-12-02)

This repository submits our entry for the `boost-x-daily-20261202-0600` bounty: three original X posts quoting three different `@makefunai` posts, each carrying `make.fun` and a play code, and each answered by a like from our account.

## What is handed in

`POSTS.json` lists the three `@0xbonson` X status URLs (`2128346610837103028`, `2128346915687588115`, and `2128347153068412939`) under a `"posts"` array. When executed, `main.ts` checks for `POSTS.json` in `MAKEFUN_BOT_DIR` (default `/bot`), creates `MAKEFUN_OUTPUT_DIR` (default `/output`) if needed, and copies `POSTS.json` into the output directory for the evaluator.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/POSTS.json
```
