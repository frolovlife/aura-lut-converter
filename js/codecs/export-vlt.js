import { sampleTetrahedral } from '../core/math.js';

export function formatVltBaseName(rawName) {
	const cleaned = (rawName || '')
		.replace(/[^a-zA-Z0-9_]/g, '_')
		.replace(/_+/g, '_')
		.replace(/^_+|_+$/g, '')
		.toUpperCase()
		.slice(0, 8);
	return cleaned || 'LUT_0001';
}

export function resolveUniqueVltName(rawName, usedSet) {
	const base = formatVltBaseName(rawName);
	if (!usedSet || !usedSet.has(base)) {
		if (usedSet) usedSet.add(base);
		return base;
	}
	for (let idx = 1; 9999 >= idx; idx++) {
		const suffix = '_' + idx;
		const candidate = base.slice(0, Math.max(1, 8 - suffix.length)) + suffix;
		if (!usedSet.has(candidate)) {
			usedSet.add(candidate);
			return candidate;
		}
	}
	return base;
}

export function buildVltTetrahedral(floatRGB, srcSize, title) {
	const dstSize = 17;
	const shortName = formatVltBaseName(title);
	const vltFileName = `${shortName}.vlt`;

	const lines = [
		`# panasonic vlt file version 1.0`,
		`# source vlt file "${vltFileName}"`,
		`LUT_3D_SIZE ${dstSize}`,
		``
	];

	const inv = 1 / (dstSize - 1);
	for (let b = 0; dstSize > b; b++) {
		const bNorm = b * inv;
		for (let g = 0; dstSize > g; g++) {
			const gNorm = g * inv;
			for (let r = 0; dstSize > r; r++) {
				const rgb = sampleTetrahedral(floatRGB, srcSize, r * inv, gNorm, bNorm);
				const R = Math.min(4095, Math.max(0, Math.round(rgb[0] * 4095)));
				const G = Math.min(4095, Math.max(0, Math.round(rgb[1] * 4095)));
				const B = Math.min(4095, Math.max(0, Math.round(rgb[2] * 4095)));
				lines.push(`${R} ${G} ${B}`);
			}
		}
	}

	return lines.join('\n') + '\n';
}
