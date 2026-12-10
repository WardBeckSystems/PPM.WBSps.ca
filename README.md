# PPM.WBSps.ca

The **PPM** of the Ward-Beck XTM: quasi-peak programme meter ballistics, one file per standard in `assembly/standards/`: Type I (DIN 45406), Type II (BBC, BS 4297), Nordic N9 and a fast digital quasi-peak; attack integration, decay and the envelope to dB.

## Layout

| | |
|---|---|
| `web/` | the GUI: `faces/` (the PPM faces: DIN Type I, WBS / BBC Type II, Nordic, fast peak, McCurdy PGM and the alternate face), the standard picker (`settings/ppm-standard.ts`); and `ballistics/ppm.ts` (the JavaScript PPM when the WASM is not loaded, and its coefficients) and `ballistics/ppm-standards.ts` (Type I DIN, Type II BBC, Nordic …), imported by the XTM's audio engine |
| `assembly/` | AssemblyScript, compiled with the rest of the meter DSP into one WebAssembly module (`public/meter-dsp.wasm`) by [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where this repo is mounted as `PPM.WBSps.ca/`. One function per file. |

The engine's shared parts (buffers, sample rate, calibration, `processBlock`) stay in the XTM's `assembly/core/`.

The meter housing, needle and chamber they sit in are the XTM's (`src/views/xtm/meter/`), shared by every face.

Test procedure and link check: [TEST.md](TEST.md).

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
