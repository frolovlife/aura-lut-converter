import { APP_VERSION, TEXT_LUT_EXTS, ICC_EXTS } from '@core/app-constants.js';
import { t, applyDOM } from '@core/i18n.js';
import { isSettingEnabled, getSavedValue, saveSettingValue, checkStorageAvailability, setStorageErrorHandler } from '@core/local-settings.js';
import { refreshLoggerLabels, syncDebugLogButton } from '@core/logger.js';
import { decodeFile, importFiles } from '@core/file-importer.js';
import { downloadBlob, isNoOpConversion, hasAnyValidTask, runBatchExport } from '@core/file-exporter.js';
import {
	initPreview,
	setLut,
	loadTestChart,
	showUserPhoto,
	loadUserPhotos,
	restoreSavedUserPhotos,
	removeUserPhoto,
	getUserPhotos,
	clearUserPhotos,
	isPreviewDisabled
} from '@core/visual-monitor.js';

import { hydrateIcons } from '@ui/gfx-glyphs.js';
import { hydrateFlags } from '@ui/gfx-flags.js';
import { initTooltips } from '@ui/helper-tooltips.js';
import { initAllSelects, syncAllSelects } from '@ui/custom-dropdown.js';
import {
	initCustomMultiselect,
	getSelectedFormats,
	formatLabel,
	updateFormatDropdown,
	applySelectedFormats,
	syncTargetCubeSizeLock
} from '@ui/custom-multiselect.js';
import {
	initChartPicker,
	syncChartPicker,
	reapplySavedPhotoStates,
	syncDisabledChartsFromSettings,
	getFirstEnabledChartId
} from '@ui/gallery-picker.js';
import {
	initQueue,
	getFiles,
	getActiveItem,
	clearQueue,
	removeInvalidFiles,
	renderQueue
} from '@ui/import-queue.js';
import { initGlobalShortcuts } from '@ui/global-shortcuts.js';
import { renderHotkeysTooltip } from '@ui/mainmenu-hotkeys.js';
import { initMainMenuLang } from '@ui/mainmenu-lang.js';
import { initMainMenuSettings } from '@ui/mainmenu-settings.js';
import { openDialog, isDialogOpen } from '@ui/modal-dialog.js';
import { initDocs, openDocs } from '@ui/modal-md.js';

function hidePreloader() {
	const preloader = document.getElementById('appPreloader');
	if (!preloader || preloader.classList.contains('is-hiding')) return;
	preloader.classList.add('is-hiding');
	setTimeout(() => preloader.remove(), 500);
}

function buildIdentityHaldBlob(sizeVal) {
	return new Promise((resolve, reject) => {
		const isObs = sizeVal === 'obs_64';
		const level = isObs ? 8 : Number(sizeVal);
		const cubeSize = level * level;
		const imgSize = isObs ? 512 : level * level * level;

		const canvas = document.createElement('canvas');
		canvas.width = imgSize;
		canvas.height = imgSize;
		const ctx = canvas.getContext('2d');
		const imgData = ctx.createImageData(imgSize, imgSize);
		const data = imgData.data;
		const max = cubeSize - 1;

		if (isObs) {
			for (let b = 0; cubeSize > b; b++) {
				const tileX = (b & 7) * 64;
				const tileY = (b >> 3) * 64;
				const bVal = Math.round((b / max) * 255);
				for (let g = 0; cubeSize > g; g++) {
					const gVal = Math.round((g / max) * 255);
					const rowOffset = ((tileY + g) * 512 + tileX) * 4;
					for (let r = 0; cubeSize > r; r++) {
						const idx = rowOffset + r * 4;
						data[idx] = Math.round((r / max) * 255);
						data[idx + 1] = gVal;
						data[idx + 2] = bVal;
						data[idx + 3] = 255;
					}
				}
			}
		} else {
			let ptr = 0;
			for (let b = 0; cubeSize > b; b++) {
				const bVal = Math.round((b / max) * 255);
				for (let g = 0; cubeSize > g; g++) {
					const gVal = Math.round((g / max) * 255);
					for (let r = 0; cubeSize > r; r++) {
						data[ptr++] = Math.round((r / max) * 255);
						data[ptr++] = gVal;
						data[ptr++] = bVal;
						data[ptr++] = 255;
					}
				}
			}
		}

		ctx.putImageData(imgData, 0, 0);
		canvas.toBlob(blob => {
			if (blob) resolve({ blob, isObs, level, cubeSize, imgSize });
			else reject(new Error('Failed to encode PNG'));
		}, 'image/png');
	});
}

