import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		globals: true,
		environment: "node",
		setupFiles: [fileURLToPath(new URL("../../vitest.node20-setup.ts", import.meta.url))],
		testTimeout: 30000, // 30 seconds for API calls
		reporters: process.env.GITHUB_ACTIONS ? ["dot", "github-actions"] : ["dot"],
		silent: "passed-only",
	},
	resolve: {
		// Workspace packages without a build (pi-schema) resolve to their source.
		conditions: ["source"],
	},
	ssr: { resolve: { conditions: ["source"] } },
});