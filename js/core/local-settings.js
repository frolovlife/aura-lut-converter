import {
	initLogger,
	setLoggerChannel,
	syncDebugLogButton,
	refreshLoggerLabels,
	appendParserLog,
	appendExportLog
} from '@core/logger.js';

const PREFS_KEY = 'aura_lut_prefs_v1';
const VALUES_KEY = 'aura_lut_saved_values_v1';

const DEFAULT_PREFS = {
	genSize: false,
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

let onStorageWriteError = null;

export function setStorageErrorHandler(fn) {
	onStorageWriteError = typeof fn === 'function' ? fn : null;
}

function persistPrefs() {
	try {
		localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
	} catch (e) {
		if (onStorageWriteError) onStorageWriteError();
	}
}

function persistValues() {
	try {
		localStorage.setItem(VALUES_KEY, JSON.stringify(savedValues));
	} catch (e) {
		if (onStorageWriteError) onStorageWriteError();
	}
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

export async function checkStorageAvailability() {
	let localOk = false;
	try {
		const testKey = '__aura_storage_probe__';
		localStorage.setItem(testKey, '1');
		localOk = localStorage.getItem(testKey) === '1';
		localStorage.removeItem(testKey);
	} catch {
		localOk = false;
	}

	let idbOk = false;
	try {
		if (typeof indexedDB !== 'undefined' && indexedDB) {
			idbOk = await new Promise(resolve => {
				let done = false;
				const finish = val => {
					if (done) return;
					done = true;
					resolve(val);
				};
				const req = indexedDB.open('aura_storage_probe_db', 1);
				req.onsuccess = () => {
					try { req.result.close(); } catch {}
					try { indexedDB.deleteDatabase('aura_storage_probe_db'); } catch {}
					finish(true);
				};
				req.onerror = () => finish(false);
				req.onblocked = () => finish(false);
				setTimeout(() => finish(false), 1200);
			});
		}
	} catch {
		idbOk = false;
	}

	return {
		available: localOk && idbOk
	};
}

export function bindRangeSlider({
	slider,
	valueEl = null,
	resetEls = [],
	defaultValue = null,
	formatValue = val => String(val),
	onInput = null,
	onCommit = null
}) {
	if (!slider) return null;

	const min = Number(slider.min || 0);
	const max = Number(slider.max || 100);
	const span = max - min || 1;
	let lastNotifiedVal = null;

	const setValue = (rawVal, { notify = true, commit = false } = {}) => {
		const num = Number(rawVal);
		const clamped = Math.min(max, Math.max(min, Math.round(num)));
		const fillPct = ((clamped - min) / span) * 100;

		slider.value = String(clamped);
		slider.style.setProperty('--fill', `${fillPct}%`);
		if (valueEl) valueEl.textContent = formatValue(clamped);

		if (notify && typeof onInput === 'function' && clamped !== lastNotifiedVal) {
			lastNotifiedVal = clamped;
			onInput(clamped);
		}
		if (commit && typeof onCommit === 'function') {
			onCommit(clamped);
		}
		return clamped;
	};

	slider.addEventListener('input', () => {
		setValue(slider.value, { notify: true, commit: false });
	});

	const stopDrag = () => {
		document.body.classList.remove('is-splitting');
		slider.blur();
	};

	slider.addEventListener('pointerdown', () => {
		if (!slider.disabled) document.body.classList.add('is-splitting');
	});

	slider.addEventListener('change', () => {
		const val = setValue(slider.value, { notify: true, commit: true });
		stopDrag();
		return val;
	});

	slider.addEventListener('pointerup', stopDrag);
	slider.addEventListener('pointercancel', stopDrag);

	if (defaultValue !== null) {
		const handleReset = () => {
			if (!slider.disabled) {
				setValue(defaultValue, { notify: true, commit: true });
			}
		};
		resetEls.filter(Boolean).forEach(el => el.addEventListener('dblclick', handleReset));
	}

	return { setValue };
}
