/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/** PPM ballistics standard: drives the audio engine and the PPM face (view.ppmStandard). */

import { type AppContext, saveAppConfig } from '../../../src/app/app-context';
import type { DrawerControls } from '../../../src/app/dom-refs';

export function initPpmStandard(ctx: AppContext, refs: DrawerControls): void {
  const { audio, view } = ctx;
  const { selectPpmBallistics } = refs;
  if (!selectPpmBallistics) return;

  selectPpmBallistics.value = audio.ppmBallisticPreset || 'type2';
  view.ppmStandard = selectPpmBallistics.value;
  view.isBuilt = false;
  selectPpmBallistics.addEventListener('change', (e: any) => {
    audio.setPpmType(e.target.value);
    view.ppmStandard = e.target.value;   // PPM face follows the chosen standard
    view.isBuilt = false;
    saveAppConfig(ctx);
  });
}
