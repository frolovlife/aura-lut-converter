import { setLang, getLang } from '@core/i18n.js';
import { hydrateFlags } from '@ui/gfx-flags.js';

const LANG_OPTIONS = [
	{ code: 'en', label: 'English' },
	{ code: 'ru', label: 'Русский' },
	{ code: 'de', label: 'Deutsch' },
	{ code: 'fr', label: 'Français' },
	{ code: 'es', label: 'Español' },
	{ code: 'it', label: 'Italiano' },
	{ code: 'pt', label: 'Português' },
	{ code: 'pt-BR', label: 'Português (Brasil)' },
	{ code: 'nl', label: 'Nederlands' },
	{ code: 'pl', label: 'Polski' },
	{ code: 'cs', label: 'Čeština' },
	{ code: 'ro', label: 'Română' },
	{ code: 'sr-Latn', label: 'Srpski (gajica)' },
	{ code: 'tr', label: 'Türkçe' },
	{ code: 'vi', label: 'Tiếng Việt' },
	{ code: 'id', label: 'Indonesia' },
	{ code: 'ja', label: '日本語' },
	{ code: 'ko', label: '한국어' },
	{ code: 'zh', label: '简体中文' },
	{ code: 'zh-HK', label: '繁體中文' }
];

export function syncLangIndicator() {
	const langCodeEl = document.getElementById('currentLangCode');
	if (langCodeEl) {
		langCodeEl.textContent = getLang().toUpperCase();
	}
}

function layoutLangMenu(langMenu) {
	if (!langMenu) return;
	const btns = Array.from(langMenu.querySelectorAll('[data-lang-btn]'));
	const count = btns.length;
	if (!count) return;

	const MAX_ROWS = 10;
	const cols = Math.max(1, Math.ceil(count / MAX_ROWS));
	const rows = Math.ceil(count / cols);

	langMenu.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
	langMenu.style.gridTemplateRows = `repeat(${rows}, auto)`;
	langMenu.style.minWidth = cols > 1 ? `${cols * 156}px` : '120px';

	btns.forEach((btn, idx) => {
		const col = Math.floor(idx / rows) + 1;
		const row = (idx % rows) + 1;
		btn.style.gridColumn = String(col);
		btn.style.gridRow = String(row);
	});
}

export function initMainMenuLang({ onSelect } = {}) {
	const langMenu = document.getElementById('langMenu') || document.querySelector('.header-lang-menu');
	if (!langMenu) return;

	const current = getLang();
	langMenu.innerHTML = LANG_OPTIONS.map(({ code, label }) =>
		`<button type="button" class="header-lang-option${code === current ? ' active' : ''}" data-lang-btn="${code}">${label}</button>`
	).join('');

	hydrateFlags(langMenu);
	layoutLangMenu(langMenu);
	syncLangIndicator();

	langMenu.querySelectorAll('[data-lang-btn]').forEach(btn => {
		btn.addEventListener('click', () => {
			setLang(btn.dataset.langBtn);
			syncLangIndicator();
			onSelect?.();
			btn.blur();
		});
	});
}
