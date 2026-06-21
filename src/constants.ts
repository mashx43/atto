export const TABS = ["bookmarks", "history"] as const;
export type Tab = (typeof TABS)[number];
