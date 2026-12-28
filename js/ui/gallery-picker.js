import { t } from '@core/i18n.js';
import { ICONS } from '@ui/gfx-glyphs.js';
import { getSavedValue, saveSettingValue } from '@core/local-settings.js';
import { getUserPhotos, renderChartThumbUrl, reorderUserPhotos, loadUserPhotos } from '@core/monitor-controller.js';

const disabledIds = new Set();
const savedGroupEnabled = {
	charts: null,
	photos: null
};

let selectElRef = null;
let chartsGridEl = null;
let photosGridEl = null;
let emptyPhotosEl = null;
let toggleChartsBtn = null;
let togglePhotosBtn = null;
let photoSecTitleEl = null;

let isDraggingPhoto = false;
let suppressCardClick = false;

function getBuiltInIds() {
	if (!selectElRef) return ['cine', 'checker', 'skins', 'wheels', 'vector', 'zones', 'clipping', 'banding', 'neon'];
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

export function closeChartPicker() {
	document.querySelectorAll('.chart-portal-tip').forEach(el => el.remove());
}

function createCornerInfoTip(tipKey) {
	const infoBtn = document.createElement('span');
	infoBtn.className = 't-info help-tip';
	infoBtn.tabIndex = 0;
	infoBtn.innerHTML = ICONS.tipInfo;

	let portalTip = null;
	let showTimer = null;

	const showTip = () => {
		clearTimeout(showTimer);
		showTimer = setTimeout(() => {
			if (!infoBtn.isConnected) return;
			if (!portalTip) {
				portalTip = document.createElement('span');
				portalTip.className = 'tooltip-box tooltip-fixed chart-portal-tip';
				portalTip.innerHTML = t(tipKey);
				document.body.appendChild(portalTip);
			}
			const rect = infoBtn.getBoundingClientRect();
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

	infoBtn.addEventListener('mouseenter', showTip);
	infoBtn.addEventListener('mouseleave', hideTip);
	infoBtn.addEventListener('focus', showTip);
	infoBtn.addEventListener('blur', hideTip);
	infoBtn.addEventListener('click', e => e.stopPropagation());
	return infoBtn;
}

function attachPhotoCardDrag(card, gridEl, photoIndex) {
	card.style.cursor = 'grab';

	card.addEventListener('pointerdown', e => {
		if (e.button !== 0 && e.pointerType === 'mouse') return;
		if (e.target.closest('.t-sw, .t-del, .t-info')) return;

		const photos = getUserPhotos();
		if (2 > photos.length) return;

		const startX = e.clientX;
		const startY = e.clientY;
		let started = false;
		let curIndex = photoIndex;
		let baseLeft = 0;
		let baseTop = 0;
		let slotCenters = [];

		const getCards = () => Array.from(gridEl.querySelectorAll('.thumb'));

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
				card.style.transition = 'none';
				card.style.zIndex = '25';
				card.style.cursor = 'grabbing';
				card.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.65), 0 0 0 1px #a7f3d0';
				card.style.borderColor = '#a7f3d0';
				card.style.pointerEvents = 'none';
			}

			const gRect = gridEl.getBoundingClientRect();
			const cW = card.offsetWidth || 80;
			const cH = card.offsetHeight || 54;
			const targetLeft = Math.max(gRect.left, Math.min(gRect.right - cW, baseLeft + dx));
			const targetTop = Math.max(gRect.top, Math.min(gRect.bottom - cH, baseTop + dy));
			dx = targetLeft - baseLeft;
			dy = targetTop - baseTop;

			const curRect = card.getBoundingClientRect();
			const nextTx = Number(card.dataset.tx || 0) + (baseLeft + dx - curRect.left);
			const nextTy = Number(card.dataset.ty || 0) + (baseTop + dy - curRect.top);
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
				const prevRects = new Map();
				cards.forEach(el => {
					if (el !== card) prevRects.set(el, el.getBoundingClientRect());
				});

				if (targetIndex > curIndex) {
					gridEl.insertBefore(card, cards[targetIndex].nextSibling);
				} else {
					gridEl.insertBefore(card, cards[targetIndex]);
				}
				curIndex = targetIndex;

				prevRects.forEach((prev, el) => {
					const next = el.getBoundingClientRect();
					const shiftX = prev.left - next.left;
					const shiftY = prev.top - next.top;
					if (shiftX || shiftY) {
						el.style.transition = 'none';
						el.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
						el.getBoundingClientRect();
						el.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
						el.style.transform = '';
					}
				});

				const afterRect = card.getBoundingClientRect();
				const adjTx = (baseLeft + dx) - afterRect.left + Number(card.dataset.tx || 0);
				const adjTy = (baseTop + dy) - afterRect.top + Number(card.dataset.ty || 0);
				card.dataset.tx = String(adjTx);
				card.dataset.ty = String(adjTy);
				card.style.transform = `translate(${adjTx}px, ${adjTy}px)`;
			}
		};

		const onUp = () => {
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
			window.removeEventListener('pointercancel', onUp);

			if (!started) return;

			isDraggingPhoto = false;
			card.style.cursor = 'grab';
			card.style.boxShadow = '';
			card.style.borderColor = '';
			card.style.pointerEvents = '';
			delete card.dataset.tx;
			delete card.dataset.ty;

			card.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
			card.style.transform = '';

			setTimeout(() => {
				card.style.zIndex = '';
				card.style.transition = '';
				if (curIndex !== photoIndex) {
					reorderUserPhotos(photoIndex, curIndex);
				}
				suppressCardClick = false;
			}, 505);
		};

		window.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp);
		window.addEventListener('pointercancel', onUp);
	});
}

