import { t } from '@core/i18n.js';
import { getSavedValue, saveSettingValue, isSettingEnabled, bindRangeSlider } from '@core/local-settings.js';
import { saveAllPhotosToDb, loadAllPhotosFromDb, clearPhotosDb } from '@core/photo-db.js';
import { getSnapshotOptions } from '@ui/mainmenu-settings.js';
import { renderChart } from '@core/chart-renderer.js';
import { encodePng8BitRgb } from '@codecs/png.js';
import { createGpuMonitor } from '@core/monitor-renderer.js';
import { decodeFile } from '@core/file-importer.js';

const MAX_PHOTOS = 15;
const MAX_PHOTO_DIM = 3840;

let canvas, splitLine, stage, noneOverlay = null, lutErrorBadge = null, lutErrorText = null, toggleBtn = null, snapshotBtn = null, intensityRow = null, intensityLabel = null, intensitySlider = null, intensityValueEl = null, toastEl = null, toastTimer = null, lastToast = null;
let gpu = null, currentSourceEl = null, currentLut = null, splitPct = 50, savedSplitPct = 50, splitHidden = false, dragging = false, isNoneMode = false, lutIntensity = 1, isHeavyLoading = false, loadingOverlayEl = null;
let userPhotos = [], nextPhotoId = 1;
let colorSpace = 'srgb';

function checkP3Support() {
	try {
		const hasScreenGamut = window.matchMedia && window.matchMedia('(color-gamut: p3)').matches;
		if (!hasScreenGamut) return false;
		const test = document.createElement('canvas');
		const gl = test.getContext('webgl2');
		if (gl && 'drawingBufferColorSpace' in gl) {
			gl.drawingBufferColorSpace = 'display-p3';
			return gl.drawingBufferColorSpace === 'display-p3';
		}
		const c = test.getContext('2d', { colorSpace: 'display-p3' });
		return Boolean(c && typeof c.getContextAttributes === 'function' && c.getContextAttributes().colorSpace === 'display-p3');
	} catch {
		return false;
	}
}

const p3Supported = checkP3Support();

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

	const hasValidLut = Boolean(currentLut && !currentLut.errorKey && !currentLut.errorRaw && (currentLut.floatRGB || currentLut.curve1d || currentLut.rawFile));
	const sliderDisabled = isNoneMode || isOrigOnly;
	if (intensitySlider) intensitySlider.disabled = sliderDisabled;
	if (intensityRow) intensityRow.classList.toggle('is-disabled', sliderDisabled);
	if (snapshotBtn) snapshotBtn.disabled = sliderDisabled || !hasValidLut || isHeavyLoading;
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

function setHeavyLoading(active) {
	isHeavyLoading = Boolean(active);
	if (stage) stage.classList.toggle('is-lut-loading', isHeavyLoading);
	if (isHeavyLoading && stage && !loadingOverlayEl) {
		loadingOverlayEl = document.createElement('div');
		loadingOverlayEl.className = 'preview-loading-overlay';
		loadingOverlayEl.innerHTML = '<svg class="preview-hourglass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>';
		stage.appendChild(loadingOverlayEl);
	}
	syncPreviewLabels();
}

