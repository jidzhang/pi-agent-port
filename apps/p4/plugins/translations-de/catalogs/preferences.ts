// German catalog for pi.preferences.

import type { MessagesOf, Translation } from "@dc99-tech/p4/v1";
import type { messages } from "../../preferences/messages.ts";

export const catalog = {
	namespace: "pi.preferences",
	locale: "de",
	messages: {
		saveFailed: "Deine Einstellung konnte nicht gespeichert werden. Versuche es erneut.",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
