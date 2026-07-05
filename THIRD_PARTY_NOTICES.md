# Third-Party Notices

This project bundles the following third-party JavaScript libraries as
local files so that the application can run fully offline. Each library
remains under its own original license, which is reproduced or summarized
below. None of these libraries are relicensed by this project's MIT
license (see `LICENSE`).

## Blockly (`blockly.min.js`, `ja.js`)

- **Project:** [Google Blockly](https://github.com/google/blockly)
- **License:** Apache License 2.0
- **Copyright:** Copyright Google LLC and Blockly contributors

Blockly is Google's visual block-based programming editor library and is
the core dependency this project builds on. It is licensed under the
Apache License 2.0, a copy of which can be obtained at
<http://www.apache.org/licenses/LICENSE-2.0>.

Because Blockly is Apache-2.0 licensed, this repository:

- Keeps `blockly.min.js` and the Japanese locale file `ja.js` under
  Blockly's own Apache License 2.0 (they are not relicensed as MIT).
- Does not claim authorship of Blockly, and credits Google LLC as the
  original author.
- Distributes the unmodified, official minified build together with the
  Apache 2.0 terms it was obtained under.

`ja.js` is Blockly's official Japanese message file, also distributed
under the Apache License 2.0.

## pako (`pako.min.js`)

- **Project:** [pako](https://github.com/nodeca/pako)
- **License:** (MIT AND Zlib)
- **Copyright:** Copyright (c) 2014-2017 Vitaly Puzrin and Andrey Tupitsin

pako is a zlib port used in this project to compress/decompress the
Blockly workspace state that is stored in the page URL.

## html2canvas (`html2canvas.min.js`)

- **Project:** [html2canvas](https://html2canvas.hertzen.com/)
- **License:** MIT License
- **Copyright:** Copyright (c) 2022 Niklas von Hertzen

html2canvas is used to render the block workspace to an image for the
"Print" feature. It also bundles a small CSS parsing utility from
Microsoft under a permissive notice, included as part of the same file.

---

If you redistribute this project, please keep this file and the
individual library files' embedded license headers intact.
