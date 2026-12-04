// The crate plugin's web facet: the crate registered on the page (no look of its own).

import { defineFacet } from "@dc99-tech/p4/v1";
import { thingPage } from "@dc99-tech/p4/v1/web";
import { Crate } from "./contract.ts";

export default defineFacet((_host, self) => {
	thingPage(self, Crate);
});