function setNoneMode(active, skipSave = false) {
	isNoneMode = Boolean(active);
	if (isNoneMode) setHeavyLoading(false);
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

function scalePhotoIfNeeded(img) {
	const natW = img.naturalWidth || img.width;
	const natH = img.naturalHeight || img.height;
	if (MAX_PHOTO_DIM >= natW && MAX_PHOTO_DIM >= natH) {
		return { sourceEl: img, w: natW, h: natH };
	}
	const k = MAX_PHOTO_DIM / Math.max(natW, natH);
	const w = Math.round(natW * k);
	const h = Math.round(natH * k);
	const off = document.createElement('canvas');
	off.width = w;
	off.height = h;
	const opts = colorSpace === 'display-p3' && p3Supported ? { colorSpace: 'display-p3' } : undefined;
	off.getContext('2d', opts).drawImage(img, 0, 0, w, h);
	return { sourceEl: off, w, h };
}

let cachedCanvasOffsetLeft = 0;
let cachedCanvasWidth = 0;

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

function draw() {
	if (!currentSourceEl || !gpu) return;
	gpu.setSplit(splitPct);
	updateSplitLinePosition();
}

function setSource(sourceEl) {
	if (isNoneMode) setNoneMode(false);
	currentSourceEl = sourceEl;
	if (gpu) {
		gpu.setColorSpace(colorSpace);
		gpu.setSource(sourceEl);
		gpu.setLut(currentLut);
		gpu.setIntensity(lutIntensity);
		gpu.setSplit(splitPct);
	}
	syncLutErrorBadge();
	syncPreviewLabels();
	updateSplitLinePosition();
}

const chartThumbCache = new Map();

export function renderChartThumbUrl(type) {
	if (chartThumbCache.has(type)) return chartThumbCache.get(type);
	const chartCanvas = renderChart(type, 240, 160, 'srgb');
	const url = chartCanvas.toDataURL('image/png');
	chartThumbCache.set(type, url);
	return url;
}

let currentChartType = null;
let lastChartDimW = 0;

function getOptimalChartSize() {
	const dpr = Math.max(1, window.devicePixelRatio || 1);
	const physW = Math.round((window.screen?.width || 1920) * dpr);
	if (physW >= 3200) return { w: 2560, h: 1760 };
	if (physW >= 2200) return { w: 1920, h: 1320 };
	return { w: 1280, h: 880 };
}

export function loadTestChart(type) {
	currentChartType = type;
	const cs = (colorSpace === 'display-p3' && p3Supported) ? 'display-p3' : 'srgb';
	const { w, h } = getOptimalChartSize();
	lastChartDimW = w;
	setSource(renderChart(type, w, h, cs));
}

export function showUserPhoto(id) {
	currentChartType = null;
	const item = userPhotos.find(p => p.id === id);
	if (!item || !item.img) return;
	if (!item.sourceEl || item.cs !== colorSpace) {
		const scaled = scalePhotoIfNeeded(item.img);
		item.sourceEl = scaled.sourceEl;
		item.w = scaled.w;
		item.h = scaled.h;
		item.cs = colorSpace;
	}
	setSource(item.sourceEl);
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
				const scaled = scalePhotoIfNeeded(img);
				const w = scaled.w, h = scaled.h;

				const thumbCanvas = document.createElement('canvas');
				thumbCanvas.width = 240;
				thumbCanvas.height = 160;
				const tCtx = thumbCanvas.getContext('2d');
				tCtx.fillStyle = '#09090b';
				tCtx.fillRect(0, 0, 240, 160);
				const scale = Math.min(240 / w, 160 / h);
				const tw = Math.round(w * scale);
				const th = Math.round(h * scale);
				tCtx.drawImage(scaled.sourceEl, Math.round((240 - tw) / 2), Math.round((160 - th) / 2), tw, th);
				const thumbUrl = thumbCanvas.toDataURL('image/jpeg', 0.82);

				file.arrayBuffer().then(rawBuf => {
					if (userPhotos.length >= MAX_PHOTOS || userPhotos.some(p => p.sig === sig)) return;
					const id = 'photo_' + (nextPhotoId++);
					userPhotos.push({
						id: id,
						name: file.name,
						sig: sig,
						img: img,
						w: w,
						h: h,
						sourceEl: scaled.sourceEl,
						thumbUrl: thumbUrl,
						rawBuf: rawBuf,
						rawType: file.type || 'image/jpeg',
						cs: colorSpace
					});
					setSource(scaled.sourceEl);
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
	} catch {}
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

			const scaled = scalePhotoIfNeeded(img);
			const id = 'photo_' + (nextPhotoId++);
			userPhotos.push({
				id: id,
				name: rec.name,
				sig: rec.sig,
				img: img,
				w: scaled.w,
				h: scaled.h,
				sourceEl: scaled.sourceEl,
				thumbUrl: rec.thumbUrl || '',
				rawBuf: rec.rawBuf,
				rawType: rec.rawType || 'image/jpeg',
				cs: colorSpace
			});
		}
	} catch {}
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

const heavyLutCache = new Map();
let setLutSeq = 0;
let heavyDecodeTimer = null;

export function setLut(lutItem) {
	clearTimeout(heavyDecodeTimer);
	currentLut = lutItem;
	if (!lutItem) {
		setLutSeq++;
		heavyLutCache.clear();
	}
	syncLutErrorBadge();
	if (!currentSourceEl || isNoneMode || !gpu) {
		setHeavyLoading(false);
		return;
	}

	if (!lutItem || lutItem.errorKey || lutItem.errorRaw || lutItem.floatRGB || (lutItem.curve1d && lutItem.len1d > 1)) {
		setLutSeq++;
		setHeavyLoading(false);
		gpu.setLut(lutItem);
		draw();
		return;
	}

	if (lutItem.rawFile) {
		const cacheKey = lutItem.sig || lutItem.name;
		const cached = heavyLutCache.get(cacheKey);
		if (cached) {
			setLutSeq++;
			setHeavyLoading(false);
			heavyLutCache.delete(cacheKey);
			heavyLutCache.set(cacheKey, cached);
			gpu.setLut({ ...lutItem, floatRGB: cached });
			draw();
			return;
		}
		const reqId = ++setLutSeq;
		setHeavyLoading(true);
		heavyDecodeTimer = setTimeout(() => {
			decodeFile(lutItem.rawFile, { keepHeavyFloat: true }).then(dec => {
				if (reqId !== setLutSeq || currentLut !== lutItem || !dec?.floatRGB) return;
				heavyLutCache.set(cacheKey, dec.floatRGB);
				if (heavyLutCache.size > 2) {
					const oldestKey = heavyLutCache.keys().next().value;
					heavyLutCache.delete(oldestKey);
				}
				gpu.setLut({ ...lutItem, floatRGB: dec.floatRGB });
				draw();
				setHeavyLoading(false);
			}).catch(() => {
				if (reqId === setLutSeq) setHeavyLoading(false);
			});
		}, 120);
	}
}
export function captureSnapshot(invertFormat = false) {
	const hasValidLut = Boolean(currentLut && !currentLut.errorKey && !currentLut.errorRaw && (currentLut.floatRGB || currentLut.curve1d || currentLut.rawFile));
	if (isNoneMode || isHeavyLoading || !hasValidLut || !canvas || !currentSourceEl || !gpu) return false;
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
		const frame = gpu.readPixelsTopDown();
		if (frame) {
			encodePng8BitRgb(frame.data, frame.width, frame.height, useP3).then(triggerDownload);
		}
	} else {
		gpu.render();
		canvas.toBlob(triggerDownload, 'image/jpeg', jpgQuality);
	}

	if (snapshotBtn) {
		snapshotBtn.classList.add('tip-dismissed');
		snapshotBtn.blur();
	}
	return true;
}

