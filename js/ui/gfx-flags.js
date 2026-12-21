export const FLAGS = {
	en: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<defs>
			<clipPath id="flag-us-half">
				<polygon points="0,0 16,0 0,12"/>
			</clipPath>
			<clipPath id="flag-uk-half">
				<polygon points="16,0 16,12 0,12"/>
			</clipPath>
		</defs>
		<g clip-path="url(#flag-us-half)">
			<rect width="16" height="12" fill="#f4f4f5"/>
			<rect y="0" width="16" height="1.7" fill="#dc2626"/>
			<rect y="3.4" width="16" height="1.7" fill="#dc2626"/>
			<rect y="6.8" width="16" height="1.7" fill="#dc2626"/>
			<rect y="10.2" width="16" height="1.8" fill="#dc2626"/>
			<rect width="8.5" height="6.8" fill="#1e3a8a"/>
			<circle cx="2.2" cy="1.8" r="0.6" fill="#f4f4f5"/>
			<circle cx="4.5" cy="1.8" r="0.6" fill="#f4f4f5"/>
			<circle cx="6.8" cy="1.8" r="0.6" fill="#f4f4f5"/>
			<circle cx="3.3" cy="3.4" r="0.6" fill="#f4f4f5"/>
			<circle cx="5.6" cy="3.4" r="0.6" fill="#f4f4f5"/>
			<circle cx="2.2" cy="5.0" r="0.6" fill="#f4f4f5"/>
			<circle cx="4.5" cy="5.0" r="0.6" fill="#f4f4f5"/>
			<circle cx="6.8" cy="5.0" r="0.6" fill="#f4f4f5"/>
		</g>
		<g clip-path="url(#flag-uk-half)">
			<rect width="16" height="12" fill="#1e3a8a"/>
			<path d="M0 0L16 12M16 0L0 12" stroke="#f4f4f5" stroke-width="2.2"/>
			<path d="M0 0L16 12M16 0L0 12" stroke="#dc2626" stroke-width="1.1"/>
			<path d="M8 0V12M0 6H16" stroke="#f4f4f5" stroke-width="3.6"/>
			<path d="M8 0V12M0 6H16" stroke="#dc2626" stroke-width="2"/>
		</g>
	</svg>`,

	ru: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#f4f4f5" d="m0 4 1 1h14l1-1V0H0z"/>
		<path fill="#2563eb" d="m0 8 1 1h14l1-1V4H0z"/>
		<path fill="#dc2626" d="M0 8h16v4H0z"/>
	</svg>`,

	'sr': `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#dc2626" d="m0 4 1 1h14l1-1V0H0z"/>
		<path fill="#1d4ed8" d="m0 8 1 1h14l1-1V4H0z"/>
		<path fill="#f4f4f5" d="M0 8h16v4H0z"/>
		<path fill="#dc2626" stroke="#f4f4f5" stroke-width=".55" d="M4.2 3.3H7v3.3c0 1.2-1.4 1.9-1.4 1.9s-1.4-.7-1.4-1.9z"/>
		<path fill="none" stroke="#facc15" stroke-linecap="round" stroke-linejoin="round" stroke-width=".7" d="m4.6 2.5 1-.6 1 .6"/>
	</svg>`,

	de: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#18181b" d="m0 4 1 1h14l1-1V0H0z"/>
		<path fill="#dc2626" d="m0 8 1 1h14l1-1V4H0z"/>
		<path fill="#facc15" d="M0 8h16v4H0z"/>
	</svg>`,

	fr: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#1d4ed8" d="M0 0h5.33l.27 1v10l-.27 1H0Z"/>
		<path fill="#f4f4f5" d="M5.33 0h5.34L11 1v10l-.33 1H5.33Z"/>
		<path fill="#dc2626" d="M10.67 0H16v12h-5.33z"/>
	</svg>`,

	es: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#dc2626" d="m0 3 1 1h14l1-1V0H0z"/>
		<path fill="#facc15" d="m0 9 1 1h14l1-1V3H0z"/>
		<path fill="#dc2626" d="M0 9h16v3H0z"/>
		<rect x="3.8" y="4.3" width="2.2" height="3.2" rx="0.7" fill="#dc2626"/>
		<rect x="4.3" y="4.8" width="1.2" height="2" rx="0.3" fill="#f4f4f5"/>
	</svg>`,

	it: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#16a34a" d="M0 0h5.33l.27 1v10l-.27 1H0Z"/>
		<path fill="#f4f4f5" d="M5.33 0h5.34L11 1v10l-.33 1H5.33Z"/>
		<path fill="#dc2626" d="M10.67 0H16v12h-5.33z"/>
	</svg>`,

	pt: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#15803d" d="M0 12h6.2l.3-1V1l-.3-1H0z"/>
		<path fill="#dc2626" d="M6.2 0H16v12H6.2z"/>
		<circle cx="6.2" cy="6" r="2.4" fill="none" stroke="#facc15" stroke-width="0.8"/>
		<path d="M5.1 4.8h2.2v1.6c0 .7-1.1 1.2-1.1 1.2s-1.1-.5-1.1-1.2V4.8z" fill="#f4f4f5"/>
	</svg>`,

	'pt-BR': `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#16a34a" d="M0 0h16v12H0z"/>
		<path fill="#facc15" d="M8 1.6 14.4 6 8 10.4 1.6 6z"/>
		<circle cx="8" cy="6" r="2.5" fill="#1d4ed8"/>
		<path fill="none" stroke="#f4f4f5" stroke-linecap="round" stroke-width=".65" d="M5.6 5.6c1.5-.5 3.3-.2 4.8.7"/>
	</svg>`,

	nl: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#dc2626" d="m0 4 1 1h14l1-1V0H0z"/>
		<path fill="#f4f4f5" d="m0 8 1 1h14l1-1V4H0z"/>
		<path fill="#2563eb" d="M0 8h16v4H0z"/>
	</svg>`,

	pl: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#f4f4f5" d="m0 6 1 1h14l1-1V0H0z"/>
		<path fill="#dc2626" d="M0 6h16v6H0z"/>
	</svg>`,

	cs: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#f4f4f5" d="M0 0h16v6l-1 1H6z"/>
		<path fill="#dc2626" d="M6 6h10v6H0z"/>
		<path fill="#1d4ed8" d="M0 0l7.5 6L0 12z"/>
	</svg>`,

	ro: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#1d4ed8" d="M0 0h5.4l1 1v10l-1 1H0z"/>
		<path fill="#facc15" d="M5.4 0h5.2l1 1v10l-1 1H5.4z"/>
		<path fill="#dc2626" d="M10.6 0H16v12h-5.4z"/>
	</svg>`,

	tr: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<rect width="16" height="12" fill="#dc2626"/>
		<circle cx="6.2" cy="6" r="3" fill="#f4f4f5"/>
		<circle cx="7" cy="6" r="2.4" fill="#dc2626"/>
		<polygon points="10.4,4.5 10.8,5.6 12,5.6 11,6.3 11.4,7.4 10.4,6.7 9.4,7.4 9.8,6.3 8.8,5.6 10,5.6" fill="#f4f4f5"/>
	</svg>`,

	vi: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<rect width="16" height="12" fill="#dc2626"/>
		<polygon points="8,2.4 8.9,5.1 11.7,5.1 9.4,6.7 10.3,9.4 8,7.8 5.7,9.4 6.6,6.7 4.3,5.1 7.1,5.1" fill="#facc15"/>
	</svg>`,

	id: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#dc2626" d="m0 6 1 1h14l1-1V0H0z"/>
		<path fill="#f4f4f5" d="M0 6h16v6H0z"/>
	</svg>`,

	ja: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#f4f4f5" d="M0 0h16v12H0z"/>
		<circle cx="8" cy="6" r="3.4" fill="#dc2626"/>
	</svg>`,

	ko: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<rect width="16" height="12" fill="#f4f4f5"/>
		<g stroke="#18181b" stroke-width="0.58" stroke-linecap="butt">
			<path d="M3.69 4.33L5.19 2.33M3.05 3.85L4.55 1.85M2.41 3.37L3.91 1.37"/>
			<path d="M10.81 2.33L11.41 3.13M11.71 3.53L12.31 4.33M11.45 1.85L12.95 3.85M12.09 1.37L12.69 2.17M12.99 2.57L13.59 3.37"/>
			<path d="M5.19 9.67L3.69 7.67M4.55 10.15L3.95 9.35M3.65 8.95L3.05 8.15M3.91 10.63L2.41 8.63"/>
			<path d="M12.31 7.67L11.71 8.47M11.41 8.87L10.81 9.67M12.95 8.15L12.35 8.95M12.05 9.35L11.45 10.15M13.59 8.63L12.99 9.43M12.69 9.83L12.09 10.63"/>
		</g>
		<g transform="rotate(36.87 8 6)">
			<circle cx="8" cy="6" r="2.6" fill="#dc2626"/>
			<path d="M5.4 6a2.6 2.6 0 0 0 5.2 0 1.3 1.3 0 0 1-2.6 0 1.3 1.3 0 0 0-2.6 0z" fill="#2563eb"/>
		</g>
	</svg>`,

	zh: `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<path fill="#dc2626" d="M0 0h16v12H0z"/>
		<path fill="#facc15" d="m3.2 1.6.4 1.2h1.3l-1.1.8.4 1.2-1-.8-1 .8.4-1.2-1.1-.8h1.3z"/>
		<circle cx="6.2" cy="1.6" r=".55" fill="#facc15"/>
		<circle cx="7.3" cy="2.8" r=".55" fill="#facc15"/>
		<circle cx="7.3" cy="4.4" r=".55" fill="#facc15"/>
		<circle cx="6.2" cy="5.6" r=".55" fill="#facc15"/>
	</svg>`,

	'zh-HK': `<svg class="lang-flag" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
		<defs>
			<g id="flag-hk-petal" transform="scale(.25)">
				<path fill="#f4f4f5" d="M0 0c-6.5-4.2-7.2-13.5 1.8-17.5-2.3 3.7-.3 7 2.4 8C2.5-6.2 1.8-2.8 0 0"/>
				<path fill="none" stroke="#dc2626" stroke-linecap="round" stroke-width=".7" d="M.3-2.2c-1.9-3.4-1.8-7.6.2-10.4"/>
				<circle fill="#dc2626" cx="-1.2" cy="-7.9" r="1.7"/>
			</g>
		</defs>
		<path fill="#dc2626" d="M0 0h16v12H0z"/>
		<g transform="translate(8 6)">
			<use href="#flag-hk-petal"/>
			<use href="#flag-hk-petal" transform="rotate(72)"/>
			<use href="#flag-hk-petal" transform="rotate(144)"/>
			<use href="#flag-hk-petal" transform="rotate(216)"/>
			<use href="#flag-hk-petal" transform="rotate(288)"/>
		</g>
	</svg>`
};

export function hydrateFlags(root = document) {
	root.querySelectorAll('[data-lang-btn]').forEach(btn => {
		if (btn.dataset.flagReady === '1') return;
		const code = btn.dataset.langBtn;
		const svg = FLAGS[code] || FLAGS[code.split('-')[0]];
		if (!svg) return;
		btn.insertAdjacentHTML('afterbegin', svg);
		btn.dataset.flagReady = '1';
	});
}
