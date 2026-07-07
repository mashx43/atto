import { type JSX, Show } from "solid-js";
import { browser } from "#imports";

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
				<div class="flex items-center gap-2 w-full">
					<span class="truncate flex-1">{props.title}</span>
					<Show when={props.isCurrent}>
						<span class="badge badge-outline badge-xs opacity-50">
							{browser.i18n.getMessage("current")}
						</span>
					</Show>
				</div>
				<span class="text-xs opacity-50 truncate w-full">
					{props.relativeUrl}
				</span>
			</div>
		</button>
	);
}
