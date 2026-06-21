import { createSignal, For, onMount, Suspense } from "solid-js";
import { browser } from "#imports";
import LinkButtonList from "@/components/LinkButtonList";
import Loading from "@/components/Loading";
import { TABS, type Tab } from "@/constants";
import { createItemList } from "@/primitives/createItemList";
import { getUrl } from "@/utils/url";

function App() {
	const [currentUrl, setCurrentUrl] = createSignal<URL | null>(null);
	const [currentTab, setCurrentTab] = createSignal<Tab>("bookmarks");
	const [item] = createItemList(currentUrl, currentTab);

	onMount(async () => {
		try {
			const [tab] = await browser.tabs.query({
				active: true,
				currentWindow: true,
			});

			if (tab?.url) {
				setCurrentUrl(getUrl(tab.url));
			}
		} catch (error) {
			console.error("Failed to initialize App:", error);
		}
	});

	return (
		<div class="w-80 min-h-[400px]">
			<div class="tabs tabs-border">
				<For each={TABS}>
					{(tab) => (
						<input
							type="radio"
							name="tabs"
							class="tab w-1/2"
							aria-label={browser.i18n.getMessage(tab)}
							checked={tab === currentTab()}
							onInput={[setCurrentTab, tab]}
						/>
					)}
				</For>
			</div>
			<div class="mt-2">
				<Suspense fallback={<Loading />}>
					<LinkButtonList items={item()} currentUrl={currentUrl()} />
				</Suspense>
			</div>
		</div>
	);
}

export default App;
