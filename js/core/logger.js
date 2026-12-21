import { APP_VERSION } from '@core/app-constants.js';

const logEntries = [];
const channels = {
	import: false,
	export: false
};

let downloadBtnEl = null;
let baseDownloadLabel = '';

function syncGlobalFlags() {
	window.__AURA_DEBUG__ = Boolean(channels.import);
	window.__AURA_EXPORT_DEBUG__ = Boolean(channels.export);
}

export function syncDebugLogButton() {
	if (!downloadBtnEl) return;
	if (!baseDownloadLabel && downloadBtnEl.textContent) {
		baseDownloadLabel = downloadBtnEl.textContent.trim();
	}
	const anyEnabled = channels.import || channels.export;
	downloadBtnEl.classList.toggle('hidden', !anyEnabled);
	downloadBtnEl.disabled = logEntries.length === 0;
	if (baseDownloadLabel) {
		downloadBtnEl.textContent = logEntries.length > 0
			? `${baseDownloadLabel} (${logEntries.length})`
			: baseDownloadLabel;
	}
}

export function refreshLoggerLabels() {
	if (!downloadBtnEl) return;
	baseDownloadLabel = downloadBtnEl.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
	syncDebugLogButton();
}

export function setLoggerChannel(channel, enabled) {
	if (channel !== 'import' && channel !== 'export') return;
	channels[channel] = Boolean(enabled);
	syncGlobalFlags();

	if (!channels.import && !channels.export) {
		logEntries.length = 0;
	} else if (!enabled) {
		for (let i = logEntries.length - 1; i >= 0; i--) {
			if (logEntries[i].channel === channel) {
				logEntries.splice(i, 1);
			}
		}
	}
	syncDebugLogButton();
}

export function appendImportLog(line) {
	if (!channels.import) return;
	console.log(line);
	const ts = new Date().toISOString().slice(11, 23);
	logEntries.push({ channel: 'import', text: `[${ts}] ${line}` });
	syncDebugLogButton();
}

export function appendExportLog(line) {
	if (!channels.export) return;
	console.log(line);
	const ts = new Date().toISOString().slice(11, 23);
	logEntries.push({ channel: 'export', text: `[${ts}] ${line}` });
	syncDebugLogButton();
}

export const appendParserLog = appendImportLog;
window.__AURA_LOG__ = appendImportLog;
window.__AURA_EXPORT_LOG__ = appendExportLog;

export function initLogger({ importEnabled = false, exportEnabled = false } = {}) {
	channels.import = Boolean(importEnabled);
	channels.export = Boolean(exportEnabled);
	syncGlobalFlags();

	downloadBtnEl = document.getElementById('btnDownloadDebugLog');
	if (downloadBtnEl) {
		baseDownloadLabel = downloadBtnEl.textContent.trim();
		downloadBtnEl.addEventListener('click', () => {
			if (!logEntries.length) return;
			const header = [
				`=== Aura LUT Converter v${APP_VERSION} — Diagnostic Log ===`,
				`Time: ${new Date().toISOString()}`,
				`Channels: Import=${channels.import ? 'ON' : 'OFF'} | Export=${channels.export ? 'ON' : 'OFF'}`,
				`UserAgent: ${navigator.userAgent}`,
				`Entries: ${logEntries.length}`,
				'====================================================',
				''
			].join('\r\n');
			const body = logEntries.map(e => e.text).join('\r\n') + '\r\n';
			const blob = new Blob([header + body], { type: 'text/plain;charset=utf-8' });
			const url = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = `aura-lut-converter-debug-log-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.log`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			setTimeout(() => URL.revokeObjectURL(url), 1000);
		});
	}
	syncDebugLogButton();
}
