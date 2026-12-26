import { t } from '@core/i18n.js';
import { getSavedValue, saveSettingValue, isSettingEnabled, bindRangeSlider } from '@core/local-settings.js';
import { saveAllPhotosToDb, loadAllPhotosFromDb, clearPhotosDb } from '@core/photo-db.js';
import { getSnapshotOptions } from '@ui/mainmenu-settings.js';
import { renderChart } from '@core/chart-renderer.js';
import { encodePng8BitRgb } from '@codecs/png.js';

const MAX_PHOTOS = 15;
let canvas, ctx, splitLine, stage, noneOverlay = null, lutErrorBadge = null, lutErrorText = null, toggleBtn = null, snapshotBtn = null, intensityRow = null, intensityLabel = null, intensitySlider = null, intensityValueEl = null, toastEl = null, toastTimer = null, lastToast = null;
let srcData = null, srcCanvas = null, gradedCanvas = null, currentLut = null, splitPct = 50, savedSplitPct = 50, splitHidden = false, dragging = false, isNoneMode = false, lutIntensity = 1;
let userPhotos = [], nextPhotoId = 1;
let colorSpace = 'srgb';

function checkP3Support() {
	try {
		const hasScreenGamut = window.matchMedia && window.matchMedia('(color-gamut: p3)').matches;
		if (!hasScreenGamut) return false;
		const test = document.createElement('canvas');
		const c = test.getContext('2d', { colorSpace: 'display-p3' });
		if (!c || typeof c.getContextAttributes !== 'function') return false;
		return c.getContextAttributes().colorSpace === 'display-p3';
	} catch (e) {
		return false;
	}
}

const p3Supported = checkP3Support();

function recreateContext() {
	if (!canvas) return;
	const opts = { willReadFrequently: true };
	if (colorSpace === 'display-p3' && p3Supported) {
		opts.colorSpace = 'display-p3';
	}
	ctx = canvas.getContext('2d', opts);
}

function showToast(key, vars) {
	if (!stage) return;
	lastToast = { key: key, vars: vars };
	if (!toastEl) {
		toastEl = document.createElement('div');
		toastEl.className = 'preview-toast';
		toastEl.addEventListener('pointerdown', e => e.stopPropagation());
		toastEl.addEventListener('click', () => {
			toastEl.classList.remove('visible');
			lastToast = null;
			clearTimeout(toastTimer);
		});
		stage.appendChild(toastEl);
	}
	toastEl.innerHTML = t(key, vars);
	toastEl.classList.add('visible');
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => {
		if (toastEl) toastEl.classList.remove('visible');
		lastToast = null;
	}, 7000);
}

function syncPreviewLabels() {
	if (!stage) return;
	const labels = stage.querySelector('.preview-labels');
	if (labels) labels.style.display = isNoneMode ? 'none' : '';

	const lblBefore = document.getElementById('lblBeforeSpan');
	const lblAfter = document.getElementById('lblAfterSpan');
	const lblWithLut = document.getElementById('lblWithLutSpan');
	const lblWithoutLut = document.getElementById('lblWithoutLutSpan');
	if (!lblBefore || !lblAfter || !lblWithLut || !lblWithoutLut) return;

	const isLutOnly = splitHidden && splitPct === 0;
	const isOrigOnly = splitHidden && splitPct === 100;
	const isSplit = !splitHidden;

	lblBefore.classList.toggle('hidden', !isSplit);
	lblAfter.classList.toggle('hidden', !isSplit);
	lblWithLut.classList.toggle('hidden', !isLutOnly);
	lblWithoutLut.classList.toggle('hidden', !isOrigOnly);

	const activeMode = isNoneMode ? null : isLutOnly ? 'lut' : isOrigOnly ? 'orig' : 'split';
	const modeBtns = Array.from(document.querySelectorAll('[data-view-mode]'));
	let activeIdx = -1;
	modeBtns.forEach((btn, idx) => {
		const isAct = btn.dataset.viewMode === activeMode;
		btn.classList.toggle('active', isAct);
		if (isAct) activeIdx = idx;
	});
	const pillEl = document.querySelector('.view-mode-pill');
	if (pillEl) {
		const slotIdx = isNoneMode ? 0 : (activeIdx >= 0 ? activeIdx + 1 : -1);
		if (slotIdx >= 0) {
			pillEl.classList.remove('is-hidden');
			pillEl.style.transform = `translateX(${slotIdx * 100}%)`;
		} else {
			pillEl.classList.add('is-hidden');
		}
	}

	const hasValidLut = Boolean(currentLut && !currentLut.errorKey && !currentLut.errorRaw && currentLut.floatRGB);
	const sliderDisabled = isNoneMode || isOrigOnly;
	if (intensitySlider) intensitySlider.disabled = sliderDisabled;
	if (intensityRow) intensityRow.classList.toggle('is-disabled', sliderDisabled);
	if (snapshotBtn) snapshotBtn.disabled = sliderDisabled || !hasValidLut;
}

