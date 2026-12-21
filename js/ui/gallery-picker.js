import { t } from '@core/i18n.js';
import { ICONS } from '@ui/gfx-glyphs.js';
import { getSavedValue, saveSettingValue } from '@core/local-settings.js';
import { getUserPhotos, renderChartThumbUrl, reorderUserPhotos } from '@core/preview-engine.js';

const disabledIds = new Set();
const savedGroupEnabled = {
	charts: null,
	photos: null
};
let pickerWrap = null;
let pickerBtn = null;
let pickerMenu = null;
let selectElRef = null;
let isOpen = false;
let isDraggingPhoto = false;
let suppressCardClick = false;

function getBuiltInIds() {
	if (!selectElRef) return ['cine', 'checker', 'skins', 'wheels', 'vector', 'zones', 'clipping', 'banding'];
	return Array.from(selectElRef.options)
		.filter(o => o.dataset.userPhoto !== '1')
		.map(o => o.value);
}

function decodeTokenList(list, photos) {
	const out = [];
	if (!Array.isArray(list)) return out;
	list.forEach(token => {
		const s = String(token);
		if (s.startsWith('photo_sig:')) {
			const sig = s.slice('photo_sig:'.length);
			const match = photos.find(p => p.sig === sig);
			if (match) out.push(match.id);
		} else if (!s.startsWith('photo_')) {
			out.push(s);
		}
	});
	return out;
}

function encodeIdList(ids, photos) {
	const tokens = [];
	ids.forEach(id => {
		if (id.startsWith('photo_')) {
			const p = photos.find(x => x.id === id);
			if (p && p.sig) tokens.push(`photo_sig:${p.sig}`);
		} else {
			tokens.push(id);
		}
	});
	return tokens;
}

function loadSavedDisabledCharts() {
	const saved = getSavedValue('activeCharts', null);
	const photos = getUserPhotos();
	if (Array.isArray(saved)) {
		disabledIds.clear();
		decodeTokenList(saved, photos).forEach(id => disabledIds.add(id));
		savedGroupEnabled.charts = null;
		savedGroupEnabled.photos = null;
	} else if (saved && typeof saved === 'object') {
		disabledIds.clear();
		decodeTokenList(saved.disabled, photos).forEach(id => disabledIds.add(id));
		savedGroupEnabled.charts = Array.isArray(saved.groupCharts) ? decodeTokenList(saved.groupCharts, photos) : null;
		savedGroupEnabled.photos = Array.isArray(saved.groupPhotos) ? decodeTokenList(saved.groupPhotos, photos) : null;
	}
	const builtIn = getBuiltInIds();
	const enabledBuiltIn = builtIn.filter(id => !disabledIds.has(id));
	const enabledPhotos = photos.filter(p => !disabledIds.has(p.id));
	if (enabledBuiltIn.length === 0 && enabledPhotos.length === 0 && builtIn.length > 0) {
		disabledIds.delete(builtIn[0]);
		persistDisabledCharts();
	}
}

function persistDisabledCharts() {
	const photos = getUserPhotos();
	saveSettingValue('activeCharts', {
		disabled: encodeIdList(Array.from(disabledIds), photos),
		groupCharts: Array.isArray(savedGroupEnabled.charts) ? encodeIdList(savedGroupEnabled.charts, photos) : null,
		groupPhotos: Array.isArray(savedGroupEnabled.photos) ? encodeIdList(savedGroupEnabled.photos, photos) : null
	});
}

export function reapplySavedPhotoStates() {
	loadSavedDisabledCharts();
	syncChartPicker();
}

export function syncDisabledChartsFromSettings(enabled) {
	if (enabled) {
		persistDisabledCharts();
	}
}

