import { cleanLine } from '../core/math.js';

export function parse3dl(text) {
	const lines = text.split(/\r?\n/);
	let shaper = null;
	const triples = [];

	for (let i = 0; lines.length > i; i++) {
		const line = cleanLine(lines[i]);
		if (!line) continue;

		const parts = line.split(/\s+/);
		if (!parts.length || isNaN(Number(parts[0]))) continue;

		if (!shaper) {
			if (parts.length > 3) {
				shaper = parts.map(Number);
				continue;
			}
		}

		if (parts.length >= 3) {
			const r = Number(parts[0]);
			const g = Number(parts[1]);
			const b = Number(parts[2]);
			if (!Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b)) {
				throw { key: 'err3dlInvalid', message: 'Corrupted numeric values in .3DL' };
			}
			triples.push(r, g, b);
		}
	}

	const totalNodes = triples.length / 3;
	const size = shaper ? shaper.length : Math.round(Math.cbrt(totalNodes));
	if (!size || 2 > size || size > 256 || size * size * size !== totalNodes) {
		throw { key: 'err3dlInvalid', message: 'Invalid or incomplete .3DL table' };
	}

	let maxVal = 0;
	let minVal = Infinity;
	for (let i = 0; triples.length > i; i++) {
		if (triples[i] > maxVal) maxVal = triples[i];
		if (minVal > triples[i]) minVal = triples[i];
	}
	if (0 > minVal) {
		throw { key: 'err3dlInvalid', message: 'Negative values in .3DL table' };
	}

	let bitDepth = 12, scale = 4095;
	if (maxVal > 4095) { bitDepth = 16; scale = 65535; }
	else if (1023 >= maxVal && maxVal > 255) { bitDepth = 10; scale = 1023; }
	else if (255 >= maxVal) { bitDepth = 8; scale = 255; }

	const floatRGB = new Float32Array(size * size * size * 3);
	const sG = size, sB = size * size;
	let srcIdx = 0;

	for (let r = 0; size > r; r++) {
		for (let g = 0; size > g; g++) {
			for (let b = 0; size > b; b++) {
				const dstIdx = (b * sB + g * sG + r) * 3;
				floatRGB[dstIdx]     = Math.min(1, Math.max(0, triples[srcIdx]     / scale));
				floatRGB[dstIdx + 1] = Math.min(1, Math.max(0, triples[srcIdx + 1] / scale));
				floatRGB[dstIdx + 2] = Math.min(1, Math.max(0, triples[srcIdx + 2] / scale));
				srcIdx += 3;
			}
		}
	}

	if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
		const msg = `[3DL] size=${size}³ bitDepth=${bitDepth}-bit maxVal=${maxVal} shaper=${shaper ? shaper.length : 'none'}`;
		console.log(msg);
		window.__AURA_LOG__?.(msg);
	}

	return {
		autoLutSize: size,
		bitDepthInfo: `.3dl ${bitDepth}-bit`,
		floatRGB: floatRGB
	};
}
