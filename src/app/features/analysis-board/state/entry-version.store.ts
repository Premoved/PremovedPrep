import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiError } from '../../../core/interceptors/error.interceptor';
import { ItemSummary, ItemType } from '../../../core/models/collection.model';
import { CollectionApiService } from '../../../core/services/collection-api.service';
import { ConfirmService } from '../../../core/services/confirm.service';

/** Saved in another tab, app or device meanwhile: the user picks which version stays. */
export const CHANGED_ELSEWHERE =
	'This entry was saved somewhere else since you opened it. Overwrite it with your version, or reload it and lose your changes?';

/** The version of the open entry this board edits: its updatedAt on the server. */
@Injectable()
export class EntryVersionStore {
	private readonly collections = inject(CollectionApiService);
	private readonly confirm = inject(ConfirmService);

	/** Null when unknown: a save then overwrites, as before versions were kept. */
	readonly base = signal<string | null>(null);

	/** Set by the board: puts the saved version on it, dropping the unsaved one. */
	reload: (() => Promise<void>) | null = null;

	/** Null when the user kept the other version or changed their mind. */
	async saveCloud(itemId: number, pgn: string, itemType?: ItemType): Promise<ItemSummary | null> {
		let item: ItemSummary;
		try {
			item = await firstValueFrom(this.collections.updateItem(itemId, pgn, itemType, this.base()));
		} catch (error) {
			if (!(error instanceof ApiError && error.status === 409)) {
				throw error;
			}
			if (!(await this.overwrite())) {
				return null;
			}
			item = await firstValueFrom(this.collections.updateItem(itemId, pgn, itemType, null));
		}
		this.base.set(item.updatedAt);
		return item;
	}

	private async overwrite(): Promise<boolean> {
		const answer = await this.confirm.askOrDismiss(CHANGED_ELSEWHERE, {
			confirmLabel: 'Overwrite',
			cancelLabel: 'Reload',
			danger: true,
		});
		if (answer === 'cancel') {
			await this.reload?.();
		}
		return answer === 'confirm';
	}
}
