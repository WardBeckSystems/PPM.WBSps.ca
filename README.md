# PPM.WBSps.ca

The **PPM** of the Ward-Beck XTM: quasi-peak programme meter ballistics, one file per standard in `assembly/standards/`: Type I (DIN 45406), Type II (BBC, BS 4297), Nordic N9 and a fast digital quasi-peak; attack integration, decay and the envelope to dB.

## Layout

| | |
|---|---|
| `web/` | the XTM side: `ballistics/ppm.ts` (the JavaScript PPM when the WASM is not loaded, and its coefficients) and `ballistics/ppm-standards.ts` (Type I DIN, Type II BBC, Nordic …), imported by the XTM's audio engine |
| `assembly/` | AssemblyScript, compiled with the rest of the meter DSP into one WebAssembly module (`public/meter-dsp.wasm`) by [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where this repo is mounted as `PPM.WBSps.ca/`. One function per file. |

The engine's shared parts (buffers, sample rate, calibration, `processBlock`) stay in the XTM's `assembly/core/`.

Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved.
Copyright (c) 2016 Tony Kuzub. All rights reserved.
