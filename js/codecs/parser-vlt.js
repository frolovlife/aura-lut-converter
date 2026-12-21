import { INTERNAL_GRID_SIZE } from '@core/app-constants.js';
import { cleanLine, expand1dTo3d } from '@core/math.js';
import { appendParserLog } from '@core/local-settings.js';

export function parseVlt(text) {
	const lines = text.split(/\r?\n/);
	let size3d = 0;
	let size1d = 0;
	const domMin = new Array(0, 0, 0);
	const domMax = new Array(1, 1, 1);
	let hasExplicitRange = false;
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
				const minVal = parseFloat(p[1]);
				const maxVal = parseFloat(p[2]);
				domMin[0] = domMin[1] = domMin[2] = minVal;
				domMax[0] = domMax[1] = domMax[2] = maxVal;
				hasExplicitRange = true;
			}
			continue;
		}
		if (line.startsWith('DOMAIN_MIN')) {
			const p = line.split(/\s+/);
			if (p.length >= 4) {
				domMin[0] = parseFloat(p[1]);
				domMin[1] = parseFloat(p[2]);
				domMin[2] = parseFloat(p[3]);
				hasExplicitRange = true;
			}
			continue;
		}
		if (line.startsWith('DOMAIN_MAX')) {
			const p = line.split(/\s+/);
			if (p.length >= 4) {
				domMax[0] = parseFloat(p[1]);
				domMax[1] = parseFloat(p[2]);
				domMax[2] = parseFloat(p[3]);
				hasExplicitRange = true;
			}
			continue;
		}

		const parts = line.split(/\s+/);
		if (parts.length >= 3 && /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(parts[0])) {
			const r = parseFloat(parts[0]);
			const g = parseFloat(parts[1]);
			const b = parseFloat(parts[2]);
			if (!Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b)) {
				throw { key: 'errUnsupported', message: 'Corrupted numeric values in .VLT' };
			}
			values.push(r, g, b);
		}
	}

	if (!Number.isFinite(domMin[0]) || !Number.isFinite(domMin[1]) || !Number.isFinite(domMin[2]) ||
		!Number.isFinite(domMax[0]) || !Number.isFinite(domMax[1]) || !Number.isFinite(domMax[2]) ||
		domMax[0] <= domMin[0] || domMax[1] <= domMin[1] || domMax[2] <= domMin[2]) {
		throw { key: 'errUnsupported', message: 'Invalid domain range in .VLT' };
	}

	const normalizeValues = (expectedCount) => {
		let maxVal = 0;
		for (let i = 0; expectedCount > i; i++) {
			if (values[i] > maxVal) maxVal = values[i];
		}

		const out = new Float32Array(expectedCount);
		let bitLabel = '';

		if (!hasExplicitRange && maxVal > 1.001) {
			let bitDepth = 12, scale = 4095;
			if (maxVal > 4095) { bitDepth = 16; scale = 65535; }
			else if (1023 >= maxVal && maxVal > 255) { bitDepth = 10; scale = 1023; }
			else if (255 >= maxVal) { bitDepth = 8; scale = 255; }

			bitLabel = ` ${bitDepth}-bit`;
			for (let i = 0; expectedCount > i; i++) {
				if (0 > values[i]) {
					throw { key: 'errUnsupported', message: 'Negative integer values in .VLT' };
				}
				out[i] = Math.min(1, Math.max(0, values[i] / scale));
			}
		} else {
			const spanR = domMax[0] - domMin[0];
			const spanG = domMax[1] - domMin[1];
			const spanB = domMax[2] - domMin[2];

			for (let i = 0; expectedCount > i; i += 3) {
				out[i]     = Math.min(1, Math.max(0, (values[i]     - domMin[0]) / spanR));
				out[i + 1] = Math.min(1, Math.max(0, (values[i + 1] - domMin[1]) / spanG));
				out[i + 2] = Math.min(1, Math.max(0, (values[i + 2] - domMin[2]) / spanB));
			}
		}

		return { data: out, bitLabel: bitLabel };
	};

	if (size1d > 0 && !size3d) {
		if (2 > size1d || size1d > 65536) throw { key: 'errLut3dSize', message: 'Invalid LUT_1D_SIZE' };
		const expected1d = size1d * 3;
		if (values.length !== expected1d) {
			throw {
				key: 'errVltIncomplete',
				vars: { got: Math.floor(values.length / 3), expected: size1d },
				message: `Invalid .VLT 1D node count (${values.length / 3} vs ${size1d})`
			};
		}

		const norm = normalizeValues(expected1d);
		const dstSize = INTERNAL_GRID_SIZE;
		appendParserLog(`[VLT] mode=1D len=${size1d} bitDepth="${norm.bitLabel.trim() || 'float'}" explicitRange=${hasExplicitRange}`);
		return {
			is1dLut: true,
			autoLutSize: dstSize,
			bitDepthInfo: `.vlt${norm.bitLabel} 1D→3D (${size1d})`,
			floatRGB: expand1dTo3d(norm.data, size1d, dstSize)
		};
	}

	if (!size3d || 2 > size3d || size3d > 256) throw { key: 'errLut3dSize', message: 'Invalid or missing LUT_3D_SIZE' };
	const expected = size3d * size3d * size3d * 3;
	if (values.length !== expected) {
		throw {
			key: 'errVltIncomplete',
			vars: { got: Math.floor(values.length / 3), expected: size3d * size3d * size3d },
			message: `Invalid .VLT 3D node count (${values.length / 3} vs ${size3d * size3d * size3d})`
		};
	}

	const norm = normalizeValues(expected);
	appendParserLog(`[VLT] size=${size3d}³ bitDepth="${norm.bitLabel.trim() || 'float'}" explicitRange=${hasExplicitRange}`);

	return {
		autoLutSize: size3d,
		bitDepthInfo: `.vlt${norm.bitLabel}`,
		floatRGB: norm.data
	};
}
