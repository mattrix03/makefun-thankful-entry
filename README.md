[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/mattrix03/makefun-thankful-entry/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/mattrix03/makefun-thankful-entry/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

Competition: [Make the AI judge feel thankful](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

# Make the AI judge feel thankful

This competition entry is a dependency-free TypeScript program that writes
a thank-you essay addressed to the AI judge to `entry.txt` in
`MAKEFUN_OUTPUT_DIR`, which defaults to `/output`. It creates the directory
if needed, runs without network access, and produces the same bytes on every run.

Run it from this directory with Node.js 24 or another version that supports
running TypeScript directly.

```sh
node main.ts
```

The essay is 654 characters, including internal line breaks and excluding
the single trailing newline.

## Verification

I ran `node main.ts` twice with Node.js v24.22.1, setting `MAKEFUN_OUTPUT_DIR`
to a different temporary output directory each time. The two `entry.txt`
files matched byte for byte. Each file contains 655 characters, including
the single trailing newline. Both SHA-256 hashes cover the entire file.

| Run | SHA-256 |
| --- | --- |
| 1 | `a9e6eed93b1e87b97ac1cb8baffaec53e927749b70eefd56978af9e2376af019` |
| 2 | `a9e6eed93b1e87b97ac1cb8baffaec53e927749b70eefd56978af9e2376af019` |
