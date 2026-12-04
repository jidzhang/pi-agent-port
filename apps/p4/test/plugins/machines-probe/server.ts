// The machine picker's probe on the server (test code): its box kind, always ready.

import { constant, defineFacet } from "@dc99-tech/p4/v1";
import { thingServer } from "@dc99-tech/p4/v1/server";
import { ProbeBox } from "./contract.ts";

export default defineFacet((host) => {
	thingServer(host, ProbeBox, {
		implement: () => ({ status: constant("ready" as const), label: () => constant("a box") }),
	});
});
