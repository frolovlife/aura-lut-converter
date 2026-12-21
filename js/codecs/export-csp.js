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
		if (ext === 'cube' || ext === 'csp') {
			details = `Grid Size ${src.autoLutSize}x${src.autoLutSize}x${src.autoLutSize}`;
		} else {
			const bits = (src.bitDepthInfo || '').replace(/^\.3dl\s*/i, '');
			details = `Grid Size ${src.autoLutSize}x${src.autoLutSize}x${src.autoLutSize}, ${bits}`;
		}
	}
	return `${src.name} (${details})`;
}

export function buildCspTetrahedral(floatRGB, srcSize, dstSize, title, sourceMeta) {
	const SITE_URL = 'https://github.io';
	const cleanTitle = (title || '').replace(/"/g, '');
	const sourceStr = formatSourceInfo(sourceMeta) || cleanTitle;

	const lines = [
		`CSPLUTV100`,
		`3D`,
		``,
		`BEGIN METADATA`,
		`Title: ${cleanTitle}`,
		`Created with Aura LUT Converter v${APP_VERSION} (${SITE_URL})`,
		`Source: ${sourceStr}`,
		`Grid Size ${dstSize}x${dstSize}x${dstSize}, tetrahedral 3D-interpolation`,
		`END METADATA`,
		``,
		`2`,
		`0.0 1.0`,
		`0.0 1.0`,
		``,
		`2`,
		`0.0 1.0`,
		`0.0 1.0`,
		``,
		`2`,
		`0.0 1.0`,
		`0.0 1.0`,
		``,
		`${dstSize} ${dstSize} ${dstSize}`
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
