// The published elanor-react (`@dc99-tech/elanor-react`, resolved here from `@earendil-works/elanor-react@0.1.6`,
// upstream's latest release) lags the workspace version p2's code targets: its components take `className`, click
// handlers, `ref`, `render` and open-completion callbacks that 0.1.6's props do not declare. Type-level
// augmentation until a release ships them. The type-only import makes this file a module, so the block below
// augments the resolved module instead of shadowing it.
import type { MouseEvent, ReactElement } from "react";
import type {} from "@dc99-tech/elanor-react";

declare module "@dc99-tech/elanor-react" {
	interface IconButtonProps {
		className?: string;
		onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
	}
	interface ButtonProps {
		onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
	}
	interface SidebarHeaderProps {
		className?: string | ((state: Record<string, unknown>) => string);
	}
	interface SidebarContentProps {
		className?: string | ((state: Record<string, unknown>) => string);
	}
	interface SidebarFooterProps {
		className?: string | ((state: Record<string, unknown>) => string);
	}
	interface DrawerBackdropProps {
		ref?: (element: HTMLDivElement | null) => void;
		className?: string | ((state: Record<string, unknown>) => string);
	}
	interface DrawerRootProps {
		onOpenChangeComplete?: (open: boolean) => void;
	}
	interface ListRootProps {
		render?: ReactElement;
	}
}
