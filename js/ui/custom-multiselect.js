import { t } from '@core/i18n.js';
import { saveSettingValue } from '@core/local-settings.js';
import { syncAllSelects } from '@ui/custom-dropdown.js';

const outFmtWrap = document.getElementById('outputFormatWrap');
const outFmtBtn = document.getElementById('outputFormatBtn');
const outFmtLabel = document.getElementById('outputFormatLabel');
const outFmtMenu = document.getElementById('outputFormatMenu');
const outFmtChecks = outFmtMenu ? Array.from(outFmtMenu.querySelectorAll('input[type="checkbox"]')) : [];
const targetSize = document.getElementById('targetCubeSize');

let savedTargetSize = null;

export const getSelectedFormats = () => outFmtChecks.filter(cb => cb.checked).map(cb => cb.value);

export const formatLabel = f => f === 'obs' ? 'OBS CLUT' : f === 'xmp' ? t('fmtXmpProfile') : '.' + f.toUpperCase();

export function getSavedTargetSize() {
	return savedTargetSize;
}

export function updateFormatDropdown() {
	if (!outFmtLabel) return;
	const selected = getSelectedFormats();
	outFmtLabel.textContent = selected.map(formatLabel).join(' + ');
	if (selected.length > 1 && outFmtLabel.scrollWidth > outFmtLabel.clientWidth) {
		outFmtLabel.textContent = t('fmtMultiple');
	}
	outFmtChecks.forEach(cb => {
		const optRow = cb.closest('.multi-select-option');
		if (optRow) optRow.classList.toggle('is-locked', selected.length === 1 && cb.checked);
	});
}

export function closeFormatMenu() {
	if (!outFmtMenu || outFmtMenu.classList.contains('hidden')) return;
	outFmtMenu.classList.add('hidden');
	if (outFmtWrap) outFmtWrap.classList.remove('open');
	if (outFmtBtn) outFmtBtn.setAttribute('aria-expanded', 'false');
}

export function applySelectedFormats(savedList) {
	if (!Array.isArray(savedList) || savedList.length === 0 || !outFmtChecks.length) return;
	const validSet = new Set(savedList);
	let anyChecked = false;
	outFmtChecks.forEach(cb => {
		cb.checked = validSet.has(cb.value);
		if (cb.checked) anyChecked = true;
	});
	if (!anyChecked && outFmtChecks[0]) outFmtChecks[0].checked = true;
}

export function syncTargetCubeSizeLock() {
	if (!targetSize) return;
	const prevDisabled = targetSize.disabled;
	const prevVal = targetSize.value;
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
	if (targetSize.disabled !== prevDisabled || targetSize.value !== prevVal) syncAllSelects();
}

export function initCustomMultiselect({ onChange } = {}) {
	if (!outFmtWrap || !outFmtBtn || !outFmtMenu) return;

	window.addEventListener('resize', updateFormatDropdown);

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
			onChange?.();
		});
	});
}
