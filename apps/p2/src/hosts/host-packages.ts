// The host packages of p2's facets: the modules a facet shares with its host as instances, by specifier. Apart from
// plugins.ts (the server's plugin component, which builds with esbuild) so the worker entry imports only these: a
// worker loads neither esbuild nor the server's API.
import * as piAi from "@dc99-tech/pi-ai";
import * as anthropicMessages from "@dc99-tech/pi-ai/api/anthropic-messages.lazy";
import * as googleGenerativeAi from "@dc99-tech/pi-ai/api/google-generative-ai.lazy";
import * as openaiCompletions from "@dc99-tech/pi-ai/api/openai-completions.lazy";
import * as openaiResponses from "@dc99-tech/pi-ai/api/openai-responses.lazy";
import * as piAiModels from "@dc99-tech/pi-ai/models";
import * as allProviders from "@dc99-tech/pi-ai/providers/all";
import * as fauxProvider from "@dc99-tech/pi-ai/providers/faux";
import * as radiusProvider from "@dc99-tech/pi-ai/providers/radius";
import * as radiusConfig from "@dc99-tech/pi-ai/providers/radius-config";
import * as piCodemode from "@dc99-tech/pi-codemode";
import * as piDurable from "@dc99-tech/pi-durable";
import * as durableCodemode from "@dc99-tech/pi-durable/codemode";
import * as durableEnv from "@dc99-tech/pi-durable/env";
import * as durableEnvNode from "@dc99-tech/pi-durable/env/node";
import * as durableImagesFit from "@dc99-tech/pi-durable/images/fit";
import * as durableToolSearch from "@dc99-tech/pi-durable/tool-search";
import * as durableTools from "@dc99-tech/pi-durable/tools";
import * as piEnv from "@dc99-tech/pi-env";
import * as piMcp from "@dc99-tech/pi-mcp";
import * as piMcpOauth from "@dc99-tech/pi-mcp/oauth";
import * as piSchema from "@dc99-tech/pi-schema";
import * as schemaFormats from "@dc99-tech/pi-schema/formats";
import * as piTui from "@dc99-tech/pi-tui";
import * as ws from "ws";
import * as yaml from "yaml";
import * as api from "../api/v1/index.ts";
import * as apiNode from "../api/v1/node.ts";
import * as apiWorker from "../api/v1/worker.ts";

/** The packages a facet shares with its host as instances (never bundled into a plugin's script), by specifier. */
export const SHARED_PACKAGES = {
	"@dc99-tech/pi-ai": piAi,
	"@dc99-tech/pi-ai/api/anthropic-messages.lazy": anthropicMessages,
	"@dc99-tech/pi-ai/api/google-generative-ai.lazy": googleGenerativeAi,
	"@dc99-tech/pi-ai/api/openai-completions.lazy": openaiCompletions,
	"@dc99-tech/pi-ai/api/openai-responses.lazy": openaiResponses,
	"@dc99-tech/pi-ai/models": piAiModels,
	"@dc99-tech/pi-ai/providers/all": allProviders,
	"@dc99-tech/pi-ai/providers/faux": fauxProvider,
	"@dc99-tech/pi-ai/providers/radius": radiusProvider,
	"@dc99-tech/pi-ai/providers/radius-config": radiusConfig,
	"@dc99-tech/pi-codemode": piCodemode,
	"@dc99-tech/pi-durable": piDurable,
	"@dc99-tech/pi-durable/codemode": durableCodemode,
	"@dc99-tech/pi-durable/env": durableEnv,
	"@dc99-tech/pi-durable/env/node": durableEnvNode,
	"@dc99-tech/pi-durable/tool-search": durableToolSearch,
	"@dc99-tech/pi-durable/tools": durableTools,
	"@dc99-tech/pi-env": piEnv,
	"@dc99-tech/pi-mcp": piMcp,
	"@dc99-tech/pi-mcp/oauth": piMcpOauth,
	"@dc99-tech/pi-schema": piSchema,
	"@dc99-tech/pi-schema/formats": schemaFormats,
	ws,
	yaml,
};

/**
 * The host packages of worker facets (pi-tui too: file completion ranks as pi-tui's autocomplete does; Durable's image
 * fitting, with the worker's processor `WorkerParts.images`).
 */
export const WORKER_PACKAGES = {
	"@p2/app/v1": api,
	"@p2/app/v1/node": apiNode,
	"@p2/app/v1/worker": apiWorker,
	"@dc99-tech/pi-durable/images/fit": durableImagesFit,
	"@dc99-tech/pi-tui": piTui,
	...SHARED_PACKAGES,
};
