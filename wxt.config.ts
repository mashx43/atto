import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "wxt";
import { name } from "./package.json";

// See https://wxt.dev/api/config.html
export default defineConfig({
	srcDir: "src",
	imports: false,
	modules: ["@wxt-dev/module-solid", "@wxt-dev/auto-icons"],
	autoIcons: { baseIconPath: "assets/icon.svg", developmentIndicator: false },
	manifest: {
		name: name.charAt(0).toUpperCase() + name.slice(1),
		description: "__MSG_description__",
		default_locale: "en",
		permissions: ["bookmarks", "history", "activeTab", "storage"],
		author: { email: import.meta.env.WXT_EMAIL },
		homepage_url:
			"https://chromewebstore.google.com/detail/atto/lkjlbiicbflpkbbdfoocnoaflgojgjjf",
	},
	vite: () => ({
		plugins: [tailwindcss()],
	}),
});
