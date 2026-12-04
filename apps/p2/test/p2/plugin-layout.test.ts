// p2's plugins are laid out for Chord's plugin builder (`@dc99-tech/chord/plugins`): every plugin directory is a
// package, and every facet builds on its own against p2's plugin API (`@p2/app/v1`), with no import of base code by
// path, of Chord directly, of another plugin's non-contract files or of another kind's files.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { test } from "node:test";
import { buildFacet, discoverPlugins } from "@dc99-tech/chord/plugins";
import { BACKGROUND_CONTEXT } from "@p2/app/v1";
import { WORKER_PACKAGES } from "../../src/hosts/host-packages.ts";
import { SERVER_PACKAGES } from "../../src/hosts/plugins.ts";
import { APP } from "./helpers.ts";

const KINDS = ["server", "worker", "tui", "web"] as const;

/**
 * The packages a TUI or web facet shares with its host as instances (never bundled), besides the API. Server and worker
 * facets get exactly what their hosts supply (`SERVER_PACKAGES`, `WORKER_PACKAGES`), so this test cannot drift from
 * them.
 */
const SHARED = [
	"@dc99-tech/pi-ai",
	"@dc99-tech/pi-ai/api/anthropic-messages.lazy",
	"@dc99-tech/pi-ai/api/google-generative-ai.lazy",
	"@dc99-tech/pi-ai/api/openai-completions.lazy",
	"@dc99-tech/pi-ai/api/openai-responses.lazy",
	"@dc99-tech/pi-ai/models",
	"@dc99-tech/pi-ai/providers/all",
	"@dc99-tech/pi-ai/providers/faux",
	"@dc99-tech/pi-ai/providers/radius",
	"@dc99-tech/pi-ai/providers/radius-config",
	"@dc99-tech/pi-codemode",
	"@dc99-tech/pi-durable",
	"@dc99-tech/pi-durable/codemode",
	"@dc99-tech/pi-durable/env",
	"@dc99-tech/pi-durable/env/node",
	"@dc99-tech/pi-durable/tool-search",
	"@dc99-tech/pi-durable/tools",
	"@dc99-tech/pi-env",
	"@dc99-tech/pi-mcp",
	"@dc99-tech/pi-mcp/oauth",
	"@dc99-tech/pi-schema",
	"@dc99-tech/pi-schema/formats",
	"@dc99-tech/pi-tui",
	"ws",
	"yaml",
];

/** The host packages each kind may import: React and React DOM in the page (docs/plugin-loading.md, host packages). */
const HOST_PACKAGES: Record<(typeof KINDS)[number], readonly string[]> = {
	server: Object.keys(SERVER_PACKAGES),
	worker: Object.keys(WORKER_PACKAGES),
	tui: ["@p2/app/v1", "@p2/app/v1/tui", ...SHARED],
	web: ["@p2/app/v1", "@p2/app/v1/web", "react", "react/jsx-runtime", "react-dom", ...SHARED],
};

test("every plugin directory is a package named after it", async () => {
	const { plugins, problems } = await discoverPlugins(
		[{ path: join(APP, "plugins"), required: true }],
		{ kinds: [...KINDS] },
		BACKGROUND_CONTEXT,
	);
	assert.deepEqual(problems, []);
	for (const plugin of plugins) assert.equal(plugin.name, relative(join(APP, "plugins"), plugin.dir));
});

test("every server, worker, TUI and web facet builds against the plugin API alone", async () => {
	const { plugins } = await discoverPlugins(
		[{ path: join(APP, "plugins"), required: true }],
		{ kinds: [...KINDS] },
		BACKGROUND_CONTEXT,
	);
	const failures: string[] = [];
	for (const plugin of plugins) {
		for (const kind of KINDS) {
			if (plugin.facets[kind] === undefined) continue;
			const built = await buildFacet(
				plugin,
				kind,
				{
					hostPackages: [...HOST_PACKAGES[kind]],
					platform: kind === "web" ? "browser" : "node",
					api: { name: "@p2/app", versions: ["v1"] },
					kinds: KINDS,
					plugins,
				},
				BACKGROUND_CONTEXT,
			);
			if (built.kind === "failed") failures.push(...built.errors.map((error) => `${plugin.name}/${kind}: ${error}`));
		}
	}
	assert.deepEqual(failures, []);
});

test("p2's tsconfig maps every workspace package the repository's maps, and the plugin API", () => {
	const paths = (directory: string) =>
		(
			JSON.parse(readFileSync(join(directory, "tsconfig.json"), "utf8")) as {
				compilerOptions: { paths: Record<string, string[]> };
			}
		).compilerOptions.paths;
	const repository = resolve(APP, "../..");
	const absolute = (directory: string, entries: Record<string, string[]>) =>
		Object.fromEntries(
			Object.entries(entries).map(([pattern, targets]) => [
				pattern,
				targets.map((target) => resolve(directory, target)),
			]),
		);
	const own = absolute(APP, paths(APP));
	for (const [pattern, targets] of Object.entries(absolute(repository, paths(repository)))) {
		if (pattern.startsWith("@dc99-tech/") || pattern === "typebox") assert.deepEqual(own[pattern], targets, pattern);
	}
	assert.deepEqual(own["@p2/app/v1"], [join(APP, "src/api/v1/index.ts")]);
});