function syncLutErrorBadge() {
	if (!lutErrorBadge) return;
	const hasLutError = Boolean(!isNoneMode && currentLut && (currentLut.errorKey || currentLut.errorRaw));
	if (hasLutError && lutErrorText) {
		lutErrorText.textContent = t('previewLutError');
	}
	lutErrorBadge.classList.toggle('hidden', !hasLutError);
}

export function getPreviewStateSnapshot() {
	const mode = (splitHidden && splitPct === 0) ? 'lut' : (splitHidden && splitPct === 100) ? 'orig' : 'split';
	return {
		enabled: !isNoneMode,
		mode: mode
	};
}

function persistPreviewState() {
	saveSettingValue('previewState', getPreviewStateSnapshot());
}

function setNoneMode(active, skipSave = false) {
	isNoneMode = Boolean(active);
	if (toggleBtn) toggleBtn.classList.toggle('is-off', isNoneMode);
	if (noneOverlay) noneOverlay.hidden = !isNoneMode;
	if (canvas) canvas.style.visibility = isNoneMode ? 'hidden' : '';
	if (splitLine) splitLine.style.display = (isNoneMode || splitHidden) ? 'none' : '';
	if (stage) {
		stage.style.cursor = isNoneMode ? 'default' : '';
	}
	syncPreviewLabels();
	syncLutErrorBadge();
	if (!skipSave) persistPreviewState();
}

function renderPhotoCanvas(img, w, h) {
	const off = document.createElement('canvas');
	off.width = w;
	off.height = h;
	const opts = { willReadFrequently: true };
	if (colorSpace === 'display-p3' && p3Supported) opts.colorSpace = 'display-p3';
	off.getContext('2d', opts).drawImage(img, 0, 0, w, h);
	return off;
}

function makeLayerCanvas(imgData, csOpts) {
	const off = document.createElement('canvas');
	off.width = imgData.width;
	off.height = imgData.height;
	off.getContext('2d', csOpts).putImageData(imgData, 0, 0);
	return off;
}

let cachedCanvasOffsetLeft = 0;
let cachedCanvasWidth = 0;
let lastDrawnSx = null;

function syncStageBounds() {
	if (!canvas || !stage) return;
	const cr = canvas.getBoundingClientRect();
	const sr = stage.getBoundingClientRect();
	cachedCanvasOffsetLeft = cr.left - sr.left;
	cachedCanvasWidth = cr.width;
}

function updateSplitLinePosition() {
	if (!splitLine) return;
	if (!cachedCanvasWidth) syncStageBounds();
	if (cachedCanvasWidth > 0) {
		const px = cachedCanvasOffsetLeft + (splitPct / 100) * cachedCanvasWidth;
		splitLine.style.left = '0px';
		splitLine.style.transform = `translate3d(${px}px, 0, 0)`;
	} else {
		splitLine.style.left = splitPct + '%';
		splitLine.style.transform = 'translateX(-50%)';
	}
}

function drawRegion(fromX, toX) {
	if (!srcCanvas) return;
	const w = canvas.width, h = canvas.height;
	const x0 = Math.max(0, Math.min(w, Math.floor(fromX)));
	const x1 = Math.max(0, Math.min(w, Math.ceil(toX)));
	const rw = x1 - x0;
	if (0 >= rw) return;

	const sx = Math.round((splitPct / 100) * w);
	lastDrawnSx = sx;

	// Левая часть полосы (до шторки — оригинал)
	const leftEnd = Math.min(x1, sx);
	if (leftEnd > x0) {
		ctx.globalAlpha = 1;
		ctx.drawImage(srcCanvas, x0, 0, leftEnd - x0, h, x0, 0, leftEnd - x0, h);
	}

	// Правая часть полосы (после шторки — с LUT)
	const rightStart = Math.max(x0, sx);
	if (x1 > rightStart) {
		const rwRight = x1 - rightStart;
		ctx.globalAlpha = 1;
		ctx.drawImage(srcCanvas, rightStart, 0, rwRight, h, rightStart, 0, rwRight, h);
		if (gradedCanvas && gradedCanvas !== srcCanvas && lutIntensity > 0) {
			ctx.globalAlpha = lutIntensity;
			ctx.drawImage(gradedCanvas, rightStart, 0, rwRight, h, rightStart, 0, rwRight, h);
			ctx.globalAlpha = 1;
		}
	}
}

