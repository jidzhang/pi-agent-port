// The agent kit's server facet (test code): a kit has no state of its own.

import { defineFacet } from "@dc99-tech/p4/v1";
import { thingServer } from "@dc99-tech/p4/v1/server";
import { KitKind } from "./contract.ts";

export default defineFacet((host) => thingServer(host, KitKind, { implement: () => ({}) }));
