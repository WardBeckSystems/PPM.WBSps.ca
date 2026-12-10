/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
import { peakSensTrim } from "../../assembly/core/state";
import { PPM_REF_OFFSET_DB } from "./constants";

// PPM envelope -> PPM dB (0 dB PPM = -18 dBFS reference level), including peak trim.
// @ts-ignore: decorator
@inline
export function ppmEnvToDb(env: f64): f64 {
  return env > 1e-6 ? 20.0 * Math.log10(env) + PPM_REF_OFFSET_DB + peakSensTrim : -120.0;
}