function draw() {
	if (!srcCanvas) return;
	drawRegion(0, canvas.width);
	updateSplitLinePosition();
}

function applyLutToImageData(srcImgData, lutItem, csOpts) {
	const src = srcImgData.data;
	const dst = csOpts
		? ctx.createImageData(srcImgData.width, srcImgData.height, csOpts)
		: ctx.createImageData(srcImgData.width, srcImgData.height);
	const out = dst.data;
	const lut = lutItem.floatRGB, sz = lutItem.autoLutSize, max = sz - 1, sG = sz, sB = sz * sz;

	for (let i = 0; src.length > i; i += 4) {
		const fr = (src[i] / 255) * max, fg = (src[i + 1] / 255) * max, fb = (src[i + 2] / 255) * max;
		const r0 = fr | 0, r1 = max > r0 ? r0 + 1 : max, dr = fr - r0;
		const g0 = fg | 0, g1 = max > g0 ? g0 + 1 : max, dg = fg - g0;
		const b0 = fb | 0, b1 = max > b0 ? b0 + 1 : max, db = fb - b0;
		const i000 = (b0 * sB + g0 * sG + r0) * 3, i111 = (b1 * sB + g1 * sG + r1) * 3;
		let w0, w1, w2, w3, cA, cB;

		if (dr >= dg) {
			if (dg >= db) { w0 = 1 - dr; w1 = dr - dg; w2 = dg - db; w3 = db; cA = (b0 * sB + g0 * sG + r1) * 3; cB = (b0 * sB + g1 * sG + r1) * 3; }
			else if (dr >= db) { w0 = 1 - dr; w1 = dr - db; w2 = db - dg; w3 = dg; cA = (b0 * sB + g0 * sG + r1) * 3; cB = (b1 * sB + g0 * sG + r1) * 3; }
			else { w0 = 1 - db; w1 = db - dr; w2 = dr - dg; w3 = dg; cA = (b1 * sB + g0 * sG + r0) * 3; cB = (b1 * sB + g0 * sG + r1) * 3; }
		} else {
			if (db >= dg) { w0 = 1 - db; w1 = db - dg; w2 = dg - dr; w3 = dr; cA = (b1 * sB + g0 * sG + r0) * 3; cB = (b1 * sB + g1 * sG + r0) * 3; }
			else if (db >= dr) { w0 = 1 - dg; w1 = dg - db; w2 = db - dr; w3 = dr; cA = (b0 * sB + g1 * sG + r0) * 3; cB = (b1 * sB + g1 * sG + r0) * 3; }
			else { w0 = 1 - dg; w1 = dg - dr; w2 = dr - db; w3 = db; cA = (b0 * sB + g1 * sG + r0) * 3; cB = (b0 * sB + g1 * sG + r1) * 3; }
		}

		out[i]     = Math.min(255, Math.max(0, ((w0 * lut[i000]     + w1 * lut[cA]     + w2 * lut[cB]     + w3 * lut[i111])     * 255 + 0.5) | 0));
		out[i + 1] = Math.min(255, Math.max(0, ((w0 * lut[i000 + 1] + w1 * lut[cA + 1] + w2 * lut[cB + 1] + w3 * lut[i111 + 1]) * 255 + 0.5) | 0));
		out[i + 2] = Math.min(255, Math.max(0, ((w0 * lut[i000 + 2] + w1 * lut[cA + 2] + w2 * lut[cB + 2] + w3 * lut[i111 + 2]) * 255 + 0.5) | 0));
		out[i + 3] = 255;
	}
	return dst;
}

function applyLut() {
	syncLutErrorBadge();
	syncPreviewLabels();
	if (!srcData || isNoneMode) return;
	if (!currentLut || currentLut.errorKey || currentLut.errorRaw || !currentLut.floatRGB) {
		gradedCanvas = srcCanvas;
		draw();
		return;
	}
	const csOpts = colorSpace === 'display-p3' && p3Supported ? { colorSpace: 'display-p3' } : undefined;
	const gradedImgData = applyLutToImageData(srcData, currentLut, csOpts);
	gradedCanvas = makeLayerCanvas(gradedImgData, csOpts);
	draw();
}

