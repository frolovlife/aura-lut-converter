import en from '../../locales/en.js';
import ru from '../../locales/ru.js';
import de from '../../locales/de.js';
import fr from '../../locales/fr.js';
import es from '../../locales/es.js';
import it from '../../locales/it.js';
import pt from '../../locales/pt.js';
import ptBR from '../../locales/pt-BR.js';
import nl from '../../locales/nl.js';
import pl from '../../locales/pl.js';
import cs from '../../locales/cs.js';
import ro from '../../locales/ro.js';
import srLatn from '../../locales/sr-Latn.js';
import tr from '../../locales/tr.js';
import vi from '../../locales/vi.js';
import id from '../../locales/id.js';
import ja from '../../locales/ja.js';
import ko from '../../locales/ko.js';
import zh from '../../locales/zh.js';
import zhHK from '../../locales/zh-HK.js';
import { getMascotSvg } from '../ui/mascots.js';

const DICT = {
	en,
	ru,
	de,
	fr,
	es,
	it,
	pt,
	'pt-BR': ptBR,
	nl,
	pl,
	cs,
	ro,
	'sr-Latn': srLatn,
	tr,
	vi,
	id,
	ja,
	ko,
	zh,
	'zh-HK': zhHK
};

const fallback = DICT.en || DICT.ru || {};

function detectBrowserLang() {
	const raw = (navigator.language || '').toLowerCase();
	if (!raw) return 'en';
	if (raw.startsWith('pt-br')) return 'pt-BR';
	if (raw.startsWith('zh-hk') || raw.startsWith('zh-mo') || raw.startsWith('zh-tw') || raw.includes('hant')) return 'zh-HK';
	if (raw === 'sr' || raw.startsWith('sr-')) return 'sr-Latn';
	const base = raw.split('-')[0];
	return DICT[base] ? base : 'en';
}

let lang = localStorage.getItem('lang') || detectBrowserLang();
if (!DICT[lang]) lang = DICT.en ? 'en' : Object.keys(DICT)[0];

export function t(key, vars) {
	let str = (DICT[lang] && DICT[lang][key]) || fallback[key] || key;
	if (vars) {
		Object.keys(vars).forEach(k => {
			str = str.replaceAll('{' + k + '}', String(vars[k]));
		});
	}
	return str;
}

let defaultOverlayHtml = null;

export function applyDOM() {
	document.documentElement.lang = lang;
	document.title = t('pageTitle');
	document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
	document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
	document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
	document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
	document.querySelectorAll('[data-lang-btn]').forEach(btn => { btn.classList.toggle('active', btn.dataset.langBtn === lang); });

	const overlay = document.getElementById('previewNoneOverlay');
	if (overlay) {
		if (!defaultOverlayHtml && overlay.innerHTML.trim()) {
			defaultOverlayHtml = overlay.innerHTML;
		}
		const mascot = getMascotSvg(lang);
		if (mascot) {
			overlay.innerHTML = mascot;
		} else if (defaultOverlayHtml) {
			overlay.innerHTML = defaultOverlayHtml;
		}
	}
}

export function setLang(newLang) {
	if (!DICT[newLang]) return;
	lang = newLang;
	localStorage.setItem('lang', lang);
	applyDOM();
	window.dispatchEvent(new CustomEvent('lang-change', { detail: lang }));
}

export function getLang() {
	return lang;
}
