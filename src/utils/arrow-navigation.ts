import { onCleanup } from "solid-js";

export function arrowNavigation(el: HTMLElement): void {
	function getButtons(): HTMLButtonElement[] {
		return Array.from(el.querySelectorAll<HTMLButtonElement>("li > button"));
	}

	function updateTabIndxes(): void {
		const buttons = getButtons();
		let firstValidIndex = -1;

		buttons.forEach((btn, index) => {
			if (!btn.disabled && firstValidIndex === -1) {
				firstValidIndex = index;
				btn.setAttribute("tabindex", "0");
			} else {
				btn.setAttribute("tabindex", "-1");
			}
		});
	}

	const observer = new MutationObserver(() => {
		updateTabIndxes();
	});

	function handleKeyDown(e: KeyboardEvent) {
		if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
		e.preventDefault();

		const buttons = getButtons();
		if (!buttons.length) return;

		const activeElement = document.activeElement as HTMLButtonElement;
		const currentIndex = buttons.indexOf(activeElement);
		if (currentIndex === -1) return;

		const direction = e.key === "ArrowDown" ? 1 : -1;

		let nextIndex = currentIndex;
		let attempts = 0;

		while (attempts < buttons.length) {
			nextIndex = (nextIndex + direction + buttons.length) % buttons.length;
			attempts++;

			const targetElement = buttons[nextIndex];

			if (!targetElement.disabled) {
				targetElement.focus();
				break;
			}
		}
	}

	updateTabIndxes();
	observer.observe(el, { childList: true });
	el.addEventListener("keydown", handleKeyDown);

	onCleanup(() => {
		observer.disconnect();
		el.removeEventListener("keydown", handleKeyDown);
	});
}
