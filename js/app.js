import { t, applyDOM, setLang, getLang } from './core/i18n.js';
import { initAllSelects, syncAllSelects } from './core/select.js';
import { initDocs, isDocsOpen } from './core/docs.js';
import { analyzeHald } from './core/diag.js';
import { createZipBlob } from './core/zip.js';
import { encodePng16Bit, encodeObsGradedPng, decodePng } from './codecs/png.js';
import { decodeTiff } from './codecs/tiff.js';
import { detectAndUnpackObs } from './codecs/obs.js';
import { parseCube, parse3dl } from './codecs/parser.js';
import { parseVlt } from './codecs/parser-vlt.js';
import { buildCubeTetrahedral, build3dlTetrahedral } from './codecs/export.js';
import { formatVltBaseName, resolveUniqueVltName, buildVltTetrahedral } from './codecs/export-vlt.js';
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
	setSplitViewMode
} from './preview/preview.js';
import { ICONS, hydrateIcons } from './ui/glyphs.js';
import { hydrateFlags } from './ui/flags.js';

const ALLOWED = new Array(16, 25, 36, 64, 144, 256);
const TEXT_LUT_EXTS = ['cube', '3dl', 'vlt', '1dlut', '1dl', 'ilut', 'lut'];
const $ = id => document.getElementById(id);

const fileInput = $('fileInput'), listWrap = $('fileListContainer');
const fileListEl = $('fileList'), emptyListHint = $('emptyListHint'), countLabel = $('fileCountLabel'), selectedBadge = $('selectedCountBadge'), btnAddMore = $('btnAddMore'), btnClear = $('btnClear');
const btnConvert = $('btnConvert'), btnGenerate = $('btnGenerate');
const statusBox = $('statusBox'), statusText = $('statusText');
const statusProgressWrap = $('statusProgressWrap'), statusProgressBar = $('statusProgressBar');
const outFmtWrap = $('outputFormatWrap'), outFmtBtn = $('outputFormatBtn');
const outFmtLabel = $('outputFormatLabel'), outFmtMenu = $('outputFormatMenu');
const outFmtChecks = Array.from(outFmtMenu.querySelectorAll('input[type="checkbox"]'));
const sizeFilter = $('inputSizeFilter'), targetSize = $('targetCubeSize');
const btnPhoto = $('btnUploadPhoto'), btnRemovePhoto = $('btnRemovePhoto'), btnRemoveAllPhotos = $('btnRemoveAllPhotos');
const chartSel = $('testChartSelect'), photoInput = $('photoInput');

let parsedFiles = [], activeName = null, selectedNames = new Set(), lastStatus = null, savedTargetSize = null;

const getSelectedFormats = () => outFmtChecks.filter(cb => cb.checked).map(cb => cb.value);
const formatLabel = f => f === 'obs' ? 'OBS CLUT' : '.' + f.toUpperCase();

const updateFormatDropdown = () => {
	const selected = getSelectedFormats();
	outFmtLabel.textContent = selected.length >= 4
		? t('fmtMultiple')
		: selected.map(formatLabel).join(' + ');
	outFmtChecks.forEach(cb => {
		cb.closest('.multi-select-option').classList.toggle('is-locked', selected.length === 1 && cb.checked);
	});
};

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
const headerLang = document.querySelector('.header-lang');
const langMenu = headerLang ? headerLang.querySelector('.header-lang-menu') : null;
const langCodeEl = $('currentLangCode');
const headerCs = document.querySelector('.header-cs');
const csMenu = headerCs ? headerCs.querySelector('.header-cs-menu') : null;
const csCodeEl = $('currentCsCode');

