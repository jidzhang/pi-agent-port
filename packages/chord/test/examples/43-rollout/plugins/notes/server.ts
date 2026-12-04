// The notes plugin's server facet.

import { constant, defineFacet } from "@dc99-tech/chord";
import { Banner } from "./contract.ts";
import { label } from "./label.ts";

export default defineFacet((host) => host.serve(Banner, () => ({ text: constant(`server: ${label}`) })));
