import { CircleCheck } from "lucide-solid";
import { createSignal, onMount, Show } from "solid-js";
import { browser } from "#imports";
import { ICON_SIZE } from "@/constants";
import {
	DEFAULT_MAX_HISTORY_RESULTS,
	getMaxHistoryResults,
	setMaxHistoryResults,
} from "@/utils/storage";

const MAX_HISTORY_RESULTS_ID = "max-history-results" as const;

export default function App() {
	const [maxResults, setMaxResults] = createSignal<number>(
		DEFAULT_MAX_HISTORY_RESULTS,
	);
	const [isSaving, setIsSaving] = createSignal(false);
	const [showMessage, setShowMessage] = createSignal(false);
	const [isDirty, setIsDirty] = createSignal(false);

	onMount(async () => {
		setMaxResults(await getMaxHistoryResults());
	});

	async function handleSave(e: Event) {
		e.preventDefault();
		setIsSaving(true);
		setShowMessage(false);

		try {
			await setMaxHistoryResults(maxResults());

			setShowMessage(true);
			setIsDirty(false);
		} catch (error) {
			console.error("Failed to save:", error);
		} finally {
			setIsSaving(false);
		}
	}

	function handleInputChange(e: Event) {
		setIsDirty(true);

		const target = e.target as HTMLInputElement;
		const value = Number.parseInt(target.value, 10);
		if (!Number.isNaN(value) && value > 0) {
			setMaxResults(value);
		}
	}

	return (
		<div class="mx-auto max-w-md p-8">
			<header class="mb-8">
				<h1 class="font-bold text-3xl">
					{browser.i18n.getMessage("optionsTitle")}
				</h1>
			</header>
			<main>
				<form onSubmit={handleSave} class="space-y-6">
					<div class="form-control">
						<label for={MAX_HISTORY_RESULTS_ID} class="label">
							<span class="label-text">
								{browser.i18n.getMessage("maximumHistoryItems")}
							</span>
						</label>
						<input
							id={MAX_HISTORY_RESULTS_ID}
							type="number"
							class="input validator w-full user-valid:border-inherit user-valid:outline-inherit"
							required
							placeholder={DEFAULT_MAX_HISTORY_RESULTS.toString()}
							min={1}
							max={9999}
							value={maxResults()}
							onInput={handleInputChange}
						/>
						<div class="validator-hint">
							{browser.i18n.getMessage("maximumHistoryItemsValidatorHint")}
						</div>
					</div>

					<Show when={showMessage() && !isDirty()}>
						<div role="alert" class="alert alert-success">
							<CircleCheck size={ICON_SIZE} />
							{browser.i18n.getMessage("saveSuccessMessage")}
						</div>
					</Show>

					<button
						type="submit"
						class="btn btn-primary w-full normal-case"
						disabled={!isDirty() || isSaving()}
					>
						<span>
							{browser.i18n.getMessage(isSaving() ? "saving" : "saveChanges")}
						</span>
					</button>
				</form>
			</main>
		</div>
	);
}
