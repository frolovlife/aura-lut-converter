import { sampleTetrahedral } from '../core/math.js';

export function detectAndUnpackObs(floatRGB, width, height) {
	if (width !== height) return null;
	const px = width * height;
	const size = Math.round(Math.cbrt(px));
	if (size * size * size !== px) return null;

	const tiles = Math.round(width / size);
	if (tiles * size !== width || 2 > tiles) return null;

	let obsScore = 0;
	const checkRows = Math.min(size - 1, 16);
	for (let y = 0; checkRows > y; y++) {
		const idx0 = (y * width + 1) * 3;
		const idx1 = ((y + 1) * width + 1) * 3;
		const dG = Math.abs(floatRGB[idx1 + 1] - floatRGB[idx0 + 1]);
		obsScore += dG;
	}

	const expectedObsStep = checkRows / (size - 1);
	const expectedHaldStep = (checkRows * tiles) / (size - 1);
	if (Math.abs(obsScore - expectedHaldStep) <= Math.abs(obsScore - expectedObsStep)) {
		return null;
	}

	const unpacked = new Float32Array(px * 3);
	const sG = size, sB = size * size;
	for (let ty = 0; tiles > ty; ty++) {
		for (let tx = 0; tiles > tx; tx++) {
			const b = ty * tiles + tx;
			const startX = tx * size;
			const startY = ty * size;
			for (let g = 0; size > g; g++) {
				const srcRow = (startY + g) * width + startX;
				const dstRow = b * sB + g * sG;
				for (let r = 0; size > r; r++) {
					const sIdx = (srcRow + r) * 3;
					const dIdx = (dstRow + r) * 3;
					unpacked[dIdx]     = floatRGB[sIdx];
					unpacked[dIdx + 1] = floatRGB[sIdx + 1];
					unpacked[dIdx + 2] = floatRGB[sIdx + 2];
				}
			}
		}
	}

	return {
		floatRGB: unpacked,
		size: size
	};
}

export function buildObsIdentity16BitRaw(size) {
	const tiles = Math.round(Math.sqrt(size));
	const dim = size * tiles;
	const rowBytes = 1 + dim * 6;
	const raw = new Uint8Array(dim * rowBytes);
	const max = size - 1;

	for (let ty = 0; tiles > ty; ty++) {
		for (let tx = 0; tiles > tx; tx++) {
			const b = ty * tiles + tx;
			const b16 = Math.round((b / max) * 65535);
			const startX = tx * size;
			const startY = ty * size;

			for (let g = 0; size > g; g++) {
				const g16 = Math.round((g / max) * 65535);
				const y = startY + g;
				const rowOff = y * rowBytes;
				raw[rowOff] = 0;

				for (let r = 0; size > r; r++) {
					const r16 = Math.round((r / max) * 65535);
					const p = rowOff + 1 + (startX + r) * 6;
					raw[p]     = (r16 >>> 8) & 0xff; raw[p + 1] = r16 & 0xff;
					raw[p + 2] = (g16 >>> 8) & 0xff; raw[p + 3] = g16 & 0xff;
					raw[p + 4] = (b16 >>> 8) & 0xff; raw[p + 5] = b16 & 0xff;
				}
			}
		}
	}

	return {
		raw: raw,
		dim: dim,
		filename: `OBS_CLUT_${dim}x${dim}_16bit.png`
	};
}

export function buildObsGraded16BitRaw(floatRGB, srcSize) {
	const dstSize = 64;
	const tiles = 8;
	const dim = 512;
	const rowBytes = 1 + dim * 6;
	const raw = new Uint8Array(dim * rowBytes);
	const inv = 1 / (dstSize - 1);

	for (let ty = 0; tiles > ty; ty++) {
		for (let tx = 0; tiles > tx; tx++) {
			const b = ty * tiles + tx;
			const bNorm = b * inv;
			const startX = tx * dstSize;
			const startY = ty * dstSize;

			for (let g = 0; dstSize > g; g++) {
				const gNorm = g * inv;
				const y = startY + g;
				const rowOff = y * rowBytes;
				raw[rowOff] = 0;

				for (let r = 0; dstSize > r; r++) {
					const rgb = sampleTetrahedral(floatRGB, srcSize, r * inv, gNorm, bNorm);
					const r16 = Math.min(65535, Math.max(0, Math.round(rgb[0] * 65535)));
					const g16 = Math.min(65535, Math.max(0, Math.round(rgb[1] * 65535)));
					const b16 = Math.min(65535, Math.max(0, Math.round(rgb[2] * 65535)));
					const p = rowOff + 1 + (startX + r) * 6;
					raw[p]     = (r16 >>> 8) & 0xff; raw[p + 1] = r16 & 0xff;
					raw[p + 2] = (g16 >>> 8) & 0xff; raw[p + 3] = g16 & 0xff;
					raw[p + 4] = (b16 >>> 8) & 0xff; raw[p + 5] = b16 & 0xff;
				}
			}
		}
	}

	return {
		raw: raw,
		dim: dim
	};
}
