import { createResource, type JSX, Suspense } from "solid-js";
import { type Browser, browser } from "#imports";
import { getDomain } from "@/utils/domain";
import type { LinkItem } from "./LinkButton";
import LinkButtonList from "./LinkButtonList";
import Loading from "./Loading";

interface Props {
	domain: string | null;
	currentUrl: string | null;
}

export default function BookmarkList(props: Props): JSX.Element {
	const [bookmarks] = createResource(
		() => props.domain,
		async (domain) => {
			if (!domain) return [];
			const tree = await browser.bookmarks.getTree();
			return extractBookmarksByDomain(tree, domain);
		},
		{ initialValue: [] },
	);

	function extractBookmarksByDomain(
		nodes: Browser.bookmarks.BookmarkTreeNode[],
		domain: string,
		result: LinkItem[] = [],
	): LinkItem[] {
		for (const node of nodes) {
			if (node.url && getDomain(node.url) === domain) {
				result.push({ title: node.title, url: node.url });
			}

			if (node.children) {
				extractBookmarksByDomain(node.children, domain, result);
			}
		}

		return result;
	}

	return (
		<Suspense fallback={<Loading />}>
			<LinkButtonList items={bookmarks()} currentUrl={props.currentUrl} />
		</Suspense>
	);
}
