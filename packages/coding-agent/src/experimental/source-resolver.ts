/**
 * Source runtime entry. Preload via `node --import` (with `--import jiti/register` first on
 * Node 20.x, which has no native TypeScript stripping) so internal source processes resolve
 * `@dc99-tech/*` imports into package sources and cannot silently fall through to stale
 * package dist files.
 */

import * as nodeModule from "node:module";
import { sourceResolveHooks } from "./source-resolver-hooks.ts";

// registerHooks applies the hooks synchronously on this thread (Node 22.15+, alongside native
// type stripping); it is absent from the Node 20 types this repository builds against. Older
// Node 20.x takes the worker-based register() chain instead; its hooks module is TypeScript
// and needs a transform-capable chain (jiti) preloaded first.
type ModuleWithRegisterHooks = typeof nodeModule & {
	registerHooks?: (hooks: unknown) => void;
};
const registerHooks = (nodeModule as ModuleWithRegisterHooks).registerHooks;
if (registerHooks) {
	registerHooks(sourceResolveHooks);
} else {
	nodeModule.register("./source-resolver-hooks.ts", { parentURL: import.meta.url });
}
