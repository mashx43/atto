import { Search } from "lucide-solid";
import { type JSX, onCleanup } from "solid-js";
import { browser } from "#imports";

interface Props {
	onInput: (value: string) => void;
}
export default function FilterInput(props: Props): JSX.Element {
	let timer: NodeJS.Timeout | undefined;

	function handleInput(e: Event & { currentTarget: HTMLInputElement }) {
		if (timer) clearTimeout(timer);

		const value = e.currentTarget.value;
		timer = setTimeout(() => {
			props.onInput(value);
		}, 500);
	}

	onCleanup(() => {
		if (timer) clearTimeout(timer);
	});

	return (
		<label class="input">
			<Search size={16} />
			<input
				type="text"
				name="filter"
				autocomplete="off"
				onInput={handleInput}
				placeholder={browser.i18n.getMessage("filterInputPlaceholder")}
			/>
		</label>
	);
}
