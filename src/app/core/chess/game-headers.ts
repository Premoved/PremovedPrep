export interface GameHeaders {
	readonly white?: string;
	readonly whiteElo?: string;
	readonly black?: string;
	readonly blackElo?: string;
	readonly result?: string;
	readonly eco?: string;
	readonly event?: string;
	readonly site?: string;
	readonly round?: string;
	readonly date?: string;
	readonly annotator?: string;
	readonly timeControl?: string;
	/** As players say it ("90 min + 30 sec"); TimeControl is the same for software. */
	readonly timeControlName?: string;
	readonly termination?: string;
	readonly variant?: string;
	/** Every other tag, so copying or exporting gives back what came in. */
	readonly extra?: Readonly<Record<string, string>>;
}

export const NO_GAME_HEADERS: GameHeaders = {};

const UNKNOWN_TAG = /^[?*.\s-]*$/;

// Written from the position, not carried over: a stale FEN would turn a played game into a setup.
const OWN_TAGS = new Set([
	'White',
	'WhiteElo',
	'Black',
	'BlackElo',
	'Result',
	'ECO',
	'Event',
	'Site',
	'Round',
	'Date',
	'Annotator',
	'TimeControl',
	'TimeControlName',
	'Termination',
	'Variant',
	'FEN',
	'SetUp',
	'PlyCount', // derived from the movetext, which editing changes
]);

export function hasGameHeaders(headers: GameHeaders): boolean {
	return Object.values(headers).some((value) => value !== undefined);
}

export function gameHeadersFromTags(tags: Readonly<Record<string, string>>): GameHeaders {
	const read = (name: string): string | undefined => {
		const raw = tags[name]?.trim();
		return raw && !UNKNOWN_TAG.test(raw) ? raw : undefined;
	};

	return {
		white: read('White'),
		whiteElo: read('WhiteElo'),
		black: read('Black'),
		blackElo: read('BlackElo'),
		result: read('Result'),
		eco: read('ECO'),
		event: read('Event'),
		site: read('Site'),
		round: read('Round'),
		date: read('Date'),
		annotator: read('Annotator'),
		timeControl: read('TimeControl'),
		timeControlName: read('TimeControlName'),
		termination: read('Termination'),
		variant: read('Variant'),
		extra: extraTags(tags),
	};
}

function extraTags(tags: Readonly<Record<string, string>>): Readonly<Record<string, string>> | undefined {
	const extra: Record<string, string> = {};
	for (const [name, value] of Object.entries(tags)) {
		const trimmed = value.trim();
		if (!OWN_TAGS.has(name) && trimmed.length > 0) {
			extra[name] = trimmed;
		}
	}
	return Object.keys(extra).length > 0 ? extra : undefined;
}

export function formatGameDate(date: string | undefined): string {
	if (!date) return '';
	const [year, month, day] = date.split('.');
	return [day, month, year].filter((part) => part && !part.includes('?')).join('.');
}
