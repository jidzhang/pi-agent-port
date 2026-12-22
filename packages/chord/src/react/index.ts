// Chord v2's React bindings (`@dc99-tech/chord/react`; slice 11 §3): optional, non-React apps never load them.

export type { LiveRef } from "../surfaces/live.ts";
export {
	HostProvider,
	useEvents,
	useHold,
	useHost,
	useLive,
	useMessages,
	usePageState,
	useRefState,
	useRegistry,
	useSettled,
	useWatch,
} from "./hooks.ts";
export { type ExternalStore, watchStore } from "./stores.ts";