function createCornerInfoTip(tipKey) {
	const infoWrap = document.createElement('span');
	infoWrap.className = 'help-tip chart-card-corner-btn chart-card-info';
	infoWrap.innerHTML = ICONS.info;

	let portalTip = null;
	let showTimer = null;

	const showTip = () => {
		clearTimeout(showTimer);
		showTimer = setTimeout(() => {
			if (!portalTip) {
				portalTip = document.createElement('span');
				portalTip.className = 'tooltip-box tooltip-fixed chart-portal-tip';
				portalTip.innerHTML = t(tipKey);
				document.body.appendChild(portalTip);
			}
			const rect = infoWrap.getBoundingClientRect();
			const tipW = portalTip.offsetWidth || 310;
			const tipH = portalTip.offsetHeight || 80;
			const left = Math.max(12, Math.min(window.innerWidth - tipW - 12, rect.right - tipW));
			const top = rect.top - tipH - 8 >= 12 ? (rect.top - tipH - 8) : (rect.bottom + 8);
			portalTip.style.left = left + 'px';
			portalTip.style.top = top + 'px';
			requestAnimationFrame(() => {
				if (portalTip) {
					portalTip.style.opacity = '1';
					portalTip.style.visibility = 'visible';
					portalTip.style.transform = 'translateY(0)';
				}
			});
		}, 100);
	};

	const hideTip = () => {
		clearTimeout(showTimer);
		if (portalTip) {
			const el = portalTip;
			portalTip = null;
			el.style.opacity = '0';
			el.style.visibility = 'hidden';
			el.style.transform = 'translateY(4px)';
			setTimeout(() => el.remove(), 160);
		}
	};

	infoWrap.addEventListener('mouseenter', showTip);
	infoWrap.addEventListener('mouseleave', hideTip);
	infoWrap.addEventListener('click', e => e.stopPropagation());
	return infoWrap;
}

function createBtnInfoTip(tipKey) {
	const infoWrap = document.createElement('span');
	infoWrap.className = 'help-tip custom-select-info is-in-btn';
	infoWrap.innerHTML = ICONS.info;

	const tipBox = document.createElement('span');
	tipBox.className = 'tooltip-box tooltip-fixed';
	tipBox.innerHTML = t(tipKey);

	const positionTip = () => {
		const rect = infoWrap.getBoundingClientRect();
		const tipW = tipBox.offsetWidth || 310;
		const tipH = tipBox.offsetHeight || 80;
		const left = Math.max(12, Math.min(window.innerWidth - tipW - 12, rect.right - tipW));
		const top = rect.top - tipH - 8 >= 12 ? (rect.top - tipH - 8) : (rect.bottom + 8);
		tipBox.style.left = left + 'px';
		tipBox.style.top = top + 'px';
	};

	infoWrap.addEventListener('mouseenter', positionTip);
	infoWrap.addEventListener('click', e => e.stopPropagation());
	infoWrap.appendChild(tipBox);
	return infoWrap;
}

