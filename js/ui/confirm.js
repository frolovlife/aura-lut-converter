import { ICONS } from './glyphs.js';

const confirmModal = document.getElementById('confirmModal');
const confirmModalIcon = confirmModal ? confirmModal.querySelector('.confirm-modal-icon') : null;
const confirmModalText = document.getElementById('confirmModalText');
const confirmBtnYes = document.getElementById('confirmBtnYes');
const confirmBtnNo = document.getElementById('confirmBtnNo');

let confirmResolve = null;
let confirmChoice = true;

export function isConfirmOpen() {
	return Boolean(confirmModal && !confirmModal.classList.contains('hidden'));
}

function setConfirmChoice(isYes) {
	confirmChoice = Boolean(isYes);
	if (confirmBtnYes) confirmBtnYes.classList.toggle('is-focused', confirmChoice);
	if (confirmBtnNo) confirmBtnNo.classList.toggle('is-focused', !confirmChoice);
	const targetBtn = confirmChoice ? confirmBtnYes : confirmBtnNo;
	if (targetBtn) targetBtn.focus();
}

export function closeConfirm(result) {
	if (!confirmModal || confirmModal.classList.contains('hidden')) return;
	if (document.activeElement && confirmModal.contains(document.activeElement)) {
		document.activeElement.blur();
	}
	confirmModal.classList.add('hidden');
	if (confirmResolve) {
		const fn = confirmResolve;
		confirmResolve = null;
		fn(result);
	}
}

export function askConfirm(msg, options = {}) {
	if (!confirmModal || !confirmModalText) return Promise.resolve(false);

	const isStar = options.icon === 'star';
	confirmModal.classList.toggle('is-update', isStar);
	if (confirmModalIcon) {
		confirmModalIcon.classList.toggle('is-gold', isStar);
		confirmModalIcon.innerHTML = (isStar ? ICONS.star : ICONS.help) || '';
	}

	confirmModalText.innerHTML = '';
	if (options.title) {
		const strong = document.createElement('strong');
		strong.textContent = options.title;
		confirmModalText.append(strong, document.createElement('br'), document.createTextNode(msg));
	} else {
		confirmModalText.textContent = msg;
	}

	requestAnimationFrame(() => {
		confirmModal.classList.remove('hidden');
		setConfirmChoice(true);
	});
	return new Promise(resolve => {
		confirmResolve = resolve;
	});
}

export function handleConfirmKeydown(e) {
	if (!isConfirmOpen()) return false;
	if (e.key === 'ArrowLeft') {
		e.preventDefault();
		setConfirmChoice(true);
	} else if (e.key === 'ArrowRight') {
		e.preventDefault();
		setConfirmChoice(false);
	} else if (e.key === 'Tab') {
		e.preventDefault();
		setConfirmChoice(!confirmChoice);
	} else if (e.key === 'Enter') {
		e.preventDefault();
		closeConfirm(confirmChoice);
	} else if (e.key === 'Escape') {
		e.preventDefault();
		closeConfirm(false);
	}
	return true;
}

if (confirmModal) {
	confirmModal.querySelectorAll('[data-confirm-close]').forEach(el => {
		el.addEventListener('click', () => closeConfirm(false));
	});
	if (confirmBtnYes) {
		confirmBtnYes.addEventListener('click', () => closeConfirm(true));
		confirmBtnYes.addEventListener('mouseenter', () => setConfirmChoice(true));
	}
	if (confirmBtnNo) {
		confirmBtnNo.addEventListener('click', () => closeConfirm(false));
		confirmBtnNo.addEventListener('mouseenter', () => setConfirmChoice(false));
	}
}
