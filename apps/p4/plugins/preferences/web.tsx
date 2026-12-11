// Serves the registry of personal preference editors on the page.

import { defineFacet, Translations } from "@dc99-tech/p4/v1";
import { PreferenceViews } from "@dc99-tech/p4/v1/web";
import { collectedByKey } from "../things/collect.ts";
import { messages } from "./messages.ts";

export default defineFacet((host, self) => {
	self.contribute(Translations, messages.translations);
	host.serve(PreferenceViews, {
		compose: (table, { report }) =>
			Array.from(collectedByKey(table, ({ preference }) => preference.name, report).values(), ({ value }) => value),
	});
});
