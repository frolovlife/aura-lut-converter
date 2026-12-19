import { t } from './i18n.js';
import { ICONS } from '../ui/glyphs.js';

const instances = [];

function getOptionIcon(selectEl, opt) {
	if (!opt || selectEl.id !== 'testChartSelect') return '';
	return opt.dataset.userPhoto === '1' ? ICONS.photo : ICONS.chart;
}

function createInfoTip(tipKey, extraClass) {
	const infoWrap = document.createElement('span');
	infoWrap.className = 'help-tip custom-select-info' + (extraClass ? ' ' + extraClass : '');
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

function enhance(selectEl) {
	if (!selectEl || selectEl.id === 'testChartSelect' || selectEl.dataset.enhanced === '1') return;
	selectEl.dataset.enhanced = '1';

	const wrap = document.createElement('div');
	wrap.className = 'custom-select';

	const btn = document.createElement('button');
	btn.type = 'button';
	btn.className = 'multi-select-btn';
	btn.setAttribute('aria-haspopup', 'listbox');
	btn.setAttribute('aria-expanded', 'false');

	const btnContent = document.createElement('div');
	btnContent.className = 'custom-select-btn-content';

	const btnIcon = document.createElement('span');
	btnIcon.className = 'custom-select-icon hidden';

	const labelSpan = document.createElement('span');
	btnContent.append(btnIcon, labelSpan);

	const btnInfoSlot = document.createElement('span');
	btnInfoSlot.className = 'custom-select-btn-info hidden';

	btn.append(btnContent, btnInfoSlot);
	btn.insertAdjacentHTML('beforeend', ICONS.chevronDown);

	const menu = document.createElement('div');
	menu.className = 'multi-select-menu custom-select-menu hidden';
	menu.setAttribute('role', 'listbox');

	selectEl.parentNode.insertBefore(wrap, selectEl);
	wrap.append(selectEl, btn, menu);
	selectEl.classList.add('sr-only-select');

	const sync = () => {
		btn.disabled = selectEl.disabled;
		wrap.classList.toggle('is-disabled', selectEl.disabled);

		const selectedOpt = selectEl.options[selectEl.selectedIndex];
		const activeIconSvg = getOptionIcon(selectEl, selectedOpt);
		if (activeIconSvg) {
			btnIcon.innerHTML = activeIconSvg;
			btnIcon.classList.remove('hidden');
			btnIcon.classList.toggle('is-photo', selectedOpt.dataset.userPhoto === '1');
		} else {
			btnIcon.innerHTML = '';
			btnIcon.classList.add('hidden');
			btnIcon.classList.remove('is-photo');
		}
		labelSpan.textContent = selectedOpt ? selectedOpt.textContent.trim() : '';

		btnInfoSlot.innerHTML = '';
		if (selectedOpt && selectedOpt.dataset.tip) {
			btnInfoSlot.appendChild(createInfoTip(selectedOpt.dataset.tip, 'is-in-btn'));
			btnInfoSlot.classList.remove('hidden');
		} else {
			btnInfoSlot.classList.add('hidden');
		}

		menu.innerHTML = '';
		Array.from(selectEl.options).forEach((opt, idx) => {
			const item = document.createElement('div');
			item.className = 'custom-select-option' + (idx === selectEl.selectedIndex ? ' is-selected' : '');
			item.setAttribute('role', 'option');
			item.setAttribute('aria-selected', String(idx === selectEl.selectedIndex));

			const optIconSvg = getOptionIcon(selectEl, opt);
			if (optIconSvg) {
				const ic = document.createElement('span');
				ic.className = 'custom-select-icon' + (opt.dataset.userPhoto === '1' ? ' is-photo' : '');
				ic.innerHTML = optIconSvg;
				item.appendChild(ic);
			}

			const txt = document.createElement('span');
			txt.className = 'custom-select-option-text';
			txt.textContent = opt.textContent.trim();
			item.appendChild(txt);

			if (opt.dataset.userPhoto === '1') {
				const delBtn = document.createElement('button');
				delBtn.type = 'button';
				delBtn.className = 'custom-select-remove';
				delBtn.textContent = '×';
				delBtn.addEventListener('click', e => {
					e.stopPropagation();
					selectEl.dispatchEvent(new CustomEvent('photo-remove-req', { detail: opt.value }));
				});
				item.appendChild(delBtn);
			}

			if (opt.dataset.tip) {
				item.appendChild(createInfoTip(opt.dataset.tip, ''));
			}

			item.addEventListener('click', e => {
				e.stopPropagation();
				const changed = (selectEl.selectedIndex !== idx);
				if (changed) {
					selectEl.selectedIndex = idx;
					selectEl.dispatchEvent(new Event('change', { bubbles: true }));
				}
				selectEl.dispatchEvent(new CustomEvent('select-pick', { detail: { changed: changed } }));
				close();
			});

			menu.appendChild(item);
		});
	};

	const close = () => {
		menu.classList.add('hidden');
		wrap.classList.remove('open', 'open-up');
		btn.setAttribute('aria-expanded', 'false');
	};

	const open = () => {
		if (selectEl.disabled) return;
		closeAll(wrap);
		document.dispatchEvent(new Event('select-open'));

		const rect = btn.getBoundingClientRect();
		const spaceBelow = window.innerHeight - rect.bottom;
		const openUp = spaceBelow < 352 && rect.top > spaceBelow;
		wrap.classList.toggle('open-up', openUp);

		menu.classList.remove('hidden');
		wrap.classList.add('open');
		btn.setAttribute('aria-expanded', 'true');

		const activeItem = menu.querySelector('.is-selected');
		if (activeItem) activeItem.scrollIntoView({ block: 'nearest' });
	};

	btn.addEventListener('click', e => {
		e.stopPropagation();
		if (menu.classList.contains('hidden')) open();
		else close();
	});

	selectEl.addEventListener('change', sync);

	const observer = new MutationObserver(sync);
	observer.observe(selectEl, {
		childList: true,
		subtree: true,
		characterData: true,
		attributes: true,
		attributeFilter: ['disabled']
	});

	sync();
	instances.push({ wrap: wrap, close: close, sync: sync });
}

function closeAll(exceptWrap) {
	instances.forEach(inst => {
		if (inst.wrap !== exceptWrap) inst.close();
	});
}

export function initAllSelects() {
	document.querySelectorAll('select').forEach(enhance);
}

export function syncAllSelects() {
	instances.forEach(inst => inst.sync());
}

document.addEventListener('click', () => closeAll(null));
document.addEventListener('mouseleave', () => closeAll(null));
window.addEventListener('blur', () => closeAll(null));

const CLOSE_DISTANCE = 120;

document.addEventListener('mousemove', e => {
	if (4 >= e.clientX || 4 >= e.clientY || e.clientX >= window.innerWidth - 4 || e.clientY >= window.innerHeight - 4) {
		closeAll(null);
		return;
	}

	instances.forEach(inst => {
		if (!inst.wrap.classList.contains('open')) return;
		const menu = inst.wrap.querySelector('.custom-select-menu');
		const bRect = inst.wrap.getBoundingClientRect();
		const mRect = menu.getBoundingClientRect();

		const left = Math.min(bRect.left, mRect.left);
		const right = Math.max(bRect.right, mRect.right);
		const top = Math.min(bRect.top, mRect.top);
		const bottom = Math.max(bRect.bottom, mRect.bottom);

		const dx = e.clientX < left ? left - e.clientX : e.clientX > right ? e.clientX - right : 0;
		const dy = e.clientY < top ? top - e.clientY : e.clientY > bottom ? e.clientY - bottom : 0;

		if (Math.hypot(dx, dy) > CLOSE_DISTANCE) {
			inst.close();
		}
	});
});
