import type { JSX } from "solid-js";

export default function Loading(): JSX.Element {
	return (
		<div class="flex justify-center p-8">
			<span class="loading loading-spinner loading-lg" />
		</div>
	);
}
