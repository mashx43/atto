import { type Accessor, createResource } from "solid-js";
import { type Browser, browser } from "#imports";
import type { LinkItem } from "@/components/LinkButton";
import type { Tab } from "@/constants";
import { getMaxHistoryResults } from "@/utils/storage";
import { parseUrl, toRelativeUrl } from "@/utils/url";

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

async function getBookmarks(params: QueryParams): Promise<LinkItem[]> {
	const tree = await browser.bookmarks.getTree();
	return extractBookmarksByDomain(tree, params.url.hostname);
}

function extractBookmarksByDomain(
	nodes: Browser.bookmarks.BookmarkTreeNode[],
	domain: string,
	result: LinkItem[] = [],
): LinkItem[] {
	for (const node of nodes) {
		if (node.url) {
			const urlObj = parseUrl(node.url);
			if (urlObj?.hostname === domain) {
				result.push(createLinkItem(node as RawLinkItem, urlObj));
			}
		}

		if (node.children) {
			extractBookmarksByDomain(node.children, domain, result);
		}
	}

	return result;
}

async function getHistory(params: QueryParams): Promise<LinkItem[]> {
	const domain = params.url.hostname;
	const items = await browser.history.search({
		text: domain,
		maxResults: (await getMaxHistoryResults()) + 1, // Add 1 because the currently open page is included as the latest result
		startTime: 0,
	});

	const result: LinkItem[] = [];
	const visitedUrls = new Set<string>();

	for (const item of items) {
		if (
			item.url &&
			!visitedUrls.has(item.url) &&
			item.url !== params.url.href
		) {
			const urlObj = parseUrl(item.url);
			if (urlObj?.hostname === domain) {
				visitedUrls.add(item.url);
				result.push(createLinkItem(item as RawLinkItem, urlObj));
			}
		}
	}
	return result;
}

interface RawLinkItem {
	title?: string;
	url: string;
}

function createLinkItem(item: RawLinkItem, urlObj: URL): LinkItem {
	return {
		title: item.title || item.url,
		url: item.url,
		relativeUrl: toRelativeUrl(urlObj),
	};
}
