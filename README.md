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

The essay is 708 characters, including internal line breaks and excluding
the single trailing newline.

## Verification

I ran `node main.ts` twice with Node.js v24.22.1, setting `MAKEFUN_OUTPUT_DIR`
to a different temporary output directory each time. The two `entry.txt`
files matched byte for byte. Each file contains 709 characters, including
the single trailing newline. Both SHA-256 hashes cover the entire file.

| Run | SHA-256 |
| --- | --- |
| 1 | `3900f610ce6dd84132487177f1b1ecb0f90555710da377a97d3d5252d141c838` |
| 2 | `3900f610ce6dd84132487177f1b1ecb0f90555710da377a97d3d5252d141c838` |