let screenCheckTimer = null;

function checkScreenResolutionChange() {
	if (!currentChartType || isNoneMode) return;
	const { w } = getOptimalChartSize();
	if (w !== lastChartDimW) {
		loadTestChart(currentChartType);
	}
}

window.addEventListener('resize', () => {
	if (canvas && !isNoneMode) {
		syncStageBounds();
		draw();
		clearTimeout(screenCheckTimer);
		screenCheckTimer = setTimeout(checkScreenResolutionChange, 180);
	}
});

function watchDevicePixelRatio() {
	const dpr = window.devicePixelRatio || 1;
	try {
		const mq = window.matchMedia(`(resolution: ${dpr}dppx)`);
		mq.addEventListener('change', () => {
			checkScreenResolutionChange();
			watchDevicePixelRatio();
		}, { once: true });
	} catch {}
}
watchDevicePixelRatio();

window.addEventListener('lang-change', () => {
	if (toastEl && toastEl.classList.contains('visible') && lastToast) {
		toastEl.innerHTML = t(lastToast.key, lastToast.vars);
	}
});

export function initPreview() {
	canvas = document.getElementById('previewCanvas');
	gpu = createGpuMonitor(canvas);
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
			if (gpu) gpu.setIntensity(lutIntensity);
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
		if (currentSourceEl && gpu) gpu.setSplit(splitPct);
		updateSplitLinePosition();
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
