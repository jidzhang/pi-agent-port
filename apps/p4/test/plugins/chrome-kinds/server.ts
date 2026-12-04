// The chrome's thing fixtures on the server: the shape's owner and the card kind, so a test makes real cards through
// the things store and the World places them (`Locate`) as it places any thing.

import { constant, defineFacet } from "@dc99-tech/p4/v1";
import { thingInterface, thingServer } from "@dc99-tech/p4/v1/server";
import { CardKind, ShapeV1 } from "./contract.ts";

export default defineFacet((host) => {
	thingInterface(host, ShapeV1);
	thingServer(host, CardKind, { implement: () => ({ size: constant("") }) });
});