function buildThumbCard({ id, label, thumbUrl, isSelected, isPhoto, tipKey }) {
	const isDisabled = disabledIds.has(id);
	const card = document.createElement('div');
	card.className = 'thumb'
		+ (isSelected ? ' active' : '')
		+ (isDisabled ? ' disabled' : '');
	card.dataset.id = id;

	const img = document.createElement('img');
	img.className = 'thumb-img';
	img.src = thumbUrl;
	img.alt = label;
	img.draggable = false;
	card.appendChild(img);

	const titleEl = document.createElement('span');
	titleEl.className = 't-lbl';
	titleEl.textContent = label;
	titleEl.title = label;
	card.appendChild(titleEl);

	const totalCount = selectElRef ? selectElRef.options.length : 9;
	const enabledCount = Math.max(0, totalCount - disabledIds.size);
	const isLastEnabled = !isDisabled && enabledCount <= 1;

	const sw = document.createElement('span');
	sw.className = 't-sw';
	if (isLastEnabled) {
		sw.style.opacity = '0.65';
		sw.style.cursor = 'not-allowed';
	}
	sw.addEventListener('click', e => {
		e.stopPropagation();
		const curDisabled = disabledIds.has(id);
		savedGroupEnabled[isPhoto ? 'photos' : 'charts'] = null;
		if (!curDisabled) {
			const curTotal = selectElRef ? selectElRef.options.length : 9;
			if (curTotal - disabledIds.size <= 1) return;
			disabledIds.add(id);
			persistDisabledCharts();

			if (selectElRef && selectElRef.value === id) {
				const nextIdx = getFallbackEnabledChartIndex(selectElRef);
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
	card.appendChild(sw);

	if (isPhoto) {
		const delBtn = document.createElement('button');
		delBtn.type = 'button';
		delBtn.className = 't-del';
		delBtn.innerHTML = ICONS.close;
		delBtn.addEventListener('click', e => {
			e.stopPropagation();
			disabledIds.delete(id);
			persistDisabledCharts();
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
	});

	return card;
}

function syncGroupSwitch(btnEl, groupKey, groupIds, otherGroupEnabledCount) {
	if (!btnEl) return;
	const enabledInGroup = groupIds.filter(id => !disabledIds.has(id));
	const isGroupOn = enabledInGroup.length > 0;
	const isLocked = isGroupOn && otherGroupEnabledCount === 0;

	btnEl.classList.toggle('off', !isGroupOn);
	btnEl.style.opacity = isLocked ? '0.6' : '';
	btnEl.style.cursor = isLocked ? 'not-allowed' : 'pointer';

	btnEl.onclick = e => {
		e.stopPropagation();
		if (!groupIds.length) return;
		if (isGroupOn) {
			if (otherGroupEnabledCount === 0) return;
			savedGroupEnabled[groupKey] = enabledInGroup.slice();
			groupIds.forEach(id => disabledIds.add(id));
			persistDisabledCharts();

			if (selectElRef && disabledIds.has(selectElRef.value)) {
				const nextIdx = getFallbackEnabledChartIndex(selectElRef);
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
	};
}

export function syncChartPicker() {
	if (!selectElRef) return;

	const photos = getUserPhotos();
	const chartIds = getBuiltInIds();
	const photoIds = photos.map(p => p.id);
	const enabledChartsCount = chartIds.filter(id => !disabledIds.has(id)).length;
	const enabledPhotosCount = photoIds.filter(id => !disabledIds.has(id)).length;

	syncGroupSwitch(toggleChartsBtn, 'charts', chartIds, enabledPhotosCount);
	syncGroupSwitch(togglePhotosBtn, 'photos', photoIds, enabledChartsCount);

	if (chartsGridEl) {
		const chartOpts = Array.from(selectElRef.options).filter(o => o.dataset.userPhoto !== '1');
		const existingCards = Array.from(chartsGridEl.children);
		const canReuse = existingCards.length === chartOpts.length
			&& existingCards.every((el, i) => el.dataset.id === chartOpts[i].value);

		if (canReuse) {
			const totalEnabled = Math.max(0, selectElRef.options.length - disabledIds.size);
			chartOpts.forEach((opt, i) => {
				const card = existingCards[i];
				const isSelected = selectElRef.options[selectElRef.selectedIndex] === opt;
				const isDisabled = disabledIds.has(opt.value);
				const isLastEnabled = !isDisabled && totalEnabled <= 1;
				card.classList.toggle('active', isSelected);
				card.classList.toggle('disabled', isDisabled);
				const sw = card.querySelector('.t-sw');
				if (sw) {
					sw.style.opacity = isLastEnabled ? '0.65' : '';
					sw.style.cursor = isLastEnabled ? 'not-allowed' : '';
				}
				const lbl = card.querySelector('.t-lbl');
				if (lbl) {
					const text = opt.textContent.trim();
					lbl.textContent = text;
					lbl.title = text;
				}
			});
		} else {
			closeChartPicker();
			chartsGridEl.innerHTML = '';
			chartOpts.forEach(opt => {
				const isSelected = selectElRef.options[selectElRef.selectedIndex] === opt;
				chartsGridEl.appendChild(buildThumbCard({
					id: opt.value,
					label: opt.textContent.trim(),
					thumbUrl: renderChartThumbUrl(opt.value),
					isSelected,
					isPhoto: false,
					tipKey: opt.dataset.tip || null
				}));
			});
		}
	}

	if (photoSecTitleEl) {
		photoSecTitleEl.textContent = t('galPhotosTitleCount', { count: photos.length, max: 15 });
	}

	if (togglePhotosBtn) {
		togglePhotosBtn.style.visibility = photos.length > 0 ? 'visible' : 'hidden';
	}

	if (photosGridEl && emptyPhotosEl) {
		if (photos.length === 0) {
			photosGridEl.innerHTML = '';
			photosGridEl.classList.add('hidden');
			emptyPhotosEl.classList.remove('hidden');
		} else {
			emptyPhotosEl.classList.add('hidden');
			photosGridEl.classList.remove('hidden');
			const existingPhotoCards = Array.from(photosGridEl.children);
			const canReusePhotos = existingPhotoCards.length === photos.length
				&& existingPhotoCards.every((el, i) => el.dataset.id === photos[i].id);

			if (canReusePhotos) {
				const totalEnabled = Math.max(0, selectElRef.options.length - disabledIds.size);
				photos.forEach((p, i) => {
					const card = existingPhotoCards[i];
					const isDisabled = disabledIds.has(p.id);
					const isLastEnabled = !isDisabled && totalEnabled <= 1;
					card.classList.toggle('active', selectElRef.value === p.id);
					card.classList.toggle('disabled', isDisabled);
					const sw = card.querySelector('.t-sw');
					if (sw) {
						sw.style.opacity = isLastEnabled ? '0.65' : '';
						sw.style.cursor = isLastEnabled ? 'not-allowed' : '';
					}
				});
			} else {
				photosGridEl.innerHTML = '';
				photos.forEach((p, idx) => {
					const card = buildThumbCard({
						id: p.id,
						label: p.name,
						thumbUrl: p.thumbUrl || '',
						isSelected: selectElRef.value === p.id,
						isPhoto: true,
						tipKey: null
					});
					attachPhotoCardDrag(card, photosGridEl, idx);
					photosGridEl.appendChild(card);
				});
			}
		}
	}
}

export function getFirstEnabledChartId() {
	const builtIn = getBuiltInIds();
	const firstEnabled = builtIn.find(id => !disabledIds.has(id));
	return firstEnabled || builtIn[0] || 'cine';
}

function getFallbackEnabledChartIndex(selectEl) {
	const opts = Array.from(selectEl.options);
	const total = opts.length;
	if (!total) return -1;

	const cur = selectEl.selectedIndex >= 0 ? selectEl.selectedIndex : 0;
	for (let idx = cur + 1; total > idx; idx++) {
		if (!disabledIds.has(opts[idx].value)) return idx;
	}
	for (let idx = cur - 1; idx >= 0; idx--) {
		if (!disabledIds.has(opts[idx].value)) return idx;
	}
	return cur;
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

	chartsGridEl = document.getElementById('testChartsGrid');
	photosGridEl = document.getElementById('userPhotosGrid');
	emptyPhotosEl = document.getElementById('emptyPhotosHint');
	toggleChartsBtn = document.getElementById('toggleChartsGroup');
	togglePhotosBtn = document.getElementById('togglePhotosGroup');
	photoSecTitleEl = document.getElementById('photoSecTitle');

	loadSavedDisabledCharts();

	/* Перетаскивание фото работает строго внутри секции «Мои фото» (#photoContainer) */
	const photoDropZone = document.getElementById('photoContainer');
	if (photoDropZone) {
		const onDragEnterOver = e => {
			if (isDraggingPhoto) return;
			e.preventDefault();
			e.stopPropagation();
			if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
			photoDropZone.classList.add('dragover');
		};
		photoDropZone.addEventListener('dragenter', onDragEnterOver, true);
		photoDropZone.addEventListener('dragover', onDragEnterOver, true);
		photoDropZone.addEventListener('dragleave', e => {
			if (!e.relatedTarget || !photoDropZone.contains(e.relatedTarget)) {
				photoDropZone.classList.remove('dragover');
			}
		}, true);
		photoDropZone.addEventListener('drop', e => {
			if (isDraggingPhoto) return;
			e.preventDefault();
			e.stopPropagation();
			photoDropZone.classList.remove('dragover');
			const files = e.dataTransfer && e.dataTransfer.files;
			if (files && files.length) {
				loadUserPhotos(files);
			}
		}, true);
	}

	if (emptyPhotosEl) {
		emptyPhotosEl.addEventListener('click', () => {
			const photoInput = document.getElementById('photoInput');
			if (photoInput) photoInput.click();
		});
	}

	selectEl.addEventListener('change', syncChartPicker);

	if (disabledIds.has(selectEl.value)) {
		const nextIdx = getNextEnabledChartIndex(selectEl, 1);
		if (nextIdx >= 0) {
			selectEl.selectedIndex = nextIdx;
			selectEl.dispatchEvent(new Event('change', { bubbles: true }));
		}
	}

	let pendingSync = false;
	const observer = new MutationObserver(() => {
		if (pendingSync) return;
		pendingSync = true;
		queueMicrotask(() => {
			pendingSync = false;
			syncChartPicker();
		});
	});
	observer.observe(selectEl, {
		childList: true,
		subtree: true,
		characterData: true
	});

	syncChartPicker();
}

window.addEventListener('blur', closeChartPicker);
document.addEventListener('scroll', closeChartPicker, true);
