import { Target } from "lucide-solid";
import { type JSX, Show } from "solid-js";
import { browser } from "#imports";
import { ICON_SIZE } from "@/constants";

export interface LinkItem {
	title: string;
	url: string;
	relativeUrl: string;
}

interface Props extends LinkItem {
	isCurrent: boolean;
	onClick: (url: string) => Promise<void>;
}
export default function LinkButton(props: Props): JSX.Element {
	return (
		<button
			type="button"
			disabled={props.isCurrent}
			onClick={[props.onClick, props.url]}
		>
			<div class="flex flex-col items-start overflow-hidden w-full">
				<div class="flex items-center gap-1 w-full">
					<Show when={props.isCurrent}>
						<Target
							size={ICON_SIZE}
							aria-label={browser.i18n.getMessage("current")}
						/>
					</Show>
					<span class="truncate flex-1">{props.title}</span>
				</div>
				<span class="text-xs opacity-50 truncate w-full">
					{props.relativeUrl}
				</span>
			</div>
		</button>
	);
}
