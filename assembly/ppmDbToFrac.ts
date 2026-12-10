/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
// PPM dB -> needle fraction (linear above -12 dB, compressed tail below).
// @ts-ignore: decorator
@inline
export function ppmDbToFrac(db: f64): f64 {
  return db >= -12.0 ? (db + 12.0) / 24.0 : -0.12 * (1.0 - Math.pow(10.0, (db + 12.0) / 20.0));
}
