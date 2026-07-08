import { type StorageItemKey, storage } from "#imports";
import type { Tab } from "@/constants";

export const KEY_MAX_HISTORY_RESULTS = "local:maxHistoryResults";
export const DEFAULT_MAX_HISTORY_RESULTS = 100;
export const [getMaxHistoryResults, setMaxHistoryResults] =
	createStorageAccessor<number>(
		KEY_MAX_HISTORY_RESULTS,
		DEFAULT_MAX_HISTORY_RESULTS,
	);

const KEY_CURRENT_TAB = "session:currentTab";
export const DEFAULT_CURRENT_TAB: Tab = "bookmarks";
export const [getCurrentTab, setCurrentTab] = createStorageAccessor<Tab>(
	KEY_CURRENT_TAB,
	DEFAULT_CURRENT_TAB,
);

function createStorageAccessor<T>(
	key: StorageItemKey,
	defaultValue: T,
): [() => Promise<T>, (value: T) => Promise<void>] {
	return [
		async () => {
			const value = await storage.getItem<T>(key);
			return value === null ? defaultValue : value;
		},
		async (value: T) => storage.setItem(key, value),
	];
}
