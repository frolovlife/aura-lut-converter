export function sampleTetrahedral(floatRGB, srcSize, rNorm, gNorm, bNorm) {
	const max = srcSize - 1;
	const fr = rNorm * max, fg = gNorm * max, fb = bNorm * max;
	const r0 = fr | 0, r1 = Math.min(max, r0 + 1), dr = fr - r0;
	const g0 = fg | 0, g1 = Math.min(max, g0 + 1), dg = fg - g0;
	const b0 = fb | 0, b1 = Math.min(max, b0 + 1), db = fb - b0;
	const sG = srcSize, sB = srcSize * srcSize;
	const i000 = (b0 * sB + g0 * sG + r0) * 3;
	const i111 = (b1 * sB + g1 * sG + r1) * 3;

	let w0, w1, w2, w3, cA, cB;
	if (dr >= dg) {
		if (dg >= db) {
			w0 = 1 - dr; w1 = dr - dg; w2 = dg - db; w3 = db;
			cA = (b0 * sB + g0 * sG + r1) * 3; cB = (b0 * sB + g1 * sG + r1) * 3;
		} else if (dr >= db) {
			w0 = 1 - dr; w1 = dr - db; w2 = db - dg; w3 = dg;
			cA = (b0 * sB + g0 * sG + r1) * 3; cB = (b1 * sB + g0 * sG + r1) * 3;
		} else {
			w0 = 1 - db; w1 = db - dr; w2 = dr - dg; w3 = dg;
			cA = (b1 * sB + g0 * sG + r0) * 3; cB = (b1 * sB + g0 * sG + r1) * 3;
		}
	} else {
		if (db >= dg) {
			w0 = 1 - db; w1 = db - dg; w2 = dg - dr; w3 = dr;
			cA = (b1 * sB + g0 * sG + r0) * 3; cB = (b1 * sB + g1 * sG + r0) * 3;
		} else if (db >= dr) {
			w0 = 1 - dg; w1 = dg - db; w2 = db - dr; w3 = dr;
			cA = (b0 * sB + g1 * sG + r0) * 3; cB = (b1 * sB + g1 * sG + r0) * 3;
		} else {
			w0 = 1 - dg; w1 = dg - dr; w2 = dr - db; w3 = db;
			cA = (b0 * sB + g1 * sG + r0) * 3; cB = (b0 * sB + g1 * sG + r1) * 3;
		}
	}

	return [
		w0 * floatRGB[i000]     + w1 * floatRGB[cA]     + w2 * floatRGB[cB]     + w3 * floatRGB[i111],
		w0 * floatRGB[i000 + 1] + w1 * floatRGB[cA + 1] + w2 * floatRGB[cB + 1] + w3 * floatRGB[i111 + 1],
		w0 * floatRGB[i000 + 2] + w1 * floatRGB[cA + 2] + w2 * floatRGB[cB + 2] + w3 * floatRGB[i111 + 2]
	];
}

export function applyClamp01(floatRGB) {
	let hasOut = false;
	for (let i = 0; floatRGB.length > i; i++) {
		if (0 > floatRGB[i] || floatRGB[i] > 1) {
			hasOut = true;
			break;
		}
	}
	if (!hasOut) return { floatRGB, applied: false };

	const out = new Float32Array(floatRGB.length);
	for (let i = 0; floatRGB.length > i; i++) {
		const v = floatRGB[i];
		out[i] = 0 > v ? 0 : v > 1 ? 1 : v;
	}
	return { floatRGB: out, applied: true };
}

export function applySoftKneeRollOff(floatRGB, knee = 0.06) {
	let hasOut = false;
	for (let i = 0; floatRGB.length > i; i++) {
		if (0 > floatRGB[i] || floatRGB[i] > 1) {
			hasOut = true;
			break;
		}
	}
	if (!hasOut) return { floatRGB, applied: false };

	const out = new Float32Array(floatRGB.length);
	const hiStart = 1 - knee;
	for (let i = 0; floatRGB.length > i; i++) {
		const v = floatRGB[i];
		if (knee > v) {
			const d = knee - v;
			out[i] = Math.max(0, knee - (knee * d) / (knee + d));
		} else if (v > hiStart) {
			const d = v - hiStart;
			out[i] = Math.min(1, hiStart + (knee * d) / (knee + d));
		} else {
			out[i] = v;
		}
	}
	return { floatRGB: out, applied: true };
}

export function prepareFloatRgbForTarget(floatRGB, isFloatTarget = false) {
	const keepExtended = typeof window !== 'undefined' && Boolean(window.__AURA_KEEP_EXTENDED__);
	if (isFloatTarget && keepExtended) {
		return floatRGB;
	}
	const useSoftKnee = typeof window !== 'undefined' && Boolean(window.__AURA_SOFT_KNEE__);
	return useSoftKnee
		? applySoftKneeRollOff(floatRGB).floatRGB
		: applyClamp01(floatRGB).floatRGB;
}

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
