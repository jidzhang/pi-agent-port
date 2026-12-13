// The things plugin's page components' messages (`page-messages.ts`): every key of the catalog has a text, and a second
// catalog renders instead.

import { it } from "node:test";
// `/v1` first: it re-exports the things plugin's shared modules, which import it in turn (target §2).
import "@dc99-tech/p4/v1";
import { messages as page } from "@dc99-tech/p4/v1/things";
import { checkCatalog } from "./catalog.ts";

it("has a text for every key, and a second catalog renders in its place", () => {
	checkCatalog(page);
});
