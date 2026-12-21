import { t, applyDOM, setLang, getLang } from './core/i18n.js';
import { APP_VERSION } from './core/version.js';
import { initAllSelects, syncAllSelects } from './core/select.js';
import { initDocs, isDocsOpen, openDocs } from './core/docs.js';
import { analyzeHald } from './core/diag.js';
import { prepareFloatRgbForTarget } from './core/math.js';
import {
	initSettingsUI,
	getSavedValue,
	saveSettingValue,
	refreshSettingsLabels,
	appendParserLog,
	appendExportLog
} from './core/settings.js';
import { createZipBlob, readZipEntries } from './core/zip.js';
import { encodePng16Bit, encodeObsGradedPng, decodePng } from './codecs/png.js';
import { decodeTiff } from './codecs/tiff.js';
import { detectAndUnpackObs } from './codecs/obs.js';
import { parseCube } from './codecs/parser-cube.js';
import { parse3dl } from './codecs/parser-3dl.js';
import { parseCsp } from './codecs/parser-csp.js';
import { parseVlt } from './codecs/parser-vlt.js';
import { parse1dLut } from './codecs/parser-1d.js';
import { parseIcc } from './codecs/parser-icc.js';
import { parseLook } from './codecs/parser-look.js';
import { parseXmp } from './codecs/parser-xmp.js';
import { buildCubeTetrahedral } from './codecs/export-cube.js';
import { build3dlTetrahedral } from './codecs/export-3dl.js';
import { buildCspTetrahedral } from './codecs/export-csp.js';
import { formatVltBaseName, resolveUniqueVltName, buildVltTetrahedral } from './codecs/export-vlt.js';
import { buildIccProfile, buildCostylePackBlob } from './codecs/export-icc.js';
import { buildXmpProfile } from './codecs/export-xmp.js';
import {
	initPreview,
	setLut,
	loadUserPhotos,
	loadTestChart,
	showUserPhoto,
	removeUserPhoto,
	clearUserPhotos,
	getUserPhotos,
	isPreviewDisabled,
	setColorSpace,
	getColorSpace,
	isP3Supported,
	setSplitViewMode,
	getPreviewStateSnapshot,
	syncPhotosDb,
	restoreSavedUserPhotos
} from './preview/preview.js';
import { ICONS, hydrateIcons } from './ui/glyphs.js';
import { hydrateFlags } from './ui/flags.js';
import { askConfirm, handleConfirmKeydown } from './ui/confirm.js';
import { renderHotkeysTooltip } from './ui/hotkeys.js';
import {
	initChartPicker,
	syncChartPicker,
	getNextEnabledChartIndex,
	syncDisabledChartsFromSettings,
	reapplySavedPhotoStates
} from './ui/chart-picker.js';
import {
	initQueue,
	getFiles,
	getActiveItem,
	getSelectedCount,
	clearSelection,
	selectAllFiles,
	invertSelection,
	clearQueue,
	upsertDecodedFile,
	finalizeBatchImport,
	resolveUniqueDisplayName,
	removeFileById,
	removeSelectedFiles,
	removeInvalidFiles,
	navigateQueue,
	toggleInsertSelection,
	toggleActiveSelection,
	selectRangeByArrow,
	renderQueue
} from './ui/queue.js';

const ALLOWED = new Array(16, 25, 36, 64, 144, 256);
const TEXT_LUT_EXTS = ['cube', '3dl', 'csp', 'vlt', 'look', 'xmp', '1dlut', '1dl', 'ilut', 'lut', 'txt', 'dat', 'alut'];
const SUPPORTED_IMPORT_EXTS = new Set([
	...TEXT_LUT_EXTS,
	'icc', 'icm', 'costylepack', 'png', 'tif', 'tiff'
]);
const $ = id => document.getElementById(id);

const fileInput = $('fileInput'), listWrap = $('fileListContainer');
const fileListEl = $('fileList'), emptyListHint = $('emptyListHint'), countLabel = $('fileCountLabel'), selectedBadge = $('selectedCountBadge'), btnRemoveInvalid = $('btnRemoveInvalid'), btnAddMore = $('btnAddMore'), btnClear = $('btnClear');
const btnConvert = $('btnConvert'), btnGenerate = $('btnGenerate');
const statusBox = $('statusBox'), statusText = $('statusText');
const statusProgressWrap = $('statusProgressWrap'), statusProgressBar = $('statusProgressBar');
const outFmtWrap = $('outputFormatWrap'), outFmtBtn = $('outputFormatBtn');
const outFmtLabel = $('outputFormatLabel'), outFmtMenu = $('outputFormatMenu');
const outFmtChecks = Array.from(outFmtMenu.querySelectorAll('input[type="checkbox"]'));
const sizeFilter = $('inputSizeFilter'), targetSize = $('targetCubeSize');
const btnPhoto = $('btnUploadPhoto'), btnRemovePhoto = $('btnRemovePhoto'), btnRemoveAllPhotos = $('btnRemoveAllPhotos');
const chartSel = $('testChartSelect'), photoInput = $('photoInput');

let lastStatus = null, savedTargetSize = null;
const getSelectedFormats = () => outFmtChecks.filter(cb => cb.checked).map(cb => cb.value);
const formatLabel = f => f === 'obs' ? 'OBS CLUT' : f === 'xmp' ? 'XMP Profile' : '.' + f.toUpperCase();

const updateFormatDropdown = () => {
	const selected = getSelectedFormats();
	outFmtLabel.textContent = selected.map(formatLabel).join(' + ');
	if (selected.length > 1 && outFmtLabel.scrollWidth > outFmtLabel.clientWidth) {
		outFmtLabel.textContent = t('fmtMultiple');
	}
	outFmtChecks.forEach(cb => {
		cb.closest('.multi-select-option').classList.toggle('is-locked', selected.length === 1 && cb.checked);
	});
};

window.addEventListener('resize', updateFormatDropdown);

const closeFormatMenu = () => {
	if (!outFmtMenu.classList.contains('hidden')) {
		outFmtMenu.classList.add('hidden');
		outFmtWrap.classList.remove('open');
		outFmtBtn.setAttribute('aria-expanded', 'false');
	}
};

outFmtBtn.addEventListener('click', e => {
	e.stopPropagation();
	const isOpen = !outFmtMenu.classList.contains('hidden');
	document.dispatchEvent(new Event('click'));
	if (!isOpen) {
		outFmtMenu.classList.remove('hidden');
		outFmtWrap.classList.add('open');
		outFmtBtn.setAttribute('aria-expanded', 'true');
	}
});

outFmtMenu.addEventListener('click', e => e.stopPropagation());
document.addEventListener('click', closeFormatMenu);
document.addEventListener('select-open', closeFormatMenu);
document.addEventListener('mouseleave', closeFormatMenu);
window.addEventListener('blur', closeFormatMenu);

