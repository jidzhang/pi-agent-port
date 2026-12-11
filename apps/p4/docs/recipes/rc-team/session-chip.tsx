// A chip in every session's header (`SessionParts`, slot `header`: the coding app shows it after the gear).

import { type SessionPartProps, useMessages } from "@dc99-tech/p4/v1/web";
import { Text } from "@earendil-works/elanor-react";
import { messages } from "./messages.ts";

/** The chip for session `session`: the team plugin's mark on it. */
export function SessionChip({ session }: SessionPartProps) {
	const { t } = useMessages(messages);
	return <Text data-team-chip={session}>{t("chip")}</Text>;
}
