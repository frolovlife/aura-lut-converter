import { t } from '@core/i18n.js';
import { TEXT_LUT_EXTS, ICC_EXTS } from '@core/app-constants.js';
import { ICONS } from '@ui/gfx-glyphs.js';


let parsedFiles = [];
let nextFileId = 1;
let activeId = null;
let anchorId = null;
const selectedIds = new Set();
let suppressNextClick = false;

let els = {};
let hooks = {};

function syncQueueScrollAndMarquee() {
	if (!els.fileListEl) return;
	els.fileListEl.classList.toggle('has-scrollbar', els.fileListEl.scrollHeight > els.fileListEl.clientHeight);
	els.fileListEl.querySelectorAll('.file-item-left').forEach(wrap => {
		const nameEl = wrap.querySelector('.file-item-name');
		if (!nameEl) return;
		nameEl.classList.remove('is-scrolling');
		const availW = wrap.clientWidth;
		const diff = availW - nameEl.scrollWidth;
		if (diff < -2) {
			nameEl.style.setProperty('--scroll-dist', (diff - 6) + 'px');
			nameEl.classList.add('is-scrolling');
		}
	});
}

window.addEventListener('resize', syncQueueScrollAndMarquee);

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

	const slotTops = rowLayouts.map(r => r.top);
	const firstRow = rowLayouts[0];
	const secondRow = rowLayouts[1];
	const stride = secondRow ? (secondRow.top - firstRow.top) : (firstRow.height + 5);
	const movingRows = rowLayouts.filter(r => r.isMoving);
	const staticRows = rowLayouts.filter(r => !r.isMoving);
	const leadRow = movingRows.find(r => r.id === leadItem.id) || movingRows[0];
	const leadOrigTop = leadRow.top;
	const leadIdxInMoving = movingRows.indexOf(leadRow);

	let targetSlot = 0;
	for (let i = 0; i < staticRows.length; i++) {
		if (staticRows[i].top < leadOrigTop) targetSlot = i + 1;
	}

	const lastRow = rowLayouts[rowLayouts.length - 1];
	const listBottomLimit = lastRow ? (lastRow.top + lastRow.height) : listEl.scrollHeight;
	const initialSlot = targetSlot;
	let unlocked = false;

	const updatePositions = clientY => {
		const scrollDelta = listEl.scrollTop - startScrollTop;
		let dy = (clientY - startY) + scrollDelta;

		if (!unlocked && Math.abs(dy) >= stride * 0.45) {
			unlocked = true;
		}

		const minStackTop = leadOrigTop + dy - leadIdxInMoving * stride;
		const maxStackBottom = leadOrigTop + dy + (movingRows.length - 1 - leadIdxInMoving) * stride + leadRow.height;
		if (minStackTop < firstRow.top - stride * 0.6) {
			dy += (firstRow.top - stride * 0.6) - minStackTop;
		} else if (maxStackBottom > listBottomLimit) {
			dy -= maxStackBottom - listBottomLimit;
		}

		movingRows.forEach((row, mIdx) => {
			const stackTargetTop = leadOrigTop + dy + (mIdx - leadIdxInMoving) * stride;
			const offset = stackTargetTop - row.top;
			row.li.style.transform = `translate3d(0, ${offset}px, 0)`;
		});

		if (!unlocked) return;

		const leadNaturalTop = slotTops[initialSlot + leadIdxInMoving] ?? (firstRow.top + (initialSlot + leadIdxInMoving) * stride);
		const movedCenterY = leadNaturalTop + dy + leadRow.height * 0.5;
		let newSlot = 0;
		for (let i = 0; i < staticRows.length; i++) {
			const staticNaturalCenter = slotTops[i] + staticRows[i].height * 0.5;
			if (movedCenterY > staticNaturalCenter) {
				newSlot = i + 1;
			}
		}
		targetSlot = newSlot;

		staticRows.forEach((row, sIdx) => {
			const destSlot = sIdx >= targetSlot ? (sIdx + movingRows.length) : sIdx;
			const destTop = slotTops[destSlot] ?? (firstRow.top + destSlot * stride);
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

		movingRows.forEach((row, mIdx) => {
			const finalTop = firstRow.top + (targetSlot + mIdx) * stride;
			const offset = finalTop - row.top;
			row.li.classList.remove('is-drag-lifted');
			row.li.classList.add('is-drag-settling');
			row.li.style.transform = offset ? `translate3d(0, ${offset}px, 0)` : '';
		});

		setTimeout(() => {
			suppressNextClick = false;
			listEl.classList.remove('is-reordering');
			const reordered = staticItems.slice();
			reordered.splice(targetSlot, 0, ...movingItems);
			parsedFiles = reordered;
			renderQueue();
		}, 225);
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

function releaseItemMemory(item) {
	if (!item) return;
	item.floatRGB = null;
	item.curve1d = null;
	item.rawFile = null;
	if (item.extraLut) {
		item.extraLut.floatRGB = null;
		item.extraLut = null;
	}
}

export function clearQueue() {
	parsedFiles.forEach(releaseItemMemory);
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
			els.selectedBadge.innerHTML = `${t('listSelected', { count: selectedIds.size })} <span class="selected-badge-close" aria-hidden="true">${ICONS.badgeClose}</span>`;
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
	releaseItemMemory(parsedFiles[idx]);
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
	const kept = [];
	for (const x of parsedFiles) {
		if (selectedIds.has(x.id)) releaseItemMemory(x);
		else kept.push(x);
	}
	parsedFiles = kept;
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
	const { exts, ch, hasAnyValidTask } = hooks.getRenderState();
	const hasWarn = f => Boolean(f.warnings && f.warnings.length);
	const isItemClean = f => !f.errorKey && !f.errorRaw && hasAnyValidTask(f, exts, ch) && !hasWarn(f);

	const firstRemovedIdx = parsedFiles.findIndex(f => !isItemClean(f));
	if (0 > firstRemovedIdx) return;

	const validFiles = [];
	const removedIds = new Set();
	for (const f of parsedFiles) {
		if (isItemClean(f)) validFiles.push(f);
		else {
			removedIds.add(f.id);
			releaseItemMemory(f);
		}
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
	const rowStep = firstItem ? Math.max(1, Math.floor(els.fileListEl.clientHeight / (firstItem.offsetHeight + 5))) : 8;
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
	const { exts, lbl, ch, formatLabel, hasAnyValidTask, isNoOpConversion } = state;

	if (!parsedFiles.length) {
		els.fileListEl.innerHTML = '';
		els.emptyListHint?.classList.remove('hidden');
		if (els.countLabel) els.countLabel.textContent = t('queueEmptyHeader');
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
		const isDuplicateTask = !hasErr && !hasAnyValidTask(item, exts, ch);

		const li = document.createElement('li');
		li.dataset.id = String(item.id);
		li.className = 'file-item selectable'
			+ (selectedIds.has(item.id) ? ' marked' : '')
			+ (item.id === activeId ? ' active' : '')
			+ ((hasErr || isDuplicateTask) ? ' is-err' : '');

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
				const resolvedAnchorIdx = anchorId !== null ? parsedFiles.findIndex(x => x.id === anchorId) : -1;
				const startIdx = resolvedAnchorIdx >= 0 ? resolvedAnchorIdx : idx;
				const anchorFile = parsedFiles[startIdx];
				const shouldUnselect = Boolean(anchorFile && selectedIds.has(anchorFile.id));
				const from = Math.min(startIdx, idx);
				const to = Math.max(startIdx, idx);
				for (let i = from; to >= i; i++) {
					if (shouldUnselect) selectedIds.delete(parsedFiles[i].id);
					else selectedIds.add(parsedFiles[i].id);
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

		const lf = document.createElement('div');
		lf.className = 'file-item-left';

		const ns = document.createElement('span');
		ns.className = 'file-item-name';
		ns.textContent = item.name;
		ns.title = item.name;
		lf.appendChild(ns);

		const mt = document.createElement('span');
		mt.className = 'file-item-meta';

		const statusSlot = document.createElement('span');
		statusSlot.className = 'q-status';

		const attachStatusTip = (cls, innerHtml, tipHtml, isSingleLine = false) => {
			const wrap = document.createElement('span');
			wrap.className = `help-tip ${cls}`;
			wrap.tabIndex = 0;
			wrap.innerHTML = innerHtml;

			const tipBox = document.createElement('span');
			tipBox.className = isSingleLine ? 'tooltip-box tooltip-fixed tooltip-nowrap' : 'tooltip-box tooltip-fixed';
			tipBox.innerHTML = tipHtml;

			const positionTip = (anchorEl = wrap) => {
				if (!isSingleLine) {
					tipBox.style.width = '';
					const range = document.createRange();
					range.selectNodeContents(tipBox);
					const textW = range.getBoundingClientRect().width;
					if (textW > 0) {
						tipBox.style.width = (Math.ceil(textW) + 26) + 'px';
					}
				}
				const rect = anchorEl.getBoundingClientRect();
				tipBox.style.left = Math.max(12, rect.right - tipBox.offsetWidth) + 'px';
				tipBox.style.top = (rect.top - tipBox.offsetHeight - 8) + 'px';
			};

			wrap.addEventListener('mouseenter', () => positionTip(wrap));
			wrap.addEventListener('focus', () => positionTip(wrap));
			wrap.addEventListener('click', () => wrap.blur());
			wrap.addEventListener('mouseleave', () => wrap.blur());
			wrap.appendChild(tipBox);
			statusSlot.appendChild(wrap);

			mt.classList.add('has-status-tip');
			mt.addEventListener('mouseenter', () => {
				positionTip(mt);
				wrap.classList.add('is-forced-open');
			});
			mt.addEventListener('mouseleave', () => {
				wrap.classList.remove('is-forced-open');
			});
		};

		if (hasErr) {
			const errText = item.errorKey ? t(item.errorKey, item.errorVars) : item.errorRaw;
			mt.textContent = t('itemError');
			mt.classList.add('err');
			attachStatusTip('st-err-box', ICONS.queueErr, errText);
		} else if (isDuplicateTask) {
			mt.textContent = t('itemDuplicate');
			mt.classList.add('err');
			attachStatusTip('st-err-box', ICONS.queueErr, t('tipItemDuplicate', { fmt: formatLabel(exts.at(0)), src: item.autoLutSize }));
		} else {
			if (item.isLutFile) {
				let lutMeta = (item.bitDepthInfo || '').replace(/^\.(cube|3dl|csp|vlt|look|xmp|cms|1dlut|1dl|ilut|lut|txt|dat|alut|icc|icm|costylepack)/i, (_, ext) => ext.toUpperCase());
				let rawStr = (item.is1dLut || /\+\s*(?:3D|1D)\b/i.test(lutMeta)) ? lutMeta : `${lutMeta} ${item.autoLutSize}³`;
				rawStr = rawStr
					.replace(/\b1D\s*\((\d+)\)\s*\+\s*3D\b/i, '$1\u00A0(1D)')
					.replace(/\b1D\s*(?:→|->)\s*3D\s*\((\d+)\)(?:\s*\d+³)?/i, '$1\u00A0(1D)')
					.replace(/\s*\+\s*/g, ' ')
					.replace(/\bXMP\s+LUT\b/i, 'XMP\u00A0LUT')
					.trim();
				mt.textContent = rawStr.split(/ +/).join(' · ');
			} else {
				const parts = (item.bitDepthInfo || '').split(/\s+/);
				const bits = parts.at(0) || '';
				const ext = (parts.at(1) || '').toUpperCase();
				const tag = item.isObsClut ? ' (OBS)' : '';
				mt.textContent = [`${ext}${tag}`, bits, `${item.autoLutSize}³`].filter(Boolean).join(' · ');
			}
			const hasWarn = Boolean(item.warnings && item.warnings.length);
			mt.classList.add(hasWarn ? 'warn' : (item.isConverted ? 'done' : 'ok'));
			valid++;
			if (!hasWarn) clean++;
			totalTasks += exts.filter(f => !isNoOpConversion(item, f, ch)).length;

			if (hasWarn) {
				attachStatusTip('file-item-warn', ICONS.queueWarn, item.warnings.map(k => t(k)).join('<br><br>'));
			} else if (item.isConverted) {
				attachStatusTip('st-check', ICONS.queueDone, t('tipStatusDone'), true);
			} else if (item.isChecking) {
				attachStatusTip('st-wait', ICONS.queueWait, t('tipStatusChecking'), true);
			} else {
				attachStatusTip('st-dot-wrap', ICONS.queueReady, t('tipStatusReady'), true);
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

		li.append(lf, mt, statusSlot, del);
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
	syncQueueScrollAndMarquee();
	requestAnimationFrame(syncQueueScrollAndMarquee);
	hooks.onAfterRender?.();
}
