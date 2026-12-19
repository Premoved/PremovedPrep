// The prep.premoved.com build (npm run build:premoved).
export const environment = {
	production: true,
	// Same site as prep.premoved.com, so the refresh cookie is first-party.
	apiBaseUrl: 'https://api.premoved.com/api',
	sourceCodeUrl: 'https://github.com/Premoved/PremovedPrep',
	contactEmail: 'contact@premoved.com',
	supportUrl: 'https://buymeacoffee.com/premoved',
	umbrella: {
		siteUrl: 'https://premoved.com',
		accountUrl: 'https://premoved.com/account',
		termsUrl: 'https://premoved.com/terms',
		privacyUrl: 'https://premoved.com/privacy',
	} as null | { siteUrl: string; accountUrl: string; termsUrl: string; privacyUrl: string },
	desktopApp: {
		repoUrl: 'https://github.com/Premoved/PremovedPrep-App',
		releasesUrl: 'https://github.com/Premoved/PremovedPrep-App/releases',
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
