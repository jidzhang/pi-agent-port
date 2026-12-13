// The preferences plugin's contract for server code (`@dc99-tech/p4/v1/server/preferences`): the registry through
// which plugins declare their preferences.

import type { Preference, TableItem } from "@dc99-tech/p4/v1";
import { preferencesPlugin } from "./plugin.ts";

/** Preferences contributed by the server facets that own their meaning. */
export const Preferences = preferencesPlugin.registry<
	readonly Preference[],
	ReadonlyMap<string, TableItem<Preference>>
>("declarations", { version: 1 });
