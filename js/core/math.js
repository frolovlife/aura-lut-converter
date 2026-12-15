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
