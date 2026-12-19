import { parse1dLut } from './parser-1d.js';

export function cleanLine(raw) {
	const hashIdx = raw.indexOf('#');
	const noComment = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
	return noComment.trim();
}

export function expand1dTo3d(curve1d, len1d, dstSize) {
	const floatRGB = new Float32Array(dstSize * dstSize * dstSize * 3);
	const max1d = len1d - 1;
	const maxDst = dstSize - 1;

	const sample = (pos, ch) => {
		const scaled = pos * max1d;
		const i0 = Math.min(max1d, Math.max(0, scaled | 0));
		const i1 = Math.min(max1d, i0 + 1);
		const f = scaled - i0;
		const v0 = curve1d[i0 * 3 + ch];
		const v1 = curve1d[i1 * 3 + ch];
		return v0 + (v1 - v0) * f;
	};

	let ptr = 0;
	for (let b = 0; dstSize > b; b++) {
		const fb = sample(b / maxDst, 2);
		for (let g = 0; dstSize > g; g++) {
			const fg = sample(g / maxDst, 1);
			for (let r = 0; dstSize > r; r++) {
				floatRGB[ptr]     = sample(r / maxDst, 0);
				floatRGB[ptr + 1] = fg;
				floatRGB[ptr + 2] = fb;
				ptr += 3;
			}
		}
	}
	return floatRGB;
}

export function parseCube(text) {
	const lines = text.split(/\r?\n/);
	let size3d = 0;
	let size1d = 0;
	const domMin = new Array(0, 0, 0);
	const domMax = new Array(1, 1, 1);
	const values = [];

	for (let i = 0; lines.length > i; i++) {
		const line = cleanLine(lines[i]);
		if (!line) continue;

		if (line.startsWith('TITLE')) continue;
		if (line.startsWith('LUT_1D_SIZE')) {
			size1d = parseInt(line.split(/\s+/)[1], 10);
			continue;
		}
		if (line.startsWith('LUT_3D_SIZE')) {
			size3d = parseInt(line.split(/\s+/)[1], 10);
			continue;
		}
		if (line.startsWith('LUT_3D_INPUT_RANGE') || line.startsWith('LUT_1D_INPUT_RANGE')) {
			const p = line.split(/\s+/);
			if (p.length >= 3) {
				domMin[0] = domMin[1] = domMin[2] = parseFloat(p[1]);
				domMax[0] = domMax[1] = domMax[2] = parseFloat(p[2]);
			}
			continue;
		}
		if (line.startsWith('DOMAIN_MIN')) {
			const p = line.split(/\s+/);
			if (p.length >= 4) {
				domMin[0] = parseFloat(p[1]);
				domMin[1] = parseFloat(p[2]);
				domMin[2] = parseFloat(p[3]);
			}
			continue;
		}
		if (line.startsWith('DOMAIN_MAX')) {
			const p = line.split(/\s+/);
			if (p.length >= 4) {
				domMax[0] = parseFloat(p[1]);
				domMax[1] = parseFloat(p[2]);
				domMax[2] = parseFloat(p[3]);
			}
			continue;
		}

		const parts = line.split(/\s+/);
		if (parts.length >= 3 && /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(parts[0])) {
			const r = parseFloat(parts[0]);
			const g = parseFloat(parts[1]);
			const b = parseFloat(parts[2]);
			if (!Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b)) {
				throw { key: 'errUnsupported', message: 'Corrupted numeric values in .CUBE' };
			}
			values.push(r, g, b);
		}
	}

	if (size1d > 0 && !size3d) {
		return parse1dLut(text, 'cube');
	}

	if (!Number.isFinite(domMin[0]) || !Number.isFinite(domMin[1]) || !Number.isFinite(domMin[2]) ||
		!Number.isFinite(domMax[0]) || !Number.isFinite(domMax[1]) || !Number.isFinite(domMax[2]) ||
		domMax[0] <= domMin[0] || domMax[1] <= domMin[1] || domMax[2] <= domMin[2]) {
		throw { key: 'errUnsupported', message: 'Invalid DOMAIN_MIN / DOMAIN_MAX in .CUBE' };
	}

	const spanR = domMax[0] - domMin[0];
	const spanG = domMax[1] - domMin[1];
	const spanB = domMax[2] - domMin[2];

	if (!size3d || 2 > size3d || size3d > 256) throw { key: 'errLut3dSize', message: 'Invalid or missing LUT_3D_SIZE' };
	const expected = size3d * size3d * size3d * 3;
	if (values.length !== expected) {
		throw {
			key: 'errCubeIncomplete',
			vars: { got: Math.floor(values.length / 3), expected: size3d * size3d * size3d },
			message: `Invalid .CUBE node count (${values.length / 3} vs ${size3d * size3d * size3d})`
		};
	}

	const floatRGB = new Float32Array(expected);
	for (let i = 0; expected > i; i += 3) {
		floatRGB[i]     = Math.min(1, Math.max(0, (values[i]     - domMin[0]) / spanR));
		floatRGB[i + 1] = Math.min(1, Math.max(0, (values[i + 1] - domMin[1]) / spanG));
		floatRGB[i + 2] = Math.min(1, Math.max(0, (values[i + 2] - domMin[2]) / spanB));
	}

	if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
		const msg = `[CUBE] size=${size3d}³ nodes=${expected / 3} domMin=[${domMin.join(',')}] domMax=[${domMax.join(',')}]`;
		console.log(msg);
		window.__AURA_LOG__?.(msg);
	}

	return {
		autoLutSize: size3d,
		bitDepthInfo: '.cube',
		floatRGB: floatRGB
	};
}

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