function setSource(off) {
	if (isNoneMode) setNoneMode(false);
	canvas.width = off.width;
	canvas.height = off.height;
	recreateContext();
	const ctxOpts = { willReadFrequently: true };
	const readOpts = colorSpace === 'display-p3' && p3Supported ? { colorSpace: 'display-p3' } : undefined;
	if (readOpts) ctxOpts.colorSpace = 'display-p3';
	srcData = off.getContext('2d', ctxOpts).getImageData(0, 0, canvas.width, canvas.height, readOpts);
	srcCanvas = off;
	applyLut();
}

const chartThumbCache = new Map();

export function renderChartThumbUrl(type) {
	if (chartThumbCache.has(type)) return chartThumbCache.get(type);
	const chartCanvas = renderChart(type, 240, 160, 'srgb');
	const url = chartCanvas.toDataURL('image/png');
	chartThumbCache.set(type, url);
	return url;
}

export function loadTestChart(type) {
	const cs = (colorSpace === 'display-p3' && p3Supported) ? 'display-p3' : 'srgb';
	setSource(renderChart(type, 1280, 880, cs));
}

export function showUserPhoto(id) {
	const item = userPhotos.find(p => p.id === id);
	if (!item) return;
	if (item.cs !== colorSpace && item.img) {
		item.canvas = renderPhotoCanvas(item.img, item.w, item.h);
		item.cs = colorSpace;
	}
	setSource(item.canvas);
}

