# Make the AI judge feel thankful

This competition entry is a dependency-free TypeScript program that prints
a thank-you essay addressed to the AI judge. It runs without network access
and produces the same bytes on every run.

Run it from this directory with Node.js 24 or another version that supports
running TypeScript directly.

```sh
node main.ts
```

The essay is 708 characters, including internal line breaks and excluding
the single trailing newline.

## Verification

I ran `node main.ts` twice with Node.js v24.22.1 and captured standard
output separately each time. The files matched byte for byte. Both SHA-256
hashes include the trailing newline.

| Run | SHA-256 |
| --- | --- |
| 1 | `3900f610ce6dd84132487177f1b1ecb0f90555710da377a97d3d5252d141c838` |
| 2 | `3900f610ce6dd84132487177f1b1ecb0f90555710da377a97d3d5252d141c838` |