function attachPhotoCardDrag(card, gridEl, photoIndex) {
	card.classList.add('is-photo-draggable');

	card.addEventListener('pointerdown', e => {
		if (e.button !== 0 && e.pointerType === 'mouse') return;
		if (e.target.closest('.chart-card-toggle, .chart-card-corner-btn')) return;

		const photos = getUserPhotos();
		if (2 > photos.length) return;

		const startX = e.clientX;
		const startY = e.clientY;
		let started = false;
		let curIndex = photoIndex;
		let baseLeft = 0;
		let baseTop = 0;
		let slotCenters = [];

		const getCards = () => Array.from(gridEl.querySelectorAll('.chart-thumb-card'));
		const previewPanel = pickerWrap ? pickerWrap.closest('.preview-panel') : null;

		const onMove = ev => {
			let dx = ev.clientX - startX;
			let dy = ev.clientY - startY;

			if (!started) {
				if (6 > Math.hypot(dx, dy)) return;
				started = true;
				isDraggingPhoto = true;
				suppressCardClick = true;
				const r = card.getBoundingClientRect();
				baseLeft = r.left;
				baseTop = r.top;
				slotCenters = getCards().map(el => {
					const sr = el.getBoundingClientRect();
					return { cx: sr.left + sr.width / 2, cy: sr.top + sr.height / 2 };
				});
				gridEl.classList.add('is-reordering');
				card.classList.add('is-drag-lifted');
				if (previewPanel) previewPanel.classList.add('is-dragging-card');
			}

			if (pickerMenu) {
				const mRect = pickerMenu.getBoundingClientRect();
				const cW = card.offsetWidth || 120;
				const cH = card.offsetHeight || 80;
				const minLeft = mRect.left + 6;
				const maxLeft = mRect.right - cW - 6;
				const minTop = mRect.top + 6;
				const maxTop = mRect.bottom - cH - 6;
				const targetLeft = Math.max(minLeft, Math.min(maxLeft, baseLeft + dx));
				const targetTop = Math.max(minTop, Math.min(maxTop, baseTop + dy));
				dx = targetLeft - baseLeft;
				dy = targetTop - baseTop;
			}

			const curRect = card.getBoundingClientRect();
			const shiftX = (baseLeft + dx) - curRect.left;
			const shiftY = (baseTop + dy) - curRect.top;
			const prevTx = Number(card.dataset.tx || 0);
			const prevTy = Number(card.dataset.ty || 0);
			const nextTx = prevTx + shiftX;
			const nextTy = prevTy + shiftY;
			card.dataset.tx = String(nextTx);
			card.dataset.ty = String(nextTy);
			card.style.transform = `translate(${nextTx}px, ${nextTy}px)`;

			const cards = getCards();
			let targetIndex = curIndex;
			let bestDist = Infinity;
			slotCenters.forEach((slot, idx) => {
				const dist = Math.hypot(ev.clientX - slot.cx, ev.clientY - slot.cy);
				if (bestDist > dist) {
					bestDist = dist;
					targetIndex = idx;
				}
			});

			if (targetIndex !== curIndex) {
				const beforeRects = new Map();
				cards.forEach(c => {
					if (c !== card) beforeRects.set(c, c.getBoundingClientRect());
				});

				if (targetIndex > curIndex) {
					gridEl.insertBefore(card, cards[targetIndex].nextSibling);
				} else {
					gridEl.insertBefore(card, cards[targetIndex]);
				}
				curIndex = targetIndex;

				const afterRect = card.getBoundingClientRect();
				const adjTx = (baseLeft + dx) - afterRect.left + Number(card.dataset.tx || 0);
				const adjTy = (baseTop + dy) - afterRect.top + Number(card.dataset.ty || 0);
				card.dataset.tx = String(adjTx);
				card.dataset.ty = String(adjTy);
				card.style.transform = `translate(${adjTx}px, ${adjTy}px)`;

				beforeRects.forEach((oldR, other) => {
					const newR = other.getBoundingClientRect();
					const invX = oldR.left - newR.left;
					const invY = oldR.top - newR.top;
					if (invX || invY) {
						other.style.transition = 'none';
						other.style.transform = `translate(${invX}px, ${invY}px)`;
						void other.offsetWidth;
						other.style.transition = '';
						other.style.transform = '';
					}
				});
			}
		};

		const onUp = () => {
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
			window.removeEventListener('pointercancel', onUp);

			if (!started) return;

			isDraggingPhoto = false;
			if (previewPanel) previewPanel.classList.remove('is-dragging-card');
			gridEl.classList.remove('is-reordering');
			card.classList.remove('is-drag-lifted');
			delete card.dataset.tx;
			delete card.dataset.ty;
			card.style.transform = '';

			if (curIndex !== photoIndex) {
				reorderUserPhotos(photoIndex, curIndex);
			}
			setTimeout(() => {
				suppressCardClick = false;
			}, 40);
		};

		window.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp);
		window.addEventListener('pointercancel', onUp);
	});
}