document.addEventListener('mousemove', e => {
	if (outFmtMenu.classList.contains('hidden')) return;
	const bRect = outFmtWrap.getBoundingClientRect();
	const mRect = outFmtMenu.getBoundingClientRect();

	const left = Math.min(bRect.left, mRect.left);
	const right = Math.max(bRect.right, mRect.right);
	const top = Math.min(bRect.top, mRect.top);
	const bottom = Math.max(bRect.bottom, mRect.bottom);

	const dx = e.clientX < left ? left - e.clientX : e.clientX > right ? e.clientX - right : 0;
	const dy = e.clientY < top ? top - e.clientY : e.clientY > bottom ? e.clientY - bottom : 0;

	if (Math.hypot(dx, dy) > 120) {
		closeFormatMenu();
	}
});

outFmtChecks.forEach(cb => {
	cb.addEventListener('change', () => {
		if (!getSelectedFormats().length) cb.checked = true;
		saveSettingValue('outFmt', getSelectedFormats());
		updateFormatDropdown();
		renderList();
	});
});

const syncPhotoOptions = () => {
	const photos = getUserPhotos();
	const currentVal = chartSel.value;
	chartSel.querySelectorAll('option[data-user-photo="1"]').forEach(o => o.remove());

	photos.forEach(p => {
		const opt = document.createElement('option');
		opt.value = p.id;
		opt.dataset.userPhoto = '1';
		opt.textContent = t('chartCustomPhoto', { name: p.name });
		chartSel.appendChild(opt);
	});

	if (photos.some(p => p.id === currentVal)) chartSel.value = currentVal;
	btnRemovePhoto.classList.toggle('hidden', !chartSel.value.startsWith('photo_'));
	btnRemoveAllPhotos.classList.toggle('hidden', 2 > photos.length);
};

const headerKeys = document.querySelector('.header-keys');
const keysTooltip = headerKeys ? headerKeys.querySelector('.keys-tooltip') : null;
const headerSettings = document.querySelector('.header-settings');
const settingsMenu = headerSettings ? headerSettings.querySelector('.header-settings-menu') : null;
const headerLang = document.querySelector('.header-lang');
const langMenu = headerLang ? headerLang.querySelector('.header-lang-menu') : null;
const langCodeEl = $('currentLangCode');
const optDisplayP3Row = $('optDisplayP3Row');
const chkOptDisplayP3 = $('chkOptDisplayP3');

const closeHeaderPopovers = () => {
	if (headerKeys) headerKeys.classList.remove('is-open');
	if (headerSettings) headerSettings.classList.remove('is-open');
	if (headerLang) headerLang.classList.remove('is-open');
	if (document.activeElement && document.activeElement.closest('.header-nav')) {
		document.activeElement.blur();
	}
};

const bindHeaderPopover = (triggerEl, panelEl) => {
	if (!triggerEl || !panelEl) return;
	const openPopover = () => {
		if (!triggerEl.classList.contains('is-open')) {
			closeHeaderPopovers();
			closeFormatMenu();
			triggerEl.classList.add('is-open');
		}
	};
	triggerEl.addEventListener('mouseenter', openPopover);
	triggerEl.addEventListener('click', e => {
		e.stopPropagation();
		openPopover();
	});
};

bindHeaderPopover(headerKeys, keysTooltip);
bindHeaderPopover(headerSettings, settingsMenu);
bindHeaderPopover(headerLang, langMenu);
if (keysTooltip) keysTooltip.addEventListener('click', e => e.stopPropagation());
if (settingsMenu) settingsMenu.addEventListener('click', e => e.stopPropagation());
if (langMenu) langMenu.addEventListener('click', e => e.stopPropagation());

document.querySelectorAll('.header-nav > *').forEach(navItem => {
	if (navItem === headerKeys || navItem === headerSettings || navItem === headerLang) return;
	navItem.addEventListener('mouseenter', closeHeaderPopovers);
});

document.addEventListener('click', closeHeaderPopovers);
document.addEventListener('select-open', closeHeaderPopovers);
document.addEventListener('mouseleave', closeHeaderPopovers);
window.addEventListener('blur', closeHeaderPopovers);

document.addEventListener('mousemove', e => {
	if (4 >= e.clientY) {
		closeHeaderPopovers();
		return;
	}

	const checkDistance = (triggerEl, panelEl) => {
		if (!triggerEl || !panelEl || !triggerEl.classList.contains('is-open')) return;
		const tRect = triggerEl.getBoundingClientRect();
		const pRect = panelEl.getBoundingClientRect();

		const left = Math.min(tRect.left, pRect.left);
		const right = Math.max(tRect.right, pRect.right);
		const top = Math.min(tRect.top, pRect.top);
		const bottom = Math.max(tRect.bottom, pRect.bottom);

		const dx = e.clientX < left ? left - e.clientX : e.clientX > right ? e.clientX - right : 0;
		const dy = e.clientY < top ? top - e.clientY : e.clientY > bottom ? e.clientY - bottom : 0;

		if (Math.hypot(dx, dy) > 40) {
			triggerEl.classList.remove('is-open');
		}
	};

	checkDistance(headerKeys, keysTooltip);
	checkDistance(headerSettings, settingsMenu);
	checkDistance(headerLang, langMenu);
});

const syncLangIndicator = () => {
	if (langCodeEl) {
		langCodeEl.textContent = getLang().toUpperCase();
	}
};

const layoutLangMenu = () => {
	if (!langMenu) return;
	const btns = Array.from(langMenu.querySelectorAll('[data-lang-btn]'));
	const count = btns.length;
	if (!count) return;

	const MAX_ROWS = 10;
	const cols = Math.max(1, Math.ceil(count / MAX_ROWS));
	const rows = Math.ceil(count / cols);
	const hasCaption = Boolean(langMenu.querySelector('.header-menu-caption'));

	langMenu.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
	langMenu.style.gridTemplateRows = hasCaption
		? `auto repeat(${rows}, auto)`
		: `repeat(${rows}, auto)`;
	langMenu.style.minWidth = cols > 1 ? `${cols * 156}px` : '120px';

	btns.forEach((btn, idx) => {
		const col = Math.floor(idx / rows) + 1;
		const row = (idx % rows) + (hasCaption ? 2 : 1);
		btn.style.gridColumn = String(col);
		btn.style.gridRow = String(row);
	});
};

const GAMUT_STORAGE_KEY = 'aura_lut_gamut_v1';

const syncColorSpaceUI = () => {
	const curCs = getColorSpace();
	const p3Ok = isP3Supported();
	if (chkOptDisplayP3) {
		chkOptDisplayP3.disabled = !p3Ok;
		chkOptDisplayP3.checked = p3Ok && curCs === 'display-p3';
	}
	if (optDisplayP3Row) {
		optDisplayP3Row.classList.toggle('is-disabled', !p3Ok);
	}
};

