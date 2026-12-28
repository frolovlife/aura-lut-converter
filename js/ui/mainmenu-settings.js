import { t } from '@core/i18n.js';
import { initSettingsUI, syncDebugLogButton, bindRangeSlider } from '@core/local-settings.js';
import { setColorSpace, getColorSpace, isP3Supported } from '@core/monitor-controller.js';
import { ICONS } from '@ui/gfx-glyphs.js';

const GAMUT_STORAGE_KEY = 'aura_lut_gamut_v1';
const SHOW_GENERATOR_KEY = 'aura_lut_show_generator_v1';
const SNAP_OPTS_KEY = 'aura_lut_snapshot_opts_v1';
const KEEP_EXTENDED_KEY = 'aura_lut_keep_extended_v1';
const SOFT_KNEE_KEY = 'aura_lut_soft_knee_v1';
const SKIP_CSP_PRELUT_KEY = 'aura_lut_skip_csp_prelut_v1';

let snapshotDefaultPng = false;
let jpgQualityPct = 92;


export function getSnapshotOptions() {
	return {
		defaultPng: snapshotDefaultPng,
		jpgQuality: jpgQualityPct / 100
	};
}

function buildSettingsMarkup() {
	const infoIcon = ICONS.tipInfo || '';

	const toggleRow = ({ labelKey, inputId = '', settingKey = '', rowId = '', tipKey = '' }) => {
		const idAttr = inputId ? ` id="${inputId}"` : '';
		const setAttr = settingKey ? ` data-setting-key="${settingKey}"` : '';
		const rowIdAttr = rowId ? ` id="${rowId}"` : '';

		const labelHtml = tipKey
			? `<span class="settings-label-with-info">
					<span data-i18n="${labelKey}">${t(labelKey)}</span>
					<span class="help-tip" tabindex="0">
						${infoIcon}
						<span class="tooltip-box tooltip-bottom tooltip-center" data-i18n="${tipKey}">${t(tipKey)}</span>
					</span>
				</span>`
			: `<span data-i18n="${labelKey}">${t(labelKey)}</span>`;

		return `<label class="settings-toggle-row"${rowIdAttr}>
			${labelHtml}
			<input type="checkbox"${idAttr}${setAttr}>
			<span class="toggle-switch" aria-hidden="true"></span>
		</label>`;
	};

	return `
		<div class="settings-section">
			<div class="keys-section-title" data-i18n="setSaveTitle">${t('setSaveTitle')}</div>
			<div class="settings-section-desc" data-i18n="setSaveDesc">${t('setSaveDesc')}</div>
			${toggleRow({ labelKey: 'setOptGenSize', settingKey: 'genSize' })}
			<hr class="settings-divider">
			${toggleRow({ labelKey: 'lblFormat', settingKey: 'outFmt' })}
			${toggleRow({ labelKey: 'lblGrid', settingKey: 'outSize' })}
			<hr class="settings-divider">
			${toggleRow({ labelKey: 'setOptPreviewState', settingKey: 'previewState' })}
			<hr class="settings-divider">
			${toggleRow({ labelKey: 'setOptSavedPhotos', settingKey: 'savedPhotos' })}
			${toggleRow({ labelKey: 'setOptActiveCharts', settingKey: 'activeCharts' })}
			${toggleRow({ labelKey: 'setOptTestChart', settingKey: 'testChart' })}
			<hr class="settings-divider">
			<div class="settings-section-note"><span class="settings-warn-icon" aria-hidden="true">${ICONS.queueWarn}</span><span data-i18n="setSaveIncognitoNote">${t('setSaveIncognitoNote')}</span></div>
		</div>

		<div class="settings-section">
			<div class="keys-section-title" data-i18n="setOptionsTitle">${t('setOptionsTitle')}</div>
			${toggleRow({ labelKey: 'setOptShowGenerator', inputId: 'chkOptShowGenerator' })}
			${toggleRow({ labelKey: 'setOptDisplayP3', inputId: 'chkOptDisplayP3', rowId: 'optDisplayP3Row', tipKey: 'tipColorSpace' })}
			${toggleRow({ labelKey: 'setOptSnapshotPng', inputId: 'chkOptSnapshotPng', tipKey: 'tipSnapshotMode' })}
			<div class="settings-split-row">
				<span class="settings-label-with-info">
					<span id="jpgQualityLabel" data-i18n="setOptJpgQuality">${t('setOptJpgQuality')}</span>
					<span class="help-tip" tabindex="0">
						${infoIcon}
						<span class="tooltip-box tooltip-bottom tooltip-center" data-i18n="tipJpgQuality">${t('tipJpgQuality')}</span>
					</span>
				</span>
				<input type="range" id="jpgQualitySlider" min="50" max="100" step="1" value="${jpgQualityPct}">
				<span id="jpgQualityValue" class="settings-split-val">${jpgQualityPct}</span>
			</div>

			<div class="keys-section-title settings-subsection-title" data-i18n="setAdvancedTitle">${t('setAdvancedTitle')}</div>
			<div class="settings-section-desc" data-i18n="setAdvancedDesc">${t('setAdvancedDesc')}</div>
			${toggleRow({ labelKey: 'setOptKeepExtended', inputId: 'chkOptKeepExtended', tipKey: 'tipKeepExtended' })}
			${toggleRow({ labelKey: 'setOptSoftKnee', inputId: 'chkOptSoftKnee', tipKey: 'tipSoftKnee' })}
			<hr class="settings-divider">
			${toggleRow({ labelKey: 'setOptSkipCspPreLut', inputId: 'chkOptSkipCspPreLut', tipKey: 'tipSkipCspPreLut' })}
		</div>

		<div class="settings-section">
			<div class="keys-section-title" data-i18n="setDebugTitle">${t('setDebugTitle')}</div>
			<div class="settings-section-desc" data-i18n="setDebugDesc">${t('setDebugDesc')}</div>
			${toggleRow({ labelKey: 'setOptParserLogs', inputId: 'chkDebugParserLogs', settingKey: 'debugParserLogs' })}
			${toggleRow({ labelKey: 'setOptExportLogs', inputId: 'chkDebugExportLogs', settingKey: 'debugExportLogs' })}
			<button type="button" id="btnDownloadDebugLog" class="secondary settings-log-btn hidden" data-i18n="btnDownloadLog">${t('btnDownloadLog')}</button>
		</div>
	`;
}

