const confirmModal = document.getElementById('confirmModal');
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
	confirmModal.classList.add('hidden');
	if (confirmResolve) {
		const fn = confirmResolve;
		confirmResolve = null;
		fn(result);
	}
}

export function askConfirm(msg) {
	if (!confirmModal || !confirmModalText) return Promise.resolve(false);
	confirmModalText.textContent = msg;
	confirmModal.classList.remove('hidden');
	setConfirmChoice(true);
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