function initHeaderDropdowns() {
	const entries = [
		{ host: document.querySelector('.header-keys'), panel: document.querySelector('.keys-tooltip') },
		{ host: document.querySelector('.header-settings'), panel: document.querySelector('.header-settings-menu') },
		{ host: document.querySelector('.header-lang'), panel: document.querySelector('.header-lang-menu') }
	].filter(item => item.host && item.panel);

	let suppressOutsideClick = false;
	let openTimer = null;
	let openedAt = 0;

	const closeAll = exceptHost => {
		clearTimeout(openTimer);
		entries.forEach(({ host }) => {
			if (host !== exceptHost) host.classList.remove('is-open');
		});
	};

	const openHost = host => {
		clearTimeout(openTimer);
		if (host.classList.contains('is-open')) return;
		closeAll(host);
		host.classList.add('is-open');
		openedAt = Date.now();
	};

	entries.forEach(({ host }) => {
		host.addEventListener('mouseenter', () => {
			clearTimeout(openTimer);
			if (host.classList.contains('is-open')) return;
			openTimer = setTimeout(() => openHost(host), 120);
		});

		host.addEventListener('mouseleave', () => {
			clearTimeout(openTimer);
		});

		host.addEventListener('pointerdown', e => {
			if (e.target.closest('.header-settings-menu, .keys-tooltip, .header-lang-menu')) {
				suppressOutsideClick = true;
			}
		});

		host.addEventListener('click', e => {
			clearTimeout(openTimer);
			if (e.target.closest('[data-lang-btn]')) {
				e.stopPropagation();
				closeAll(null);
				return;
			}
			if (e.target.closest('.header-settings-menu, .keys-tooltip, .header-lang-menu')) {
				e.stopPropagation();
				return;
			}
			e.stopPropagation();
			const wasOpen = host.classList.contains('is-open');
			if (wasOpen) {
				if (Date.now() - openedAt > 350) {
					closeAll(null);
				}
			} else {
				openHost(host);
			}
		});

	});

	document.addEventListener('keydown', e => {
		if (e.key === 'Escape') {
			const openItem = entries.find(({ host }) => host.classList.contains('is-open'));
			if (openItem) {
				e.preventDefault();
				e.stopPropagation();
				closeAll(null);
				if (document.activeElement && openItem.host.contains(document.activeElement)) {
					document.activeElement.blur();
				}
			}
		}
	});

	document.querySelectorAll('.header-nav > *').forEach(navItem => {
		if (entries.some(item => item.host === navItem)) return;
		navItem.addEventListener('mouseenter', () => {
			clearTimeout(openTimer);
			openTimer = setTimeout(() => closeAll(null), 160);
		});
		navItem.addEventListener('mouseleave', () => {
			clearTimeout(openTimer);
		});
	});

	document.addEventListener('mousemove', e => {
		if (suppressOutsideClick) return;
		if (4 >= e.clientY) {
			closeAll(null);
			return;
		}
		entries.forEach(({ host, panel }) => {
			if (!host.classList.contains('is-open')) return;
			const tRect = host.getBoundingClientRect();
			const pRect = panel.getBoundingClientRect();

			const left = Math.min(tRect.left, pRect.left);
			const right = Math.max(tRect.right, pRect.right);
			const top = Math.min(tRect.top, pRect.top);
			const bottom = Math.max(tRect.bottom, pRect.bottom);

			const dx = e.clientX < left ? left - e.clientX : e.clientX > right ? e.clientX - right : 0;
			const dy = e.clientY < top ? top - e.clientY : e.clientY > bottom ? e.clientY - bottom : 0;

			if (Math.hypot(dx, dy) > 40) {
				host.classList.remove('is-open');
			}
		});
	});

	window.addEventListener('pointerup', () => {
		if (suppressOutsideClick) {
			setTimeout(() => {
				suppressOutsideClick = false;
			}, 0);
		}
	});

	document.addEventListener('click', () => {
		if (suppressOutsideClick) return;
		closeAll(null);
	});
	document.addEventListener('select-open', () => closeAll(null));
	document.addEventListener('mouseleave', () => {
		if (!suppressOutsideClick) closeAll(null);
	});
	window.addEventListener('blur', () => closeAll(null));
}