const formatColumnTooltips = () => {
	document.querySelectorAll('.tooltip-box.tooltip-cols').forEach(box => {
		if (!box.innerHTML.includes('<br')) return;
		const parts = box.innerHTML.split(/<br\s*\/?>\s*<br\s*\/?>/i).map(s => s.trim()).filter(Boolean);
		if (parts.length > 1) {
			box.innerHTML = parts.map(p => `<p>${p}</p>`).join('');
		}
	});
};

applyDOM();
formatColumnTooltips();
hydrateIcons();
hydrateFlags();
const versionBadge = $('appVersionBadge');
if (versionBadge) versionBadge.textContent = `v${APP_VERSION}`;

const isMac = /Mac|iPhone|iPad|iPod/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.userAgent);
renderHotkeysTooltip(isMac);

const restoreSavedSettings = () => {
	const savedGen = getSavedValue('genSize', null);
	if (savedGen && $('genSize') && Array.from($('genSize').options).some(o => o.value === savedGen)) {
		$('genSize').value = savedGen;
	}

	const savedInFilter = getSavedValue('inFilter', null);
	if (savedInFilter && sizeFilter && Array.from(sizeFilter.options).some(o => o.value === savedInFilter)) {
		sizeFilter.value = savedInFilter;
	}

	const savedOutFmt = getSavedValue('outFmt', null);
	if (Array.isArray(savedOutFmt) && savedOutFmt.length > 0) {
		const validSet = new Set(savedOutFmt);
		let anyChecked = false;
		outFmtChecks.forEach(cb => {
			cb.checked = validSet.has(cb.value);
			if (cb.checked) anyChecked = true;
		});
		if (!anyChecked && outFmtChecks[0]) outFmtChecks[0].checked = true;
	}

	const savedOutSize = getSavedValue('outSize', null);
	if (savedOutSize && targetSize && Array.from(targetSize.options).some(o => o.value === savedOutSize)) {
		targetSize.value = savedOutSize;
	}

	const savedChart = getSavedValue('testChart', null);
	if (typeof savedChart === 'string' && savedChart.startsWith('photo_sig:') && chartSel) {
		const sig = savedChart.slice('photo_sig:'.length);
		const match = getUserPhotos().find(p => p.sig === sig);
		if (match) {
			chartSel.value = match.id;
			btnRemovePhoto.classList.remove('hidden');
		}
	} else if (savedChart && !String(savedChart).startsWith('photo_') && chartSel && Array.from(chartSel.options).some(o => o.value === savedChart)) {
		chartSel.value = savedChart;
	}
};

const restoredPhotos = await restoreSavedUserPhotos();
if (restoredPhotos.length && chartSel) {
	syncPhotoOptions();
}
restoreSavedSettings();

const saveCurrentChartOrPhoto = () => {
	if (!chartSel) return;
	const val = chartSel.value;
	if (val.startsWith('photo_')) {
		const p = getUserPhotos().find(x => x.id === val);
		if (p && p.sig) saveSettingValue('testChart', `photo_sig:${p.sig}`);
	} else {
		saveSettingValue('testChart', val);
	}
};

initSettingsUI((key, enabled) => {
	if (key === 'savedPhotos') {
		syncPhotosDb();
		if (enabled) saveCurrentChartOrPhoto();
		return;
	}
	if (!enabled) return;
	if (key === 'genSize' && $('genSize')) saveSettingValue('genSize', $('genSize').value);
	else if (key === 'inFilter' && sizeFilter) saveSettingValue('inFilter', sizeFilter.value);
	else if (key === 'outFmt') saveSettingValue('outFmt', getSelectedFormats());
	else if (key === 'outSize' && targetSize) saveSettingValue('outSize', savedTargetSize !== null ? savedTargetSize : targetSize.value);
	else if (key === 'previewState') saveSettingValue('previewState', getPreviewStateSnapshot());
	else if (key === 'activeCharts') syncDisabledChartsFromSettings(true);
	else if (key === 'testChart') saveCurrentChartOrPhoto();
});

initAllSelects();
initChartPicker(chartSel);
syncLangIndicator();
layoutLangMenu();
initPreview();
let savedGamut = null;
try { savedGamut = localStorage.getItem(GAMUT_STORAGE_KEY); } catch {}
if (savedGamut === 'display-p3' && isP3Supported()) {
	setColorSpace('display-p3');
} else {
	setColorSpace('srgb');
}
syncColorSpaceUI();
if (!isPreviewDisabled() && chartSel) {
	if (chartSel.value.startsWith('photo_')) {
		showUserPhoto(chartSel.value);
	} else if (chartSel.value !== 'cine') {
		loadTestChart(chartSel.value);
	}
}

initDocs();

const LAST_VER_KEY = 'aura_last_seen_version';

const checkNewVersionNotice = async () => {
	let prevVer = null;
	try {
		prevVer = localStorage.getItem(LAST_VER_KEY);
	} catch {}

	if (!prevVer) {
		try { localStorage.setItem(LAST_VER_KEY, APP_VERSION); } catch {}
		return;
	}
	if (prevVer === APP_VERSION) return;
	try { localStorage.setItem(LAST_VER_KEY, APP_VERSION); } catch {}

	const showChangelog = await askConfirm(t('updateNewVersionBody'), {
		title: t('updateNewVersionTitle', { version: APP_VERSION }),
		icon: 'star'
	});
	if (showChangelog) {
		setTimeout(() => openDocs('changelog', false), 160);
	}
};

checkNewVersionNotice();

document.querySelectorAll('.help-tip').forEach(tip => {
	tip.addEventListener('click', e => {
		e.preventDefault();
		e.stopPropagation();
		tip.blur();
	});
	tip.addEventListener('mouseleave', () => tip.blur());
});

document.querySelectorAll('[data-lang-btn]').forEach(btn => {
	btn.addEventListener('click', () => {
		setLang(btn.dataset.langBtn);
		syncLangIndicator();
		closeHeaderPopovers();
		btn.blur();
	});
});

if (chkOptDisplayP3) {
	chkOptDisplayP3.addEventListener('change', () => {
		if (!isP3Supported()) {
			chkOptDisplayP3.checked = false;
			return;
		}
		const nextCs = chkOptDisplayP3.checked ? 'display-p3' : 'srgb';
		setColorSpace(nextCs);
		try { localStorage.setItem(GAMUT_STORAGE_KEY, getColorSpace()); } catch {}
		syncColorSpaceUI();
	});
}

const KEEP_EXTENDED_KEY = 'aura_lut_keep_extended_v1';
const SOFT_KNEE_KEY = 'aura_lut_soft_knee_v1';
const chkOptKeepExtended = $('chkOptKeepExtended');
const chkOptSoftKnee = $('chkOptSoftKnee');

let keepExtendedSaved = false;
let softKneeSaved = false;
try { keepExtendedSaved = localStorage.getItem(KEEP_EXTENDED_KEY) === '1'; } catch {}
try { softKneeSaved = localStorage.getItem(SOFT_KNEE_KEY) === '1'; } catch {}
window.__AURA_KEEP_EXTENDED__ = keepExtendedSaved;
window.__AURA_SOFT_KNEE__ = softKneeSaved;

