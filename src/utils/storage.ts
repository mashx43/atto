import { storage } from "#imports";

export const KEY_MAX_HISTORY_RESULTS = "local:maxHistoryResults";
export const DEFAULT_MAX_HISTORY_RESULTS = 100;

export async function getMaxHistoryResults(): Promise<number> {
	const val = await storage.getItem<number>(KEY_MAX_HISTORY_RESULTS);
	return val !== null ? val : DEFAULT_MAX_HISTORY_RESULTS;
}

export async function setMaxHistoryResults(value: number): Promise<void> {
	await storage.setItem(KEY_MAX_HISTORY_RESULTS, value);
}
