import { t } from '../core/i18n.js';
import { ICONS } from './glyphs.js';

const TEXT_LUT_EXTS = ['cube', '3dl', 'csp', 'vlt', 'look', 'xmp', '1dlut', '1dl', 'ilut', 'lut', 'txt', 'dat', 'alut'];
const ICC_EXTS = ['icc', 'icm'];

let parsedFiles = [];
let nextFileId = 1;
let activeId = null;
let anchorId = null;
const selectedIds = new Set();
let suppressNextClick = false;

let els = {};
let hooks = {};

function startLiveReorder(e, leadItem) {
	if (!els.fileListEl || parsedFiles.length < 2) return;
	const listEl = els.fileListEl;
	const startY = e.clientY;
	const startScrollTop = listEl.scrollTop;
	let started = false;
	let autoScrollRaf = null;
	let lastClientY = e.clientY;

	const movingSet = selectedIds.has(leadItem.id) ? new Set(selectedIds) : new Set([leadItem.id]);
	const allLis = Array.from(listEl.querySelectorAll('.file-item'));
	const movingItems = parsedFiles.filter(x => movingSet.has(x.id));
	const staticItems = parsedFiles.filter(x => !movingSet.has(x.id));
	if (!movingItems.length || !staticItems.length) return;

	const rowLayouts = allLis.map(li => {
		const id = Number(li.dataset.id);
		return {
			id,
			li,
			top: li.offsetTop,
			height: li.offsetHeight,
			isMoving: movingSet.has(id)
		};
	});

	const firstRow = rowLayouts[0];
	const secondRow = rowLayouts[1];
	const stride = secondRow ? (secondRow.top - firstRow.top) : (firstRow.height + 6);
	const groupHeight = movingItems.length * stride;
	const movingRows = rowLayouts.filter(r => r.isMoving);
	const staticRows = rowLayouts.filter(r => !r.isMoving);
	const leadRow = movingRows.find(r => r.id === leadItem.id) || movingRows[0];
	const leadOrigTop = leadRow.top;
	const leadIdxInMoving = movingRows.indexOf(leadRow);

	let targetSlot = 0;
	for (let i = 0; i < staticRows.length; i++) {
		if (staticRows[i].top < leadOrigTop) targetSlot = i + 1;
	}

	const updatePositions = clientY => {
		const scrollDelta = listEl.scrollTop - startScrollTop;
		const dy = (clientY - startY) + scrollDelta;

		movingRows.forEach((row, mIdx) => {
			const stackTargetTop = leadOrigTop + dy + (mIdx - leadIdxInMoving) * stride;
			const offset = stackTargetTop - row.top;
			row.li.style.transform = `translate3d(0, ${offset}px, 0)`;
		});

		const groupCenterY = leadOrigTop + dy + stride * 0.5;
		let newSlot = 0;
		for (let i = 0; i < staticRows.length; i++) {
			const naturalTop = firstRow.top + i * stride;
			if (groupCenterY > naturalTop + staticRows[i].height * 0.5) {
				newSlot = i + 1;
			}
		}
		targetSlot = newSlot;

		staticRows.forEach((row, sIdx) => {
			const destTop = firstRow.top + sIdx * stride + (sIdx >= targetSlot ? groupHeight : 0);
			const offset = destTop - row.top;
			row.li.style.transform = offset ? `translate3d(0, ${offset}px, 0)` : '';
		});
	};

	const tickAutoScroll = () => {
		if (!started) return;
		const rect = listEl.getBoundingClientRect();
		const edge = 36;
		let speed = 0;
		if (lastClientY < rect.top + edge) {
			speed = -Math.ceil(((rect.top + edge - lastClientY) / edge) * 10);
		} else if (lastClientY > rect.bottom - edge) {
			speed = Math.ceil(((lastClientY - (rect.bottom - edge)) / edge) * 10);
		}
		if (speed !== 0) {
			listEl.scrollTop += speed;
			updatePositions(lastClientY);
		}
		autoScrollRaf = requestAnimationFrame(tickAutoScroll);
	};

	const onMove = ev => {
		lastClientY = ev.clientY;
		if (!started) {
			if (Math.abs(ev.clientY - startY) < 4) return;
			started = true;
			suppressNextClick = true;
			listEl.classList.add('is-reordering');
			movingRows.forEach(r => r.li.classList.add('is-drag-lifted'));
			autoScrollRaf = requestAnimationFrame(tickAutoScroll);
		}
		ev.preventDefault();
		updatePositions(ev.clientY);
	};

	const onUp = () => {
		window.removeEventListener('pointermove', onMove);
		window.removeEventListener('pointerup', onUp);
		window.removeEventListener('pointercancel', onUp);
		if (autoScrollRaf) cancelAnimationFrame(autoScrollRaf);

		if (!started) return;
		setTimeout(() => { suppressNextClick = false; }, 0);
		listEl.classList.remove('is-reordering');
		const reordered = staticItems.slice();
		reordered.splice(targetSlot, 0, ...movingItems);
		parsedFiles = reordered;
		renderQueue();
	};

	window.addEventListener('pointermove', onMove, { passive: false });
	window.addEventListener('pointerup', onUp);
	window.addEventListener('pointercancel', onUp);
}

