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
	debugParserLogs: false
};

let prefs = { ...DEFAULT_PREFS };
let savedValues = {};
const parserLogs = [];

let downloadBtnEl = null;
let baseDownloadLabel = '';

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

export function syncDebugLogButton() {
	if (!downloadBtnEl) return;
	if (!baseDownloadLabel && downloadBtnEl.textContent) {
		baseDownloadLabel = downloadBtnEl.textContent.trim();
	}
	const enabled = Boolean(prefs.debugParserLogs);
	downloadBtnEl.classList.toggle('hidden', !enabled);
	downloadBtnEl.disabled = parserLogs.length === 0;
	if (baseDownloadLabel) {
		downloadBtnEl.textContent = parserLogs.length > 0
			? `${baseDownloadLabel} (${parserLogs.length})`
			: baseDownloadLabel;
	}
}

export function refreshSettingsLabels() {
	if (!downloadBtnEl) return;
	baseDownloadLabel = downloadBtnEl.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
	syncDebugLogButton();
}

export function appendParserLog(line) {
	if (!prefs.debugParserLogs) return;
	const ts = new Date().toISOString().slice(11, 23);
	parserLogs.push(`[${ts}] ${line}`);
	syncDebugLogButton();
}

window.__AURA_LOG__ = appendParserLog;

export function initSettingsUI(onToggleChange) {
	downloadBtnEl = document.getElementById('btnDownloadDebugLog');
	if (downloadBtnEl) {
		baseDownloadLabel = downloadBtnEl.textContent.trim();
		downloadBtnEl.addEventListener('click', () => {
			if (!parserLogs.length) return;
			const header = [
				'=== Aura LUT Converter — Parser Import Log ===',
				`Time: ${new Date().toISOString()}`,
				`UserAgent: ${navigator.userAgent}`,
				`Entries: ${parserLogs.length}`,
				'==============================================',
				''
			].join('\r\n');
			const blob = new Blob([header + parserLogs.join('\r\n') + '\r\n'], { type: 'text/plain;charset=utf-8' });
			const url = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = `aura-lut-parser-log-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.log`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			setTimeout(() => URL.revokeObjectURL(url), 1000);
		});
	}

	document.querySelectorAll('[data-setting-key]').forEach(chk => {
		const key = chk.dataset.settingKey;
		if (!key) return;
		chk.checked = Boolean(prefs[key]);
		chk.addEventListener('change', () => {
			prefs[key] = chk.checked;
			if (!chk.checked) {
				if (key === 'debugParserLogs') {
					window.__AURA_DEBUG__ = false;
					parserLogs.length = 0;
				} else {
					delete savedValues[key];
					persistValues();
				}
			} else if (key === 'debugParserLogs') {
				window.__AURA_DEBUG__ = true;
			}
			persistPrefs();
			syncDebugLogButton();
			if (typeof onToggleChange === 'function') {
				onToggleChange(key, chk.checked);
			}
		});
	});

	syncDebugLogButton();
}
