# Test: PPM

The quasi-peak programme meter ballistics (Type I DIN, Type II BBC, Nordic, fast peak) and the PPM faces.

## Automated

From the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a submodule):

```sh
node tools/module-test.mjs PPM.WBSps.ca
```

It runs what [test/module-test.json](test/module-test.json) lists:

- links: every link in this repo's Markdown and HTML resolves, files tracked by git, `#anchors` on their headings
- browser: the XTM built and opened headless, ANALYZERS → LOUDNESS pressed: `#visualizerStage .xtm-meter-group`, `#visualizerStage .xt-scale`; no part spilling out of a module, no script error

Exit 0: every part passed or was skipped. A failure says why under the summary table; the screenshot is in the scratch folder.

## By hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Settings: pick a PPM face and a standard (Type I, Type II, Nordic, fast).
2. Play tone bursts (TONES → REF TONES, BEEP): the attack and the fall back follow the standard (Type II falls slowly; fast peak catches short bursts).
3. Play 1 kHz at the alignment level: the PPM reads its alignment mark.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks every Markdown link on each push, pull request and weekly
(two at a time; a 429 counts as fine). Outside links from here: add `--external` to the command above.