export function initQueue(domRefs, callbacks) {
	els = domRefs;
	hooks = callbacks;

	if (els.selectedBadge) {
		els.selectedBadge.addEventListener('click', () => {
			selectedIds.clear();
			syncSelectionUI();
		});
	}
}

export function getFiles() {
	return parsedFiles;
}

export function getActiveItem() {
	return parsedFiles.find(x => x.id === activeId) || null;
}

export function getSelectedCount() {
	return selectedIds.size;
}

export function clearSelection() {
	if (!selectedIds.size) return false;
	selectedIds.clear();
	syncSelectionUI();
	return true;
}

export function selectAllFiles() {
	if (!parsedFiles.length) return;
	parsedFiles.forEach(item => selectedIds.add(item.id));
	syncSelectionUI();
}

export function invertSelection() {
	if (!parsedFiles.length) return;
	parsedFiles.forEach(item => {
		if (selectedIds.has(item.id)) selectedIds.delete(item.id);
		else selectedIds.add(item.id);
	});
	syncSelectionUI();
}

export function clearQueue() {
	parsedFiles = [];
	activeId = null;
	anchorId = null;
	selectedIds.clear();
	hooks.onActiveChange?.(null);
	renderQueue();
	hooks.onEmpty?.();
}

export function upsertDecodedFile(sig, displayName, data) {
	const existingIdx = parsedFiles.findIndex(x => x.sig === sig);
	const id = existingIdx >= 0 ? parsedFiles[existingIdx].id : nextFileId++;
	const entry = {
		...data,
		id: id,
		sig: sig,
		name: displayName,
		baseName: displayName.replace(/\.[^/.]+$/, '')
	};
	if (existingIdx >= 0) parsedFiles[existingIdx] = entry;
	else parsedFiles.push(entry);
	return entry;
}

export function finalizeBatchImport() {
	const firstValid = parsedFiles.find(x => !x.errorKey && !x.errorRaw);
	const current = getActiveItem();
	const target = firstValid || current || parsedFiles.at(0) || null;
	if (target) {
		activeId = target.id;
		anchorId = target.id;
		hooks.onActiveChange?.(target);
	}
	renderQueue();
}

export function resolveUniqueDisplayName(rawName, excludeSig = null) {
	const isTaken = candidate => parsedFiles.some(x => x.sig !== excludeSig && x.name === candidate);
	if (!isTaken(rawName)) return rawName;
	const dot = rawName.lastIndexOf('.');
	const stem = dot > 0 ? rawName.slice(0, dot) : rawName;
	const ext = dot > 0 ? rawName.slice(dot) : '';
	let n = 2;
	while (isTaken(`${stem} (${n})${ext}`)) n++;
	return `${stem} (${n})${ext}`;
}

export function scrollActiveIntoView(instant = false) {
	const activeEl = els.fileListEl?.querySelector('.file-item.active');
	if (activeEl) {
		activeEl.scrollIntoView({ block: 'nearest', behavior: instant ? 'auto' : 'smooth' });
	}
}

export function syncSelectionUI() {
	if (!els.fileListEl) return;
	els.fileListEl.querySelectorAll('.file-item').forEach(li => {
		const id = Number(li.dataset.id);
		li.classList.toggle('active', id === activeId);
		li.classList.toggle('marked', selectedIds.has(id));
	});

	if (els.selectedBadge) {
		if (selectedIds.size > 0) {
			els.selectedBadge.innerHTML = `${t('listSelected', { count: selectedIds.size })} <span class="selected-badge-close" aria-hidden="true">×</span>`;
			els.selectedBadge.classList.remove('hidden');
		} else {
			els.selectedBadge.classList.add('hidden');
		}
	}
}

