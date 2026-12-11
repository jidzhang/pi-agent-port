// The coding box on the server (test code): its kind, always ready.

import { constant, defineFacet } from "@dc99-tech/p4/v1";
import { thingServer } from "@dc99-tech/p4/v1/server";
import { CodingBox } from "./contract.ts";

export default defineFacet((host) => {
	thingServer(host, CodingBox, { implement: () => ({ status: constant("ready" as const) }) });
});
