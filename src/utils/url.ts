export function parseUrl(url: string): URL | null {
	try {
		return new URL(url);
	} catch {
		return null;
	}
}

export function toRelativeUrl(url: URL): string {
	return url.href.slice(url.origin.length);
}
