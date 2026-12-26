import { ICONS } from '@ui/gfx-glyphs.js';
import { t } from '@core/i18n.js';


const dialogModal = document.getElementById('dialogModal');
const dialogModalIcon = dialogModal ? dialogModal.querySelector('.dialog-modal-icon') : null;
const dialogModalText = document.getElementById('dialogModalText');
const dialogBtnYes = document.getElementById('dialogBtnYes');
const dialogBtnNo = document.getElementById('dialogBtnNo');

let dialogResolve = null;
let dialogChoice = true;

export function isDialogOpen() {
	return Boolean(dialogModal && !dialogModal.classList.contains('hidden'));
}

function setDialogChoice(isYes) {
	dialogChoice = Boolean(isYes);
	if (dialogBtnYes) dialogBtnYes.classList.toggle('is-focused', dialogChoice);
	if (dialogBtnNo) dialogBtnNo.classList.toggle('is-focused', !dialogChoice);
	const targetBtn = dialogChoice ? dialogBtnYes : dialogBtnNo;
	if (targetBtn) targetBtn.focus();
}

export function closeDialog(result) {
	if (!dialogModal || dialogModal.classList.contains('hidden')) return;
	if (document.activeElement && dialogModal.contains(document.activeElement)) {
		document.activeElement.blur();
	}
	dialogModal.classList.add('hidden');
	if (dialogResolve) {
		const fn = dialogResolve;
		dialogResolve = null;
		fn(result);
	}
}

export function openDialog(msg, options = {}) {
	if (!dialogModal || !dialogModalText) return Promise.resolve(false);

	const iconType = options.icon || 'help';
	const isStar = iconType === 'dialogStar' || iconType === 'star';
	const iconMap = {
		help: ICONS.dialogHelp,
		info: ICONS.dialogInfo,
		warn: ICONS.dialogWarn,
		error: ICONS.dialogError,
		close: ICONS.dialogClose,
		stop: ICONS.dialogStop,
		star: ICONS.dialogStar,
		dialogStar: ICONS.dialogStar
	};
	dialogModal.classList.toggle('is-update', isStar);
	if (dialogModalIcon) {
		dialogModalIcon.classList.toggle('is-gold', isStar);
		dialogModalIcon.classList.toggle('is-warn', iconType === 'warn');
		dialogModalIcon.classList.toggle('is-error', iconType === 'error' || iconType === 'close' || iconType === 'stop');
		dialogModalIcon.innerHTML = (iconMap[iconType] || ICONS.dialogHelp) || '';
	}

	if (options.title) {
		dialogModalText.innerHTML = `<span class="dialog-modal-title">${options.title}</span><span class="dialog-modal-desc">${msg}</span>`;
	} else {
		dialogModalText.innerHTML = msg;
	}

	const isSingle = Boolean(options.singleButton);
	if (dialogBtnYes) dialogBtnYes.textContent = t(isSingle ? 'btnOk' : 'btnYes');
	if (dialogBtnNo) dialogBtnNo.classList.toggle('hidden', isSingle);
	const actionsBox = dialogModal.querySelector('.dialog-modal-actions');
	if (actionsBox) actionsBox.style.gridTemplateColumns = isSingle ? '1fr' : '';

	const initialChoice = isSingle ? true : (options.defaultNo ? false : true);
	requestAnimationFrame(() => {
		dialogModal.classList.remove('hidden');
		setDialogChoice(initialChoice);
	});

	return new Promise(resolve => {
		dialogResolve = resolve;
	});
}

export function handleDialogKeydown(e) {
	if (!isDialogOpen()) return false;
	const isSingle = Boolean(dialogBtnNo && dialogBtnNo.classList.contains('hidden'));
	if (e.key === 'ArrowLeft') {
		e.preventDefault();
		if (!isSingle) setDialogChoice(true);
	} else if (e.key === 'ArrowRight') {
		e.preventDefault();
		if (!isSingle) setDialogChoice(false);
	} else if (e.key === 'Tab') {
		e.preventDefault();
		if (!isSingle) setDialogChoice(!dialogChoice);
	} else if (e.key === 'Enter') {
		e.preventDefault();
		closeDialog(dialogChoice);
	} else if (e.key === 'Escape') {
		e.preventDefault();
		closeDialog(false);
	}
	return true;
}

if (dialogModal) {
	dialogModal.querySelectorAll('[data-dialog-close]').forEach(el => {
		el.addEventListener('click', () => closeDialog(false));
	});
	if (dialogBtnYes) {
		dialogBtnYes.addEventListener('click', () => closeDialog(true));
		dialogBtnYes.addEventListener('mouseenter', () => setDialogChoice(true));
	}
	if (dialogBtnNo) {
		dialogBtnNo.addEventListener('click', () => closeDialog(false));
		dialogBtnNo.addEventListener('mouseenter', () => setDialogChoice(false));
	}
}
