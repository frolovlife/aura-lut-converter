import { cleanLine, sampleTetrahedral, expand1dTo3d } from '../core/math.js';

function evalPiecewise1d(inPts, outPts, x) {
	const n = inPts.length;
	if (inPts[0] >= x) return outPts[0];
	if (x >= inPts[n - 1]) return outPts[n - 1];
	let lo = 0;
	let hi = n - 1;
	while (hi - lo > 1) {
		const mid = (lo + hi) >> 1;
		if (x >= inPts[mid]) lo = mid;
		else hi = mid;
	}
	const span = inPts[hi] - inPts[lo];
	if (1e-12 >= Math.abs(span)) return outPts[lo];
	const t = (x - inPts[lo]) / span;
	return outPts[lo] + (outPts[hi] - outPts[lo]) * t;
}

function isIdentityPreLut(inPts, outPts) {
	if (inPts.length < 2) return true;
	if (Math.abs(inPts[0]) > 1e-6 || Math.abs(inPts[inPts.length - 1] - 1) > 1e-6) return false;
	for (let i = 0; inPts.length > i; i++) {
		if (Math.abs(inPts[i] - outPts[i]) > 1e-6) return false;
	}
	return true;
}

export function parseCsp(text) {
	const rawLines = text.split(/\r?\n/);
	const tokens = [];
	let mode = '';
	let inMetadata = false;

	for (let i = 0; rawLines.length > i; i++) {
		const line = cleanLine(rawLines[i]);
		if (!line) continue;

		if (/^BEGIN\s+METADATA$/i.test(line)) {
			inMetadata = true;
			continue;
		}
		if (/^END\s+METADATA$/i.test(line)) {
			inMetadata = false;
			continue;
		}
		if (inMetadata) continue;

		if (!mode) {
			if (line === 'CSPLUTV100') continue;
			if (line === '3D' || line === '1D') {
				mode = line;
				continue;
			}
			throw { key: 'errBadLut', message: 'Missing CSPLUTV100 / 3D / 1D header in .CSP' };
		}

		const parts = line.split(/\s+/);
		for (let j = 0; parts.length > j; j++) {
			const num = Number(parts[j]);
			if (!Number.isFinite(num)) {
				throw { key: 'errUnsupported', message: `Invalid token "${parts[j]}" in .CSP` };
			}
			tokens.push(num);
		}
	}

	if (mode !== '3D' && mode !== '1D') {
		throw { key: 'errBadLut', message: 'Invalid .CSP LUT type' };
	}

	let ptr = 0;
	const preLuts = [];
	for (let ch = 0; 3 > ch; ch++) {
		if (ptr >= tokens.length) {
			throw { key: 'errUnsupported', message: 'Unexpected end of .CSP 1D Pre-LUT section' };
		}
		const len = Math.round(tokens[ptr++]);
		if (2 > len || len > 65536 || ptr + len * 2 > tokens.length) {
			throw { key: 'errUnsupported', message: 'Invalid 1D Pre-LUT length in .CSP' };
		}
		const inPts = tokens.slice(ptr, ptr + len);
		ptr += len;
		const outPts = tokens.slice(ptr, ptr + len);
		ptr += len;

		for (let k = 1; len > k; k++) {
			if (inPts[k - 1] > inPts[k]) {
				throw { key: 'errUnsupported', message: 'Non-monotonic 1D Pre-LUT input in .CSP' };
			}
		}
		preLuts.push({ inPts, outPts });
	}

	const rawHasPreLut = preLuts.some(p => !isIdentityPreLut(p.inPts, p.outPts));
	const skipPreLut = typeof window !== 'undefined' && Boolean(window.__AURA_SKIP_CSP_PRELUT__);
	const hasPreLut = rawHasPreLut && !skipPreLut;

	if (mode === '1D') {
		if (ptr >= tokens.length) {
			throw { key: 'errUnsupported', message: 'Missing 1D LUT size in .CSP' };
		}
		const size1d = Math.round(tokens[ptr++]);
		if (2 > size1d || size1d > 65536) {
			throw { key: 'errLut3dSize', message: 'Invalid 1D LUT size in .CSP' };
		}
		const expected1d = size1d * 3;
		if (tokens.length - ptr !== expected1d) {
			throw {
				key: 'errCubeIncomplete',
				vars: { got: Math.floor((tokens.length - ptr) / 3), expected: size1d },
				message: 'Incomplete 1D table in .CSP'
			};
		}

		const curve1d = new Float32Array(expected1d);
		for (let i = 0; expected1d > i; i++) {
			curve1d[i] = tokens[ptr + i];
		}

		const dstSize = 65;
		let floatRGB = expand1dTo3d(curve1d, size1d, dstSize);
		if (hasPreLut) {
			const baked = new Float32Array(floatRGB.length);
			const max = dstSize - 1;
			let wPtr = 0;
			for (let bi = 0; dstSize > bi; bi++) {
				const bMapped = evalPiecewise1d(preLuts[2].inPts, preLuts[2].outPts, bi / max);
				for (let gi = 0; dstSize > gi; gi++) {
					const gMapped = evalPiecewise1d(preLuts[1].inPts, preLuts[1].outPts, gi / max);
					for (let ri = 0; dstSize > ri; ri++) {
						const rMapped = evalPiecewise1d(preLuts[0].inPts, preLuts[0].outPts, ri / max);
						const rgb = sampleTetrahedral(floatRGB, dstSize, rMapped, gMapped, bMapped);
						baked[wPtr]     = rgb[0];
						baked[wPtr + 1] = rgb[1];
						baked[wPtr + 2] = rgb[2];
						wPtr += 3;
					}
				}
			}
			floatRGB = baked;
		}

		if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
			const msg = `[CSP] mode=1D len=${size1d} preLut=${hasPreLut}${rawHasPreLut && skipPreLut ? ' (skipped)' : ''}`;
			console.log(msg);
			window.__AURA_LOG__?.(msg);
		}

		const preLens = preLuts.map(p => p.inPts.length);
		const preTag = (preLens[0] === preLens[1] && preLens[1] === preLens[2])
			? `${preLens[0]}`
			: preLens.join('/');
		const info1d = hasPreLut
			? `.csp 1D (${preTag}) + 1D (${size1d})`
			: `.csp 1D→3D (${size1d})`;

		return {
			is1dLut: true,
			autoLutSize: dstSize,
			bitDepthInfo: info1d,
			floatRGB: floatRGB
		};
	}

	if (ptr + 3 > tokens.length) {
		throw { key: 'errLut3dSize', message: 'Missing 3D grid dimensions in .CSP' };
	}
	const sizeR = Math.round(tokens[ptr++]);
	const sizeG = Math.round(tokens[ptr++]);
	const sizeB = Math.round(tokens[ptr++]);

	if (2 > sizeR || sizeR > 256 || 2 > sizeG || sizeG > 256 || 2 > sizeB || sizeB > 256) {
		throw { key: 'errLut3dSize', message: 'Invalid 3D grid dimensions in .CSP' };
	}

	const totalNodes = sizeR * sizeG * sizeB;
	const expectedFloats = totalNodes * 3;
	const gotFloats = tokens.length - ptr;
	if (gotFloats !== expectedFloats) {
		throw {
			key: 'errCubeIncomplete',
			vars: { got: Math.floor(gotFloats / 3), expected: totalNodes },
			message: `Invalid .CSP 3D node count (${Math.floor(gotFloats / 3)} vs ${totalNodes})`
		};
	}

	const isCubic = (sizeR === sizeG && sizeG === sizeB);
	if (isCubic && !hasPreLut) {
		const floatRGB = new Float32Array(expectedFloats);
		for (let i = 0; expectedFloats > i; i++) {
			floatRGB[i] = tokens[ptr + i];
		}

		if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
			const msg = `[CSP] mode=3D size=${sizeR}³ preLut=false${rawHasPreLut && skipPreLut ? ' (skipped)' : ''}`;
			console.log(msg);
			window.__AURA_LOG__?.(msg);
		}

		return {
			autoLutSize: sizeR,
			bitDepthInfo: '.csp',
			floatRGB: floatRGB
		};
	}

	const sampleArbitrary3d = (u, v, w) => {
		const cu = Math.min(1, Math.max(0, u)) * (sizeR - 1);
		const cv = Math.min(1, Math.max(0, v)) * (sizeG - 1);
		const cw = Math.min(1, Math.max(0, w)) * (sizeB - 1);

		const r0 = cu | 0, r1 = sizeR - 1 > r0 ? r0 + 1 : sizeR - 1, fr = cu - r0;
		const g0 = cv | 0, g1 = sizeG - 1 > g0 ? g0 + 1 : sizeG - 1, fg = cv - g0;
		const b0 = cw | 0, b1 = sizeB - 1 > b0 ? b0 + 1 : sizeB - 1, fb = cw - b0;

		const strideG = sizeR;
		const strideB = sizeR * sizeG;
		const getAt = (ri, gi, bi, ch) => tokens[ptr + (bi * strideB + gi * strideG + ri) * 3 + ch];

		const res = new Array(0, 0, 0);
		for (let ch = 0; 3 > ch; ch++) {
			const c000 = getAt(r0, g0, b0, ch);
			const c100 = getAt(r1, g0, b0, ch);
			const c010 = getAt(r0, g1, b0, ch);
			const c110 = getAt(r1, g1, b0, ch);
			const c001 = getAt(r0, g0, b1, ch);
			const c101 = getAt(r1, g0, b1, ch);
			const c011 = getAt(r0, g1, b1, ch);
			const c111 = getAt(r1, g1, b1, ch);

			const c00 = c000 + (c100 - c000) * fr;
			const c10 = c010 + (c110 - c010) * fr;
			const c01 = c001 + (c101 - c001) * fr;
			const c11 = c011 + (c111 - c011) * fr;
			const c0 = c00 + (c10 - c00) * fg;
			const c1 = c01 + (c11 - c01) * fg;
			res[ch] = c0 + (c1 - c0) * fb;
		}
		return res;
	};

	const baseMax = Math.max(sizeR, sizeG, sizeB);
	const outSize = hasPreLut ? Math.max(33, baseMax) : baseMax;
	const bakedRGB = new Float32Array(outSize * outSize * outSize * 3);
	const inv = 1 / (outSize - 1);
	let wPtr = 0;

	for (let bi = 0; outSize > bi; bi++) {
		const bIn = hasPreLut ? evalPiecewise1d(preLuts[2].inPts, preLuts[2].outPts, bi * inv) : bi * inv;
		for (let gi = 0; outSize > gi; gi++) {
			const gIn = hasPreLut ? evalPiecewise1d(preLuts[1].inPts, preLuts[1].outPts, gi * inv) : gi * inv;
			for (let ri = 0; outSize > ri; ri++) {
				const rIn = hasPreLut ? evalPiecewise1d(preLuts[0].inPts, preLuts[0].outPts, ri * inv) : ri * inv;
				const rgb = isCubic
					? sampleTetrahedral(new Float32Array(tokens.slice(ptr)), sizeR, rIn, gIn, bIn)
					: sampleArbitrary3d(rIn, gIn, bIn);
				bakedRGB[wPtr]     = rgb[0];
				bakedRGB[wPtr + 1] = rgb[1];
				bakedRGB[wPtr + 2] = rgb[2];
				wPtr += 3;
			}
		}
	}

	if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
		const msg = `[CSP] mode=3D src=${sizeR}x${sizeG}x${sizeB} -> ${outSize}³ preLut=${hasPreLut}${rawHasPreLut && skipPreLut ? ' (skipped)' : ''}`;
		console.log(msg);
		window.__AURA_LOG__?.(msg);
	}

	const srcGridTag = isCubic ? `${sizeR}³` : `${sizeR}×${sizeG}×${sizeB}`;
	let info3d = '.csp';
	if (hasPreLut) {
		const preLens = preLuts.map(p => p.inPts.length);
		const preTag = (preLens[0] === preLens[1] && preLens[1] === preLens[2])
			? `${preLens[0]}`
			: preLens.join('/');
		info3d = `.csp 1D (${preTag}) + 3D ${srcGridTag}`;
	} else if (!isCubic) {
		info3d = `.csp 3D ${srcGridTag}`;
	}

	return {
		autoLutSize: outSize,
		bitDepthInfo: info3d,
		floatRGB: bakedRGB
	};
}
