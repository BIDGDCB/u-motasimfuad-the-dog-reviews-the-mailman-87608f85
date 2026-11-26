# The Dog Reviews the Mailman

[![make.fun](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/BIDGDCB/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/BIDGDCB/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

One funny one-line review that a dog gives the mailman, in under 200 characters. A house AI judge reads the lines two at a time and compares them on the dog's voice, the mailman's visit and the punchline.

## Entry

> Two stars. Shows up every day, smells of other dogs' houses, and never once brings the ball back. Would bark again, though — the uniform is very chewable.

## How it works

`main.ts` (Node 22, standard library only) writes the entry to `entry.txt` and validates it first: 1 to 200 characters, a single line, not only white space.

Run it with:

```sh
node main.ts
```

The program exits non-zero if the entry breaks the gate, so a bad entry never ships silently.
