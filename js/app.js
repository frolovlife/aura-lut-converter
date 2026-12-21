import { t, applyDOM } from '@core/i18n.js';
import { APP_VERSION } from '@core/app-constants.js';
import { prepareFloatRgbForTarget } from '@core/math.js';
import {
	getSavedValue,
	saveSettingValue,
	refreshSettingsLabels,
	appendExportLog
} from '@core/local-settings.js';
import { decodeFile, importFiles } from '@core/file-importer.js';
import {
	downloadBlob,
	getTargetDstForFormat,
	isNoOpConversion,
	hasAnyValidTask,
	runBatchExport
} from '@core/file-exporter.js';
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
	getPreviewStateSnapshot,
	syncPhotosDb,
	restoreSavedUserPhotos
} from '@core/preview-engine.js';
import { encodePng16Bit } from '@codecs/png.js';
import { hydrateIcons } from '@ui/gfx-glyphs.js';
import { initAllSelects } from '@ui/custom-dropdown.js';
import {
	initCustomMultiselect,
	getSelectedFormats,
	formatLabel,
	getSavedTargetSize,
	updateFormatDropdown,
	closeFormatMenu,
	applySelectedFormats,
	syncTargetCubeSizeLock
} from '@ui/custom-multiselect.js';
import { initDocs, openDocs } from '@ui/modal-md.js';
import { askConfirm } from '@ui/modal-dialog.js';
import { renderHotkeysTooltip } from '@ui/mainmenu-hotkeys.js';
import { initMainMenuSettings } from '@ui/mainmenu-settings.js';
import { initMainMenuLang, syncLangIndicator } from '@ui/mainmenu-lang.js';
import { initTooltips } from '@ui/helper-tooltips.js';
import { initGlobalShortcuts } from '@ui/global-shortcuts.js';
import {
	initChartPicker,
	syncDisabledChartsFromSettings
} from '@ui/gallery-picker.js';
import {
	initQueue,
	getFiles,
	getActiveItem,
	clearQueue,
	upsertDecodedFile,
	removeInvalidFiles,
	renderQueue
} from '@ui/import-queue.js';

const $ = id => document.getElementById(id);

const fileInput = $('fileInput'), listWrap = $('fileListContainer');
const fileListEl = $('fileList'), emptyListHint = $('emptyListHint'), countLabel = $('fileCountLabel'), selectedBadge = $('selectedCountBadge'), btnRemoveInvalid = $('btnRemoveInvalid'), btnAddMore = $('btnAddMore'), btnClear = $('btnClear');
const btnConvert = $('btnConvert'), btnGenerate = $('btnGenerate');
const statusBox = $('statusBox'), statusText = $('statusText');
const statusProgressWrap = $('statusProgressWrap'), statusProgressBar = $('statusProgressBar');
const sizeFilter = $('inputSizeFilter'), targetSize = $('targetCubeSize');
const btnPhoto = $('btnUploadPhoto'), btnRemovePhoto = $('btnRemovePhoto'), btnRemoveAllPhotos = $('btnRemoveAllPhotos');
const chartSel = $('testChartSelect'), photoInput = $('photoInput');

let lastStatus = null;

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

const formatColumnTooltips = () => {
	document.querySelectorAll('.tooltip-box.tooltip-cols').forEach(box => {
		if (!box.innerHTML.includes('<br')) return;
		const parts = box.innerHTML.split(/<br\s*\/?>\s*<br\s*\/?>/i).map(s => s.trim()).filter(Boolean);
		if (parts.length > 1) {
			box.innerHTML = parts.map(p => `<p>${p}</p>`).join('');
		}
	});
};

initMainMenuLang({ onSelect: closeHeaderPopovers });
applyDOM();
formatColumnTooltips();
hydrateIcons();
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

	applySelectedFormats(getSavedValue('outFmt', null));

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

initAllSelects();
initCustomMultiselect({ onChange: renderList });
initTooltips();
initChartPicker(chartSel);
initPreview();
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

const getPreviewItem = item => {
	if (!item || !item.floatRGB) return item;
	return { ...item, floatRGB: prepareFloatRgbForTarget(item.floatRGB, false) };
};

initMainMenuSettings({
	onSavePrefChange: (key, enabled) => {
		if (key === 'savedPhotos') {
			syncPhotosDb();
			if (enabled) saveCurrentChartOrPhoto();
			return;
		}
		if (!enabled) return;
		if (key === 'genSize' && $('genSize')) saveSettingValue('genSize', $('genSize').value);
		else if (key === 'inFilter' && sizeFilter) saveSettingValue('inFilter', sizeFilter.value);
		else if (key === 'outFmt') saveSettingValue('outFmt', getSelectedFormats());
		else if (key === 'outSize' && targetSize) {
			const curOutSize = getSavedTargetSize();
			saveSettingValue('outSize', curOutSize !== null ? curOutSize : targetSize.value);
		} else if (key === 'previewState') saveSettingValue('previewState', getPreviewStateSnapshot());
		else if (key === 'activeCharts') syncDisabledChartsFromSettings(true);
		else if (key === 'testChart') saveCurrentChartOrPhoto();
	},
	onSoftKneeChange: () => {
		setLut(getPreviewItem(getActiveItem()));
	},
	onSkipCspPreLutChange: async () => {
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
	}
});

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
	} finally {
		btnGenerate.disabled = false; btnGenerate.textContent = t('btnGenerate');
	}
});

const handleImportedFiles = files => importFiles(files, {
	onStatus: showStatus,
	onBatchDone: () => { lastStatus = null; }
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
	if (e.dataTransfer.files.length) handleImportedFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', e => { if (e.target.files.length) handleImportedFiles(e.target.files); fileInput.value = ''; });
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

const isMatchFilter = f => sizeFilter.value === 'auto' || f.isLutFile || String(f.autoLutSize) === sizeFilter.value;
const getValid = () => {
	const exts = getSelectedFormats(), ch = targetSize.value;
	return getFiles().filter(f => !f.errorKey && !f.errorRaw && isMatchFilter(f) && hasAnyValidTask(f, exts, ch));
};

function renderList() {
	syncTargetCubeSizeLock();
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

btnConvert.addEventListener('click', async () => {
	const valid = getValid();
	if (!valid.length) return;
	btnConvert.disabled = true;
	try {
		await runBatchExport({
			valid,
			totalFilesCount: getFiles().length,
			exts: getSelectedFormats(),
			ch: targetSize.value,
			onStatus: showStatus
		});
	} finally {
		btnConvert.disabled = false;
	}
});

initGlobalShortcuts({ chartSel, btnRemovePhoto, btnConvert });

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
