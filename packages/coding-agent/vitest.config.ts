import { configDefaults, defineConfig, mergeConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
import baseConfig, { isolatedTestFiles, SHARED_WORKER_SETUP, workspaceSourcePaths } from "../../vitest.base.ts";

// The tests share workers (`isolate: false`): a module the files import is evaluated once per worker instead of once
// per file (about two thirds of this suite's CPU). Mocks, stubbed globals and env are undone after each test, the
// process's environment, directory and timers after each file (vitest.shared-setup.ts); the files that mock modules or
// rely on fresh module state run isolated in vitest.isolated.config.ts.
// Node 20 port: vitest.node20-setup.ts polyfills Promise.withResolvers (Node 22) for every project.
const ROOT = fileURLToPath(new URL(".", import.meta.url));
const NODE20_SETUP = fileURLToPath(new URL("../../vitest.node20-setup.ts", import.meta.url));
// Vitest's default include, as this project uses it.
export const ISOLATED = isolatedTestFiles(ROOT, ["**/*.{test,spec}.?(c|m)[jt]s?(x)"]);

export const shared = mergeConfig(
	baseConfig,
	defineConfig({
		test: {
			globals: true,
			environment: "node",
			setupFiles: [NODE20_SETUP],
			testTimeout: 30000,
			// Tests run offline by default; opt in with allowNetwork() from test/test-network-env.ts.
			env: { PI_OFFLINE: "1" },
			unstubEnvs: true,
			unstubGlobals: true,
			restoreMocks: true,
			reporters: process.env.GITHUB_ACTIONS ? ["dot", "github-actions"] : ["dot"],
			silent: "passed-only",
			server: {
				deps: {
					external: [/@silvia-odwyer\/photon-node/],
				},
			},
		},
		resolve: {
			alias: [
				{ find: /^@dc99-tech\/pi-ai$/, replacement: workspaceSourcePaths.aiIndex },
				{ find: /^@dc99-tech\/pi-agent-core$/, replacement: workspaceSourcePaths.agentIndex },
				{ find: /^@mariozechner\/pi-ai$/, replacement: workspaceSourcePaths.aiIndex },
				{ find: /^@mariozechner\/pi-ai\/oauth$/, replacement: workspaceSourcePaths.aiOAuth },
				{ find: /^@mariozechner\/pi-agent-core$/, replacement: workspaceSourcePaths.agentIndex },
				{ find: /^@mariozechner\/pi-tui$/, replacement: workspaceSourcePaths.tuiIndex },
			],
		},
	}),
);

export default mergeConfig(
	shared,
	defineConfig({
		test: {
			isolate: false,
			exclude: [...configDefaults.exclude, ...ISOLATED],
			setupFiles: [NODE20_SETUP, SHARED_WORKER_SETUP],
		},
	}),
);
