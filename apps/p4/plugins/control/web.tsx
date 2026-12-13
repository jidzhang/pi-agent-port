// The control plugin's web facet: the cards of the agents' apply and restart (`cards.tsx`), and its texts.

import { defineFacet, Translations } from "@dc99-tech/p4/v1";
import { toolCard } from "@dc99-tech/p4/v1/web/transcript";
import { APPLY_CARD, RESTART_CARD } from "./cards.tsx";
import { messages } from "./messages.ts";
import { APPLY_TOOL, RESTART_TOOL } from "./tool-names.ts";

export default defineFacet((_host, self) => {
	toolCard(self, APPLY_TOOL, APPLY_CARD);
	toolCard(self, RESTART_TOOL, RESTART_CARD);
	self.contribute(Translations, messages.translations);
});
