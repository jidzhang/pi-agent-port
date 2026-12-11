// Registers the chrome's personal preferences on the server.

import { defineFacet } from "@dc99-tech/p4/v1";
import { Preferences } from "@dc99-tech/p4/v1/server";
import { Language } from "./language-preference.ts";
import { Theme } from "./preferences.ts";

export default defineFacet((_host, self) => {
	self.contribute(Preferences, [Theme, Language]);
});