export function loadUserPhotos(fileList) {
	const rawFiles = Array.from(fileList).filter(f => f.type.startsWith('image/'));
	if (!rawFiles.length) return;

	const seen = new Set(userPhotos.map(p => p.sig));
	const files = [];
	let dupCount = 0, existingMatch = null;

	rawFiles.forEach(f => {
		const sig = `${f.name}_${f.size}_${f.lastModified}`;
		if (seen.has(sig)) {
			dupCount++;
			existingMatch = userPhotos.find(p => p.sig === sig) || existingMatch;
		} else {
			seen.add(sig);
			files.push({ file: f, sig: sig });
		}
	});

	if (!files.length) {
		if (existingMatch) {
			showUserPhoto(existingMatch.id);
			window.dispatchEvent(new CustomEvent('photo-loaded', { detail: existingMatch.id }));
		}
		showToast('errPhotoDuplicate');
		return;
	}

	const available = MAX_PHOTOS - userPhotos.length;
	if (0 >= available) {
		showToast('errPhotoLimit', { max: MAX_PHOTOS });
		return;
	}
	if (files.length > available) {
		showToast('errPhotoLimitPartial', { max: MAX_PHOTOS, added: available });
	} else if (dupCount > 0) {
		showToast('errPhotoDuplicatesSkipped', { count: dupCount });
	}

	const toLoad = files.slice(0, available);
	toLoad.forEach(({ file, sig }) => {
		const reader = new FileReader();
		reader.onload = e => {
			const img = new Image();
			img.onload = () => {
				if (userPhotos.length >= MAX_PHOTOS || userPhotos.some(p => p.sig === sig)) return;
				let w = img.width, h = img.height;
				if (w > 1280 || h > 1280) { const k = 1280 / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
				const off = renderPhotoCanvas(img, w, h);

				const thumbCanvas = document.createElement('canvas');
				thumbCanvas.width = 240;
				thumbCanvas.height = 160;
				const tCtx = thumbCanvas.getContext('2d');
				tCtx.fillStyle = '#09090b';
				tCtx.fillRect(0, 0, 240, 160);
				const scale = Math.min(240 / w, 160 / h);
				const tw = Math.round(w * scale);
				const th = Math.round(h * scale);
				tCtx.drawImage(off, Math.round((240 - tw) / 2), Math.round((160 - th) / 2), tw, th);
				const thumbUrl = thumbCanvas.toDataURL('image/jpeg', 0.82);

				file.arrayBuffer().then(rawBuf => {
					if (userPhotos.length >= MAX_PHOTOS || userPhotos.some(p => p.sig === sig)) return;
					const id = 'photo_' + (nextPhotoId++);
					userPhotos.push({ id: id, name: file.name, sig: sig, img: img, w: w, h: h, canvas: off, thumbUrl: thumbUrl, rawBuf: rawBuf, rawType: file.type || 'image/jpeg', cs: colorSpace });
					setSource(off);
					syncPhotosDb();
					window.dispatchEvent(new CustomEvent('photo-loaded', { detail: id }));
				});
			};
			img.src = e.target.result;
		};
		reader.readAsDataURL(file);
	});
}

export async function syncPhotosDb() {
	try {
		if (!isSettingEnabled('savedPhotos')) {
			await clearPhotosDb();
			return;
		}
		const records = userPhotos
			.filter(p => p.rawBuf)
			.map(p => ({
				sig: p.sig,
				name: p.name,
				w: p.w,
				h: p.h,
				thumbUrl: p.thumbUrl || '',
				rawBuf: p.rawBuf,
				rawType: p.rawType || 'image/jpeg'
			}));
		await saveAllPhotosToDb(records);
	} catch (e) {}
}

export async function restoreSavedUserPhotos() {
	if (!isSettingEnabled('savedPhotos')) return [];
	try {
		const records = await loadAllPhotosFromDb();
		if (!records.length) return [];

		for (const rec of records) {
			if (userPhotos.length >= MAX_PHOTOS || userPhotos.some(p => p.sig === rec.sig) || !rec.rawBuf) continue;
			const blob = new Blob([rec.rawBuf], { type: rec.rawType || 'image/jpeg' });
			const url = URL.createObjectURL(blob);
			const img = await new Promise(res => {
				const im = new Image();
				im.onload = () => res(im);
				im.onerror = () => res(null);
				im.src = url;
			});
			URL.revokeObjectURL(url);
			if (!img) continue;

			const w = rec.w || img.width;
			const h = rec.h || img.height;
			const off = renderPhotoCanvas(img, w, h);
			const id = 'photo_' + (nextPhotoId++);
			userPhotos.push({
				id: id,
				name: rec.name,
				sig: rec.sig,
				img: img,
				w: w,
				h: h,
				canvas: off,
				thumbUrl: rec.thumbUrl || '',
				rawBuf: rec.rawBuf,
				rawType: rec.rawType || 'image/jpeg',
				cs: colorSpace
			});
		}
	} catch (e) {}
	return userPhotos;
}

export function removeUserPhoto(id) {
	userPhotos = userPhotos.filter(p => p.id !== id);
	syncPhotosDb();
}

export function reorderUserPhotos(fromIndex, toIndex) {
	if (
		fromIndex === toIndex ||
		0 > fromIndex || fromIndex >= userPhotos.length ||
		0 > toIndex || toIndex >= userPhotos.length
	) {
		return false;
	}
	const [moved] = userPhotos.splice(fromIndex, 1);
	userPhotos.splice(toIndex, 0, moved);
	syncPhotosDb();
	window.dispatchEvent(new CustomEvent('photos-reordered'));
	return true;
}

export function clearUserPhotos() {
	userPhotos = [];
	syncPhotosDb();
}

export function getUserPhotos() {
	return userPhotos;
}

export function isPreviewDisabled() {
	return isNoneMode;
}

export function setColorSpace(cs) {
	const target = (cs === 'display-p3' && p3Supported) ? 'display-p3' : 'srgb';
	if (target === colorSpace) return colorSpace;
	colorSpace = target;

	if (!isNoneMode) {
		const chartSelect = document.getElementById('testChartSelect');
		const val = chartSelect ? chartSelect.value : 'cine';
		if (val.startsWith('photo_')) showUserPhoto(val);
		else loadTestChart(val);
	}
	return colorSpace;
}

export function getColorSpace() {
	return colorSpace;
}

export function isP3Supported() {
	return p3Supported;
}

function restoreCurrentSource() {
	const chartSelect = document.getElementById('testChartSelect');
	const val = chartSelect ? chartSelect.value : 'cine';
	if (val.startsWith('photo_')) showUserPhoto(val);
	else loadTestChart(val);
}

export function setSplitViewMode(mode) {
	if (isNoneMode) restoreCurrentSource();
	if (mode === 'lut') {
		if (!splitHidden) savedSplitPct = splitPct;
		splitHidden = true;
		splitPct = 0;
	} else if (mode === 'orig') {
		if (!splitHidden) savedSplitPct = splitPct;
		splitHidden = true;
		splitPct = 100;
	} else {
		splitHidden = false;
		splitPct = savedSplitPct;
	}
	if (splitLine) splitLine.style.display = splitHidden ? 'none' : '';
	syncPreviewLabels();
	draw();
	persistPreviewState();
}

export function setLut(lutItem) {
	currentLut = lutItem;
	applyLut();
}

export function captureSnapshot(invertFormat = false) {
	const hasValidLut = Boolean(currentLut && !currentLut.errorKey && !currentLut.errorRaw && currentLut.floatRGB);
	if (isNoneMode || !hasValidLut || !canvas || !srcCanvas) return false;
	const { defaultPng, jpgQuality } = getSnapshotOptions();
	const isPng = defaultPng ? !invertFormat : Boolean(invertFormat);
	const chartSelect = document.getElementById('testChartSelect');
	const chartVal = chartSelect ? chartSelect.value : 'cine';
	const photoItem = chartVal.startsWith('photo_') ? userPhotos.find(p => p.id === chartVal) : null;
	const srcTag = photoItem
		? photoItem.name.replace(/\.[^/.]+$/, '')
		: chartVal;
	const lutTag = currentLut && currentLut.baseName && !currentLut.errorKey && !currentLut.errorRaw
		? `${currentLut.baseName}_`
		: '';
	const filename = `${lutTag}${srcTag}_preview.${isPng ? 'png' : 'jpg'}`;

	const triggerDownload = blob => {
		if (!blob) return;
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = filename;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};

	if (isPng) {
		const useP3 = colorSpace === 'display-p3' && p3Supported;
		const readOpts = useP3 ? { colorSpace: 'display-p3' } : undefined;
		const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height, readOpts);
		encodePng8BitRgb(imgData.data, canvas.width, canvas.height, useP3).then(triggerDownload);
	} else {
		canvas.toBlob(triggerDownload, 'image/jpeg', jpgQuality);
	}

	if (snapshotBtn) {
		snapshotBtn.classList.add('tip-dismissed');
		snapshotBtn.blur();
	}
	return true;
}

