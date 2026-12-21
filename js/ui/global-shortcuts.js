import { t } from '@core/i18n.js';
import { isPreviewDisabled, setSplitViewMode } from '@core/preview-engine.js';
import { syncAllSelects } from '@ui/custom-dropdown.js';
import { isDocsOpen } from '@ui/modal-md.js';
import { askConfirm, handleConfirmKeydown } from '@ui/modal-dialog.js';
import { getNextEnabledChartIndex, syncChartPicker } from '@ui/gallery-picker.js';
import {
	getFiles,
	getActiveItem,
	getSelectedCount,
	clearSelection,
	selectAllFiles,
	invertSelection,
	removeFileById,
	removeSelectedFiles,
	navigateQueue,
	toggleInsertSelection,
	toggleActiveSelection,
	selectRangeByArrow
} from '@ui/import-queue.js';

export function initGlobalShortcuts({ chartSel, btnRemovePhoto, btnConvert }) {
	document.addEventListener('keydown', async e => {
		if (handleConfirmKeydown(e)) return;
		if (isDocsOpen()) return;

		const tag = document.activeElement && document.activeElement.tagName;
		const isFormEl = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
		const hasOpenMenu = Boolean(document.querySelector('.custom-select.open, .multi-select.open'));

		if ((e.ctrlKey || e.metaKey) && !e.altKey) {
			if (isFormEl || hasOpenMenu) return;
			if (!e.shiftKey && e.code === 'KeyA') {
				if (!getFiles().length) return;
				e.preventDefault();
				selectAllFiles();
				return;
			}
			if (!e.shiftKey && e.code === 'KeyD') {
				if (!getSelectedCount()) return;
				e.preventDefault();
				clearSelection();
				return;
			}
			if (e.shiftKey && e.code === 'KeyI') {
				if (!getFiles().length) return;
				e.preventDefault();
				invertSelection();
				return;
			}
			return;
		}

		if (e.altKey || e.ctrlKey || e.metaKey) return;
		if (isFormEl || hasOpenMenu) return;

		if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'PageUp' || e.key === 'PageDown' || e.key === 'Home' || e.key === 'End') {
			if (!getFiles().length) return;
			e.preventDefault();
			if (e.shiftKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
				selectRangeByArrow(e.key, e.repeat);
			} else {
				navigateQueue(e.key, e.repeat);
			}
		} else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
			if (!chartSel) return;
			const total = chartSel.options.length;
			if (!total) return;
			e.preventDefault();

			const dir = e.key === 'ArrowRight' ? 1 : -1;
			const next = getNextEnabledChartIndex(chartSel, dir);
			if (0 > next) return;

			chartSel.selectedIndex = next;
			if (isPreviewDisabled()) {
				if (btnRemovePhoto) btnRemovePhoto.classList.toggle('hidden', !chartSel.value.startsWith('photo_'));
				syncAllSelects();
				syncChartPicker();
				return;
			}
			chartSel.dispatchEvent(new Event('change', { bubbles: true }));
		} else if (e.code === 'Space') {
			if (tag === 'BUTTON' || tag === 'A') return;
			if (!getFiles().length) return;
			e.preventDefault();
			if (!e.repeat) toggleActiveSelection();
		} else if (e.code === 'Digit0' || e.code === 'Numpad0' || e.key === '0') {
			const toggleBtn = document.getElementById('btnTogglePreview');
			if (!toggleBtn) return;
			e.preventDefault();
			toggleBtn.click();
		} else if (e.key === 'Insert') {
			if (!getFiles().length) return;
			e.preventDefault();
			toggleInsertSelection(e.repeat);
		} else if (e.key === 'Delete' || e.key === 'Backspace') {
			const selCount = getSelectedCount();
			if (selCount > 0) {
				e.preventDefault();
				const ok = await askConfirm(t('confirmDeleteSelected', { count: selCount }));
				if (ok) removeSelectedFiles();
				return;
			}
			const active = getActiveItem();
			if (!active) return;
			e.preventDefault();
			removeFileById(active.id);
		} else if (e.key === 'Enter') {
			if (tag === 'BUTTON' || tag === 'A') return;
			if (!btnConvert || btnConvert.disabled) return;
			e.preventDefault();
			btnConvert.click();
		} else if (e.code === 'NumpadAdd' || e.code === 'Equal' || e.key === '+') {
			e.preventDefault();
			setSplitViewMode('lut');
		} else if (e.code === 'NumpadSubtract' || e.code === 'Minus' || e.key === '-') {
			e.preventDefault();
			setSplitViewMode('orig');
		} else if (e.code === 'NumpadDivide' || e.code === 'Slash' || e.code === 'Backslash' || e.key === '/' || e.key === '\\') {
			e.preventDefault();
			setSplitViewMode('split');
		}
	});
}
