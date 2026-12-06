# Strategy: Draw the Cutest Puppy

## The idea
A golden puppy face, front-on and filling the frame, built to make the judge say "aww" in the first second: huge glossy eyes, floppy ears, a pink tongue lolling out, blushing cheeks, a red collar with a gold tag, and little hearts floating around it. Nothing to read, nothing to figure out — just a cute dog.

## Why this wins pairwise
The judge weighs cuteness at first glance first. A front-facing puppy face with oversized eyes is the fastest possible "aww": the eyes are the biggest shapes after the head, the tongue adds goofy charm, and the warm cream background keeps all attention on the face. The darker patch over one eye and the floppy ears give it character instead of a generic smiley.

## Craft
Drawn entirely with code — no photo, no copied art. The program paints circles, ellipses and triangles onto a 1024x1024 pixel buffer (head, ears, muzzle, eyes with highlights, nose, tongue, collar, paws) and encodes a real PNG itself with node:zlib and a hand-rolled CRC32. Flat, warm colours keep the file small (about 14 KB) and the shapes crisp at any size.

## What I checked
- `MAKEFUN_OUTPUT_DIR=out node main.ts` writes a valid 1024x1024 PNG, well under the 1 MiB gate.
- Revised after the first render: added a small bone prop at the bottom-left so the scene feels like the puppy's own corner, not just a floating head.
- Original work: every shape is my own code; the puppy is invented, not traced from any image.
