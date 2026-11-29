import { inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { CanActivateFn } from '@angular/router';
import { environment } from '../../../environments/environment';

/**
 * The Premoved umbrella. Null on premovedprep.com; on prep.premoved.com the account (username, password,
 * sessions, deletion) and the legal pages are premoved.com's, shared by every Premoved product.
 */
export const UMBRELLA = environment.umbrella;

/** Inside the umbrella, /terms and /privacy go to premoved.com's pages instead. */
export function umbrellaRedirect(page: 'termsUrl' | 'privacyUrl'): CanActivateFn {
	return () => {
		if (!UMBRELLA) return true;
		inject(DOCUMENT).location.replace(UMBRELLA[page]);
		return false;
	};
}