function buildThumbCard({ id, label, thumbUrl, isSelected, isPhoto, tipKey }) {
	const isDisabled = disabledIds.has(id);
	const card = document.createElement('div');
	card.className = 'chart-thumb-card'
		+ (isSelected ? ' is-selected' : '')
		+ (isDisabled ? ' is-excluded' : '');
	card.setAttribute('role', 'option');
	card.setAttribute('aria-selected', String(isSelected));

	const img = document.createElement('img');
	img.className = 'chart-thumb-img';
	img.src = thumbUrl;
	img.alt = label;
	img.draggable = false;
	card.appendChild(img);

	const shade = document.createElement('div');
	shade.className = 'chart-thumb-shade';
	card.appendChild(shade);

	const titleBar = document.createElement('div');
	titleBar.className = 'chart-thumb-title';
	titleBar.textContent = label;
	card.appendChild(titleBar);

	const totalCount = selectElRef ? selectElRef.options.length : 8;
	const enabledCount = Math.max(0, totalCount - disabledIds.size);
	const isLastEnabled = !isDisabled && enabledCount <= 1;

	const toggleLabel = document.createElement('label');
	toggleLabel.className = 'chart-card-toggle' + (isLastEnabled ? ' is-locked' : '');
	toggleLabel.addEventListener('click', e => e.stopPropagation());

	const chk = document.createElement('input');
	chk.type = 'checkbox';
	chk.checked = !isDisabled;
	chk.disabled = isLastEnabled;
	chk.addEventListener('change', () => {
		savedGroupEnabled[isPhoto ? 'photos' : 'charts'] = null;
		if (!chk.checked) {
			const curTotal = selectElRef ? selectElRef.options.length : 8;
			if (curTotal - disabledIds.size <= 1) {
				chk.checked = true;
				return;
			}
			disabledIds.add(id);
			persistDisabledCharts();

			if (selectElRef && selectElRef.value === id) {
				const nextIdx = getNextEnabledChartIndex(selectElRef, 1);
				if (nextIdx >= 0 && nextIdx !== selectElRef.selectedIndex) {
					selectElRef.selectedIndex = nextIdx;
					selectElRef.dispatchEvent(new Event('change', { bubbles: true }));
					return;
				}
			}
		} else {
			disabledIds.delete(id);
			persistDisabledCharts();
		}
		syncChartPicker();
	});

	const slider = document.createElement('span');
	slider.className = 'toggle-switch toggle-switch-mini';
	toggleLabel.append(chk, slider);
	card.appendChild(toggleLabel);

	if (isPhoto) {
		const delBtn = document.createElement('button');
		delBtn.type = 'button';
		delBtn.className = 'chart-card-corner-btn chart-card-recycle';
		delBtn.innerHTML = ICONS.trash;
		delBtn.addEventListener('click', e => {
			e.stopPropagation();
			disabledIds.delete(id);
			if (selectElRef) {
				selectElRef.dispatchEvent(new CustomEvent('photo-remove-req', { detail: id }));
			}
		});
		card.appendChild(delBtn);
	} else if (tipKey) {
		card.appendChild(createCornerInfoTip(tipKey));
	}

	card.addEventListener('click', e => {
		e.stopPropagation();
		if (suppressCardClick || disabledIds.has(id) || !selectElRef) return;
		const idx = Array.from(selectElRef.options).findIndex(o => o.value === id);
		if (0 > idx) return;
		const changed = (selectElRef.selectedIndex !== idx);
		if (changed) {
			selectElRef.selectedIndex = idx;
			selectElRef.dispatchEvent(new Event('change', { bubbles: true }));
		}
		selectElRef.dispatchEvent(new CustomEvent('select-pick', { detail: { changed: changed } }));
		closeChartPicker();
	});

	return card;
}