async function initApp() {
	const isMac = /Mac|iPhone|iPad|iPod/i.test(`${navigator.platform || ''} ${navigator.userAgent || ''}`);
	const versionBadge = document.getElementById('appVersionBadge');
	if (versionBadge) versionBadge.textContent = APP_VERSION;

	const genSizeSel = document.getElementById('genSize');
	const btnGenerate = document.getElementById('btnGenerate');
	const targetCubeSel = document.getElementById('targetCubeSize');
	const fileInput = document.getElementById('fileInput');
	const fileListWrap = document.getElementById('fileListContainer');
	const fileListEl = document.getElementById('fileList');
	const emptyListHint = document.getElementById('emptyListHint');
	const emptyExtsList = document.getElementById('emptyExtsList');
	const countLabel = document.getElementById('fileCountLabel');
	const selectedBadge = document.getElementById('selectedCountBadge');
	const btnAddMore = document.getElementById('btnAddMore');
	const btnClear = document.getElementById('btnClear');
	const btnRemoveInvalid = document.getElementById('btnRemoveInvalid');
	const btnConvert = document.getElementById('btnConvert');

	const statusBox = document.getElementById('statusBox');
	const statusText = document.getElementById('statusText');
	const statusCountPct = document.getElementById('statusCountPct');
	const statusProgressBar = document.getElementById('statusProgressBar');

	const chartSel = document.getElementById('testChartSelect');
	const photoInput = document.getElementById('photoInput');
	const btnUploadPhoto = document.getElementById('btnUploadPhoto');
	const btnRemovePhoto = document.getElementById('btnRemovePhoto');
	const btnRemoveAllPhotos = document.getElementById('btnRemoveAllPhotos');
	const hudActiveLut = document.getElementById('hudActiveLut');

	let lastStatusState = { key: 'statusIdle', vars: null, type: 'idle', pct: null };

	const setStatus = (msg, type = 'idle', i18nKey = null, i18nVars = null, pct = null) => {
		if (i18nKey) {
			lastStatusState = { key: i18nKey, vars: i18nVars, type, pct };
		}
		if (statusText) statusText.textContent = msg;
		if (statusBox) {
			statusBox.className = `status visible telemetry-wrap st-${type}`;
		}
		if (statusCountPct) {
			statusCountPct.textContent = typeof pct === 'number' ? `${pct}%` : '';
		}
		if (statusProgressBar) {
			statusProgressBar.style.width = typeof pct === 'number' ? `${pct}%` : '100%';
		}
	};

	const syncHudLutName = () => {
		if (!hudActiveLut) return;
		const active = getActiveItem();
		hudActiveLut.textContent = active ? active.baseName : t('hudNoLut');
	};

	const renderSupportedExtsHint = () => {
		if (!emptyExtsList) return;
		const extsList = [
			...TEXT_LUT_EXTS.filter(e => e !== 'xmp').map(e => `.${e.toUpperCase()}`),
			...ICC_EXTS.map(e => `.${e.toUpperCase()}`),
			'.COSTYLEPACK',
			t('xmpProfilesOnlyNote'),
			'.PNG',
			'.TIF',
			'.TIFF',
			'.ZIP'
		].join(', ');
		emptyExtsList.innerHTML = `<strong>${t('emptySupportedFormatsLabel')}</strong>${extsList}`;
	};

	const getRenderState = () => {
		const exts = getSelectedFormats();
		const lbl = exts.length ? formatLabel(exts[0]) : '.CUBE';
		const ch = targetCubeSel ? targetCubeSel.value : '33';
		return { exts, lbl, ch, formatLabel, hasAnyValidTask, isNoOpConversion };
	};

	hydrateIcons();
	hydrateFlags();
	initTooltips();
	initDocs();
	initHeaderDropdowns();

	const applySavedPreferences = () => {
		const savedGen = getSavedValue('genSize', null);
		if (savedGen && genSizeSel) genSizeSel.value = savedGen;

		const savedFmts = getSavedValue('outFmt', null);
		if (savedFmts) applySelectedFormats(savedFmts);

		const savedSize = getSavedValue('outSize', null);
		if (savedSize && targetCubeSel) targetCubeSel.value = savedSize;

		updateFormatDropdown();
		syncTargetCubeSizeLock();
		syncAllSelects();
	};

	initMainMenuLang({
		onSelect: () => {
			renderSupportedExtsHint();
			renderHotkeysTooltip(isMac);
			refreshLoggerLabels();
			syncHudLutName();
			renderQueue();
			syncChartPicker();
			updateFormatDropdown();
			syncAllSelects();
			if (lastStatusState.key) {
				setStatus(t(lastStatusState.key, lastStatusState.vars), lastStatusState.type, lastStatusState.key, lastStatusState.vars, lastStatusState.pct);
			}
		}
	});

	initMainMenuSettings({
		onSavePrefChange: (key, enabled) => {
			if (enabled) {
				if (key === 'genSize' && genSizeSel) saveSettingValue('genSize', genSizeSel.value);
				else if (key === 'outFmt') saveSettingValue('outFmt', getSelectedFormats());
				else if (key === 'outSize' && targetCubeSel && !targetCubeSel.disabled) saveSettingValue('outSize', targetCubeSel.value);
				else if (key === 'testChart' && chartSel) saveSettingValue('testChart', encodeChartSetting(chartSel.value));
				else if (key === 'activeCharts') syncDisabledChartsFromSettings(true);
			}
			renderQueue();
		},
		onSoftKneeChange: () => {
			const active = getActiveItem();
			if (active) setLut(active);
		},
		onSkipCspPreLutChange: async () => {
			const cspItems = getFiles().filter(item => item.srcExt === 'csp' && item.rawFile);
			for (const item of cspItems) {
				try {
					const redecoded = await decodeFile(item.rawFile);
					Object.assign(item, redecoded, { id: item.id, sig: item.sig, name: item.name, baseName: item.baseName, isConverted: false });
				} catch (err) {
					item.errorKey = err.key || null;
					item.errorVars = err.vars || null;
					item.errorRaw = err.message || '';
				}
			}
			renderQueue();
			const active = getActiveItem();
			if (active) setLut(active);
		}
	});

	applyDOM();

	initAllSelects();
	initCustomMultiselect({
		onChange: () => {
			syncTargetCubeSizeLock();
			renderQueue();
			if (getFiles().length) syncQueueStatus();
		}
	});
	applySavedPreferences();

	initQueue(
		{
			fileListEl,
			emptyListHint,
			countLabel,
			selectedBadge,
			btnRemoveInvalid,
			btnClear,
			btnConvert
		},
		{
			onActiveChange: activeItem => {
				setLut(activeItem || null);
				syncHudLutName();
			},
			onEmpty: () => {
				setLut(null);
				syncHudLutName();
				syncDebugLogButton();
				setStatus(t('statusIdle'), 'idle', 'statusIdle');
			},
			onAfterRender: () => {
				syncHudLutName();
				syncDebugLogButton();
				if (getFiles().length && (lastStatusState.key === 'statusReady' || lastStatusState.key === 'statusReadyEmpty')) {
					syncQueueStatus();
				}
			},
			getRenderState
		}
	);

	const rebuildPhotoOptions = () => {
		if (!chartSel) return;
		Array.from(chartSel.options).forEach(opt => {
			if (opt.dataset.userPhoto === '1') opt.remove();
		});
		const photos = getUserPhotos();
		photos.forEach(p => {
			const opt = document.createElement('option');
			opt.value = p.id;
			opt.textContent = p.name;
			opt.dataset.userPhoto = '1';
			chartSel.appendChild(opt);
		});
		if (btnRemoveAllPhotos) {
			btnRemoveAllPhotos.disabled = photos.length === 0;
		}
	};

	initPreview();

	const encodeChartSetting = val => {
		if (val && val.startsWith('photo_')) {
			const p = getUserPhotos().find(x => x.id === val);
			if (p && p.sig) return `photo_sig:${p.sig}`;
		}
		return val;
	};

	const decodeChartSetting = saved => {
		if (!saved) return null;
		const str = String(saved);
		if (str.startsWith('photo_sig:')) {
			const sig = str.slice('photo_sig:'.length);
			const p = getUserPhotos().find(x => x.sig === sig);
			return p ? p.id : null;
		}
		return str;
	};

	if (chartSel) {
		chartSel.addEventListener('change', () => {
			const val = chartSel.value;
			if (btnRemovePhoto) btnRemovePhoto.classList.toggle('hidden', !val.startsWith('photo_'));
			saveSettingValue('testChart', encodeChartSetting(val));
			syncAllSelects();
			syncChartPicker();
			if (val.startsWith('photo_')) showUserPhoto(val);
			else loadTestChart(val);
		});

		chartSel.addEventListener('photo-remove-req', e => {
			const id = e.detail;
			if (!id) return;
			const wasCurrent = chartSel.value === id;
			removeUserPhoto(id);
			rebuildPhotoOptions();
			if (wasCurrent) {
				const fallbackId = getFirstEnabledChartId();
				if (fallbackId) {
					chartSel.value = fallbackId;
					if (!isPreviewDisabled()) {
						if (fallbackId.startsWith('photo_')) showUserPhoto(fallbackId);
						else loadTestChart(fallbackId);
					}
				}
			}
			syncChartPicker();
			syncAllSelects();
		});
	}

	window.addEventListener('photo-loaded', e => {
		const newId = e.detail;
		rebuildPhotoOptions();
		if (chartSel && newId) {
			chartSel.value = newId;
			saveSettingValue('testChart', encodeChartSetting(newId));
		}
		syncChartPicker();
		syncAllSelects();
	});

	window.addEventListener('photos-reordered', () => {
		const curVal = chartSel ? chartSel.value : '';
		rebuildPhotoOptions();
		if (chartSel && curVal) {
			chartSel.value = curVal;
		}
		syncChartPicker();
		syncAllSelects();
	});

	const savedPhotos = await restoreSavedUserPhotos();
	rebuildPhotoOptions();

	const savedChart = decodeChartSetting(getSavedValue('testChart', null));
	if (chartSel && savedChart && Array.from(chartSel.options).some(o => o.value === savedChart)) {
		chartSel.value = savedChart;
	}

	if (chartSel) initChartPicker(chartSel);

	if (savedPhotos.length) {
		reapplySavedPhotoStates();
		if (savedChart && chartSel && Array.from(chartSel.options).some(o => o.value === savedChart)) {
			chartSel.value = savedChart;
		}
		syncChartPicker();
	}

	if (chartSel) {
		if (!chartSel.value || !Array.from(chartSel.options).some(o => o.value === chartSel.value)) {
			chartSel.value = getFirstEnabledChartId();
		}
		syncChartPicker();
		syncAllSelects();
		if (!isPreviewDisabled()) {
			if (chartSel.value.startsWith('photo_')) showUserPhoto(chartSel.value);
			else loadTestChart(chartSel.value);
		}
	}

	renderSupportedExtsHint();
	renderHotkeysTooltip(isMac);
	renderQueue();
	syncHudLutName();
	syncDebugLogButton();
	setStatus(t('statusIdle'), 'idle', 'statusIdle');

	if (genSizeSel) {
		genSizeSel.addEventListener('change', () => {
			saveSettingValue('genSize', genSizeSel.value);
		});
	}

	if (targetCubeSel) {
		targetCubeSel.addEventListener('change', () => {
			if (!targetCubeSel.disabled) saveSettingValue('outSize', targetCubeSel.value);
			renderQueue();
			if (getFiles().length) syncQueueStatus();
		});
	}

	if (btnGenerate && genSizeSel) {
		btnGenerate.addEventListener('click', async () => {
			const val = genSizeSel.value;
			btnGenerate.disabled = true;
			btnGenerate.textContent = t('btnGenerating');
			await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
			try {
				const { blob, isObs, level, cubeSize } = await buildIdentityHaldBlob(val);
				const filename = isObs
					? 'Identity_OBS_CLUT_64.png'
					: `Identity_Hald_CLUT_Level_${level}_${cubeSize}.png`;
				downloadBlob(blob, filename);
			} catch (err) {
				setStatus(err.message || t('statusIdle'), 'error');
			} finally {
				btnGenerate.textContent = t('btnGenerate');
				btnGenerate.disabled = false;
			}
		});
	}

	const triggerFileSelect = () => {
		if (fileInput) {
			fileInput.value = '';
			fileInput.click();
		}
	};

	if (btnAddMore) btnAddMore.addEventListener('click', triggerFileSelect);
	if (emptyListHint) emptyListHint.addEventListener('click', triggerFileSelect);

	const syncQueueStatus = () => {
		const files = getFiles();
		if (!files.length) {
			setStatus(t('statusIdle'), 'idle', 'statusIdle');
			return;
		}
		const exts = getSelectedFormats();
		const ch = targetCubeSel ? targetCubeSel.value : '33';
		const eligibleCount = files.filter(item => !item.errorKey && !item.errorRaw && hasAnyValidTask(item, exts, ch)).length;
		if (eligibleCount > 0) {
			setStatus(t('statusReady'), 'ready', 'statusReady');
		} else {
			setStatus(t('statusReadyEmpty'), 'idle', 'statusReadyEmpty');
		}
	};

	const handleBatchImport = async fileList => {
		if (!fileList || !fileList.length) return;
		await importFiles(fileList, {
			onStatus: (msg, type, key, vars, pct) => setStatus(msg, type, key, vars, pct),
			onBatchDone: () => {
				renderQueue();
				syncHudLutName();
				syncQueueStatus();
			}
		});
	};

	if (fileInput) {
		fileInput.addEventListener('change', e => {
			if (e.target.files && e.target.files.length) {
				handleBatchImport(e.target.files);
			}
		});
	}

	if (fileListWrap) {
		const onQueueDragOver = e => {
			if (!e.dataTransfer || !Array.from(e.dataTransfer.types || []).includes('Files')) return;
			e.preventDefault();
			e.dataTransfer.dropEffect = 'copy';
			fileListWrap.classList.add('dragover');
		};
		fileListWrap.addEventListener('dragenter', onQueueDragOver);
		fileListWrap.addEventListener('dragover', onQueueDragOver);
		fileListWrap.addEventListener('dragleave', e => {
			if (!e.relatedTarget || !fileListWrap.contains(e.relatedTarget)) {
				fileListWrap.classList.remove('dragover');
			}
		});
		fileListWrap.addEventListener('drop', async e => {
			e.preventDefault();
			fileListWrap.classList.remove('dragover');
			const items = e.dataTransfer?.items;
			if (items && items.length) {
				const collected = [];
				const readEntry = entry => new Promise(resolve => {
					if (!entry) return resolve();
					if (entry.isFile) {
						entry.file(f => { collected.push(f); resolve(); }, () => resolve());
					} else if (entry.isDirectory) {
						const reader = entry.createReader();
						const readBatch = () => {
							reader.readEntries(async entries => {
								if (!entries.length) return resolve();
								for (const ent of entries) await readEntry(ent);
								readBatch();
							}, () => resolve());
						};
						readBatch();
					} else {
						resolve();
					}
				});
				const entries = Array.from(items).map(it => it.webkitGetAsEntry?.()).filter(Boolean);
				if (entries.length) {
					for (const ent of entries) await readEntry(ent);
					if (collected.length) {
						await handleBatchImport(collected);
						return;
					}
				}
			}
			if (e.dataTransfer?.files?.length) {
				await handleBatchImport(e.dataTransfer.files);
			}
		});
	}

	if (btnRemoveInvalid) {
		btnRemoveInvalid.addEventListener('click', () => removeInvalidFiles());
	}

	if (btnClear) {
		btnClear.addEventListener('click', async () => {
			const files = getFiles();
			if (!files.length) return;
			const ok = await openDialog(t('confirmClearQueue', { count: files.length }));
			if (ok) clearQueue();
		});
	}

	if (btnConvert) {
		btnConvert.addEventListener('click', async () => {
			const exts = getSelectedFormats();
			const ch = targetCubeSel ? targetCubeSel.value : '33';
			const files = getFiles();
			const valid = files.filter(item => !item.errorKey && !item.errorRaw && hasAnyValidTask(item, exts, ch));
			if (!valid.length) return;
			btnConvert.disabled = true;
			try {
				await runBatchExport({
					valid,
					totalFilesCount: files.length,
					exts,
					ch,
					onStatus: (msg, type, key, vars, pct) => {
						if (type === 'success') {
							valid.forEach(it => { it.isConverted = true; });
						}
						setStatus(msg, type, key, vars, pct);
					}
				});
			} finally {
				renderQueue();
			}
		});
	}

	if (btnUploadPhoto && photoInput) {
		btnUploadPhoto.addEventListener('click', () => {
			photoInput.value = '';
			photoInput.click();
		});
		photoInput.addEventListener('change', e => {
			if (e.target.files && e.target.files.length) {
				loadUserPhotos(e.target.files);
			}
		});
	}

	if (btnRemoveAllPhotos) {
		btnRemoveAllPhotos.addEventListener('click', async () => {
			const photos = getUserPhotos();
			if (!photos.length) return;
			const ok = await openDialog(t('confirmRemoveAllPhotos', { count: photos.length }));
			if (ok) {
				clearUserPhotos();
				rebuildPhotoOptions();
				syncChartPicker();
				if (!isPreviewDisabled() && chartSel) {
					const firstId = getFirstEnabledChartId();
					if (firstId) {
						chartSel.value = firstId;
						loadTestChart(firstId);
					}
				}
			}
		});
	}

	window.addEventListener('dragover', e => {
		e.preventDefault();
	});
	window.addEventListener('drop', e => {
		e.preventDefault();
	});

	initGlobalShortcuts({ chartSel, btnRemovePhoto, btnConvert });

	requestAnimationFrame(() => hidePreloader());

	const SEEN_VERSION_KEY = 'aura_lut_seen_version_v1';
	const RELOAD_GUARD_KEY = 'aura_lut_reload_ver_v1';
	let latestVersion = APP_VERSION;
	try {
		const res = await fetch(`./js/core/app-constants.js?t=${Date.now()}`, { cache: 'no-store' });
		if (res.ok) {
			const src = await res.text();
			const m = src.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
			if (m && m[1]) latestVersion = m[1];
		}
	} catch {}

	if (latestVersion !== APP_VERSION) {
		let alreadyReloadedFor = null;
		try { alreadyReloadedFor = sessionStorage.getItem(RELOAD_GUARD_KEY); } catch {}
		if (alreadyReloadedFor !== latestVersion) {
			try { sessionStorage.setItem(RELOAD_GUARD_KEY, latestVersion); } catch {}
			const curLang = localStorage.getItem('lang') || 'en';
			const urlsToBust = [
				'./index.html',
				'./assets/style.css',
				'./assets/docs.css',
				'./js/app.js',
				'./js/core/app-constants.js',
				'./js/core/i18n.js',
				`./locales/${curLang}.js`,
				'./locales/en.js'
			];
			await Promise.allSettled(urlsToBust.map(u => fetch(u, { cache: 'reload' })));
			window.location.reload();
			return;
		}
	}

	let seenVersion = null;
	try { seenVersion = localStorage.getItem(SEEN_VERSION_KEY); } catch {}
	if (!seenVersion) {
		try { localStorage.setItem(SEEN_VERSION_KEY, latestVersion); } catch {}
	} else if (seenVersion !== latestVersion) {
		try { localStorage.setItem(SEEN_VERSION_KEY, latestVersion); } catch {}
		setTimeout(async () => {
			const showChangelog = await openDialog(t('updateNewVersionBody'), {
				title: t('updateNewVersionTitle', { version: latestVersion }),
				icon: 'dialogStar'
			});
			if (showChangelog) openDocs('changelog');
		}, 450);
	}

	if (window.location.search.includes('v=')) {
		const cleanUrl = window.location.pathname + window.location.hash;
		window.history.replaceState(null, '', cleanUrl);
	}

	let storageWarnShown = false;
	const warnStorageOnce = () => {
		if (storageWarnShown) return;
		storageWarnShown = true;
		setTimeout(() => {
			if (!isDialogOpen()) {
				openDialog(t('warnStorageUnavailable'), {
					icon: 'warn',
					singleButton: true
				});
			}
		}, 550);
	};

	setStorageErrorHandler(warnStorageOnce);

	checkStorageAvailability().then(status => {
		if (!status.available) {
			warnStorageOnce();
		}
	});
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', () => {
		initApp().catch(err => {
			console.error(err);
			hidePreloader();
		});
	});
} else {
	initApp().catch(err => {
		console.error(err);
		hidePreloader();
	});
}
