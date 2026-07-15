# Atto

A browser extension that displays a list of bookmarks and history from the same domain as the currently open web page, allowing for quick access.

## Features

- **Automatic Domain Filtering**: Automatically extracts and displays bookmarks and browsing history that match the domain (hostname) of the active tab.
- **Tab Switching for Bookmarks and History**: Easily switch between bookmarks and history with a single click. The last active tab is automatically saved and restored upon next launch.
- **Smart Search (Incremental Search)**:
  - Real-time filtering based on titles and relative URLs.
  - Supports case-insensitive partial match search, as well as advanced filtering using Regular Expressions (Regex).
- **Keyboard Navigation**: Use the arrow keys (`↑` / `↓`) to seamlessly navigate and select items in the list using only your keyboard.
- **Active Page Handling**:
  - Automatically excludes the currently open page from the history list.
  - Disables the button for any item in the list that matches the current page's URL to prevent redundant navigation.

## Permissions

This extension uses the following browser permissions to provide its features. No collected data is transmitted externally.
- `bookmarks`: Used to search and display bookmarks from the same domain.
- `history`: Used to search and display browsing history from the same domain.
- `activeTab`: Used to retrieve the URL of the active tab for domain filtering.
- `storage`: Used to persist the last active tab state and the maximum history results limit.