const getPreviewItem = item => {
	if (!item || !item.floatRGB) return item;
	return { ...item, floatRGB: prepareFloatRgbForTarget(item.floatRGB, false) };
};

if (chkOptKeepExtended) {
	chkOptKeepExtended.checked = keepExtendedSaved;
	chkOptKeepExtended.addEventListener('change', () => {
		window.__AURA_KEEP_EXTENDED__ = chkOptKeepExtended.checked;
		try { localStorage.setItem(KEEP_EXTENDED_KEY, chkOptKeepExtended.checked ? '1' : '0'); } catch {}
	});
}

if (chkOptSoftKnee) {
	chkOptSoftKnee.checked = softKneeSaved;
	chkOptSoftKnee.addEventListener('change', () => {
		window.__AURA_SOFT_KNEE__ = chkOptSoftKnee.checked;
		try { localStorage.setItem(SOFT_KNEE_KEY, chkOptSoftKnee.checked ? '1' : '0'); } catch {}
		setLut(getPreviewItem(getActiveItem()));
	});
}

const SKIP_CSP_PRELUT_KEY = 'aura_lut_skip_csp_prelut_v1';
const chkOptSkipCspPreLut = $('chkOptSkipCspPreLut');
let skipCspPreLutSaved = false;
try { skipCspPreLutSaved = localStorage.getItem(SKIP_CSP_PRELUT_KEY) === '1'; } catch {}
window.__AURA_SKIP_CSP_PRELUT__ = skipCspPreLutSaved;

if (chkOptSkipCspPreLut) {
	chkOptSkipCspPreLut.checked = skipCspPreLutSaved;
	chkOptSkipCspPreLut.addEventListener('change', async () => {
		window.__AURA_SKIP_CSP_PRELUT__ = chkOptSkipCspPreLut.checked;
		try { localStorage.setItem(SKIP_CSP_PRELUT_KEY, chkOptSkipCspPreLut.checked ? '1' : '0'); } catch {}
		const cspItems = getFiles().filter(it => it.rawFile && it.srcExt === 'csp' && !it.errorKey && !it.errorRaw);
		if (!cspItems.length) return;
		for (const it of cspItems) {
			try {
				const dec = await decodeFile(it.rawFile);
				upsertDecodedFile(it.sig, it.name, dec);
			} catch {}
		}
		renderQueue();
		setLut(getPreviewItem(getActiveItem()));
	});
}

const showStatus = (msg, type = 'info', key = null, vars = null, progress = null) => {
	lastStatus = key ? { key: key, vars: vars, type: type, progress: progress } : null;
	statusText.textContent = msg;
	statusBox.className = 'status visible ' + (type === 'error' ? 'error' : type === 'success' ? 'success' : '');
	if (typeof progress === 'number') {
		statusProgressWrap.classList.remove('hidden');
		statusProgressBar.style.width = Math.min(100, Math.max(0, progress)) + '%';
	} else {
		statusProgressWrap.classList.add('hidden');
		statusProgressBar.style.width = '0%';
	}
};

const resetStatus = () => showStatus(t('statusIdle'), 'info', 'statusIdle', null, null);

const syncReadyStatus = () => {
	if (!getFiles().length) return;
	if (lastStatus && (lastStatus.key === 'statusDoneSingle' || lastStatus.key === 'statusDoneBatch' || lastStatus.key === 'statusDoneBatchSkipped' || lastStatus.key === 'statusError')) return;
	if (getValid().length > 0) {
		showStatus(t('statusReady'), 'success', 'statusReady', null, 100);
	} else {
		showStatus(t('statusReadyEmpty'), 'info', 'statusReadyEmpty', null, 100);
	}
};

window.addEventListener('lang-change', () => {
	formatColumnTooltips();
	syncLangIndicator();
	renderHotkeysTooltip(isMac);
	refreshSettingsLabels();
	updateFormatDropdown();
	syncPhotoOptions();
	renderList();
	if (lastStatus) showStatus(t(lastStatus.key, lastStatus.vars), lastStatus.type, lastStatus.key, lastStatus.vars, lastStatus.progress);
	setLut(getPreviewItem(getActiveItem()));
});

const downloadBlob = (blob, name) => {
	const url = URL.createObjectURL(blob), a = document.createElement('a');
	a.href = url; a.download = name; document.body.appendChild(a); a.click();
	document.body.removeChild(a); URL.revokeObjectURL(url);
};

btnPhoto.addEventListener('click', () => photoInput.click());
photoInput.addEventListener('change', e => {
	if (e.target.files.length) loadUserPhotos(e.target.files);
	photoInput.value = '';
});

window.addEventListener('photo-loaded', e => {
	syncPhotoOptions();
	chartSel.value = e.detail;
	btnRemovePhoto.classList.remove('hidden');
	btnRemoveAllPhotos.classList.toggle('hidden', 2 > getUserPhotos().length);
});

window.addEventListener('photos-reordered', () => {
	syncPhotoOptions();
});

btnRemovePhoto.addEventListener('click', () => {
	const id = chartSel.value;
	if (!id.startsWith('photo_')) return;
	removeUserPhoto(id);
	const remaining = getUserPhotos();
	if (remaining.length) {
		const last = remaining.at(-1);
		chartSel.value = last.id;
		syncPhotoOptions();
		showUserPhoto(last.id);
	} else {
		chartSel.value = 'cine';
		syncPhotoOptions();
		loadTestChart('cine');
	}
	btnRemovePhoto.classList.add('tip-dismissed');
	btnRemovePhoto.blur();
});

btnRemovePhoto.addEventListener('mouseleave', () => {
	btnRemovePhoto.classList.remove('tip-dismissed');
});

btnRemoveAllPhotos.addEventListener('click', () => {
	clearUserPhotos();
	chartSel.value = 'cine';
	syncPhotoOptions();
	loadTestChart('cine');
	btnRemoveAllPhotos.classList.add('tip-dismissed');
	btnRemoveAllPhotos.blur();
});

btnRemoveAllPhotos.addEventListener('mouseleave', () => {
	btnRemoveAllPhotos.classList.remove('tip-dismissed');
});

chartSel.addEventListener('change', () => {
	btnRemovePhoto.classList.toggle('hidden', !chartSel.value.startsWith('photo_'));
	saveCurrentChartOrPhoto();
	if (chartSel.value.startsWith('photo_')) {
		showUserPhoto(chartSel.value);
	} else {
		loadTestChart(chartSel.value);
	}
});

chartSel.addEventListener('select-pick', e => {
	if (e.detail && e.detail.changed) return;
	if (chartSel.value.startsWith('photo_')) showUserPhoto(chartSel.value);
	else loadTestChart(chartSel.value);
});

