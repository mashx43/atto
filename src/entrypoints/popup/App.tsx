import { createSignal, onMount } from "solid-js";
import { browser } from "#imports";
import BookmarkList from "@/components/BookmarkList";
import HistoryList from "@/components/HistoryList";
import { getDomain } from "@/utils/domain";

function App() {
	const [currentDomain, setCurrentDomain] = createSignal<string | null>(null);
	const [currentUrl, setCurrentUrl] = createSignal<string | null>(null);

	onMount(async () => {
		try {
			const [tab] = await browser.tabs.query({
				active: true,
				currentWindow: true,
			});

			if (tab?.url) {
				setCurrentUrl(tab.url);
				setCurrentDomain(getDomain(tab.url));
			}
		} catch (error) {
			console.error("Failed to initialize App:", error);
		}
	});

	return (
		<div class="w-80 min-h-[400px]">
			<div class="tabs tabs-border">
				<input
					type="radio"
					name="tabs"
					class="tab w-1/2"
					aria-label={browser.i18n.getMessage("bookmarks")}
					checked
				/>
				<div class="tab-content mt-2">
					<BookmarkList domain={currentDomain()} currentUrl={currentUrl()} />
				</div>

				<input
					type="radio"
					name="tabs"
					class="tab w-1/2"
					aria-label={browser.i18n.getMessage("history")}
				/>
				<div class="tab-content mt-2">
					<HistoryList domain={currentDomain()} currentUrl={currentUrl()} />
				</div>
			</div>
		</div>
	);
}

export default App;
