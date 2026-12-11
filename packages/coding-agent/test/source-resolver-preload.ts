/**
 * `--import` arguments for child processes that run TypeScript from source.
 *
 * Node 20 cannot load TypeScript, so jiti is preloaded and `--conditions=source` resolves the
 * workspace packages to their sources directly. The source-resolver's hooks are not preloaded
 * here: on Node 20 they run through the worker-based `module.register()` chain alongside jiti,
 * which instantiates the loaded modules twice and loses runtime-collected diagnostics in print,
 * JSON and RPC modes (the `models.json error` warning never reaches stderr). Node 22.15+ loads
 * the resolver directly and does not need jiti at all.
 */
import * as nodeModule from "node:module";

const hasRegisterHooks = "registerHooks" in nodeModule;
const jitiRegisterUrl = new URL("../../../node_modules/jiti/lib/jiti-register.mjs", import.meta.url).href;
const sourceResolverUrl = new URL("../src/experimental/source-resolver.ts", import.meta.url).href;

export const typeScriptImportArgs = hasRegisterHooks ? [] : ["--conditions=source", "--import", jitiRegisterUrl];

export const sourceResolverImportArgs = hasRegisterHooks
	? ["--import", sourceResolverUrl]
	: ["--conditions=source", "--import", jitiRegisterUrl];
