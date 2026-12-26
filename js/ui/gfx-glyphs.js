export const ICONS = {
	/* 1. Диалоговые окна (24x24) */
	dialogHelp: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<circle cx="12" cy="12" r="11" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
		<path d="M8.619 8.094c0.4,-1.494 1.761,-2.594 3.381,-2.594 1.933,0 3.5,1.567 3.5,3.5 0,1.513 -0.959,2.8 -2.303,3.29 -0.732,0.267 -1.197,0.931 -1.197,1.71" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
		<circle cx="12" cy="18" r="1.35" fill="currentColor"/>
	</svg>`,
	dialogInfo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<circle cx="12" cy="12" r="11" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
		<line x1="12" y1="10.5" x2="12" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
		<circle cx="12" cy="6.5" r="1.35" fill="currentColor"/>
	</svg>`,
	dialogWarn: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<path d="M12 2.4c-0.698,0 -1.377,0.368 -1.742,1.02l-8.75 15.55c-0.197,0.31 -0.311,0.677 -0.311,1.071 0,1.1 0.895,2 2,2h17.606c1.1,0 2,-0.895 2,-2 0,-0.394 -0.114,-0.761 -0.311,-1.071l-8.75 -15.55c-0.365,-0.652 -1.044,-1.02 -1.742,-1.02z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3" stroke-linejoin="round"/>
		<line x1="12" y1="8.2" x2="12" y2="14.3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
		<circle cx="12" cy="17.9" r="1.35" fill="currentColor"/>
	</svg>`,
	dialogError: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<circle cx="12" cy="12" r="11" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
		<line x1="12" y1="6.2" x2="12" y2="13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
		<circle cx="12" cy="17.5" r="1.35" fill="currentColor"/>
	</svg>`,
	dialogClose: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<circle cx="12" cy="12" r="11" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
		<line x1="16.5" y1="7.5" x2="7.5" y2="16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
		<line x1="16.5" y1="16.5" x2="7.5" y2="7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
	</svg>`,
	dialogStop: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<circle cx="12" cy="12" r="11" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
		<line x1="6.5" y1="12" x2="17.5" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
	</svg>`,
	dialogStar: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<path d="M12.878 1.934l3.371 4.641c0.141,0.194 0.316,0.321 0.543,0.394l5.455 1.772c0.341,0.111 0.586,0.356 0.696,0.697 0.111,0.341 0.057,0.683 -0.154,0.973l-3.371 4.641c-0.141,0.193 -0.207,0.398 -0.207,0.637l0 5.737c0,0.358 -0.157,0.667 -0.448,0.877 -0.289,0.211 -0.631,0.265 -0.972,0.154l-5.456 -1.772c-0.227,-0.074 -0.443,-0.074 -0.67,0l-5.456 1.772c-0.341,0.111 -0.683,0.057 -0.972,-0.154 -0.291,-0.211 -0.448,-0.519 -0.448,-0.878l0 -5.736c0,-0.239 -0.066,-0.444 -0.207,-0.637l-3.371 -4.641c-0.211,-0.29 -0.265,-0.632 -0.154,-0.973 0.11,-0.341 0.355,-0.586 0.696,-0.697l5.455 -1.772c0.227,-0.073 0.402,-0.2 0.543,-0.394l3.371 -4.641c0.211,-0.29 0.519,-0.447 0.878,-0.447 0.359,0 0.667,0.157 0.878,0.447z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3" stroke-linejoin="round"/>
		<line x1="12" y1="8.1" x2="12" y2="13.7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
		<circle cx="12" cy="16.8" r="1.35" fill="currentColor"/>
	</svg>`,

	/* 2. Статусы очереди файлов (16x16) */
	queueReady: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<circle cx="8" cy="8" r="3" fill="currentColor"/>
	</svg>`,
	queueWait: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<circle cx="4.5" cy="8" r="1.25" fill="currentColor"/>
		<circle cx="8" cy="8" r="1.25" fill="currentColor"/>
		<circle cx="11.5" cy="8" r="1.25" fill="currentColor"/>
	</svg>`,
	queueDone: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<path d="M3.2 8.4L6.5 11.7L12.8 4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
	</svg>`,
	queueErr: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<rect x="0.6" y="0.6" width="14.8" height="14.8" rx="3.4" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2"/>
		<path d="M8 4.4v4.2" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
		<circle cx="8" cy="11.2" r="0.95" fill="currentColor"/>
	</svg>`,
	queueWarn: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<path d="M6.86 1.75a1.32 1.32 0 0 1 2.28 0l5.95 10.3a1.32 1.32 0 0 1-1.14 1.98H2.05a1.32 1.32 0 0 1-1.14-1.98l5.95-10.3z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2" stroke-linejoin="round"/>
		<path d="M8 5.6v3.7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
		<circle cx="8" cy="11.55" r="0.95" fill="currentColor"/>
	</svg>`,

	/* 3. Уведомления документации (16x16) */
	docNote: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<circle cx="8" cy="8" r="7.1" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2"/>
		<path d="M8 7.3v4.1" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
		<circle cx="8" cy="4.65" r="0.95" fill="currentColor"/>
	</svg>`,
	docTip: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<path d="M5.2 10.1C3.95 9.1 3.2 7.65 3.2 5.95a4.8 4.8 0 1 1 9.6 0c0 1.7-.75 3.15-2 4.15-.5.42-.85 1-.92 1.65H6.12c-.07-.65-.42-1.23-.92-1.65z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2" stroke-linejoin="round"/>
		<path d="M6.1 13.55h3.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
		<path d="M6.8 15.15h2.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
	</svg>`,
	docImportant: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<path d="M2.1 2.6A1.8 1.8 0 0 1 3.9 0.8h8.2a1.8 1.8 0 0 1 1.8 1.8v7.1a1.8 1.8 0 0 1-1.8 1.8H6.5L3.1 14.5v-3H3.9a1.8 1.8 0 0 1-1.8-1.8V2.6z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2" stroke-linejoin="round"/>
		<path d="M8 3.1v3.25" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
		<circle cx="8" cy="9.2" r="0.95" fill="currentColor"/>
	</svg>`,
	docWarn: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<path d="M6.86 1.75a1.32 1.32 0 0 1 2.28 0l5.95 10.3a1.32 1.32 0 0 1-1.14 1.98H2.05a1.32 1.32 0 0 1-1.14-1.98l5.95-10.3z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2" stroke-linejoin="round"/>
		<path d="M8 5.6v3.7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
		<circle cx="8" cy="11.55" r="0.95" fill="currentColor"/>
	</svg>`,
	docCaution: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<polygon points="5.25 1.1 10.75 1.1 14.9 5.25 14.9 10.75 10.75 14.9 5.25 14.9 1.1 10.75 1.1 5.25" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2" stroke-linejoin="round"/>
		<path d="M8 4.4v4.2" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
		<circle cx="8" cy="11.2" r="0.95" fill="currentColor"/>
	</svg>`,
	/* 4. Тултипы и подсказки (16x16) */
	tipInfo: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<circle cx="8" cy="8" r="6.75"></circle>
		<line x1="8" y1="7.4" x2="8" y2="11.5"></line>
		<circle cx="8" cy="4.6" r="0.95" fill="currentColor" stroke="none"></circle>
	</svg>`,
	tipHelp: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<circle cx="8" cy="8" r="6.75"></circle>
		<path d="M6.1 6.1a2 2 0 0 1 3.8.7c0 1.2-1.9 1.6-1.9 2.7"></path>
		<circle cx="8" cy="11.7" r="0.9" fill="currentColor" stroke="none"></circle>
	</svg>`,

	/* 5. Клавиатура и мышь */
	arrowUp: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M8 13V3M4 7l4-4 4 4"/>
	</svg>`,
	arrowDown: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M8 3v10M4 9l4 4 4-4"/>
	</svg>`,
	arrowLeft: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M13 8H3M7 4L3 8l4 4"/>
	</svg>`,
	arrowRight: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M3 8h10M9 4l4 4-4 4"/>
	</svg>`,
	kbdSlash: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M10.5 3L5.5 13"/>
	</svg>`,
	kbdPlus: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M8 3.5v9M3.5 8h9"/>
	</svg>`,
	kbdMinus: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M3.5 8h9"/>
	</svg>`,
	macDel: `<svg class="kbd-icon-del" width="14" height="14" viewBox="0 0 18 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M6.5 3h8.5a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 15 13H6.5L1.8 8l4.7-5z"/>
		<path d="M9.2 6.2l3.6 3.6M12.8 6.2l-3.6 3.6"/>
	</svg>`,
	mouseLeft: `<svg viewBox="0 0 16 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path class="mouse-btn-fill" d="M8 1.15C4.22 1.15 1.15 4.22 1.15 8v2H8V1.15z" fill="currentColor" stroke="none"/>
		<path d="M14.85 16c0 3.78-3.07 6.85-6.85 6.85S1.15 19.78 1.15 16V8c0-3.78 3.07-6.85 6.85-6.85s6.85 3.07 6.85 6.85v8z"/>
		<line x1="1.5" y1="10" x2="14.5" y2="10"/>
		<line x1="8" y1="1.5" x2="8" y2="9.6"/>
	</svg>`,

	/* 6. Навигация и элементы управления (16x16) */
	back: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<line x1="13" y1="8" x2="3" y2="8"></line>
		<polyline points="7.5 3.5 3 8 7.5 12.5"></polyline>
	</svg>`,
	close: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<line x1="3.5" y1="3.5" x2="12.5" y2="12.5"></line>
		<line x1="12.5" y1="3.5" x2="3.5" y2="12.5"></line>
	</svg>`,
	eyeClosed: `<svg class="icon-eye-closed" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M6.73 9.27c-0.39,-0.342 -0.614,-0.836 -0.614,-1.354 0,-0.994 0.806,-1.8 1.8,-1.8 0.518,0 1.012,0.224 1.354,0.614"></path>
		<line x1="13.8" y1="2.2" x2="2.2" y2="13.8"></line>
		<path d="M7.1 12.14c0.3,0.04 0.6,0.06 0.9,0.06 4.1,0 6.5,-4.2 6.5,-4.2 0,0 -0.5,-0.874 -1.434,-1.826"></path>
		<path d="M8 3.8c-4.1,0 -6.5,4.2 -6.5,4.2 0.781,1.309 1.822,2.45 3.051,3.35"></path>
		<path d="M8 3.8c1.253,0 2.347,0.392 3.263,0.937"></path>
	</svg>`,
	chevronDown: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M4 6l4 4 4-4"></path>
	</svg>`,
	chevronLeft: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M11.2 4.2L6.4 9l4.8 4.8"></path>
	</svg>`,
	chevronRight: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M6.8 4.2L11.6 9l-4.8 4.8"></path>
	</svg>`,
	splitHandle: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M5.7 4.3L2.0 8l3.7 3.7"></path>
		<path d="M10.3 4.3L14.0 8l-3.7 3.7"></path>
	</svg>`,
	badgeClose: `<svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
		<path d="M2 2L8 8M8 2L2 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path>
	</svg>`,

	/* 7. Заглушки пустых областей (16x16) */
	emptyCube: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M8 1.75L13.5 4.9v6.2L8 14.25 2.5 11.1V4.9L8 1.75z"></path>
		<path d="M2.5 4.9L8 8l5.5-3.1"></path>
		<path d="M8 8v6.25"></path>
	</svg>`,
	emptyPhoto: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<rect x="2" y="2.5" width="12" height="11" rx="1.8"></rect>
		<circle cx="5.6" cy="6" r="1.1"></circle>
		<path d="M2.5 11.8l3.2-3.2 2.4 2.3 2.2-2.1 3.2 3"></path>
	</svg>`
};

export function hydrateIcons(root = document) {
	root.querySelectorAll('[data-icon]').forEach(el => {
		const svg = ICONS[el.dataset.icon];
		if (svg && !el.querySelector('svg')) {
			el.insertAdjacentHTML('afterbegin', svg);
		}
	});
}
