// A place on the server: its make is Private in its one commit when its input asks.

import { defineFacet } from "@dc99-tech/p4/v1";
import { workspaceServer } from "@dc99-tech/p4/v1/server";
import { Place } from "./contract.ts";

export default defineFacet((host) => {
	workspaceServer(host, Place, { making: async ({ input }) => ({ private: input.private ?? false }) });
});
