import { sampleTetrahedral } from '@core/math.js';
import { APP_SIGNATURE, APP_URL, formatSourceInfo } from '@core/app-constants.js';

export function buildCspTetrahedral(floatRGB, srcSize, dstSize, title, sourceMeta) {
	const cleanTitle = (title || '').replace(/"/g, '');
	const sourceStr = formatSourceInfo(sourceMeta) || cleanTitle;

	const lines = [
		`CSPLUTV100`,
		`3D`,
		``,
		`BEGIN METADATA`,
		`Title: ${cleanTitle}`,
		`${APP_SIGNATURE} (${APP_URL})`,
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
