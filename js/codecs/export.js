import { sampleTetrahedral } from '../core/math.js';
import { APP_VERSION } from '../core/version.js';

function formatSourceInfo(src) {
	if (!src) return '';
	if (typeof src === 'string') return src;

	let details = '';
	if (!src.isLutFile) {
		const level = Math.round(Math.sqrt(src.autoLutSize));
		const bits = (src.bitDepthInfo || '').split(' ')[0];
		details = `Hald Level ${level}, ${src.width}x${src.height}, ${bits}`;
	} else {
		const ext = src.name.split('.').pop().toLowerCase();
		if (ext === 'cube') {
			details = `Grid Size ${src.autoLutSize}x${src.autoLutSize}x${src.autoLutSize}`;
		} else {
			const bits = (src.bitDepthInfo || '').replace(/^\.3dl\s*/i, '');
			details = `Grid Size ${src.autoLutSize}x${src.autoLutSize}x${src.autoLutSize}, ${bits}`;
		}
	}
	return `${src.name} (${details})`;
}

function buildHeaderMeta(dstSize, fallbackTitle, sourceMeta, extraInfo = '') {
	const SITE_URL = 'https://frolovlife.github.io/aura-lut-converter';
	const sourceStr = formatSourceInfo(sourceMeta) || fallbackTitle;
	return [
		`# Created with Aura LUT Converter v${APP_VERSION} (${SITE_URL})`,
		`# Source: ${sourceStr}`,
		`# Grid Size ${dstSize}x${dstSize}x${dstSize}${extraInfo}, tetrahedral 3D-interpolation`
	];
}

export function buildCubeTetrahedral(floatRGB, srcSize, dstSize, title, sourceMeta) {
	const cleanTitle = (title || '').replace(/"/g, '');
	const lines = [
		`TITLE "${cleanTitle}"`,
		...buildHeaderMeta(dstSize, cleanTitle, sourceMeta),
		``,
		`LUT_3D_SIZE ${dstSize}`,
		`DOMAIN_MIN 0.0 0.0 0.0`,
		`DOMAIN_MAX 1.0 1.0 1.0`,
		``
	];
	const inv = 1 / (dstSize - 1);
	for (let b = 0; dstSize > b; b++) {
		const bNorm = b * inv;
		for (let g = 0; dstSize > g; g++) {
			const gNorm = g * inv;
			for (let r = 0; dstSize > r; r++) {
				const rgb = sampleTetrahedral(floatRGB, srcSize, r * inv, gNorm, bNorm);
				lines.push(`${rgb[0].toFixed(6)} ${rgb[1].toFixed(6)} ${rgb[2].toFixed(6)}`);
			}
		}
	}
	return lines.join('\n') + '\n';
}

export function build3dlTetrahedral(floatRGB, srcSize, dstSize, title, sourceMeta) {
	const cleanTitle = (title || '').replace(/"/g, '');
	const shaper = [];
	for (let i = 0; dstSize > i; i++) shaper.push(Math.round((i / (dstSize - 1)) * 1023));

	const lines = [
		`# Title: ${cleanTitle}`,
		...buildHeaderMeta(dstSize, cleanTitle, sourceMeta, ', 12-bit'),
		`#`,
		shaper.join(' ')
	];
	const inv = 1 / (dstSize - 1);

	for (let r = 0; dstSize > r; r++) {
		const rNorm = r * inv;
		for (let g = 0; dstSize > g; g++) {
			const gNorm = g * inv;
			for (let b = 0; dstSize > b; b++) {
				const rgb = sampleTetrahedral(floatRGB, srcSize, rNorm, gNorm, b * inv);
				const R = Math.min(4095, Math.max(0, Math.round(rgb[0] * 4095)));
				const G = Math.min(4095, Math.max(0, Math.round(rgb[1] * 4095)));
				const B = Math.min(4095, Math.max(0, Math.round(rgb[2] * 4095)));
				lines.push(`${R} ${G} ${B}`);
			}
		}
	}
	return lines.join('\n') + '\n';
}
