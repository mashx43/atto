export const TABS = ["bookmarks", "history"] as const;
export type Tab = (typeof TABS)[number];

export const ICON_SIZE = 16 as const;
