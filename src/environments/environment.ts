export const environment = {
	production: false,
	// Uses the page's hostname, not localhost, so the dev server is reachable over LAN from mobile.
	apiBaseUrl: `${location.protocol}//${location.hostname}:8080/api`,
	sourceCodeUrl: 'https://github.com/Premoved/PremovedPrep',
	contactEmail: 'contact@premoved.com',
	supportUrl: 'https://buymeacoffee.com/premoved',
	// The Premoved umbrella (premoved.com account and terms): set only in environment.premoved.ts.
	umbrella: null as null | { siteUrl: string; accountUrl: string; termsUrl: string; privacyUrl: string },
	desktopApp: {
		repoUrl: 'https://github.com/Premoved/PremovedPrep-App',
		releasesUrl: 'https://github.com/Premoved/PremovedPrep-App/releases',
		// One entry per build a release publishes; `file` must match the release asset's name exactly.
		// Only what a release actually carries; each name is the stable asset the build produces.
		builds: [
			{ platform: 'Windows', detail: '64-bit installer', file: 'PremovedPrep-Setup.exe' },
			{ platform: 'Windows portable', detail: 'no installer, runs as it is', file: 'PremovedPrep-Portable.exe' },
			{ platform: 'macOS', detail: 'Apple silicon and Intel', file: 'PremovedPrep.dmg' },
			{ platform: 'Linux', detail: 'AppImage, x86-64', file: 'PremovedPrep.AppImage' },
		],
	},
	// Released apart, from its own repository, with version numbers of its own.
	mobileApp: {
		repoUrl: 'https://github.com/Premoved/PremovedPrep-mobile',
		releasesUrl: 'https://github.com/Premoved/PremovedPrep-mobile/releases',
		builds: [{ platform: 'Android', detail: 'APK, Android 7 or newer', file: 'PremovedPrep.apk' }],
	},
};