const closeHeaderPopovers = () => {
	if (headerKeys) headerKeys.classList.remove('is-open');
	if (headerLang) headerLang.classList.remove('is-open');
	if (headerCs) headerCs.classList.remove('is-open');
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
bindHeaderPopover(headerLang, langMenu);
bindHeaderPopover(headerCs, csMenu);
if (keysTooltip) keysTooltip.addEventListener('click', e => e.stopPropagation());
if (langMenu) langMenu.addEventListener('click', e => e.stopPropagation());
if (csMenu) csMenu.addEventListener('click', e => e.stopPropagation());

document.querySelectorAll('.header-nav > *').forEach(navItem => {
	if (navItem === headerKeys || navItem === headerLang || navItem === headerCs) return;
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
	checkDistance(headerLang, langMenu);
	checkDistance(headerCs, csMenu);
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

const syncColorSpaceUI = () => {
	const curCs = getColorSpace();
	const p3Ok = isP3Supported();
	if (csCodeEl) csCodeEl.textContent = curCs === 'display-p3' ? 'P3' : 'sRGB';
	document.querySelectorAll('[data-cs-btn]').forEach(btn => {
		const val = btn.dataset.csBtn;
		btn.classList.toggle('active', val === curCs);
		if (val === 'display-p3') btn.disabled = !p3Ok;
	});
};

applyDOM();
hydrateIcons();
hydrateFlags();

const isMac = /Mac|iPhone|iPad|iPod/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent);
if (isMac) {
	document.querySelectorAll('kbd[data-mac-kbd]').forEach(kbd => {
		kbd.innerHTML = kbd.dataset.macKbd.replace(/\{(\w+)\}/g, (_, key) => ICONS[key] || '');
	});
}

initAllSelects();
syncLangIndicator();
layoutLangMenu();
initPreview();
syncColorSpaceUI();
initDocs();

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

document.querySelectorAll('[data-cs-btn]').forEach(btn => {
	btn.addEventListener('click', () => {
		if (btn.disabled) return;
		setColorSpace(btn.dataset.csBtn);
		syncColorSpaceUI();
		closeHeaderPopovers();
		btn.blur();
	});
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
	if (!parsedFiles.length) return;
	if (lastStatus && (lastStatus.key === 'statusDoneSingle' || lastStatus.key === 'statusDoneBatch' || lastStatus.key === 'statusDoneBatchSkipped' || lastStatus.key === 'statusError')) return;
	if (getValid().length > 0) {
		showStatus(t('statusReady'), 'success', 'statusReady', null, 100);
	} else {
		showStatus(t('statusReadyEmpty'), 'info', 'statusReadyEmpty', null, 100);
	}
};

window.addEventListener('lang-change', () => {
	syncLangIndicator();
	updateFormatDropdown();
	syncPhotoOptions();
	renderList();
	if (lastStatus) showStatus(t(lastStatus.key, lastStatus.vars), lastStatus.type, lastStatus.key, lastStatus.vars, lastStatus.progress);
	const cur = parsedFiles.find(x => x.name === activeName);
	setLut(cur || null);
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
	if (chartSel.value.startsWith('photo_')) showUserPhoto(chartSel.value);
	else loadTestChart(chartSel.value);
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
	try {
		const val = $('genSize').value;
		const r = val === 'obs_64'
			? await encodePng16Bit(64, 'obs')
			: await encodePng16Bit(parseInt(val, 10));
		downloadBlob(r.blob, r.filename);
	}
	catch (e) {
		const msg = e.key ? t(e.key, e.vars) : e.message;
		alert(t('statusError', { msg: msg }));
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

btnClear.addEventListener('click', () => {
	parsedFiles = []; activeName = null; selectedNames.clear();
	setLut(null); renderList(); resetStatus();
});

if (selectedBadge) {
	selectedBadge.addEventListener('click', () => {
		selectedNames.clear();
		renderList();
	});
}

sizeFilter.addEventListener('change', renderList);
targetSize.addEventListener('change', renderList);

async function decodeFile(file) {
	const ext = file.name.split('.').pop().toLowerCase();
	const baseName = file.name.replace(/\.[^/.]+$/, "");
	if (TEXT_LUT_EXTS.includes(ext)) {
		const text = await file.text();
		const parsed = ext === '3dl'
			? parse3dl(text)
			: ext === 'vlt'
				? parseVlt(text)
				: parseCube(text);
		const warnings = analyzeHald(parsed.floatRGB, parsed.autoLutSize);
		return {
			name: file.name, baseName: baseName, srcExt: ext, isLutFile: true,
			width: null, height: null,
			autoLutSize: parsed.autoLutSize, bitDepthInfo: parsed.bitDepthInfo, floatRGB: parsed.floatRGB,
			warnings: warnings
		};
	}
	const buf = await file.arrayBuffer();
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

const resolveUniqueDisplayName = (rawName, excludeIdx) => {
	const isTaken = candidate => parsedFiles.some((x, i) => i !== excludeIdx && x.name === candidate);
	if (!isTaken(rawName)) return rawName;
	const dot = rawName.lastIndexOf('.');
	const stem = dot > 0 ? rawName.slice(0, dot) : rawName;
	const ext = dot > 0 ? rawName.slice(dot) : '';
	let n = 2;
	while (isTaken(`${stem} (${n})${ext}`)) n++;
	return `${stem} (${n})${ext}`;
};

const getTargetDstForFormat = (item, fmt, ch) => {
	if (fmt === 'vlt') return 17;
	if (fmt === 'obs') return 64;
	return ch === 'auto' ? item.autoLutSize : parseInt(ch, 10);
};

const isNoOpConversion = (item, fmt, ch) => {
	const dst = getTargetDstForFormat(item, fmt, ch);
	if (fmt === 'vlt') return item.srcExt === 'vlt' && item.autoLutSize === 17;
	if (fmt === 'obs') return Boolean(item.isObsClut) && item.autoLutSize === 64;
	return item.srcExt === fmt && dst === item.autoLutSize;
};

const hasAnyValidTask = (item, exts, ch) => exts.some(f => !isNoOpConversion(item, f, ch));
const isMatchFilter = f => sizeFilter.value === 'auto' || f.isLutFile || String(f.autoLutSize) === sizeFilter.value;
const getValid = () => {
	const exts = getSelectedFormats(), ch = targetSize.value;
	return parsedFiles.filter(f => !f.errorKey && !f.errorRaw && isMatchFilter(f) && hasAnyValidTask(f, exts, ch));
};

async function handleFiles(files) {
	const arr = Array.from(files);
	showStatus(t('statusDecoding', { count: arr.length }), 'info', 'statusDecoding', { count: arr.length }, 0);
	for (let i = 0; arr.length > i; i++) {
		const f = arr.at(i);
		const sig = `${f.name}_${f.size}_${f.lastModified}`;
		const existingIdx = parsedFiles.findIndex(x => x.sig === sig);
		const displayName = resolveUniqueDisplayName(f.name, existingIdx);
		try {
			const dec = await decodeFile(f);
			dec.sig = sig;
			dec.name = displayName;
			dec.baseName = displayName.replace(/\.[^/.]+$/, "");
			if (existingIdx >= 0) parsedFiles[existingIdx] = dec;
			else parsedFiles.push(dec);
		} catch (err) {
			const errItem = {
				sig: sig,
				name: displayName,
				errorKey: err.key || null,
				errorVars: err.vars || null,
				errorRaw: err.message || ''
			};
			if (existingIdx >= 0) parsedFiles[existingIdx] = errItem;
			else parsedFiles.push(errItem);
		}
		const pct = Math.round(((i + 1) / arr.length) * 100);
		showStatus(t('statusDecoding', { count: arr.length }), 'info', 'statusDecoding', { count: arr.length }, pct);
		if (arr.length > 1) await new Promise(r => setTimeout(r, 10));
	}
	const firstValid = parsedFiles.find(x => !x.errorKey && !x.errorRaw);
	const current = parsedFiles.find(x => x.name === activeName);
	const target = firstValid || current || parsedFiles.at(0) || null;
	if (target) { activeName = target.name; setLut(target); }
	lastStatus = null;
	renderList();
}

const removeFileAt = idx => {
	if (0 > idx || idx >= parsedFiles.length) return;
	const targetName = parsedFiles.at(idx).name;
	const wasActive = (targetName === activeName);
	selectedNames.delete(targetName);
	parsedFiles.splice(idx, 1);
	if (wasActive) {
		const next = parsedFiles.at(idx) || parsedFiles.at(idx - 1) || null;
		activeName = next ? next.name : null;
		setLut(next);
	}
	renderList();
	if (!parsedFiles.length) {
		resetStatus();
	} else {
		scrollActiveIntoView(true);
	}
};

const removeSelectedFiles = () => {
	if (!selectedNames.size) return;
	const firstRemovedIdx = parsedFiles.findIndex(x => selectedNames.has(x.name));
	const wasActiveRemoved = activeName && selectedNames.has(activeName);
	parsedFiles = parsedFiles.filter(x => !selectedNames.has(x.name));
	selectedNames.clear();

	if (!parsedFiles.length) {
		activeName = null;
		setLut(null);
		renderList();
		resetStatus();
		return;
	}

	if (wasActiveRemoved) {
		const nextIdx = Math.min(Math.max(0, firstRemovedIdx), parsedFiles.length - 1);
		const next = parsedFiles[nextIdx];
		activeName = next.name;
		setLut(next);
	}
	renderList();
	scrollActiveIntoView(true);
};

const confirmModal = $('confirmModal');
const confirmModalText = $('confirmModalText');
const confirmBtnYes = $('confirmBtnYes');
const confirmBtnNo = $('confirmBtnNo');
let confirmResolve = null;
let confirmChoice = true;

const isConfirmOpen = () => Boolean(confirmModal && !confirmModal.classList.contains('hidden'));

const setConfirmChoice = isYes => {
	confirmChoice = Boolean(isYes);
	if (confirmBtnYes) confirmBtnYes.classList.toggle('is-focused', confirmChoice);
	if (confirmBtnNo) confirmBtnNo.classList.toggle('is-focused', !confirmChoice);
	const targetBtn = confirmChoice ? confirmBtnYes : confirmBtnNo;
	if (targetBtn) targetBtn.focus();
};

const closeConfirm = result => {
	if (!confirmModal || confirmModal.classList.contains('hidden')) return;
	confirmModal.classList.add('hidden');
	if (confirmResolve) {
		const fn = confirmResolve;
		confirmResolve = null;
		fn(result);
	}
};

const askConfirm = msg => {
	if (!confirmModal || !confirmModalText) return Promise.resolve(false);
	confirmModalText.textContent = msg;
	confirmModal.classList.remove('hidden');
	setConfirmChoice(true);
	return new Promise(resolve => {
		confirmResolve = resolve;
	});
};

if (confirmModal) {
	confirmModal.querySelectorAll('[data-confirm-close]').forEach(el => {
		el.addEventListener('click', () => closeConfirm(false));
	});
	if (confirmBtnYes) {
		confirmBtnYes.addEventListener('click', () => closeConfirm(true));
		confirmBtnYes.addEventListener('mouseenter', () => setConfirmChoice(true));
	}
	if (confirmBtnNo) {
		confirmBtnNo.addEventListener('click', () => closeConfirm(false));
		confirmBtnNo.addEventListener('mouseenter', () => setConfirmChoice(false));
	}
}

const scrollActiveIntoView = (instant = false) => {
	const activeEl = fileListEl.querySelector('.file-item.active');
	if (!activeEl || !fileListEl) return;
	const itemTop = activeEl.offsetTop;
	const itemBottom = itemTop + activeEl.offsetHeight;
	const viewTop = fileListEl.scrollTop;
	const viewBottom = viewTop + fileListEl.clientHeight;
	const behavior = instant ? 'auto' : 'smooth';
	if (itemTop < viewTop) {
		fileListEl.scrollTo({ top: itemTop, behavior: behavior });
	} else if (itemBottom > viewBottom) {
		fileListEl.scrollTo({ top: itemBottom - fileListEl.clientHeight, behavior: behavior });
	}
};

function renderList() {
	const exts = getSelectedFormats();
	const isOnlyVlt = (exts.length === 1 && exts.at(0) === 'vlt');
	const isOnlyObs = (exts.length === 1 && exts.at(0) === 'obs');
	const isFixedSize = isOnlyVlt || isOnlyObs;
	const lbl = exts.map(formatLabel).join(' + ');

	if (isFixedSize) {
		if (!targetSize.disabled) {
			savedTargetSize = targetSize.value;
		}
		targetSize.value = isOnlyVlt ? '17' : '64';
		targetSize.disabled = true;
	} else {
		if (targetSize.disabled && savedTargetSize !== null) {
			targetSize.value = savedTargetSize;
			savedTargetSize = null;
		}
		targetSize.disabled = false;
	}
	syncAllSelects();

	if (!parsedFiles.length) {
		fileListEl.innerHTML = '';
		emptyListHint.classList.remove('hidden');
		countLabel.textContent = t('listReady', { valid: 0, total: 0 });
		if (selectedBadge) selectedBadge.classList.add('hidden');
		btnClear.disabled = true;
		btnConvert.disabled = true;
		btnConvert.textContent = t('btnConvertDefault');
		return;
	}
	emptyListHint.classList.add('hidden');
	btnClear.disabled = false;
	fileListEl.innerHTML = '';
	const fv = sizeFilter.value, ch = targetSize.value;
	let valid = 0, totalTasks = 0;

	parsedFiles.forEach((item, idx) => {
		const hasErr = Boolean(item.errorKey || item.errorRaw);
		const isMarked = selectedNames.has(item.name);
		const li = document.createElement('li');
		li.className = 'file-item selectable' + (isMarked ? ' marked' : '') + (item.name === activeName ? ' active' : '');
		li.addEventListener('click', e => {
			if (e.target.closest('.file-item-warn')) return;
			if (e.shiftKey && activeName) {
				e.preventDefault();
				const anchorIdx = parsedFiles.findIndex(x => x.name === activeName);
				if (anchorIdx >= 0) {
					const from = Math.min(anchorIdx, idx);
					const to = Math.max(anchorIdx, idx);
					for (let i = from; to >= i; i++) {
						selectedNames.add(parsedFiles[i].name);
					}
				} else {
					selectedNames.add(item.name);
				}
			} else if (e.ctrlKey || e.metaKey) {
				if (selectedNames.has(item.name)) selectedNames.delete(item.name);
				else selectedNames.add(item.name);
			}
			activeName = item.name;
			setLut(item);
			renderList();
		});

		const ext = item.name.split('.').pop().toLowerCase();
		const isLutIcon = item.isLutFile || TEXT_LUT_EXTS.includes(ext);
		const isImgIcon = !isLutIcon && (ext === 'png' || ext === 'tif' || ext === 'tiff');

		const lf = document.createElement('div');
		lf.className = 'file-item-left';

		const ic = document.createElement('span');
		ic.className = 'file-item-type';
		ic.innerHTML = isLutIcon
			? ICONS.fileLut
			: isImgIcon
				? ICONS.fileImg
				: ICONS.fileDoc;

		const ns = document.createElement('span'); ns.className = 'file-item-name'; ns.textContent = item.name; ns.title = item.name;
		lf.append(ic, ns);

		const rt = document.createElement('div'); rt.className = 'file-item-right';
		const mt = document.createElement('span'); mt.className = 'file-item-meta';

		if (hasErr) {
			const errText = item.errorKey ? t(item.errorKey, item.errorVars) : item.errorRaw;
			mt.textContent = t('itemError', { msg: errText }); mt.classList.add('err');

			const errIcon = document.createElement('span');
			errIcon.className = 'file-item-err';
			errIcon.innerHTML = ICONS.errCross;
			rt.appendChild(errIcon);
		} else if (!isMatchFilter(item)) {
			mt.textContent = t('itemSkipped', { src: item.autoLutSize, dst: fv }); mt.classList.add('err');
		} else if (!hasAnyValidTask(item, exts, ch)) {
			mt.textContent = t('itemSameFormat', { fmt: formatLabel(exts.at(0)), src: item.autoLutSize });
			mt.classList.add('err');

			const banIcon = document.createElement('span');
			banIcon.className = 'file-item-ban';
			banIcon.innerHTML = ICONS.caution;
			rt.appendChild(banIcon);
		} else {
			if (item.isLutFile) {
				const lutMeta = (item.bitDepthInfo || '').replace(/^\.(cube|3dl|vlt|1dlut|1dl|ilut|lut)/i, (_, ext) => ext.toUpperCase());
				mt.textContent = `${lutMeta} ${item.autoLutSize}³`;
			} else {
				const parts = (item.bitDepthInfo || '').split(/\s+/);
				const bits = parts.at(0) || '';
				const ext = (parts.at(1) || '').toUpperCase();
				const tag = item.isObsClut ? ' (OBS)' : '';
				mt.textContent = `${ext}${tag} ${item.width}²px ${bits} ${item.autoLutSize}³`;
			}
			const hasWarn = Boolean(item.warnings && item.warnings.length);
			mt.classList.add(hasWarn ? 'warn' : 'ok');
			valid++;
			totalTasks += exts.filter(f => !isNoOpConversion(item, f, ch)).length;

			if (hasWarn) {
				const warnWrap = document.createElement('span');
				warnWrap.className = 'help-tip file-item-warn';
				warnWrap.tabIndex = 0;
				warnWrap.innerHTML = ICONS.warning;

				const tipBox = document.createElement('span');
				tipBox.className = 'tooltip-box tooltip-fixed';
				tipBox.innerHTML = item.warnings.map(k => t(k)).join('<br><br>');

				const positionTip = () => {
					const rect = warnWrap.getBoundingClientRect();
					tipBox.style.left = Math.max(12, rect.right - 310) + 'px';
					tipBox.style.top = (rect.top - tipBox.offsetHeight - 8) + 'px';
				};

				warnWrap.addEventListener('mouseenter', positionTip);
				warnWrap.addEventListener('focus', positionTip);

				warnWrap.appendChild(tipBox);
				rt.appendChild(warnWrap);
			}
		}

		const del = document.createElement('button'); del.type = 'button'; del.className = 'remove-btn'; del.textContent = '×';
		del.addEventListener('click', e => {
			e.stopPropagation();
			removeFileAt(idx);
		});

		rt.append(mt, del); li.append(lf, rt); fileListEl.appendChild(li);
	});

	countLabel.textContent = t('listReady', { valid: valid, total: parsedFiles.length });
	if (selectedBadge) {
		if (selectedNames.size > 0) {
			selectedBadge.innerHTML = `${t('listSelected', { count: selectedNames.size })} <span class="selected-badge-close" aria-hidden="true">×</span>`;
			selectedBadge.classList.remove('hidden');
		} else {
			selectedBadge.classList.add('hidden');
		}
	}
	btnConvert.disabled = valid === 0;
	btnConvert.textContent = (valid === 1 && totalTasks === 1) ? t('btnConvertSingle', { fmt: lbl }) : t('btnConvertBatch', { count: valid, fmt: lbl });
	syncReadyStatus();
}

const build = async (it, dst, f, customTitle) => {
	if (f === '3dl') return build3dlTetrahedral(it.floatRGB, it.autoLutSize, dst, it.baseName, it);
	if (f === 'vlt') return buildVltTetrahedral(it.floatRGB, it.autoLutSize, customTitle || it.baseName, it);
	if (f === 'obs') return await encodeObsGradedPng(it.floatRGB, it.autoLutSize);
	return buildCubeTetrahedral(it.floatRGB, it.autoLutSize, dst, it.baseName, it);
};

const getOutName = (it, dst, f, customTitle) => {
	if (f === 'vlt') return `${customTitle || formatVltBaseName(it.baseName)}.vlt`;
	if (f === 'obs') return `${it.baseName}_OBS.png`;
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

	try {
		if (tasks.length === 1) {
			const { it, f } = tasks.at(0);
			const dst = getTargetDstForFormat(it, f, ch);
			const vltTitle = f === 'vlt' ? formatVltBaseName(it.baseName) : null;
			const fmtName = formatLabel(f);
			showStatus(t('statusConvertingSingle', { name: it.name, fmt: fmtName, dst: dst }), 'info', 'statusConvertingSingle', { name: it.name, fmt: fmtName, dst: dst }, 35);
			await new Promise(r => setTimeout(r, 20));
			const out = getOutName(it, dst, f, vltTitle);
			const data = await build(it, dst, f, vltTitle);
			const blob = data instanceof Blob ? data : new Blob([data], { type: 'text/plain;charset=utf-8' });
			downloadBlob(blob, out);
			showStatus(t('statusDoneSingle', { out: out }), 'success', 'statusDoneSingle', { out: out }, 100);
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
				await new Promise(r => setTimeout(r, 15));

				const vltTitle = f === 'vlt' ? resolveUniqueVltName(it.baseName, usedVltNames) : null;
				const folder = useFolders ? `${f.toUpperCase()}/` : '';
				const data = await build(it, dst, f, vltTitle);
				const content = data instanceof Blob ? new Uint8Array(await data.arrayBuffer()) : data;
				const rawPath = folder + getOutName(it, dst, f, vltTitle);
				entries.push({ name: resolveUniqueZipPath(rawPath, usedZipPaths), content: content });
			}
			showStatus(t('statusPackingZip'), 'info', 'statusPackingZip', null, 98);
			await new Promise(r => setTimeout(r, 20));
			const tag = activeExts.map(f => f.toUpperCase()).join('_');
			const zipBlob = await createZipBlob(entries);
			downloadBlob(zipBlob, `LUTs_${tag}_${valid.length}files.zip`);
			const skippedCount = parsedFiles.length - valid.length;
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
		showStatus(t('statusError', { msg: msg }), 'error', 'statusError', { msg: msg }, null);
	} finally {
		btnConvert.disabled = false;
	}
});

document.addEventListener('keydown', async e => {
	if (isConfirmOpen()) {
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			setConfirmChoice(true);
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			setConfirmChoice(false);
		} else if (e.key === 'Tab') {
			e.preventDefault();
			setConfirmChoice(!confirmChoice);
		} else if (e.key === 'Enter') {
			e.preventDefault();
			closeConfirm(confirmChoice);
		} else if (e.key === 'Escape') {
			e.preventDefault();
			closeConfirm(false);
		}
		return;
	}
	if (isDocsOpen()) return;
	if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
	const tag = document.activeElement && document.activeElement.tagName;
	if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
	if (document.querySelector('.custom-select.open, .multi-select.open')) return;

	if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'PageUp' || e.key === 'PageDown' || e.key === 'Home' || e.key === 'End') {
		if (!parsedFiles.length) return;
		e.preventDefault();

		const len = parsedFiles.length;
		const curIdx = parsedFiles.findIndex(x => x.name === activeName);
		const firstItem = fileListEl.querySelector('.file-item');
		const rowStep = firstItem ? Math.max(1, Math.floor(fileListEl.clientHeight / (firstItem.offsetHeight + 6))) : 8;
		let nextIdx = 0;

		if (e.key === 'Home') {
			nextIdx = 0;
		} else if (e.key === 'End') {
			nextIdx = len - 1;
		} else if (e.key === 'PageDown') {
			nextIdx = curIdx < 0 ? 0 : Math.min(len - 1, curIdx + rowStep);
		} else if (e.key === 'PageUp') {
			nextIdx = curIdx < 0 ? 0 : Math.max(0, curIdx - rowStep);
		} else if (curIdx >= 0) {
			nextIdx = e.key === 'ArrowDown'
				? (curIdx + 1) % len
				: (curIdx - 1 + len) % len;
		}

		const nextItem = parsedFiles[nextIdx];
		activeName = nextItem.name;
		setLut(nextItem);
		renderList();
		scrollActiveIntoView(e.repeat || e.key === 'PageUp' || e.key === 'PageDown' || e.key === 'Home' || e.key === 'End');
	} else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
		const total = chartSel.options.length;
		if (!total) return;
		e.preventDefault();

		const cur = chartSel.selectedIndex >= 0 ? chartSel.selectedIndex : 0;
		const next = e.key === 'ArrowRight'
			? (cur + 1) % total
			: (cur - 1 + total) % total;

		chartSel.selectedIndex = next;
		if (isPreviewDisabled()) {
			btnRemovePhoto.classList.toggle('hidden', !chartSel.value.startsWith('photo_'));
			syncAllSelects();
			return;
		}
		chartSel.dispatchEvent(new Event('change', { bubbles: true }));
	} else if (e.code === 'Space') {
		if (tag === 'BUTTON' || tag === 'A') return;
		const toggleBtn = $('btnTogglePreview');
		if (!toggleBtn) return;
		e.preventDefault();
		toggleBtn.click();
	} else if (e.key === 'Insert') {
		if (!parsedFiles.length || !activeName) return;
		e.preventDefault();
		if (selectedNames.has(activeName)) selectedNames.delete(activeName);
		else selectedNames.add(activeName);

		const curIdx = parsedFiles.findIndex(x => x.name === activeName);
		if (curIdx >= 0 && curIdx + 1 < parsedFiles.length) {
			const nextItem = parsedFiles[curIdx + 1];
			activeName = nextItem.name;
			setLut(nextItem);
		}
		renderList();
		scrollActiveIntoView(e.repeat);
	} else if (e.key === 'Delete' || e.key === 'Backspace') {
		if (selectedNames.size > 0) {
			e.preventDefault();
			const ok = await askConfirm(t('confirmDeleteSelected', { count: selectedNames.size }));
			if (ok) removeSelectedFiles();
			return;
		}
		if (!activeName) return;
		const idx = parsedFiles.findIndex(x => x.name === activeName);
		if (0 > idx) return;
		e.preventDefault();
		removeFileAt(idx);
	} else if (e.key === 'Enter') {
		if (tag === 'BUTTON' || tag === 'A') return;
		if (!btnConvert || btnConvert.disabled) return;
		e.preventDefault();
		btnConvert.click();
	} else if (e.code === 'NumpadAdd' || e.key === '+') {
		e.preventDefault();
		setSplitViewMode('lut');
	} else if (e.code === 'NumpadSubtract' || e.key === '-') {
		e.preventDefault();
		setSplitViewMode('orig');
	} else if (e.code === 'NumpadDivide' || e.key === '/') {
		e.preventDefault();
		setSplitViewMode('split');
	}
});

updateFormatDropdown();
resetStatus();
renderList();
