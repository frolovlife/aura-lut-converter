import { cleanLine } from '@core/math.js';
import { appendParserLog } from '@core/local-settings.js';
import { parse1dLut } from '@codecs/parser-1d.js';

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
	const isDefaultDomain =
		domMin[0] === 0 && domMin[1] === 0 && domMin[2] === 0 &&
		domMax[0] === 1 && domMax[1] === 1 && domMax[2] === 1;

	if (isDefaultDomain) {
		for (let i = 0; expected > i; i++) {
			floatRGB[i] = values[i];
		}
	} else {
		const spanR = domMax[0] - domMin[0];
		const spanG = domMax[1] - domMin[1];
		const spanB = domMax[2] - domMin[2];
		for (let i = 0; expected > i; i += 3) {
			floatRGB[i]     = (values[i]     - domMin[0]) / spanR;
			floatRGB[i + 1] = (values[i + 1] - domMin[1]) / spanG;
			floatRGB[i + 2] = (values[i + 2] - domMin[2]) / spanB;
		}
	}

	appendParserLog(`[CUBE] size=${size3d}³ nodes=${expected / 3} domMin=[${domMin.join(',')}] domMax=[${domMax.join(',')}]`);

	return {
		autoLutSize: size3d,
		bitDepthInfo: '.cube',
		floatRGB: floatRGB
	};
}
