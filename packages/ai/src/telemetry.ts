import type { LazyStreamObserver } from "./api/lazy.ts";
import type { Api, Model } from "./types.ts";
import { ownedSlice } from "./utils/text.ts";

// Minimal local telemetry surface (replaces @dc99-tech/pi-telemetry).
// Pi wires no telemetry adapter by default; every call lands in the noop
// implementations below unless an embedding application passes its own span.
export type AttributeValue = string | number | boolean;

export interface SpanAttributes {
	[name: string]: AttributeValue | undefined;
}

export interface TelemetryCounter {
	add(increment: number, attributes?: SpanAttributes): void;
}

export interface TelemetryHistogram {
	record(value: number, attributes?: SpanAttributes, span?: TelemetrySpan): void;
}

export interface TelemetryMetrics {
	counter(name: string): TelemetryCounter;
	histogram(name: string): TelemetryHistogram;
}

export type SpanStatus = { status: "ok" } | { status: "error"; error?: { name: string; message: string } };

export interface TelemetrySpan {
	metrics: TelemetryMetrics;
	startSpan(
		name: string,
		options: { attributes?: SpanAttributes },
		callback: (span: TelemetrySpan) => unknown,
	): unknown;
	addEvent(name: string, attributes?: SpanAttributes): void;
	setAttributes(attributes: SpanAttributes): void;
	setStatus(status: SpanStatus): void;
}

const noopCounter: TelemetryCounter = { add: () => {} };
const noopHistogram: TelemetryHistogram = { record: () => {} };
const noopMetrics: TelemetryMetrics = {
	counter: () => noopCounter,
	histogram: () => noopHistogram,
};

const noopSpan: TelemetrySpan = {
	metrics: noopMetrics,
	startSpan: (_name, _options, callback) => callback(noopSpan),
	addEvent: () => {},
	setAttributes: () => {},
	setStatus: () => {},
};

function createInstruments(adapter: TelemetryMetrics) {
	return {
		requestDuration: adapter.histogram("pi.ai.request.duration"),
		firstChunkDuration: adapter.histogram("pi.ai.first_chunk.duration"),
		tokens: adapter.counter("pi.ai.tokens"),
		cost: adapter.counter("pi.ai.cost"),
	};
}

const instrumentCache = new WeakMap<TelemetryMetrics, ReturnType<typeof createInstruments>>();

export function observeModelRequest(
	requestedModel: Model<Api>,
	options: { telemetry?: TelemetrySpan; reasoning?: unknown } | undefined,
	poll: boolean,
): LazyStreamObserver {
	const started = performance.now();
	const attributes = { provider: requestedModel.provider, model: requestedModel.id };
	const adapter = options?.telemetry?.metrics ?? noopMetrics;
	let instruments = instrumentCache.get(adapter);
	if (!instruments) {
		instruments = createInstruments(adapter);
		instrumentCache.set(adapter, instruments);
	}
	const { requestDuration, firstChunkDuration, tokens, cost } = instruments;
	let span!: TelemetrySpan;
	let finish!: () => void;
	let first = true;
	const toolChars = new Map<number, number>();
	const finished = new Promise<void>((resolve) => {
		finish = resolve;
	});
	const run = (activeSpan: TelemetrySpan): Promise<void> => {
		span = activeSpan;
		return finished;
	};
	const startAttributes = {
		...attributes,
		api: requestedModel.api,
		...(typeof options?.reasoning === "string" ? { reasoning: options.reasoning } : {}),
	};
	const start = (name: string, attrs: SpanAttributes, cb: (span: TelemetrySpan) => Promise<void>): unknown =>
		(options?.telemetry ?? noopSpan).startSpan(name, { attributes: attrs }, cb);
	if (poll) void start("pi.ai.poll", startAttributes, run);
	else void start("pi.ai.request", startAttributes, run);

	return {
		onEvent(event) {
			if (first) {
				first = false;
				span.addEvent("pi.ai.first_chunk");
				firstChunkDuration.record(performance.now() - started, attributes, span);
			}
			if (event.type === "toolcall_delta") {
				toolChars.set(event.contentIndex, (toolChars.get(event.contentIndex) ?? 0) + event.delta.length);
			} else if (event.type === "text_end" || event.type === "thinking_end") {
				span.addEvent("pi.ai.block", {
					type: event.type === "text_end" ? "text" : "thinking",
					index: event.contentIndex,
					chars: event.content.length,
				});
			} else if (event.type === "toolcall_end") {
				const chars = toolChars.get(event.contentIndex) ?? 0;
				toolChars.delete(event.contentIndex);
				span.addEvent("pi.ai.block", {
					type: "tool_call",
					index: event.contentIndex,
					chars,
					tool: event.toolCall.name,
				});
			}
		},
		onResult(message) {
			if (message) {
				span.setAttributes({
					stop: message.stopReason,
					"usage.input": message.usage.input,
					"usage.output": message.usage.output,
					"usage.cache_read": message.usage.cacheRead,
					"usage.cache_write": message.usage.cacheWrite,
					"cost.total": message.usage.cost.total,
					"response.id": message.responseId,
				});
				if (message.stopReason === "error") {
					span.setStatus({
						status: "error",
						error: { name: "provider_error", message: ownedSlice(message.errorMessage ?? "", 0, 500) },
					});
				}
				requestDuration.record(performance.now() - started, { ...attributes, stop: message.stopReason }, span);
				if (!poll || (message.stopReason !== "pending" && message.stopReason !== "deferred")) {
					tokens.add(message.usage.input, { ...attributes, kind: "input" });
					tokens.add(message.usage.output, { ...attributes, kind: "output" });
					tokens.add(message.usage.cacheRead, { ...attributes, kind: "cache_read" });
					tokens.add(message.usage.cacheWrite, { ...attributes, kind: "cache_write" });
					cost.add(message.usage.cost.total, attributes);
				}
			}
			finish();
		},
	};
}
