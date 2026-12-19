import { inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { CanActivateFn } from '@angular/router';
import { environment } from '../../../environments/environment';

/** Null on premovedprep.com; on prep.premoved.com account and legal pages are premoved.com's. */
export const UMBRELLA = environment.umbrella;

export function umbrellaRedirect(page: 'termsUrl' | 'privacyUrl'): CanActivateFn {
	return () => {
		if (!UMBRELLA) return true;
		inject(DOCUMENT).location.replace(UMBRELLA[page]);
		return false;
	};
}
