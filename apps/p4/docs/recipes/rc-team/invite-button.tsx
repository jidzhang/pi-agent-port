// Invite: an Editor link for whoever holds Share here (Admins); nothing for anyone else.

import { type WorkspaceId, withTicks } from "@dc99-tech/p4/v1";
import { useAction, useMessages, useWorkspace } from "@dc99-tech/p4/v1/web";
import { Button, CopyButton, Stack } from "@earendil-works/elanor-react";
import { useState } from "react";
import { messages } from "./messages.ts";

/** The button, then the link to copy (its secret after `#`, the page's origin in front). */
export function InviteButton({ workspace }: { readonly workspace: WorkspaceId }) {
	const held = useWorkspace(workspace);
	const share = held.kind === "ready" ? withTicks(held.ref, "share") : undefined;
	const [url, setUrl] = useState<string>();
	const action = useAction();
	const { t } = useMessages(messages);
	if (share === undefined) return null;
	return (
		<Stack direction="row" gap="xSmall">
			<Button
				data-team-invite
				onClick={() =>
					action.run(async (ctx) => {
						const { url: path } = await share.invite({ role: "editor" }, ctx);
						setUrl(`${location.origin}${path}`);
					})
				}
			>
				{t("invite")}
			</Button>
			{url !== undefined && <CopyButton value={url} />}
		</Stack>
	);
}
