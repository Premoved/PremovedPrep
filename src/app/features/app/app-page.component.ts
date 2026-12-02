import {
	ChangeDetectionStrategy,
	Component,
	HostListener,
	computed,
	effect,
	inject,
	signal,
	untracked,
} from '@angular/core';
import { DesktopAppLogoComponent } from '../../shared/logo/desktop-app-logo.component';
import { AuthService } from '../../core/services/auth.service';
import { DesktopAppApiService } from '../../core/services/desktop-app.service';
import { AppStage, DesktopAppAccess } from '../../core/models/user.model';
import { environment } from '../../../environments/environment';

interface Download {
	readonly platform: string;
	readonly detail: string;
	readonly url: string;
}

interface Showcase {
	readonly title: string;
	readonly text: string;
	readonly image: string;
}

@Component({
	selector: 'app-app-page',
	imports: [DesktopAppLogoComponent],
	templateUrl: './app-page.component.html',
	styleUrl: './app-page.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppPageComponent {
	private readonly api = inject(DesktopAppApiService);
	private readonly auth = inject(AuthService);

	readonly stage = signal<AppStage | null>(null);
	readonly access = signal<DesktopAppAccess | null>(null);

	readonly releasesUrl = environment.desktopApp.releasesUrl;
	readonly mobileReleasesUrl = environment.mobileApp.releasesUrl;

	// Each from the latest release of its own repository: the desktop app and the mobile app are released apart.
	readonly downloads: readonly Download[] = [environment.desktopApp, environment.mobileApp].flatMap((app) =>
		app.builds.map((build) => ({
			platform: build.platform,
			detail: build.detail,
			url: `${app.releasesUrl}/latest/download/${build.file}`,
		})),
	);

	readonly suggested = computed(() => this.downloads.find((build) => build.platform === detectPlatform()) ?? null);
	readonly others = computed(() => this.downloads.filter((build) => build !== this.suggested()));

	readonly released = computed(() => (this.access()?.stage ?? this.stage()) === 'LAUNCHED');
	readonly mayDownload = computed(() => this.access()?.allowed === true);

	// Downloads are open to everyone once the app is launched, signed in or not; before that, only to the
	// accounts allowed to try it.
	readonly showContent = computed(() => this.released() || this.mayDownload());

	readonly showcase: readonly Showcase[] = [
		{
			title: 'Offline workstation',
			text: 'Use the app without an account and completely offline with your own local resources.',
			image: 'showcase/offline-workstation.webp',
		},
		{
			title: 'Local Resources',
			text: 'Select a local folder for saving your collections, use Stockfish or any other UCI engine you add, and index your own PGN databases on your computer.',
			image: 'showcase/local-resources.webp',
		},
		{
			title: 'Cloud and local, kept in sync',
			text: 'All your collections in one place. Choose which collections to keep in cloud, which to keep on your own computer, and which to keep synced between both.',
			image: 'showcase/library.webp',
		},
		{
			title: 'Prepare against opponents',
			text: 'Use any setup you like to prepare against your opponents and access the cloud database any time.',
			image: 'showcase/prepare-against-opponents.webp',
		},
	];

	readonly zoomed = signal<number | null>(null);
	readonly zoomedShot = computed(() => {
		const at = this.zoomed();
		return at === null ? null : this.showcase[at];
	});

	constructor() {
		this.api.stage().subscribe({
			next: (answer) => this.stage.set(answer.stage),
			// Unreachable: shown as not launched yet, rather than an empty page.
			error: () => this.stage.set('PREVIEW'),
		});

		effect(() => {
			if (!this.auth.isLoggedIn()) {
				this.access.set(null);
				return;
			}
			untracked(() => {
				this.api.access().subscribe({
					next: (access) => this.access.set(access),
					error: () => this.access.set(null),
				});
			});
		});
	}

	zoom(index: number): void {
		this.zoomed.set(index);
	}

	closeZoom(): void {
		this.zoomed.set(null);
	}

	step(by: number): void {
		const at = this.zoomed();
		if (at !== null) {
			const count = this.showcase.length;
			this.zoomed.set((at + by + count) % count);
		}
	}

	@HostListener('document:keydown', ['$event'])
	onKey(event: KeyboardEvent): void {
		if (this.zoomed() === null) {
			return;
		}
		if (event.key === 'Escape') {
			this.closeZoom();
		} else if (event.key === 'ArrowRight') {
			this.step(1);
		} else if (event.key === 'ArrowLeft') {
			this.step(-1);
		} else {
			return;
		}
		event.preventDefault();
	}
}

function detectPlatform(): string | null {
	if (typeof navigator === 'undefined') {
		return null;
	}
	const agent = `${navigator.userAgent} ${navigator.platform ?? ''}`;
	if (/Android/i.test(agent)) return 'Android';
	if (/Win/i.test(agent)) return 'Windows';
	if (/Mac/i.test(agent)) return 'macOS';
	if (/Linux|X11/i.test(agent) && !/Android/i.test(agent)) return 'Linux';
	return null;
}