export function initMainMenuSettings({
	onSavePrefChange,
	onSoftKneeChange,
	onSkipCspPreLutChange
} = {}) {
	const menuContainer = document.getElementById('settingsMenu') || document.querySelector('.header-settings-menu');
	if (menuContainer) {
		menuContainer.innerHTML = buildSettingsMarkup();
		menuContainer.querySelectorAll('.help-tip').forEach(tip => {
			tip.addEventListener('click', e => {
				e.preventDefault();
				e.stopPropagation();
				tip.blur();
			});
			tip.addEventListener('mouseleave', () => tip.blur());
		});
	}

	initSettingsUI(onSavePrefChange);
	syncDebugLogButton();


	// 0. Отображение модуля генератора Hald CLUT
	const chkOptShowGenerator = document.getElementById('chkOptShowGenerator');
	const generatorPane = document.getElementById('generatorPane');

	let showGenerator = true;
	try {
		const rawGen = localStorage.getItem(SHOW_GENERATOR_KEY);
		if (rawGen === '0') showGenerator = false;
	} catch {}

	const applyGeneratorVisibility = visible => {
		if (generatorPane) {
			generatorPane.classList.toggle('hidden', !visible);
		}
		if (chkOptShowGenerator) {
			chkOptShowGenerator.checked = Boolean(visible);
		}
	};

	applyGeneratorVisibility(showGenerator);

	if (chkOptShowGenerator) {
		chkOptShowGenerator.addEventListener('change', () => {
			showGenerator = chkOptShowGenerator.checked;
			applyGeneratorVisibility(showGenerator);
			try { localStorage.setItem(SHOW_GENERATOR_KEY, showGenerator ? '1' : '0'); } catch {}
		});
	}

	// 1. Цветовой охват (Display P3 / sRGB)
	const optDisplayP3Row = document.getElementById('optDisplayP3Row');
	const chkOptDisplayP3 = document.getElementById('chkOptDisplayP3');

	const syncColorSpaceUI = () => {
		const curCs = getColorSpace();
		const p3Ok = isP3Supported();
		if (chkOptDisplayP3) {
			chkOptDisplayP3.disabled = !p3Ok;
			chkOptDisplayP3.checked = p3Ok && curCs === 'display-p3';
		}
		if (optDisplayP3Row) {
			optDisplayP3Row.classList.toggle('is-disabled', !p3Ok);
		}
	};

	let savedGamut = null;
	try { savedGamut = localStorage.getItem(GAMUT_STORAGE_KEY); } catch {}
	if (savedGamut === 'display-p3' && isP3Supported()) {
		setColorSpace('display-p3');
	} else {
		setColorSpace('srgb');
	}
	syncColorSpaceUI();

	if (chkOptDisplayP3) {
		chkOptDisplayP3.addEventListener('change', () => {
			if (!isP3Supported()) {
				chkOptDisplayP3.checked = false;
				return;
			}
			const nextCs = chkOptDisplayP3.checked ? 'display-p3' : 'srgb';
			setColorSpace(nextCs);
			try { localStorage.setItem(GAMUT_STORAGE_KEY, getColorSpace()); } catch {}
			syncColorSpaceUI();
		});
	}

	// 2. Снимок экрана (PNG / JPG и качество JPG)
	try {
		const rawSnap = localStorage.getItem(SNAP_OPTS_KEY);
		if (rawSnap) {
			const parsed = JSON.parse(rawSnap);
			if (parsed && typeof parsed === 'object') {
				snapshotDefaultPng = Boolean(parsed.defaultPng);
				if (typeof parsed.jpgQuality === 'number' && parsed.jpgQuality >= 50 && 100 >= parsed.jpgQuality) {
					jpgQualityPct = Math.round(parsed.jpgQuality);
				}
			}
		}
	} catch {}

	const saveSnapshotOpts = () => {
		try {
			localStorage.setItem(SNAP_OPTS_KEY, JSON.stringify({
				defaultPng: snapshotDefaultPng,
				jpgQuality: jpgQualityPct
			}));
		} catch {}
	};

	const jpgLabelEl = document.getElementById('jpgQualityLabel');
	const jpgSliderEl = document.getElementById('jpgQualitySlider');
	const jpgValueEl = document.getElementById('jpgQualityValue');

	const jpgCtrl = bindRangeSlider({
		slider: jpgSliderEl,
		valueEl: jpgValueEl,
		resetEls: [jpgLabelEl, jpgValueEl],
		defaultValue: 92,
		onInput: pct => {
			jpgQualityPct = pct;
		},
		onCommit: pct => {
			jpgQualityPct = pct;
			saveSnapshotOpts();
		}
	});
	if (jpgCtrl) jpgCtrl.setValue(jpgQualityPct, { notify: false });

	const snapshotBtn = document.getElementById('btnSnapshot');
	const snapshotLabelEl = document.getElementById('snapshotFormatLabel');
	const snapshotTipEl = snapshotBtn ? snapshotBtn.querySelector('.tooltip-box') : null;

	const syncSnapshotTooltip = () => {
		if (!snapshotTipEl) return;
		snapshotTipEl.textContent = t(snapshotDefaultPng ? 'tipSnapshotPng' : 'tipSnapshot');
	};

	const syncSnapshotAlt = isAlt => {
		if (!snapshotBtn || !snapshotLabelEl) return;
		const showPng = snapshotDefaultPng ? !isAlt : Boolean(isAlt);
		snapshotLabelEl.textContent = showPng ? 'PNG' : 'JPG';
	};

	syncSnapshotAlt(false);
	syncSnapshotTooltip();

	const chkSnapshotPng = document.getElementById('chkOptSnapshotPng');
	if (chkSnapshotPng) {
		chkSnapshotPng.checked = snapshotDefaultPng;
		chkSnapshotPng.addEventListener('change', () => {
			snapshotDefaultPng = chkSnapshotPng.checked;
			saveSnapshotOpts();
			syncSnapshotAlt(false);
			syncSnapshotTooltip();
		});
	}

	window.addEventListener('lang-change', syncSnapshotTooltip);
	window.addEventListener('keydown', e => {
		if (e.key === 'Alt') {
			e.preventDefault();
			syncSnapshotAlt(true);
		}
	});
	window.addEventListener('keyup', e => {
		if (e.key === 'Alt') syncSnapshotAlt(false);
	});
	window.addEventListener('blur', () => syncSnapshotAlt(false));

	if (snapshotBtn) {
		snapshotBtn.addEventListener('click', () => syncSnapshotAlt(false));
	}

	// 3. Расширенные настройки (диапазон, мягкое колено, 1D Pre-LUT для .CSP)
	const chkOptKeepExtended = document.getElementById('chkOptKeepExtended');
	const chkOptSoftKnee = document.getElementById('chkOptSoftKnee');
	const chkOptSkipCspPreLut = document.getElementById('chkOptSkipCspPreLut');

	let keepExtendedSaved = false;
	let softKneeSaved = false;
	let skipCspPreLutSaved = false;
	try { keepExtendedSaved = localStorage.getItem(KEEP_EXTENDED_KEY) === '1'; } catch {}
	try { softKneeSaved = localStorage.getItem(SOFT_KNEE_KEY) === '1'; } catch {}
	try { skipCspPreLutSaved = localStorage.getItem(SKIP_CSP_PRELUT_KEY) === '1'; } catch {}

	window.__AURA_KEEP_EXTENDED__ = keepExtendedSaved;
	window.__AURA_SOFT_KNEE__ = softKneeSaved;
	window.__AURA_SKIP_CSP_PRELUT__ = skipCspPreLutSaved;

	if (chkOptKeepExtended) {
		chkOptKeepExtended.checked = keepExtendedSaved;
		chkOptKeepExtended.addEventListener('change', () => {
			window.__AURA_KEEP_EXTENDED__ = chkOptKeepExtended.checked;
			try { localStorage.setItem(KEEP_EXTENDED_KEY, chkOptKeepExtended.checked ? '1' : '0'); } catch {}
		});
	}

	if (chkOptSoftKnee) {
		chkOptSoftKnee.checked = softKneeSaved;
		chkOptSoftKnee.addEventListener('change', () => {
			window.__AURA_SOFT_KNEE__ = chkOptSoftKnee.checked;
			try { localStorage.setItem(SOFT_KNEE_KEY, chkOptSoftKnee.checked ? '1' : '0'); } catch {}
			onSoftKneeChange?.(chkOptSoftKnee.checked);
		});
	}

	if (chkOptSkipCspPreLut) {
		chkOptSkipCspPreLut.checked = skipCspPreLutSaved;
		chkOptSkipCspPreLut.addEventListener('change', () => {
			window.__AURA_SKIP_CSP_PRELUT__ = chkOptSkipCspPreLut.checked;
			try { localStorage.setItem(SKIP_CSP_PRELUT_KEY, chkOptSkipCspPreLut.checked ? '1' : '0'); } catch {}
			onSkipCspPreLutChange?.(chkOptSkipCspPreLut.checked);
		});
	}

}
