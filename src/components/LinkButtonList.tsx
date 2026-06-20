import { For, type JSX } from "solid-js";
import { browser } from "#imports";
import LinkButton, { type LinkItem } from "@/components/LinkButton";
import { arrowNavigation } from "@/utils/arrow-navigation";

interface Props {
	items: LinkItem[];
	currentUrl: string | null;
}
export default function LinkButtonList(props: Props): JSX.Element {
	async function onClick(url: string) {
		const [tab] = await browser.tabs.query({
			active: true,
			currentWindow: true,
		});
		if (tab?.id) {
			await browser.tabs.update(tab.id, { url });
			window.close();
		}
	}

	return (
		<ul ref={arrowNavigation} class="menu">
			<For
				each={props.items}
				fallback={
					<li class="text-center opacity-50 text-sm">
						{browser.i18n.getMessage("emptyMessage")}
					</li>
				}
			>
				{(item) => (
					<li classList={{ "menu-disabled": item.url === props.currentUrl }}>
						<LinkButton
							{...item}
							isCurrent={item.url === props.currentUrl}
							onClick={onClick}
						/>
					</li>
				)}
			</For>
		</ul>
	);
}
