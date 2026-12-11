// The flows probe's web facet (test code): its texts, so the page names its methods.

import { defineFacet, Translations } from "@dc99-tech/p4/v1";
import { messages } from "./messages.ts";

export default defineFacet((_host, self) => {
	self.contribute(Translations, messages.translations);
});
