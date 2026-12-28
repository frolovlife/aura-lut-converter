import { t } from '@core/i18n.js';
import { ICONS } from '@ui/gfx-glyphs.js';

const HOTKEY_COLUMNS = [
	[
		{
			titleKey: 'panelGlobalTitle',
			rows: [
				{ keys: [{ text: 'Esc', wide: true }], labelKey: 'keyCloseModal' }
			]
		},
		{
			titleKey: 'panelConverterTitle',
			rows: [
				{ keys: [{ icon: 'arrowUp' }, { icon: 'arrowDown' }], joiner: '/', labelKey: 'keyNavLuts' },
				{ keys: [{ text: 'PgUp', mac: 'Fn&nbsp;{arrowUp}', wide: true }, { text: 'PgDn', mac: 'Fn&nbsp;{arrowDown}', wide: true }], joiner: '/', labelKey: 'keyNavPage' },
				{ keys: [{ text: 'Home', mac: 'Fn&nbsp;{arrowLeft}', wide: true }, { text: 'End', mac: 'Fn&nbsp;{arrowRight}', wide: true }], joiner: '/', labelKey: 'keyNavHomeEnd' },
				{ keys: [{ textKey: 'keySpace', wide: true, cls: 'kbd-space' }], labelKey: 'keyClickToggle' },
				{ keys: [{ text: 'Ins', wide: true }], labelKey: 'keySelectLut' },
				{ keys: [{ text: 'Shift', mac: '⇧', wide: true }, { icon: 'arrowUp' }, { icon: 'arrowDown' }], joiner: ['+', '/'], labelKey: 'keySelectArrow' },
				{ keys: [{ text: 'Ctrl', mac: '⌘', wide: true }, { text: 'A' }], joiner: '+', labelKey: 'keySelectAll' },
				{ keys: [{ text: 'Ctrl', mac: '⌘', wide: true }, { text: 'D' }], joiner: '+', labelKey: 'keyDeselectAll' },
				{ keys: [{ text: 'Ctrl', mac: '⌘', wide: true }, { text: 'Shift', mac: '⇧', wide: true }, { text: 'I' }], joiner: '+', labelKey: 'keyInvertSelection' },
				{ keys: [{ text: 'Ctrl', mac: '⌘', wide: true }, { mouse: 'mouseLeft' }], joiner: '+', labelKey: 'keyClickToggle' },
				{ keys: [{ text: 'Shift', mac: '⇧', wide: true }, { mouse: 'mouseLeft' }], joiner: '+', labelKey: 'keyClickRange' },
				{ keys: [{ text: 'Del', mac: 'Fn&nbsp;{macDel}', wide: true }, { text: 'Backspace', mac: '{macDel}', wide: true }], joiner: '/', labelKey: 'keyDeleteLut' },
				{ keys: [{ text: 'Ctrl', mac: '⌘', wide: true }, { text: 'Enter', mac: 'Return', wide: true, cls: 'kbd-enter' }], joiner: '+', labelKey: 'keyConvert' }
			]
		}
	],
	[
		{
			titleKey: 'panelMonitorTitle',
			rows: [
				{ keys: [{ icon: 'arrowLeft' }, { icon: 'arrowRight' }], joiner: '/', labelKey: 'keyNavCharts' },
				{ keys: [{ text: '0' }], labelKey: 'keyTogglePreview' },
				{ keys: [{ text: '1' }], labelKey: 'keyModeSplit' },
				{ keys: [{ text: '2' }], labelKey: 'keyModeLut' },
				{ keys: [{ text: '3' }], labelKey: 'keyModeOrig' },
				{ keys: [{ text: 'Ctrl', mac: '⌘', wide: true }, { text: 'S' }], joiner: '+', labelKey: 'keySnapshot' },
				{ keys: [{ text: 'Ctrl', mac: '⌘', wide: true }, { text: 'Shift', mac: '⇧', wide: true }, { text: 'S' }], joiner: '+', labelKey: 'keySnapshotAlt' }
			]
		},
		{
			titleKey: 'panelDocsTitle',
			rows: [
				{ keys: [{ text: 'H' }, { text: '?' }], joiner: '/', labelKey: 'keyOpenHelp' },
				{ keys: [{ icon: 'arrowLeft' }, { text: 'Backspace', mac: '{macDel}', wide: true }], joiner: '/', labelKey: 'keyDocsBack' },
				{ keys: [{ icon: 'arrowRight' }], labelKey: 'keyDocsForward' },
				{ keys: [{ icon: 'arrowUp' }, { icon: 'arrowDown' }], joiner: '/', labelKey: 'keyDocsScroll' },
				{ keys: [{ text: 'PgUp', mac: 'Fn&nbsp;{arrowUp}', wide: true }, { text: 'PgDn', mac: 'Fn&nbsp;{arrowDown}', wide: true }], joiner: '/', labelKey: 'keyNavPage' },
				{ keys: [{ text: 'Home', mac: 'Fn&nbsp;{arrowLeft}', wide: true }, { text: 'End', mac: 'Fn&nbsp;{arrowRight}', wide: true }], joiner: '/', labelKey: 'keyDocsHomeEnd' }
			]
		}
	]
];

function renderKbdToken(token, isMac) {
	if (token.mouse) {
		const mouse = document.createElement('span');
		mouse.className = 'keys-mouse';
		mouse.innerHTML = ICONS[token.mouse] || '';
		return mouse;
	}

	const kbd = document.createElement('kbd');
	if (token.wide) kbd.classList.add('kbd-wide');
	if (token.cls) kbd.classList.add(token.cls);

	if (token.icon) {
		kbd.innerHTML = ICONS[token.icon] || '';
	} else if (isMac && token.mac) {
		kbd.innerHTML = token.mac.replace(/\{(\w+)\}/g, (_, key) => ICONS[key] || '');
	} else if (token.textKey) {
		kbd.textContent = t(token.textKey);
	} else {
		kbd.textContent = token.text || '';
	}
	return kbd;
}

export function renderHotkeysTooltip(isMac = false) {
	const container = document.getElementById('keysTooltip');
	if (!container) return;
	container.innerHTML = '';

	HOTKEY_COLUMNS.forEach(sections => {
		const col = document.createElement('div');
		col.className = 'keys-col';

		sections.forEach(sec => {
			const title = document.createElement('div');
			title.className = 'keys-section-title';
			title.textContent = t(sec.titleKey);
			col.appendChild(title);

			sec.rows.forEach(row => {
				const rowEl = document.createElement('div');
				rowEl.className = 'keys-row';

				const combo = document.createElement('span');
				combo.className = 'keys-combo';

				row.keys.forEach((token, idx) => {
					const sepText = Array.isArray(row.joiner) ? row.joiner[idx - 1] : row.joiner;
					if (idx > 0 && sepText) {
						const sep = document.createElement('span');
						sep.className = 'keys-plus';
						sep.textContent = sepText;
						combo.appendChild(sep);
					}
					combo.appendChild(renderKbdToken(token, isMac));
				});

				const desc = document.createElement('span');
				desc.textContent = t(row.labelKey);

				rowEl.append(combo, desc);
				col.appendChild(rowEl);
			});
		});

		container.appendChild(col);
	});
}
