// The maker of the providers plugin's names (target §2, "Names"): each is `pi.providers.<short>`.
// A module of its own that imports nothing of the plugin's, so every file declaring a name imports it without a cycle.

import { plugin } from "@dc99-tech/p4/v1";

/** The maker of the plugin's names. */
export const providersPlugin = plugin("pi.providers");