chartSel.addEventListener('photo-remove-req', e => {
	const id = e.detail;
	const wasActive = (chartSel.value === id);
	removeUserPhoto(id);
	const remaining = getUserPhotos();
	if (wasActive) {
		if (remaining.length) {
			const last = remaining.at(-1);
			chartSel.value = last.id;
			syncPhotoOptions();
			showUserPhoto(last.id);
		} else {
			chartSel.value = 'cine';
			syncPhotoOptions();
			loadTestChart('cine');
		}
	} else {
		syncPhotoOptions();
	}
});

btnGenerate.addEventListener('click', async () => {
	btnGenerate.disabled = true; btnGenerate.textContent = t('btnGenerating');
	const t0 = performance.now();
	try {
		const val = $('genSize').value;
		let r;
		if (val === 'obs_64') {
			r = await encodePng16Bit(64, 'obs');
		} else {
			const lvl = parseInt(val, 10);
			r = await encodePng16Bit(lvl * lvl);
		}
		downloadBlob(r.blob, r.filename);
		appendExportLog(`[GEN OK] ${r.filename} (${(r.blob.size / 1024).toFixed(1)} KB, ${Math.round(performance.now() - t0)} ms)`);
	} catch (err) {
		appendExportLog(`[GEN ERR] ${err.message || err}`);
		throw err;
	}
	finally { btnGenerate.disabled = false; btnGenerate.textContent = t('btnGenerate'); }
});

