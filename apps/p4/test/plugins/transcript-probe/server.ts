// The probe's server facet: its model provider kind served (no data of its own).

import { defineFacet } from "@dc99-tech/p4/v1";
import { thingServer } from "@dc99-tech/p4/v1/server";
import { ProbeProvider } from "./contract.ts";

export default defineFacet((host) => {
	thingServer(host, ProbeProvider, { implement: () => ({}) });
});