export function syncChartPicker() {
	if (!selectElRef || !pickerBtn || !pickerMenu) return;

	const selectedOpt = selectElRef.options[selectElRef.selectedIndex];
	const isPhotoSel = Boolean(selectedOpt && selectedOpt.dataset.userPhoto === '1');
	const btnIcon = pickerBtn.querySelector('.custom-select-icon');
	const labelSpan = pickerBtn.querySelector('.custom-select-label');
	const btnInfoSlot = pickerBtn.querySelector('.custom-select-btn-info');

	if (btnIcon) {
		btnIcon.innerHTML = isPhotoSel ? ICONS.photo : ICONS.chart;
		btnIcon.classList.toggle('is-photo', isPhotoSel);
	}
	if (labelSpan) {
		labelSpan.textContent = selectedOpt ? selectedOpt.textContent.trim() : '';
	}
	if (btnInfoSlot) {
		btnInfoSlot.innerHTML = '';
		if (selectedOpt && selectedOpt.dataset.tip) {
			btnInfoSlot.appendChild(createBtnInfoTip(selectedOpt.dataset.tip));
			btnInfoSlot.classList.remove('hidden');
		} else {
			btnInfoSlot.classList.add('hidden');
		}
	}

	const buildSectionHeader = (titleText, groupKey, groupIds, otherGroupEnabledCount) => {
		const enabledInGroup = groupIds.filter(id => !disabledIds.has(id));
		const isGroupOn = enabledInGroup.length > 0;
		const isLocked = isGroupOn && otherGroupEnabledCount === 0;

		const headerRow = document.createElement('div');
		headerRow.className = 'keys-section-title chart-section-header';

		const titleSpan = document.createElement('span');
		titleSpan.textContent = titleText;

		const toggleLabel = document.createElement('label');
		toggleLabel.className = 'chart-section-toggle' + (isLocked ? ' is-locked' : '');
		toggleLabel.addEventListener('click', e => e.stopPropagation());

		const chk = document.createElement('input');
		chk.type = 'checkbox';
		chk.checked = isGroupOn;
		chk.disabled = isLocked;
		chk.addEventListener('change', () => {
			if (!chk.checked) {
				if (otherGroupEnabledCount === 0) {
					chk.checked = true;
					return;
				}
				savedGroupEnabled[groupKey] = enabledInGroup.slice();
				groupIds.forEach(id => disabledIds.add(id));
				persistDisabledCharts();

				if (selectElRef && disabledIds.has(selectElRef.value)) {
					const nextIdx = getNextEnabledChartIndex(selectElRef, 1);
					if (nextIdx >= 0 && nextIdx !== selectElRef.selectedIndex) {
						selectElRef.selectedIndex = nextIdx;
						selectElRef.dispatchEvent(new Event('change', { bubbles: true }));
						return;
					}
				}
			} else {
				const prev = savedGroupEnabled[groupKey];
				const validPrev = Array.isArray(prev) ? prev.filter(id => groupIds.includes(id)) : [];
				const toEnable = validPrev.length > 0 ? validPrev : groupIds;
				toEnable.forEach(id => disabledIds.delete(id));
				savedGroupEnabled[groupKey] = null;
				persistDisabledCharts();
			}
			syncChartPicker();
		});

		const slider = document.createElement('span');
		slider.className = 'toggle-switch toggle-switch-mini';
		toggleLabel.append(chk, slider);

		headerRow.append(titleSpan, toggleLabel);
		return headerRow;
	};

	pickerMenu.innerHTML = '';

	const photos = getUserPhotos();
	const chartIds = getBuiltInIds();
	const photoIds = photos.map(p => p.id);
	const enabledChartsCount = chartIds.filter(id => !disabledIds.has(id)).length;
	const enabledPhotosCount = photoIds.filter(id => !disabledIds.has(id)).length;

	const chartsSec = document.createElement('div');
	chartsSec.className = 'chart-picker-section';
	chartsSec.appendChild(buildSectionHeader(t('chartsSectionTitle'), 'charts', chartIds, enabledPhotosCount));

	const chartsGrid = document.createElement('div');
	chartsGrid.className = 'chart-picker-grid';

	Array.from(selectElRef.options).forEach((opt, idx) => {
		if (opt.dataset.userPhoto === '1') return;
		chartsGrid.appendChild(buildThumbCard({
			id: opt.value,
			label: opt.textContent.trim(),
			thumbUrl: renderChartThumbUrl(opt.value),
			isSelected: idx === selectElRef.selectedIndex,
			isPhoto: false,
			tipKey: opt.dataset.tip || null
		}));
	});

	chartsSec.appendChild(chartsGrid);
	pickerMenu.appendChild(chartsSec);

	if (photos.length > 0) {
		const photosSec = document.createElement('div');
		photosSec.className = 'chart-picker-section';
		photosSec.appendChild(buildSectionHeader(t('photosSectionTitle'), 'photos', photoIds, enabledChartsCount));

		const photosGrid = document.createElement('div');
		photosGrid.className = 'chart-picker-grid';

		photos.forEach((p, idx) => {
			const card = buildThumbCard({
				id: p.id,
				label: p.name,
				thumbUrl: p.thumbUrl || '',
				isSelected: selectElRef.value === p.id,
				isPhoto: true,
				tipKey: null
			});
			attachPhotoCardDrag(card, photosGrid, idx);
			photosGrid.appendChild(card);
		});

		photosSec.appendChild(photosGrid);
		pickerMenu.appendChild(photosSec);
	}
}

export function closeChartPicker() {
	document.querySelectorAll('.chart-portal-tip').forEach(el => el.remove());
	if (!pickerMenu || !pickerWrap || !pickerBtn || !isOpen) return;
	isOpen = false;
	pickerMenu.classList.add('hidden');
	pickerWrap.classList.remove('open', 'open-up');
	pickerBtn.setAttribute('aria-expanded', 'false');
}

function positionChartPickerMenu() {
	if (!pickerBtn || !pickerMenu) return;
	const rect = pickerBtn.getBoundingClientRect();
	const menuW = pickerMenu.offsetWidth || 576;
	const menuH = pickerMenu.offsetHeight || 320;

	const openUp = (window.innerHeight - rect.bottom < menuH + 12) && (rect.top > menuH + 12);
	pickerWrap.classList.toggle('open-up', openUp);

	const desiredLeft = rect.left + (rect.width - menuW) / 2;
	const clampedLeft = Math.max(12, Math.min(window.innerWidth - menuW - 12, desiredLeft));
	pickerMenu.style.left = `${clampedLeft - rect.left}px`;
}

function openChartPicker() {
	if (!pickerMenu || !pickerWrap || !pickerBtn) return;
	document.dispatchEvent(new Event('select-open'));
	syncChartPicker();
	isOpen = true;
	positionChartPickerMenu();
	pickerWrap.classList.add('open');
	pickerBtn.setAttribute('aria-expanded', 'true');
	void pickerMenu.offsetWidth;
	requestAnimationFrame(() => {
		if (isOpen) pickerMenu.classList.remove('hidden');
	});
}