export function removeFileById(id) {
	const idx = parsedFiles.findIndex(x => x.id === id);
	if (0 > idx) return;
	const wasActive = (id === activeId);
	if (id === anchorId) anchorId = null;
	selectedIds.delete(id);
	parsedFiles.splice(idx, 1);

	if (wasActive) {
		const next = parsedFiles.at(idx) || parsedFiles.at(idx - 1) || null;
		activeId = next ? next.id : null;
		if (!anchorId && activeId) anchorId = activeId;
		hooks.onActiveChange?.(next);
	}
	renderQueue();
	if (!parsedFiles.length) {
		hooks.onEmpty?.();
	} else {
		scrollActiveIntoView(true);
	}
}

export function removeSelectedFiles() {
	if (!selectedIds.size) return;
	const firstRemovedIdx = parsedFiles.findIndex(x => selectedIds.has(x.id));
	const wasActiveRemoved = activeId !== null && selectedIds.has(activeId);
	if (anchorId !== null && selectedIds.has(anchorId)) anchorId = null;
	parsedFiles = parsedFiles.filter(x => !selectedIds.has(x.id));
	selectedIds.clear();

	if (!parsedFiles.length) {
		activeId = null;
		anchorId = null;
		hooks.onActiveChange?.(null);
		renderQueue();
		hooks.onEmpty?.();
		return;
	}

	if (wasActiveRemoved) {
		const nextIdx = Math.min(Math.max(0, firstRemovedIdx), parsedFiles.length - 1);
		const next = parsedFiles[nextIdx];
		activeId = next.id;
		if (!anchorId) anchorId = activeId;
		hooks.onActiveChange?.(next);
	}
	renderQueue();
	scrollActiveIntoView(true);
}

export function removeInvalidFiles() {
	if (!parsedFiles.length) return;
	const { exts, ch, isMatchFilter, hasAnyValidTask } = hooks.getRenderState();
	const hasWarn = f => Boolean(f.warnings && f.warnings.length);
	const isItemClean = f => !f.errorKey && !f.errorRaw && isMatchFilter(f) && hasAnyValidTask(f, exts, ch) && !hasWarn(f);

	const firstRemovedIdx = parsedFiles.findIndex(f => !isItemClean(f));
	if (0 > firstRemovedIdx) return;

	const validFiles = [];
	const removedIds = new Set();
	for (const f of parsedFiles) {
		if (isItemClean(f)) validFiles.push(f);
		else removedIds.add(f.id);
	}

	const wasActiveRemoved = activeId !== null && removedIds.has(activeId);
	if (anchorId !== null && removedIds.has(anchorId)) anchorId = null;
	removedIds.forEach(id => selectedIds.delete(id));
	parsedFiles = validFiles;

	if (!parsedFiles.length) {
		activeId = null;
		anchorId = null;
		hooks.onActiveChange?.(null);
		renderQueue();
		hooks.onEmpty?.();
		return;
	}

	if (wasActiveRemoved) {
		const nextIdx = Math.min(Math.max(0, firstRemovedIdx), parsedFiles.length - 1);
		const next = parsedFiles[nextIdx];
		activeId = next.id;
		if (!anchorId) anchorId = activeId;
		hooks.onActiveChange?.(next);
	}
	renderQueue();
	scrollActiveIntoView(true);
}

export function navigateQueue(key, repeat = false) {
	if (!parsedFiles.length) return;
	const len = parsedFiles.length;
	const curIdx = parsedFiles.findIndex(x => x.id === activeId);
	const firstItem = els.fileListEl?.querySelector('.file-item');
	const rowStep = firstItem ? Math.max(1, Math.floor(els.fileListEl.clientHeight / (firstItem.offsetHeight + 6))) : 8;
	let nextIdx = 0;

	if (key === 'Home') {
		nextIdx = 0;
	} else if (key === 'End') {
		nextIdx = len - 1;
	} else if (key === 'PageDown') {
		nextIdx = curIdx < 0 ? 0 : Math.min(len - 1, curIdx + rowStep);
	} else if (key === 'PageUp') {
		nextIdx = curIdx < 0 ? 0 : Math.max(0, curIdx - rowStep);
	} else if (curIdx >= 0) {
		nextIdx = key === 'ArrowDown'
			? (curIdx + 1) % len
			: (curIdx - 1 + len) % len;
	}

	const nextItem = parsedFiles[nextIdx];
	activeId = nextItem.id;
	anchorId = nextItem.id;
	hooks.onActiveChange?.(nextItem);
	syncSelectionUI();
	scrollActiveIntoView(repeat || key === 'PageUp' || key === 'PageDown' || key === 'Home' || key === 'End');
}