listWrap.addEventListener('dragover', e => {
	e.preventDefault();
	listWrap.classList.add('dragover');
});
listWrap.addEventListener('dragleave', e => {
	if (!listWrap.contains(e.relatedTarget)) listWrap.classList.remove('dragover');
});
listWrap.addEventListener('drop', e => {
	e.preventDefault();
	listWrap.classList.remove('dragover');
	if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', e => { if (e.target.files.length) handleFiles(e.target.files); fileInput.value = ''; });
btnAddMore.addEventListener('click', () => fileInput.click());
emptyListHint.addEventListener('click', () => fileInput.click());

btnRemoveInvalid.addEventListener('click', () => {
	removeInvalidFiles();
	btnRemoveInvalid.blur();
});
btnClear.addEventListener('click', () => clearQueue());
if ($('genSize')) {
	$('genSize').addEventListener('change', () => saveSettingValue('genSize', $('genSize').value));
}
sizeFilter.addEventListener('change', () => {
	saveSettingValue('inFilter', sizeFilter.value);
	renderList();
});
targetSize.addEventListener('change', () => {
	if (!targetSize.disabled) saveSettingValue('outSize', targetSize.value);
	renderList();
});

function isBinaryBuffer(buf) {
	const view = new Uint8Array(buf, 0, Math.min(buf.byteLength, 8192));
	for (let i = 0; view.length > i; i++) {
		const b = view[i];
		if (b === 0 || (32 > b && b !== 9 && b !== 10 && b !== 13)) {
			return true;
		}
	}
	return false;
}

async function decodeFile(file) {
	const ext = file.name.split('.').pop().toLowerCase();
	const baseName = file.name.replace(/\.[^/.]+$/, "");
	if (TEXT_LUT_EXTS.includes(ext)) {
		const headBuf = await file.slice(0, 8192).arrayBuffer();
		if (isBinaryBuffer(headBuf)) {
			throw { key: 'errUnsupported', message: 'Binary file with text LUT extension' };
		}
		const text = await file.text();
		const parsed = ext === 'cube'
			? parseCube(text)
			: ext === '3dl'
				? parse3dl(text)
				: ext === 'csp'
					? parseCsp(text)
					: ext === 'vlt'
						? parseVlt(text)
						: ext === 'look'
							? parseLook(text)
							: ext === 'xmp'
								? await parseXmp(text, baseName)
								: parse1dLut(text, ext);

		const is1d = Boolean(parsed.is1dLut);
		const warnings = Array.isArray(parsed.initialWarnings) ? parsed.initialWarnings.slice() : [];
		for (const w of analyzeHald(parsed.floatRGB, parsed.autoLutSize, is1d)) {
			if (!warnings.includes(w)) warnings.push(w);
		}
		const result = {
			rawFile: file,
			name: file.name,
			baseName: baseName,
			srcExt: ext,
			isLutFile: true,
			autoLutSize: parsed.autoLutSize,
			bitDepthInfo: parsed.bitDepthInfo,
			floatRGB: parsed.floatRGB,
			warnings: warnings,
			is1dLut: is1d,
			isXmp: ext === 'xmp'
		};
		if (parsed.extraLut) {
			const exWarnings = analyzeHald(parsed.extraLut.floatRGB, parsed.extraLut.autoLutSize, false);
			result.extraLut = {
				srcExt: 'xmp',
				isLutFile: true,
				suffix: parsed.extraLut.suffix,
				autoLutSize: parsed.extraLut.autoLutSize,
				bitDepthInfo: parsed.extraLut.bitDepthInfo,
				floatRGB: parsed.extraLut.floatRGB,
				warnings: exWarnings,
				isXmp: true
			};
		}
		return result;
	}
	const buf = await file.arrayBuffer();

	if (ext === 'icc' || ext === 'icm') {
		const parsed = parseIcc(buf, ext, file.name);
		const diagWarnings = analyzeHald(parsed.floatRGB, parsed.autoLutSize);
		const warnings = parsed.initialWarnings && parsed.initialWarnings.length
			? [...parsed.initialWarnings, ...diagWarnings]
			: diagWarnings;
		return {
			name: file.name, baseName: baseName, srcExt: ext, isLutFile: true,
			autoLutSize: parsed.autoLutSize,
			bitDepthInfo: parsed.bitDepthInfo,
			floatRGB: parsed.floatRGB,
			warnings: warnings
		};
	}

	const res = ext === 'png' ? await decodePng(buf) : (ext === 'tif' || ext === 'tiff') ? await decodeTiff(buf) : null;
	if (!res) throw { key: 'errUnsupported' };
	if (res.width !== res.height) throw { key: 'errNotSquare', vars: { w: res.width, h: res.height } };
	const px = res.width * res.height, sz = Math.round(Math.cbrt(px));
	if (sz * sz * sz !== px || !ALLOWED.includes(sz)) throw { key: 'errBadSize', vars: { w: res.width, h: res.height } };
	const obsRes = detectAndUnpackObs(res.floatRGB, res.width, res.height);
	const finalRGB = obsRes ? obsRes.floatRGB : res.floatRGB;
	const warnings = analyzeHald(finalRGB, sz);
	return {
		name: file.name, baseName: baseName, srcExt: ext, isLutFile: false, isObsClut: Boolean(obsRes),
		width: res.width, height: res.height,
		autoLutSize: sz, bitDepthInfo: res.bitDepthInfo, floatRGB: finalRGB,
		warnings: warnings
	};
}

const getTargetDstForFormat = (item, fmt, ch) => {
	if (fmt === 'vlt') return 17;
	if (fmt === 'xmp') return 32;
	if (fmt === 'obs') return 64;
	return ch === 'auto' ? item.autoLutSize : parseInt(ch, 10);
};

const isNoOpConversion = (item, fmt, ch) => {
	const dst = getTargetDstForFormat(item, fmt, ch);
	if (fmt === 'vlt') return item.srcExt === 'vlt' && item.autoLutSize === 17;
	if (fmt === 'xmp') return item.srcExt === 'xmp' && item.autoLutSize === 32;
	if (fmt === 'obs') return Boolean(item.isObsClut) && item.autoLutSize === 64;
	if (fmt === 'costylepack') return false;
	return item.srcExt === fmt && dst === item.autoLutSize;
};

const hasAnyValidTask = (item, exts, ch) => exts.some(f => !isNoOpConversion(item, f, ch));
const isMatchFilter = f => sizeFilter.value === 'auto' || f.isLutFile || String(f.autoLutSize) === sizeFilter.value;
const getValid = () => {
	const exts = getSelectedFormats(), ch = targetSize.value;
	return getFiles().filter(f => !f.errorKey && !f.errorRaw && isMatchFilter(f) && hasAnyValidTask(f, exts, ch));
};

function renderList() {
	const exts = getSelectedFormats();
	const isOnlyVlt = (exts.length === 1 && exts.at(0) === 'vlt');
	const isOnlyXmp = (exts.length === 1 && exts.at(0) === 'xmp');
	const isOnlyObs = (exts.length === 1 && exts.at(0) === 'obs');
	const isFixedSize = isOnlyVlt || isOnlyXmp || isOnlyObs;

	if (isFixedSize) {
		if (!targetSize.disabled) savedTargetSize = targetSize.value;
		targetSize.value = isOnlyVlt ? '17' : isOnlyXmp ? '32' : '64';
		targetSize.disabled = true;
	} else {
		if (targetSize.disabled && savedTargetSize !== null) {
			targetSize.value = savedTargetSize;
			savedTargetSize = null;
		}
		targetSize.disabled = false;
	}
	syncAllSelects();
	renderQueue();
}

initQueue(
	{ fileListEl, emptyListHint, countLabel, selectedBadge, btnRemoveInvalid, btnClear, btnConvert },
	{
		onActiveChange: item => setLut(getPreviewItem(item)),
		onEmpty: () => resetStatus(),
		onAfterRender: () => syncReadyStatus(),
		getRenderState: () => {
			const exts = getSelectedFormats();
			return {
				exts: exts,
				lbl: exts.map(formatLabel).join(' + '),
				fv: sizeFilter.value,
				ch: targetSize.value,
				formatLabel,
				isMatchFilter,
				hasAnyValidTask,
				isNoOpConversion
			};
		}
	}
);

function parseCostyleMap(entries) {
	const dec = new TextDecoder();
	const nameMap = new Map();
	for (const ent of entries) {
		if (!ent.name.toLowerCase().endsWith('.costyle')) continue;
		const xml = dec.decode(ent.data);
		const iccMatch = xml.match(/K=["']ICCProfile["'][^>]*V=["']([^"']+)["']/i);
		const nameMatch = xml.match(/K=["']Name["'][^>]*V=["']([^"']+)["']/i);
		if (iccMatch && nameMatch) {
			const iccBase = iccMatch[1].split(/[/\\]/).pop().toLowerCase();
			nameMap.set(iccBase, nameMatch[1].trim());
		}
	}
	return nameMap;
}

async function expandCostylepack(packFile) {
	const buf = await packFile.arrayBuffer();
	const entries = await readZipEntries(buf);
	const nameMap = parseCostyleMap(entries);
	const iccFiles = [];

	for (const ent of entries) {
		const base = ent.name.split(/[/\\]/).pop();
		const ext = base.split('.').pop().toLowerCase();
		if (ext !== 'icc' && ext !== 'icm') continue;
		const styleName = nameMap.get(base.toLowerCase());
		const finalName = styleName ? `${styleName}.${ext}` : base;
		iccFiles.push(new File([ent.data], finalName, { lastModified: packFile.lastModified }));
	}
	return iccFiles;
}

async function handleFiles(files) {
	const rawArr = Array.from(files);
	const supportedOnly = rawArr.filter(f => {
		const ext = f.name.split('.').pop().toLowerCase();
		return SUPPORTED_IMPORT_EXTS.has(ext);
	});
	const prefiltered = supportedOnly.length > 0 ? supportedOnly : rawArr;

	const expanded = [];
	for (const f of prefiltered) {
		const ext = f.name.split('.').pop().toLowerCase();
		if (ext === 'costylepack') {
			try {
				const inner = await expandCostylepack(f);
				if (inner.length > 0) {
					expanded.push(...inner);
				} else {
					expanded.push({ __packError: f, err: { key: 'errUnsupported', message: 'No ICC profiles inside .costylepack' } });
				}
			} catch (err) {
				expanded.push({ __packError: f, err: err });
			}
		} else {
			expanded.push(f);
		}
	}

	showStatus(t('statusDecoding', { count: expanded.length }), 'info', 'statusDecoding', { count: expanded.length }, 0);
	for (let i = 0; expanded.length > i; i++) {
		const item = expanded.at(i);
		if (item && item.__packError) {
			const pf = item.__packError;
			const sig = `${pf.name}_${pf.size}_${pf.lastModified}`;
			const displayName = resolveUniqueDisplayName(pf.name, sig);
			upsertDecodedFile(sig, displayName, {
				errorKey: item.err.key || null,
				errorVars: item.err.vars || null,
				errorRaw: item.err.message || ''
			});
			continue;
		}

		const f = item;
		const sig = `${f.name}_${f.size}_${f.lastModified}`;
		const displayName = resolveUniqueDisplayName(f.name, sig);
		try {
			const dec = await decodeFile(f);
			upsertDecodedFile(sig, displayName, dec);
			const warnStr = dec.warnings && dec.warnings.length ? ` warnings=[${dec.warnings.join(',')}]` : '';
			const s = dec.autoLutSize, m = s - 1, h = Math.floor(m / 2), fRgb = dec.floatRGB;
			const pt = (r, g, b) => {
				const i = (b * s * s + g * s + r) * 3;
				return `(${fRgb[i].toFixed(3)},${fRgb[i+1].toFixed(3)},${fRgb[i+2].toFixed(3)})`;
			};
			appendParserLog(`[IMPORT OK] ${displayName} -> ${dec.bitDepthInfo} ${s}³${warnStr} | K=${pt(0,0,0)} M=${pt(h,h,h)} R=${pt(m,0,0)} G=${pt(0,m,0)} B=${pt(0,0,m)} W=${pt(m,m,m)}`);
			if (dec.extraLut) {
				const stem = displayName.replace(/\.[^/.]+$/, '');
				const profName = `${stem}${dec.extraLut.suffix}.xmp`;
				upsertDecodedFile(`${sig}_profile`, profName, dec.extraLut);
				appendParserLog(`[IMPORT OK] ${profName} -> ${dec.extraLut.bitDepthInfo} ${dec.extraLut.autoLutSize}³`);
			}
		} catch (err) {
			appendParserLog(`[IMPORT ERR] ${displayName} -> ${err.key || 'error'} (${err.message || ''})`);
			upsertDecodedFile(sig, displayName, {
				errorKey: err.key || null,
				errorVars: err.vars || null,
				errorRaw: err.message || ''
			});
		}
		const pct = Math.round(((i + 1) / expanded.length) * 100);
		showStatus(t('statusDecoding', { count: expanded.length }), 'info', 'statusDecoding', { count: expanded.length }, pct);
		if (expanded.length > 1) await new Promise(r => requestAnimationFrame(r));
	}
	lastStatus = null;
	finalizeBatchImport();
}

const FLOAT_EXPORT_EXTS = new Set(['cube', 'csp']);

const build = async (it, dst, f, customTitle) => {
	const rgb = prepareFloatRgbForTarget(it.floatRGB, FLOAT_EXPORT_EXTS.has(f));
	if (f === '3dl') return build3dlTetrahedral(rgb, it.autoLutSize, dst, it.baseName, it);
	if (f === 'csp') return buildCspTetrahedral(rgb, it.autoLutSize, dst, it.baseName, it);
	if (f === 'vlt') return buildVltTetrahedral(rgb, it.autoLutSize, customTitle || it.baseName, it);
	if (f === 'xmp') return await buildXmpProfile(rgb, it.autoLutSize, it.baseName, it);
	if (f === 'obs') return await encodeObsGradedPng(rgb, it.autoLutSize);
	if (f === 'icc') return new Blob([buildIccProfile(rgb, it.autoLutSize, dst, it.baseName)], { type: 'application/vnd.iccprofile' });
	if (f === 'costylepack') return await buildCostylePackBlob([{ baseName: it.baseName, floatRGB: rgb, autoLutSize: it.autoLutSize, dstSize: dst }]);
	return buildCubeTetrahedral(rgb, it.autoLutSize, dst, it.baseName, it);
};

const getOutName = (it, dst, f, customTitle) => {
	if (f === 'vlt') return `${customTitle || formatVltBaseName(it.baseName)}.vlt`;
	if (f === 'xmp') return `${it.baseName}.xmp`;
	if (f === 'obs') return `${it.baseName}_OBS.png`;
	if (f === 'costylepack') return `${it.baseName}.costylepack`;
	return `${it.baseName}_${dst}x${dst}x${dst}.${f}`;
};

const resolveUniqueZipPath = (fullPath, usedSet) => {
	if (!usedSet.has(fullPath)) {
		usedSet.add(fullPath);
		return fullPath;
	}
	const slash = fullPath.lastIndexOf('/');
	const dir = slash >= 0 ? fullPath.slice(0, slash + 1) : '';
	const file = slash >= 0 ? fullPath.slice(slash + 1) : fullPath;
	const dot = file.lastIndexOf('.');
	const stem = dot > 0 ? file.slice(0, dot) : file;
	const ext = dot > 0 ? file.slice(dot) : '';
	let n = 2;
	let candidate = `${dir}${stem}_${n}${ext}`;
	while (usedSet.has(candidate)) {
		n++;
		candidate = `${dir}${stem}_${n}${ext}`;
	}
	usedSet.add(candidate);
	return candidate;
};

btnConvert.addEventListener('click', async () => {
	const valid = getValid();
	if (!valid.length) return;
	const ch = targetSize.value;
	const exts = getSelectedFormats();
	const tasks = [];
	valid.forEach((it, fileIdx) => {
		exts.forEach(f => {
			if (!isNoOpConversion(it, f, ch)) {
				tasks.push({ it: it, f: f, fileIdx: fileIdx });
			}
		});
	});
	if (!tasks.length) return;
	btnConvert.disabled = true;
	const batchT0 = performance.now();
	appendExportLog(`[EXPORT START] files=${valid.length}, tasks=${tasks.length}, formats=[${exts.join(',')}], grid=${ch}`);

	try {
		if (tasks.length === 1) {
			const { it, f } = tasks.at(0);
			const dst = getTargetDstForFormat(it, f, ch);
			const vltTitle = f === 'vlt' ? formatVltBaseName(it.baseName) : null;
			const fmtName = formatLabel(f);
			showStatus(t('statusConvertingSingle', { name: it.name, fmt: fmtName, dst: dst }), 'info', 'statusConvertingSingle', { name: it.name, fmt: fmtName, dst: dst }, 35);
			await new Promise(r => requestAnimationFrame(r));
			const t0 = performance.now();
			const out = getOutName(it, dst, f, vltTitle);
			const data = await build(it, dst, f, vltTitle);
			const blob = data instanceof Blob ? data : new Blob([data], { type: 'text/plain;charset=utf-8' });
			downloadBlob(blob, out);
			appendExportLog(`[EXPORT OK] ${it.name} (${it.autoLutSize}³) -> ${out} [${fmtName} ${dst}³] (${(blob.size / 1024).toFixed(1)} KB, ${Math.round(performance.now() - t0)} ms)`);
			showStatus(t('statusDoneSingle', { out: out }), 'success', 'statusDoneSingle', { out: out }, 100);
		} else if (exts.length === 1 && exts.at(0) === 'costylepack') {
			showStatus(t('statusPackingZip'), 'info', 'statusPackingZip', null, 55);
			await new Promise(r => requestAnimationFrame(r));
			const t0 = performance.now();
			const packItems = tasks.map(({ it }) => ({
				baseName: it.baseName,
				floatRGB: prepareFloatRgbForTarget(it.floatRGB, false),
				autoLutSize: it.autoLutSize,
				dstSize: getTargetDstForFormat(it, 'costylepack', ch)
			}));
			const packBlob = await buildCostylePackBlob(packItems);
			const outName = `CaptureOne_Styles_${packItems.length}files.costylepack`;
			downloadBlob(packBlob, outName);
			appendExportLog(`[EXPORT OK] .COSTYLEPACK (${packItems.length} styles, grid=${ch}) -> ${outName} (${(packBlob.size / 1024).toFixed(1)} KB, ${Math.round(performance.now() - t0)} ms)`);
			showStatus(t('statusDoneSingle', { out: outName }), 'success', 'statusDoneSingle', { out: outName }, 100);
		} else {
			const entries = [];
			const usedVltNames = new Set();
			const usedZipPaths = new Set();
			const activeExts = Array.from(new Set(tasks.map(x => x.f)));
			const useFolders = activeExts.length > 1;

			for (let step = 0; tasks.length > step; step++) {
				const { it, f, fileIdx } = tasks.at(step);
				const dst = getTargetDstForFormat(it, f, ch);
				const pct = Math.round((step / tasks.length) * 100);
				const v = { cur: fileIdx + 1, total: valid.length, name: it.name, fmt: formatLabel(f), dst: dst };
				showStatus(t('statusConvertingBatch', v), 'info', 'statusConvertingBatch', v, pct);
				await new Promise(r => requestAnimationFrame(r));

				const t0 = performance.now();
				const vltTitle = f === 'vlt' ? resolveUniqueVltName(it.baseName, usedVltNames) : null;
				const folder = useFolders ? `${f.toUpperCase()}/` : '';
				const data = await build(it, dst, f, vltTitle);
				const content = data instanceof Blob ? new Uint8Array(await data.arrayBuffer()) : data;
				const rawPath = folder + getOutName(it, dst, f, vltTitle);
				const finalPath = resolveUniqueZipPath(rawPath, usedZipPaths);
				entries.push({ name: finalPath, content: content });
				const byteSize = typeof content === 'string' ? new TextEncoder().encode(content).byteLength : content.byteLength;
				appendExportLog(`[EXPORT ITEM] ${it.name} (${it.autoLutSize}³) -> ${finalPath} [${formatLabel(f)} ${dst}³] (${(byteSize / 1024).toFixed(1)} KB, ${Math.round(performance.now() - t0)} ms)`);
			}
			showStatus(t('statusPackingZip'), 'info', 'statusPackingZip', null, 98);
			await new Promise(r => requestAnimationFrame(r));
			const tag = activeExts.map(f => f.toUpperCase()).join('_');
			const zipName = `LUTs_${tag}_${valid.length}files.zip`;
			const zipBlob = await createZipBlob(entries);
			downloadBlob(zipBlob, zipName);
			const skippedCount = getFiles().length - valid.length;
			appendExportLog(`[EXPORT ZIP OK] ${zipName} (${entries.length} entries, skipped=${skippedCount}, ${(zipBlob.size / 1024).toFixed(1)} KB, total=${Math.round(performance.now() - batchT0)} ms)`);
			if (skippedCount > 0) {
				showStatus(
					t('statusDoneBatchSkipped', { count: entries.length, skipped: skippedCount }),
					'success',
					'statusDoneBatchSkipped',
					{ count: entries.length, skipped: skippedCount },
					100
				);
			} else {
				showStatus(t('statusDoneBatch', { count: entries.length }), 'success', 'statusDoneBatch', { count: entries.length }, 100);
			}
		}
	} catch (e) {
		const msg = e.key ? t(e.key, e.vars) : e.message;
		appendExportLog(`[EXPORT ERR] ${msg}${e && e.stack ? ' | ' + String(e.stack).split('\n')[0] : ''}`);
		showStatus(t('statusError', { msg: msg }), 'error', 'statusError', { msg: msg }, null);
	} finally {
		btnConvert.disabled = false;
	}
});

document.addEventListener('keydown', async e => {
	if (handleConfirmKeydown(e)) return;
	if (isDocsOpen()) return;

	const tag = document.activeElement && document.activeElement.tagName;
	const isFormEl = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
	const hasOpenMenu = Boolean(document.querySelector('.custom-select.open, .multi-select.open'));

	if ((e.ctrlKey || e.metaKey) && !e.altKey) {
		if (isFormEl || hasOpenMenu) return;
		if (!e.shiftKey && e.code === 'KeyA') {
			if (!getFiles().length) return;
			e.preventDefault();
			selectAllFiles();
			return;
		}
		if (!e.shiftKey && e.code === 'KeyD') {
			if (!getSelectedCount()) return;
			e.preventDefault();
			clearSelection();
			return;
		}
		if (e.shiftKey && e.code === 'KeyI') {
			if (!getFiles().length) return;
			e.preventDefault();
			invertSelection();
			return;
		}
		return;
	}

	if (e.altKey || e.ctrlKey || e.metaKey) return;
	if (isFormEl || hasOpenMenu) return;

	if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'PageUp' || e.key === 'PageDown' || e.key === 'Home' || e.key === 'End') {
		if (!getFiles().length) return;
		e.preventDefault();
		if (e.shiftKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
			selectRangeByArrow(e.key, e.repeat);
		} else {
			navigateQueue(e.key, e.repeat);
		}
	} else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
		const total = chartSel.options.length;
		if (!total) return;
		e.preventDefault();

		const dir = e.key === 'ArrowRight' ? 1 : -1;
		const next = getNextEnabledChartIndex(chartSel, dir);
		if (0 > next) return;

		chartSel.selectedIndex = next;
		if (isPreviewDisabled()) {
			btnRemovePhoto.classList.toggle('hidden', !chartSel.value.startsWith('photo_'));
			syncAllSelects();
			syncChartPicker();
			return;
		}
		chartSel.dispatchEvent(new Event('change', { bubbles: true }));
	} else if (e.code === 'Space') {
		if (tag === 'BUTTON' || tag === 'A') return;
		if (!getFiles().length) return;
		e.preventDefault();
		if (!e.repeat) toggleActiveSelection();
	} else if (e.code === 'Digit0' || e.code === 'Numpad0' || e.key === '0') {
		const toggleBtn = $('btnTogglePreview');
		if (!toggleBtn) return;
		e.preventDefault();
		toggleBtn.click();
	} else if (e.key === 'Insert') {
		if (!getFiles().length) return;
		e.preventDefault();
		toggleInsertSelection(e.repeat);
	} else if (e.key === 'Delete' || e.key === 'Backspace') {
		const selCount = getSelectedCount();
		if (selCount > 0) {
			e.preventDefault();
			const ok = await askConfirm(t('confirmDeleteSelected', { count: selCount }));
			if (ok) removeSelectedFiles();
			return;
		}
		const active = getActiveItem();
		if (!active) return;
		e.preventDefault();
		removeFileById(active.id);
	} else if (e.key === 'Enter') {
		if (tag === 'BUTTON' || tag === 'A') return;
		if (!btnConvert || btnConvert.disabled) return;
		e.preventDefault();
		btnConvert.click();
	} else if (e.code === 'NumpadAdd' || e.code === 'Equal' || e.key === '+') {
		e.preventDefault();
		setSplitViewMode('lut');
	} else if (e.code === 'NumpadSubtract' || e.code === 'Minus' || e.key === '-') {
		e.preventDefault();
		setSplitViewMode('orig');
	} else if (e.code === 'NumpadDivide' || e.code === 'Slash' || e.code === 'Backslash' || e.key === '/' || e.key === '\\') {
		e.preventDefault();
		setSplitViewMode('split');
	}
});

updateFormatDropdown();
resetStatus();
renderList();

const hidePreloader = () => {
	const el = $('appPreloader');
	if (!el || el.classList.contains('is-hiding')) return;
	el.classList.add('is-hiding');
	setTimeout(() => el.remove(), 480);
};
const minSplashMs = 900;
const elapsedMs = performance.now();
const waitMs = Math.max(0, minSplashMs - elapsedMs);
setTimeout(() => {
	requestAnimationFrame(() => requestAnimationFrame(hidePreloader));
}, waitMs);
