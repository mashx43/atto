import {
	createMemo,
	createResource,
	createSignal,
	For,
	onMount,
	Suspense,
} from "solid-js";
import { browser } from "#imports";
import FilterInput from "@/components/FilterInput";
import type { LinkItem } from "@/components/LinkButton";
import LinkButtonList from "@/components/LinkButtonList";
import Loading from "@/components/Loading";
import { TABS, type Tab } from "@/constants";
import { createItemList } from "@/primitives/createItemList";
import {
	DEFAULT_CURRENT_TAB,
	getCurrentTab,
	setCurrentTab,
} from "@/utils/storage";
import { parseUrl } from "@/utils/url";

export default function App() {
	const [currentUrl, setCurrentUrl] = createSignal<URL | null>(null);
	const [currentTab, { mutate }] = createResource(getCurrentTab, {
		initialValue: DEFAULT_CURRENT_TAB,
	});
	const [items] = createItemList(currentUrl, currentTab);
	const [keyword, setKeyword] = createSignal("");

	const filterdItems = createMemo<LinkItem[]>(() => {
		const kw = keyword();
		const currentItems = items() || [];
		if (!kw) return currentItems;

		const lowerKw = kw.toLowerCase();
		let regex: RegExp | null = null;
		try {
			regex = new RegExp(kw, "i");
		} catch {
			// Ignore regex compile error, fallback to string matching
		}

		return currentItems.filter((item) => {
			if (regex) {
				return regex.test(item.title) || regex.test(item.relativeUrl);
			}

			return (
				item.title.toLowerCase().includes(lowerKw) ||
				item.relativeUrl.toLowerCase().includes(lowerKw)
			);
		});
	});

	onMount(async () => {
		try {
			const [tab] = await browser.tabs.query({
				active: true,
				currentWindow: true,
			});

			if (tab?.url) {
				setCurrentUrl(parseUrl(tab.url));
			}
		} catch (error) {
			console.error("Failed to initialize App:", error);
		}
	});

	function createTabId(tab: Tab): string {
		return `tab-${tab}`;
	}

	function handleTabInputChange(value: Tab): void {
		mutate(value);
		setCurrentTab(value);
	}

	return (
		<div class="w-80 h-100 flex flex-col">
			<header class="px-3 py-2">
				<FilterInput onInput={setKeyword} />
			</header>
			<main class="flex flex-col min-h-0">
				<div
					role="tablist"
					class="tabs tabs-border border-b border-base-content/20"
				>
					<For each={TABS}>
						{(tab) => (
							<input
								id={createTabId(tab)}
								role="tab"
								type="radio"
								name="tabs"
								class="tab w-1/2"
								aria-label={browser.i18n.getMessage(tab)}
								aria-selected={tab === currentTab()}
								aria-controls="tab-content"
								checked={tab === currentTab()}
								onInput={[handleTabInputChange, tab]}
							/>
						)}
					</For>
				</div>
				<div
					id="tab-content"
					role="tabpanel"
					class="mt-2 pb-2 overflow-y-auto"
					aria-labelledby={createTabId(currentTab())}
				>
					<Suspense fallback={<Loading />}>
						<LinkButtonList items={filterdItems()} currentUrl={currentUrl()} />
					</Suspense>
				</div>
			</main>
		</div>
	);
}
