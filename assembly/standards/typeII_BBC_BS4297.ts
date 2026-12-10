/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
// PPM Type II (BBC BS 4297 / IEC 60268-10): 10ms attack, -24 dB in 2.8s
export const PPM_TYPE_II: i32 = 2;
export const PPM_TYPE_II_ATTACK_S: f64 = 0.010;
export const PPM_TYPE_II_TAU_DEC_S: f64 = (20.0 * 2.8) / (24.0 * 2.302585092994046);