window.addEventListener('resize', () => {
	if (canvas && !isNoneMode) {
		syncStageBounds();
		draw();
	}
});

window.addEventListener('lang-change', () => {
	if (toastEl && toastEl.classList.contains('visible') && lastToast) {
		toastEl.innerHTML = t(lastToast.key, lastToast.vars);
	}
});

export function initPreview() {
	canvas = document.getElementById('previewCanvas');
	recreateContext();
	splitLine = document.getElementById('splitLine');
	stage = document.getElementById('previewStage');
	noneOverlay = document.getElementById('previewNoneOverlay');
	lutErrorBadge = document.getElementById('previewLutErrorBadge');
	lutErrorText = document.getElementById('previewLutErrorText');
	toggleBtn = document.getElementById('btnTogglePreview');
	snapshotBtn = document.getElementById('btnSnapshot');
	intensityRow = document.getElementById('lutIntensityRow');

	if (snapshotBtn) {
		snapshotBtn.addEventListener('click', e => {
			captureSnapshot(Boolean(e.altKey));
		});
		snapshotBtn.addEventListener('mouseleave', () => {
			snapshotBtn.classList.remove('tip-dismissed');
		});
	}

	intensityLabel = document.getElementById('lutIntensityLabel');
	intensitySlider = document.getElementById('lutIntensitySlider');
	intensityValueEl = document.getElementById('lutIntensityValue');

	const intensityCtrl = bindRangeSlider({
		slider: intensitySlider,
		valueEl: intensityValueEl,
		resetEls: [intensityLabel, intensityValueEl],
		defaultValue: 100,
		formatValue: pct => `${pct}%`,
		onInput: pct => {
			lutIntensity = pct / 100;
			draw();
		}
	});
	if (intensityCtrl) intensityCtrl.setValue(100, { notify: false });

	if (toggleBtn) {
		toggleBtn.addEventListener('click', () => {
			if (isNoneMode) restoreCurrentSource();
			else setNoneMode(true);
			toggleBtn.classList.add('tip-dismissed');
			toggleBtn.blur();
		});
		toggleBtn.addEventListener('mouseleave', () => {
			toggleBtn.classList.remove('tip-dismissed');
		});
	}

	document.querySelectorAll('[data-view-mode]').forEach(btn => {
		btn.addEventListener('click', () => {
			setSplitViewMode(btn.dataset.viewMode);
			btn.classList.add('tip-dismissed');
			btn.blur();
		});
		btn.addEventListener('mouseleave', () => {
			btn.classList.remove('tip-dismissed');
		});
	});

	let dragRect = null;
	let splitRaf = null;

	const flushCanvasSplit = () => {
		splitRaf = null;
		if (!srcCanvas || isNoneMode) return;
		const w = canvas.width;
		const nextSx = Math.round((splitPct / 100) * w);
		if (lastDrawnSx === null) {
			drawRegion(0, w);
		} else {
			const minX = Math.min(lastDrawnSx, nextSx) - 2;
			const maxX = Math.max(lastDrawnSx, nextSx) + 2;
			drawRegion(minX, maxX);
		}
	};

	const move = e => {
		if (isNoneMode) return;
		if (!dragRect) dragRect = canvas.getBoundingClientRect();
		if (!dragRect.width) return;
		if (splitHidden) {
			splitHidden = false;
			if (splitLine) splitLine.style.display = '';
			syncPreviewLabels();
		}
		const coalesced = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
		const latest = (coalesced && coalesced.length) ? coalesced[coalesced.length - 1] : e;
		const x = latest.touches ? latest.touches.item(0).clientX : latest.clientX;
		splitPct = Math.min(100, Math.max(0, ((x - dragRect.left) / dragRect.width) * 100));
		savedSplitPct = splitPct;
		updateSplitLinePosition();
		if (!splitRaf) splitRaf = requestAnimationFrame(flushCanvasSplit);
	};

	let downX = 0;
	let hasMoved = false;

	stage.addEventListener('dblclick', e => {
		if (isNoneMode) return;
		const rect = canvas.getBoundingClientRect();
		if (!rect.width) return;
		const curPx = rect.left + (splitPct / 100) * rect.width;
		if (Math.abs(e.clientX - curPx) <= 22) {
			e.preventDefault();
			splitPct = 50;
			savedSplitPct = 50;
			draw();
			persistPreviewState();
		}
	});

	stage.addEventListener('pointerdown', e => {
		if (isNoneMode || (e.button !== 0 && e.pointerType === 'mouse')) return;
		dragging = true;
		hasMoved = false;
		downX = e.clientX;
		document.body.classList.add('is-splitting');
		syncStageBounds();
		dragRect = canvas.getBoundingClientRect();
		stage.setPointerCapture(e.pointerId);
	});
	stage.addEventListener('pointerrawupdate', e => {
		if (!dragging) return;
		if (!hasMoved && Math.abs(e.clientX - downX) < 2) return;
		hasMoved = true;
		move(e);
	});
	stage.addEventListener('pointermove', e => {
		if (!dragging) return;
		if (!hasMoved && Math.abs(e.clientX - downX) < 2) return;
		hasMoved = true;
		move(e);
	});
	stage.addEventListener('pointerup', e => {
		if (dragging) {
			const wasClickOnly = !hasMoved;
			dragging = false;
			document.body.classList.remove('is-splitting');
			stage.releasePointerCapture(e.pointerId);
			if (wasClickOnly) {
				const rect = dragRect || canvas.getBoundingClientRect();
				if (rect && rect.width) {
					const curPx = rect.left + (splitPct / 100) * rect.width;
					if (Math.abs(e.clientX - curPx) > 16) {
						move(e);
					}
				}
			}
			dragRect = null;
			persistPreviewState();
		}
	});

	stage.addEventListener('dragover', e => { e.preventDefault(); stage.classList.add('dragover'); });
	stage.addEventListener('dragleave', () => stage.classList.remove('dragover'));
	stage.addEventListener('drop', e => {
		e.preventDefault();
		stage.classList.remove('dragover');
		if (e.dataTransfer.files.length) loadUserPhotos(e.dataTransfer.files);
	});

	const savedPreview = getSavedValue('previewState', null);
	if (savedPreview && typeof savedPreview === 'object') {
		if (savedPreview.mode === 'lut') {
			splitHidden = true;
			splitPct = 0;
		} else if (savedPreview.mode === 'orig') {
			splitHidden = true;
			splitPct = 100;
		} else {
			splitHidden = false;
			splitPct = 50;
		}
		if (savedPreview.enabled) {
			setNoneMode(false, true);
			restoreCurrentSource();
		} else {
			setNoneMode(true, true);
		}
	} else {
		setNoneMode(true, true);
	}
}
