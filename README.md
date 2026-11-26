# Two-Sentence Horror

[![make.fun](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)
[![Rank](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/jawaddevisser-coder/makefun-two-sentence-horror/rank.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)
[![Reward](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/jawaddevisser-coder/makefun-two-sentence-horror/reward.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)

The scariest horror story in exactly two sentences, at most 400 characters, built for the [make.fun bounty](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253).

## Entry

`I finally taught the smart speaker to answer in my dead grandmother's voice. Last night it called my name from the kitchen — and I was the only one home.` (152 characters) — the speaker learned grandma's voice, and last night it called my name from the kitchen while I was alone.

## Run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` writes the story to `/output/entry.txt`, guarded by a self-check that enforces the gate (1–400 characters, not only white space).
