import { type Accessor, createResource } from "solid-js";
import { type Browser, browser } from "#imports";
import type { LinkItem } from "@/components/LinkButton";
import type { Tab } from "@/constants";
import { getUrl } from "@/utils/url";

export function createItemList(
	urlAccessor: Accessor<URL | null>,
	tabAccessor: Accessor<Tab>,
) {
	return createResource(
		() => {
			const url = urlAccessor();
			if (!url) return false;

			return {
				url,
				tab: tabAccessor(),
			};
		},
		(query) => {
			const fn = query.tab === "bookmarks" ? getBookmarks : getHistory;
			return fn(query);
		},
		{ initialValue: [] },
	);
}

interface QueryParams {
	url: URL;
	tab: Tab;
}

async function getBookmarks({ url }: QueryParams): Promise<LinkItem[]> {
	const tree = await browser.bookmarks.getTree();
	return extractBookmarksByDomain(tree, url.hostname);
}

function extractBookmarksByDomain(
	nodes: Browser.bookmarks.BookmarkTreeNode[],
	domain: string,
	result: LinkItem[] = [],
): LinkItem[] {
	for (const node of nodes) {
		if (node.url && getUrl(node.url)?.hostname === domain) {
			result.push({ title: node.title, url: node.url });
		}

		if (node.children) {
			extractBookmarksByDomain(node.children, domain, result);
		}
	}

	return result;
}

async function getHistory({ url }: QueryParams): Promise<LinkItem[]> {
	const domain = url.hostname;
	const items = await browser.history.search({
		text: domain,
		maxResults: 100,
		startTime: 0,
	});

	const result: LinkItem[] = [];
	const visitedUrls = new Set<string>();

	for (const item of items) {
		if (
			item.url &&
			!visitedUrls.has(item.url) &&
			item.url !== url.href &&
			getUrl(item.url)?.hostname === domain
		) {
			visitedUrls.add(item.url);
			result.push({
				title: item.title || item.url,
				url: item.url,
			});
		}
	}
	return result;
}
