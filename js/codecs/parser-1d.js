import { cleanLine } from '@core/math.js';
import { appendParserLog } from '@core/local-settings.js';

const NUM_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;

function detectScale(values, domMin, domMax) {
	let maxVal = 0;
	for (let i = 0; values.length > i; i++) {
		if (values[i] > maxVal) maxVal = values[i];
	}

	if (domMax[0] > 1.0001 || domMax[1] > 1.0001 || domMax[2] > 1.0001) {
		return { mode: 'domain', bitLabel: 'float' };
	}
	if (maxVal <= 1.0001) {
		return { mode: 'domain', bitLabel: 'float' };
	}
	if (maxVal <= 255) return { mode: 'int', scale: 255, bitLabel: '8-bit' };
	if (maxVal <= 1023) return { mode: 'int', scale: 1023, bitLabel: '10-bit' };
	if (maxVal <= 4095) return { mode: 'int', scale: 4095, bitLabel: '12-bit' };
	return { mode: 'int', scale: 65535, bitLabel: '16-bit' };
}

export function parse1dLut(text, ext = '1dlut') {
	const rawLines = text.split(/\r?\n/);

	let expectedLen = 0;
	let lutChannels = 0;
	let formatFlavor = '';
	const domMin = new Array(0, 0, 0);
	const domMax = new Array(1, 1, 1);
	const rows = [];

	for (let i = 0; rawLines.length > i; i++) {
		const raw = rawLines[i].trim();
		if (!raw) continue;

		if (raw.startsWith('#')) {
			const mTruelight = raw.match(/^#\s*lutLength\s+(\d+)/i);
			if (mTruelight && !expectedLen) {
				expectedLen = parseInt(mTruelight[1], 10);
			}
			continue;
		}

		const line = cleanLine(raw);
		if (!line) continue;

		if (line.startsWith('TITLE') || line.startsWith('NUCODA_3D_CUBE')) continue;

		if (line === 'F5LT') {
			formatFlavor = 'f5lt';
			continue;
		}
		if (line === 'LUT16') {
			formatFlavor = 'lut16';
			expectedLen = expectedLen || 65536;
			continue;
		}
		if (line.startsWith('LUT_1D_SIZE')) {
			expectedLen = parseInt(line.split(/\s+/)[1], 10) || 0;
			continue;
		}
		if (line.startsWith('LUT_1D_INPUT_RANGE') || line.startsWith('LUT_3D_INPUT_RANGE')) {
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
		if (line.startsWith('LUT:')) {
			const p = line.split(/\s+/);
			if (p.length >= 3) {
				lutChannels = parseInt(p[1], 10) || 0;
				expectedLen = parseInt(p[2], 10) || 0;
				formatFlavor = 'lustre';
			}
			continue;
		}

		const parts = line.split(/\s+/);
		if (!parts.every(tok => NUM_RE.test(tok))) continue;

		if (formatFlavor === 'f5lt' && parts.length === 1 && rows.length === 0) {
			const bits = parseInt(parts[0], 10);
			if (bits > 0 && bits <= 32) {
				expectedLen = 1 << bits;
				continue;
			}
		}

		rows.push(parts.map(Number));
	}

	if (!rows.length) {
		throw { key: 'errUnsupported', message: 'No valid 1D LUT data found' };
	}

	let len1d = 0;
	let rawTriples = null;

	// Вариант 1: Sony F5LT — 6 столбцов: inR outR inG outG inB outB
	if (formatFlavor === 'f5lt' && rows[0].length >= 6) {
		len1d = expectedLen > 0 ? expectedLen : rows.length;
		if (expectedLen > 0 && rows.length !== expectedLen) {
			throw {
				key: 'errCubeIncomplete',
				vars: { got: rows.length, expected: expectedLen },
				message: `Invalid F5LT 1D LUT length (${rows.length} vs ${expectedLen})`
			};
		}
		rawTriples = new Float64Array(len1d * 3);
		for (let i = 0; len1d > i; i++) {
			const r = rows[i];
			if (r.length < 6) throw { key: 'errCubeIncomplete', vars: { got: i, expected: len1d } };
			rawTriples[i * 3]     = r[1];
			rawTriples[i * 3 + 1] = r[3];
			rawTriples[i * 3 + 2] = r[5];
		}
	}
	// Вариант 2: LUT16 — 4 столбца: index R G B
	else if (formatFlavor === 'lut16' && rows[0].length >= 4) {
		len1d = expectedLen > 0 ? expectedLen : rows.length;
		if (expectedLen > 0 && rows.length !== expectedLen) {
			throw {
				key: 'errCubeIncomplete',
				vars: { got: rows.length, expected: expectedLen },
				message: `Invalid LUT16 1D LUT length (${rows.length} vs ${expectedLen})`
			};
		}
		rawTriples = new Float64Array(len1d * 3);
		for (let i = 0; len1d > i; i++) {
			const r = rows[i];
			if (r.length < 4) throw { key: 'errCubeIncomplete', vars: { got: i, expected: len1d } };
			rawTriples[i * 3]     = r[1];
			rawTriples[i * 3 + 1] = r[2];
			rawTriples[i * 3 + 2] = r[3];
		}
	}
	// Вариант 3: Планарный Lustre (LUT: 3 N, за которым идут N строк R, N строк G, N строк B)
	else if (formatFlavor === 'lustre' && lutChannels === 3 && expectedLen > 0 && rows[0].length === 1) {
		if (rows.length !== expectedLen * 3) {
			throw {
				key: 'errCubeIncomplete',
				vars: { got: Math.floor(rows.length / 3), expected: expectedLen },
				message: `Invalid planar 1D LUT length (${rows.length} vs ${expectedLen * 3})`
			};
		}
		len1d = expectedLen;
		rawTriples = new Float64Array(len1d * 3);
		for (let i = 0; len1d > i; i++) {
			rawTriples[i * 3]     = rows[i][0];
			rawTriples[i * 3 + 1] = rows[len1d + i][0];
			rawTriples[i * 3 + 2] = rows[len1d * 2 + i][0];
		}
	}
	// Вариант 4: Стандартные 3 столбца R G B (с заголовком или без)
	else if (rows[0].length >= 3) {
		len1d = expectedLen > 0 ? expectedLen : rows.length;
		if (expectedLen > 0 && rows.length !== expectedLen) {
			throw {
				key: 'errCubeIncomplete',
				vars: { got: rows.length, expected: expectedLen },
				message: `Invalid 1D LUT length (${rows.length} vs ${expectedLen})`
			};
		}
		rawTriples = new Float64Array(len1d * 3);
		for (let i = 0; len1d > i; i++) {
			const r = rows[i];
			if (r.length < 3) throw { key: 'errCubeIncomplete', vars: { got: i, expected: len1d } };
			rawTriples[i * 3]     = r[0];
			rawTriples[i * 3 + 1] = r[1];
			rawTriples[i * 3 + 2] = r[2];
		}
	}
	// Вариант 5: Одноканальная кривая (1 столбец, R = G = B)
	else if (rows[0].length === 1) {
		len1d = expectedLen > 0 ? expectedLen : rows.length;
		if (expectedLen > 0 && rows.length !== expectedLen) {
			throw {
				key: 'errCubeIncomplete',
				vars: { got: rows.length, expected: expectedLen },
				message: `Invalid 1D LUT length (${rows.length} vs ${expectedLen})`
			};
		}
		rawTriples = new Float64Array(len1d * 3);
		for (let i = 0; len1d > i; i++) {
			const v = rows[i][0];
			rawTriples[i * 3] = rawTriples[i * 3 + 1] = rawTriples[i * 3 + 2] = v;
		}
	} else {
		throw { key: 'errUnsupported', message: 'Unsupported 1D LUT column layout' };
	}

	if (16 > len1d || len1d > 65536) {
		throw { key: 'errLut3dSize', message: 'Invalid 1D LUT length' };
	}

	if (!Number.isFinite(domMin[0]) || !Number.isFinite(domMin[1]) || !Number.isFinite(domMin[2]) ||
		!Number.isFinite(domMax[0]) || !Number.isFinite(domMax[1]) || !Number.isFinite(domMax[2]) ||
		domMax[0] <= domMin[0] || domMax[1] <= domMin[1] || domMax[2] <= domMin[2]) {
		throw { key: 'errUnsupported', message: 'Invalid domain range in 1D LUT' };
	}

	const norm = detectScale(rawTriples, domMin, domMax);
	const curve1d = new Float32Array(len1d * 3);

	if (norm.mode === 'int') {
		const inv = 1 / norm.scale;
		for (let i = 0; curve1d.length > i; i++) {
			if (0 > rawTriples[i]) {
				throw { key: 'errUnsupported', message: 'Negative integer values in 1D LUT' };
			}
			curve1d[i] = Math.min(1, Math.max(0, rawTriples[i] * inv));
		}
	} else {
		const spanR = domMax[0] - domMin[0];
		const spanG = domMax[1] - domMin[1];
		const spanB = domMax[2] - domMin[2];
		for (let i = 0; curve1d.length > i; i += 3) {
			curve1d[i]     = Math.min(1, Math.max(0, (rawTriples[i]     - domMin[0]) / spanR));
			curve1d[i + 1] = Math.min(1, Math.max(0, (rawTriples[i + 1] - domMin[1]) / spanG));
			curve1d[i + 2] = Math.min(1, Math.max(0, (rawTriples[i + 2] - domMin[2]) / spanB));
		}
	}

	const initialWarnings = [];
	let maxStep = 0;
	let maxAccel = 0;
	if (!expectedLen) {
		const isPow2 = (len1d & (len1d - 1)) === 0;
		const isPow2Plus1 = ((len1d - 1) & (len1d - 2)) === 0;
		let hasAnomaly = !isPow2 && !isPow2Plus1;

		if (!hasAnomaly && len1d >= 64) {
			const startIdx = Math.max(6, Math.floor(len1d * 0.02)) * 3;
			let prevR = 0, prevG = 0, prevB = 0;
			for (let i = startIdx; curve1d.length > i; i += 3) {
				const dR = curve1d[i]     - curve1d[i - 3];
				const dG = curve1d[i + 1] - curve1d[i - 2];
				const dB = curve1d[i + 2] - curve1d[i - 1];
				const step = Math.max(Math.abs(dR), Math.abs(dG), Math.abs(dB));
				if (step > maxStep) maxStep = step;
				if (i > startIdx) {
					const accel = Math.max(Math.abs(dR - prevR), Math.abs(dG - prevG), Math.abs(dB - prevB));
					if (accel > maxAccel) maxAccel = accel;
				}
				prevR = dR; prevG = dG; prevB = dB;
			}
			if (maxStep > 0.08 || maxAccel > 0.05) {
				hasAnomaly = true;
			}
		}

		if (hasAnomaly) {
			initialWarnings.push('warnDiscontinuity');
		}
	}

	const dstSize = 65;
	const cleanExt = String(ext || '1dlut').toLowerCase();
	appendParserLog(`[1D] ext=.${cleanExt} flavor="${formatFlavor || 'generic'}" cols=${rows[0].length} len=${len1d} expected=${expectedLen || 'auto'} scale=${norm.bitLabel} maxStep=${maxStep.toFixed(4)} maxAccel=${maxAccel.toFixed(4)} warn=[${initialWarnings.join(',')}]`);

	return {
		is1dLut: true,
		curve1d: curve1d,
		len1d: len1d,
		initialWarnings: initialWarnings,
		autoLutSize: dstSize,
		bitDepthInfo: `.${cleanExt}${norm.bitLabel === 'float' ? '' : ' ' + norm.bitLabel} 1D→3D (${len1d})`,
		floatRGB: null
	};
}
