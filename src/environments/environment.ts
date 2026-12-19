export const environment = {
	production: false,
	// The page's hostname, not localhost, so the dev server is reachable over LAN from mobile.
	apiBaseUrl: `${location.protocol}//${location.hostname}:8080/api`,
	sourceCodeUrl: 'https://github.com/Premoved/PremovedPrep',
	contactEmail: 'contact@premoved.com',
	supportUrl: 'https://buymeacoffee.com/premoved',
	umbrella: null as null | { siteUrl: string; accountUrl: string; termsUrl: string; privacyUrl: string },
	desktopApp: {
		repoUrl: 'https://github.com/Premoved/PremovedPrep-App',
		releasesUrl: 'https://github.com/Premoved/PremovedPrep-App/releases',
		// `file` must match the release asset's name exactly.
		builds: [
			{ platform: 'Windows', detail: '64-bit installer', file: 'PremovedPrep-Setup.exe' },
			{ platform: 'Windows portable', detail: 'no installer, runs as it is', file: 'PremovedPrep-Portable.exe' },
			{ platform: 'macOS', detail: 'Apple silicon and Intel', file: 'PremovedPrep.dmg' },
			{ platform: 'Linux', detail: 'AppImage, x86-64', file: 'PremovedPrep.AppImage' },
		],
	},
	mobileApp: {
		repoUrl: 'https://github.com/Premoved/PremovedPrep-mobile',
		releasesUrl: 'https://github.com/Premoved/PremovedPrep-mobile/releases',
		builds: [{ platform: 'Android', detail: 'APK, Android 7 or newer', file: 'PremovedPrep.apk' }],
	},
};
