import { createResource, type JSX, Suspense } from "solid-js";
import { browser } from "#imports";
import { getDomain } from "@/utils/domain";
import type { LinkItem } from "./LinkButton";
import LinkButtonList from "./LinkButtonList";
import Loading from "./Loading";

interface Props {
	domain: string | null;
	currentUrl: string | null;
}

export default function HistoryList(props: Props): JSX.Element {
	const [historyItems] = createResource(
		() => props.domain,
		async (domain) => {
			if (!domain) return [];
			const items = await browser.history.search({
				text: domain,
				maxResults: 100,
			});

			const result: LinkItem[] = [];
			const visitedUrls = new Set<string>();

			for (const item of items) {
				if (
					item.url &&
					!visitedUrls.has(item.url) &&
					item.url !== props.currentUrl &&
					getDomain(item.url) === domain
				) {
					visitedUrls.add(item.url);
					result.push({
						title: item.title || item.url,
						url: item.url,
					});
				}
			}
			return result;
		},
		{ initialValue: [] },
	);

	return (
		<Suspense fallback={<Loading />}>
			<LinkButtonList items={historyItems()} currentUrl={props.currentUrl} />
		</Suspense>
	);
}