export function selectRangeByArrow(key, repeat = false) {
	if (!parsedFiles.length || activeId === null) return;
	if (selectedIds.has(activeId)) selectedIds.delete(activeId);
	else selectedIds.add(activeId);

	const curIdx = parsedFiles.findIndex(x => x.id === activeId);
	if (curIdx >= 0) {
		const nextIdx = key === 'ArrowDown'
			? Math.min(parsedFiles.length - 1, curIdx + 1)
			: Math.max(0, curIdx - 1);
		if (nextIdx !== curIdx) {
			const nextItem = parsedFiles[nextIdx];
			activeId = nextItem.id;
			anchorId = nextItem.id;
			hooks.onActiveChange?.(nextItem);
		}
	}
	syncSelectionUI();
	scrollActiveIntoView(repeat);
}

export function toggleInsertSelection(repeat = false) {
	selectRangeByArrow('ArrowDown', repeat);
}

export function toggleActiveSelection() {
	if (!parsedFiles.length || activeId === null) return;
	if (selectedIds.has(activeId)) selectedIds.delete(activeId);
	else selectedIds.add(activeId);
	syncSelectionUI();
}

export function renderQueue() {
	if (!els.fileListEl) return;
	const state = hooks.getRenderState();
	const { exts, lbl, fv, ch, formatLabel, isMatchFilter, hasAnyValidTask, isNoOpConversion } = state;

	if (!parsedFiles.length) {
		els.fileListEl.innerHTML = '';
		els.emptyListHint?.classList.remove('hidden');
		if (els.countLabel) els.countLabel.textContent = t('listReady', { valid: 0, total: 0 });
		if (els.selectedBadge) els.selectedBadge.classList.add('hidden');
		if (els.btnRemoveInvalid) els.btnRemoveInvalid.classList.add('hidden');
		if (els.btnClear) els.btnClear.disabled = true;
		if (els.btnConvert) {
			els.btnConvert.disabled = true;
			els.btnConvert.textContent = t('btnConvertDefault');
		}
		return;
	}

	els.emptyListHint?.classList.add('hidden');
	if (els.btnClear) els.btnClear.disabled = false;
	els.fileListEl.innerHTML = '';
	let valid = 0, clean = 0, totalTasks = 0;

	parsedFiles.forEach((item, idx) => {
		const hasErr = Boolean(item.errorKey || item.errorRaw);
		const li = document.createElement('li');
		li.dataset.id = String(item.id);
		li.className = 'file-item selectable'
			+ (selectedIds.has(item.id) ? ' marked' : '')
			+ (item.id === activeId ? ' active' : '');

		li.addEventListener('pointerdown', e => {
			if (e.button !== 0 || e.shiftKey || e.ctrlKey || e.metaKey) return;
			if (e.target.closest('.remove-btn') || e.target.closest('.help-tip')) return;
			startLiveReorder(e, item);
		});

		li.addEventListener('click', e => {
			if (suppressNextClick) {
				suppressNextClick = false;
				return;
			}
			if (e.target.closest('.help-tip')) return;
			if (e.shiftKey) {
				e.preventDefault();
				const startIdx = anchorId !== null ? parsedFiles.findIndex(x => x.id === anchorId) : idx;
				const from = Math.min(startIdx >= 0 ? startIdx : idx, idx);
				const to = Math.max(startIdx >= 0 ? startIdx : idx, idx);
				if (!e.ctrlKey && !e.metaKey) selectedIds.clear();
				for (let i = from; to >= i; i++) {
					selectedIds.add(parsedFiles[i].id);
				}
			} else if (e.ctrlKey || e.metaKey) {
				if (selectedIds.has(item.id)) selectedIds.delete(item.id);
				else selectedIds.add(item.id);
				anchorId = item.id;
			} else {
				anchorId = item.id;
			}
			activeId = item.id;
			hooks.onActiveChange?.(item);
			syncSelectionUI();
		});

		const ext = (item.srcExt || item.name.split('.').pop() || '').toLowerCase();
		const isIccIcon = ICC_EXTS.includes(ext);
		const isXmpIcon = ext === 'xmp' || Boolean(item.isXmp);
		const isLutIcon = !isIccIcon && !isXmpIcon && (item.isLutFile || TEXT_LUT_EXTS.includes(ext));
		const isImgIcon = !isIccIcon && !isXmpIcon && !isLutIcon && (ext === 'png' || ext === 'tif' || ext === 'tiff');

		const lf = document.createElement('div');
		lf.className = 'file-item-left';

		const ic = document.createElement('span');
		ic.className = 'file-item-type';
		ic.innerHTML = isIccIcon ? ICONS.fileIcc : isXmpIcon ? ICONS.fileXmp : isLutIcon ? ICONS.fileLut : isImgIcon ? ICONS.fileImg : ICONS.fileDoc;

		const ns = document.createElement('span');
		ns.className = 'file-item-name';
		ns.textContent = item.name;
		ns.title = item.name;
		lf.append(ic, ns);

		const rt = document.createElement('div');
		rt.className = 'file-item-right';
		const mt = document.createElement('span');
		mt.className = 'file-item-meta';

		const attachRowTip = (cls, iconSvg, tipHtml) => {
			const wrap = document.createElement('span');
			wrap.className = `help-tip ${cls}`;
			wrap.tabIndex = 0;
			wrap.innerHTML = iconSvg;

			const tipBox = document.createElement('span');
			tipBox.className = 'tooltip-box tooltip-fixed';
			tipBox.innerHTML = tipHtml;

			const positionTip = () => {
				tipBox.style.width = '';
				const range = document.createRange();
				range.selectNodeContents(tipBox);
				const textW = range.getBoundingClientRect().width;
				if (textW > 0) {
					tipBox.style.width = Math.ceil(textW) + 'px';
				}
				const rect = wrap.getBoundingClientRect();
				tipBox.style.left = Math.max(12, rect.right - tipBox.offsetWidth) + 'px';
				tipBox.style.top = (rect.top - tipBox.offsetHeight - 8) + 'px';
			};

			wrap.addEventListener('mouseenter', positionTip);
			wrap.addEventListener('focus', positionTip);
			wrap.appendChild(tipBox);
			rt.appendChild(wrap);
		};

		if (hasErr) {
			const errText = item.errorKey ? t(item.errorKey, item.errorVars) : item.errorRaw;
			mt.textContent = t('itemError');
			mt.classList.add('err');
			attachRowTip('file-item-err', ICONS.errCross, errText);
		} else if (!isMatchFilter(item)) {
			mt.textContent = t('itemFiltered');
			mt.classList.add('err');
			attachRowTip('file-item-ban', ICONS.caution, t('tipItemFiltered', { src: item.autoLutSize, dst: fv }));
		} else if (!hasAnyValidTask(item, exts, ch)) {
			mt.textContent = t('itemDuplicate');
			mt.classList.add('err');
			attachRowTip('file-item-ban', ICONS.caution, t('tipItemDuplicate', { fmt: formatLabel(exts.at(0)), src: item.autoLutSize }));
		} else {
			if (item.isLutFile) {
				const lutMeta = (item.bitDepthInfo || '').replace(/^\.(cube|3dl|csp|vlt|look|xmp|1dlut|1dl|ilut|lut|txt|dat|alut)/i, (_, ext) => ext.toUpperCase());
				mt.textContent = /\+\s*(?:3D|1D)\b/i.test(lutMeta) ? lutMeta : `${lutMeta} ${item.autoLutSize}³`;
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
			if (!hasWarn) clean++;
			totalTasks += exts.filter(f => !isNoOpConversion(item, f, ch)).length;

			if (hasWarn) {
				attachRowTip('file-item-warn', ICONS.warning, item.warnings.map(k => t(k)).join('<br><br>'));
			}
		}

		const del = document.createElement('button');
		del.type = 'button';
		del.className = 'remove-btn';
		del.textContent = '×';
		del.addEventListener('click', e => {
			e.stopPropagation();
			removeFileById(item.id);
		});

		rt.append(mt, del);
		li.append(lf, rt);
		els.fileListEl.appendChild(li);
	});

	if (els.countLabel) els.countLabel.textContent = t('listReady', { valid: valid, total: parsedFiles.length });
	if (els.btnRemoveInvalid) {
		els.btnRemoveInvalid.classList.toggle('hidden', clean === parsedFiles.length);
	}
	syncSelectionUI();
	if (els.btnConvert) {
		els.btnConvert.disabled = valid === 0;
		const fmtText = exts.length > 1 ? t('fmtSelectedMulti') : lbl;
		els.btnConvert.textContent = (valid === 1 && totalTasks === 1)
			? t('btnConvertSingle', { fmt: fmtText })
			: t('btnConvertBatch', { count: valid, fmt: fmtText });
	}
	hooks.onAfterRender?.();
}
