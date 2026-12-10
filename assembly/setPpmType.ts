/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (1@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
import { ppmType } from "./state";
import { updatePpmDecay } from "./updatePpmDecay";
import { PPM_TYPE_I } from "./standards/typeI_DIN45406";
import { PPM_TYPE_II } from "./standards/typeII_BBC_BS4297";
import { PPM_FAST_DIGITAL } from "./standards/fastDigitalQP";

export function setPpmType(type: i32): void {
  ppmType = (type >= PPM_TYPE_I && type <= PPM_FAST_DIGITAL) ? type : PPM_TYPE_II;
  updatePpmDecay();
}
