// A host that starts helper-server.mjs, prints the helper's pid once known, then exits without closing the transport.
import { fileURLToPath } from "node:url";

const server = fileURLToPath(new URL("./helper-server.mjs", import.meta.url));
// jiti's interop wraps the transpiled exports in `default`; native loaders expose them as named.
const transportModule = await import("../../src/transports/stdio.ts");
const StdioTransport = transportModule.default?.StdioTransport ?? transportModule.StdioTransport;
const transport = new StdioTransport({
	command: process.execPath,
	args: [server],
	onStderr: (chunk) => {
		const match = /helper (\d+)/.exec(chunk);
		if (!match) return;
		console.log(`helper ${match[1]}`);
		process.exit(0);
	},
});
await transport.start();
