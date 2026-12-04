// The fixed things' page fixtures on the server: the crew and the bare workspace each name their badge as a fixed
// thing, made in their own make commit.

import { defineFacet } from "@dc99-tech/p4/v1";
import { thingServer, workspaceServer } from "@dc99-tech/p4/v1/server";
import { BadgeKind, Bare, Crew } from "./contract.ts";

export default defineFacet((host) => {
	thingServer(host, BadgeKind, { implement: () => ({}) });
	for (const Kind of [Crew, Bare]) {
		workspaceServer(host, Kind, {
			making: async () => ({ things: [{ kind: BadgeKind, name: "Badge", input: {}, fixed: true }] }),
		});
	}
});
