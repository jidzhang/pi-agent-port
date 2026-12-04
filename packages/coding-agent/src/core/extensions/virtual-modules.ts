import * as bundledPiAgentCore from "@dc99-tech/pi-agent-core";
import * as bundledPiAiModels from "@dc99-tech/pi-ai/models";
import * as bundledPiAiOauth from "@dc99-tech/pi-ai/oauth";
import * as bundledPiAiProviders from "@dc99-tech/pi-ai/providers/all";
import * as bundledPiTui from "@dc99-tech/pi-tui";
import * as bundledTypebox from "typebox";
import * as bundledTypeboxCompile from "typebox/compile";
import * as bundledTypeboxValue from "typebox/value";
// This import is safe because loader.ts exports are not re-exported from index.ts.
// Extensions can therefore import from @dc99-tech/pi-agent-port.
import * as bundledPiCodingAgent from "../../index.ts";
import * as bundledPiAiExtensionView from "./pi-ai-extension-view.ts";

/** Modules available to extensions in source and compiled binary runtimes. */
export const VIRTUAL_MODULES: Record<string, unknown> = {
	typebox: bundledTypebox,
	"typebox/compile": bundledTypeboxCompile,
	"typebox/value": bundledTypeboxValue,
	"@sinclair/typebox": bundledTypebox,
	"@sinclair/typebox/compile": bundledTypeboxCompile,
	"@sinclair/typebox/value": bundledTypeboxValue,
	"@dc99-tech/pi-agent-core": bundledPiAgentCore,
	"@dc99-tech/pi-tui": bundledPiTui,
	// Extensions resolve the pi-ai root to the compat entrypoint (a strict
	// superset of the core entrypoint) plus TypeBox's Type, Static and TSchema:
	// existing extensions using the old global API and pi-ai's former TypeBox
	// re-exports keep working.
	"@dc99-tech/pi-ai": bundledPiAiExtensionView,
	"@dc99-tech/pi-ai/compat": bundledPiAiExtensionView,
	"@dc99-tech/pi-ai/models": bundledPiAiModels,
	"@dc99-tech/pi-ai/oauth": bundledPiAiOauth,
	"@dc99-tech/pi-ai/providers/all": bundledPiAiProviders,
	"@dc99-tech/pi-agent-port": bundledPiCodingAgent,
	"@mariozechner/pi-agent-core": bundledPiAgentCore,
	"@mariozechner/pi-tui": bundledPiTui,
	"@mariozechner/pi-ai": bundledPiAiExtensionView,
	"@mariozechner/pi-ai/compat": bundledPiAiExtensionView,
	"@mariozechner/pi-ai/models": bundledPiAiModels,
	"@mariozechner/pi-ai/oauth": bundledPiAiOauth,
	"@mariozechner/pi-ai/providers/all": bundledPiAiProviders,
	"@mariozechner/pi-coding-agent": bundledPiCodingAgent,
};
