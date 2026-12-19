import { CanDeactivateFn } from '@angular/router';

// A shape, not the pages: the guard pulls no page into the initial bundle.
export interface ConfirmsUnsavedChanges {
	confirmDiscardOrSave(): Promise<boolean>;
}

export const unsavedChangesGuard: CanDeactivateFn<ConfirmsUnsavedChanges> = (component) => {
	return component?.confirmDiscardOrSave() ?? true;
};
