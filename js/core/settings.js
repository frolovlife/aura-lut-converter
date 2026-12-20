import {
	initLogger,
	setLoggerChannel,
	syncDebugLogButton,
	refreshLoggerLabels,
	appendParserLog,
	appendExportLog
} from './logger.js';

const PREFS_KEY = 'aura_lut_prefs_v1';
const VALUES_KEY = 'aura_lut_saved_values_v1';

const DEFAULT_PREFS = {
	gamut: false,
	genSize: false,
	inFilter: false,
	outFmt: false,
	outSize: false,
	previewState: false,
	activeCharts: false,
	testChart: false,
	savedPhotos: false,
	debugParserLogs: false,
	debugExportLogs: false
};

let prefs = { ...DEFAULT_PREFS };
let savedValues = {};

function loadStorage() {
	try {
		const rawPrefs = localStorage.getItem(PREFS_KEY);
		if (rawPrefs) {
			const parsed = JSON.parse(rawPrefs);
			if (parsed && typeof parsed === 'object') {
				prefs = { ...DEFAULT_PREFS, ...parsed };
			}
		}
		const rawVals = localStorage.getItem(VALUES_KEY);
		if (rawVals) {
			const parsedVals = JSON.parse(rawVals);
			if (parsedVals && typeof parsedVals === 'object') {
				savedValues = parsedVals;
			}
		}
	} catch (e) {
		prefs = { ...DEFAULT_PREFS };
		savedValues = {};
	}
	window.__AURA_DEBUG__ = Boolean(prefs.debugParserLogs);
	window.__AURA_EXPORT_DEBUG__ = Boolean(prefs.debugExportLogs);
}

function persistPrefs() {
	try {
		localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
	} catch (e) {}
}

function persistValues() {
	try {
		localStorage.setItem(VALUES_KEY, JSON.stringify(savedValues));
	} catch (e) {}
}

loadStorage();

export { syncDebugLogButton, appendParserLog, appendExportLog };

export function isSettingEnabled(key) {
	return Boolean(prefs[key]);
}

export function getSavedValue(key, fallback = null) {
	if (!prefs[key]) return fallback;
	return Object.prototype.hasOwnProperty.call(savedValues, key) ? savedValues[key] : fallback;
}

export function saveSettingValue(key, value) {
	if (!prefs[key]) return;
	savedValues[key] = value;
	persistValues();
}

export function refreshSettingsLabels() {
	refreshLoggerLabels();
}

export function initSettingsUI(onToggleChange) {
	initLogger({
		importEnabled: prefs.debugParserLogs,
		exportEnabled: prefs.debugExportLogs
	});

	document.querySelectorAll('[data-setting-key]').forEach(chk => {
		const key = chk.dataset.settingKey;
		if (!key) return;
		chk.checked = Boolean(prefs[key]);
		chk.addEventListener('change', () => {
			prefs[key] = chk.checked;
			if (key === 'debugParserLogs') {
				setLoggerChannel('import', chk.checked);
			} else if (key === 'debugExportLogs') {
				setLoggerChannel('export', chk.checked);
			} else if (!chk.checked) {
				delete savedValues[key];
				persistValues();
			}
			persistPrefs();
			if (typeof onToggleChange === 'function') {
				onToggleChange(key, chk.checked);
			}
		});
	});
}