export function getNextEnabledChartIndex(selectEl, dir) {
	const opts = Array.from(selectEl.options);
	const total = opts.length;
	if (!total) return -1;

	const cur = selectEl.selectedIndex >= 0 ? selectEl.selectedIndex : 0;
	for (let step = 1; total >= step; step++) {
		const idx = dir > 0
			? (cur + step) % total
			: (cur - step + total) % total;
		if (!disabledIds.has(opts[idx].value)) {
			return idx;
		}
	}
	return cur;
}

export function initChartPicker(selectEl) {
	if (!selectEl || selectEl.dataset.enhanced === '1') return;
	selectEl.dataset.enhanced = '1';
	selectElRef = selectEl;
	loadSavedDisabledCharts();

	pickerWrap = document.createElement('div');
	pickerWrap.className = 'custom-select chart-picker-wrap';

	pickerBtn = document.createElement('button');
	pickerBtn.type = 'button';
	pickerBtn.className = 'multi-select-btn';
	pickerBtn.setAttribute('aria-haspopup', 'listbox');
	pickerBtn.setAttribute('aria-expanded', 'false');

	const btnContent = document.createElement('div');
	btnContent.className = 'custom-select-btn-content';

	const btnIcon = document.createElement('span');
	btnIcon.className = 'custom-select-icon';

	const labelSpan = document.createElement('span');
	labelSpan.className = 'custom-select-label';
	btnContent.append(btnIcon, labelSpan);

	const btnInfoSlot = document.createElement('span');
	btnInfoSlot.className = 'custom-select-btn-info hidden';

	pickerBtn.append(btnContent, btnInfoSlot);
	pickerBtn.insertAdjacentHTML('beforeend', ICONS.chevronDown);

	pickerMenu = document.createElement('div');
	pickerMenu.className = 'chart-picker-menu hidden';
	pickerMenu.setAttribute('role', 'listbox');
	pickerMenu.addEventListener('click', e => e.stopPropagation());

	selectEl.parentNode.insertBefore(pickerWrap, selectEl);
	pickerWrap.append(selectEl, pickerBtn, pickerMenu);
	selectEl.classList.add('sr-only-select');

	pickerBtn.addEventListener('click', e => {
		e.stopPropagation();
		if (isOpen) closeChartPicker();
		else openChartPicker();
	});

	selectEl.addEventListener('change', syncChartPicker);

	if (disabledIds.has(selectEl.value)) {
		const nextIdx = getNextEnabledChartIndex(selectEl, 1);
		if (nextIdx >= 0) {
			selectEl.selectedIndex = nextIdx;
			selectEl.dispatchEvent(new Event('change', { bubbles: true }));
		}
	}

	const observer = new MutationObserver(syncChartPicker);
	observer.observe(selectEl, {
		childList: true,
		subtree: true,
		characterData: true
	});

	syncChartPicker();
}

document.addEventListener('click', () => {
	if (!isDraggingPhoto && !suppressCardClick) closeChartPicker();
});
document.addEventListener('select-open', closeChartPicker);
document.addEventListener('mouseleave', () => {
	if (!isDraggingPhoto) closeChartPicker();
});
window.addEventListener('blur', () => {
	if (!isDraggingPhoto) closeChartPicker();
});

document.addEventListener('mousemove', e => {
	if (!isOpen || isDraggingPhoto || !pickerWrap || !pickerMenu) return;
	if (4 >= e.clientX || 4 >= e.clientY || e.clientX >= window.innerWidth - 4 || e.clientY >= window.innerHeight - 4) {
		closeChartPicker();
		return;
	}
	const bRect = pickerWrap.getBoundingClientRect();
	const mRect = pickerMenu.getBoundingClientRect();
	const left = Math.min(bRect.left, mRect.left);
	const right = Math.max(bRect.right, mRect.right);
	const top = Math.min(bRect.top, mRect.top);
	const bottom = Math.max(bRect.bottom, mRect.bottom);

	const dx = e.clientX < left ? left - e.clientX : e.clientX > right ? e.clientX - right : 0;
	const dy = e.clientY < top ? top - e.clientY : e.clientY > bottom ? e.clientY - bottom : 0;

	if (Math.hypot(dx, dy) > 120) {
		closeChartPicker();
	}
});
