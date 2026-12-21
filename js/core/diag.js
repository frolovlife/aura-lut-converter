import { sampleTetrahedral } from '@core/math.js';

function buildReferenceCube(floatRGB, size) {
	const vSize = 64, vMax = 63;
	if (size === vSize) return floatRGB;

	const ref = new Float32Array(vSize * vSize * vSize * 3);
	let ptr = 0;
	for (let vb = 0; vSize > vb; vb++) {
		const bNorm = vb / vMax;
		for (let vg = 0; vSize > vg; vg++) {
			const gNorm = vg / vMax;
			for (let vr = 0; vSize > vr; vr++) {
				const rgb = sampleTetrahedral(floatRGB, size, vr / vMax, gNorm, bNorm);
				ref[ptr] = rgb[0];
				ref[ptr + 1] = rgb[1];
				ref[ptr + 2] = rgb[2];
				ptr += 3;
			}
		}
	}
	return ref;
}

export function analyzeHald(floatRGB, size, is1d = false) {
	const warnings = [];
	const max = size - 1;
	const sG = size, sB = size * size;

	// 0. Проверка на пустой LUT (по оригинальным узлам без интерполяции)
	let maxIdentityDiff = 0;
	for (let b = 0; max >= b; b++) {
		const bNorm = b / max;
		for (let g = 0; max >= g; g++) {
			const gNorm = g / max;
			for (let r = 0; max >= r; r++) {
				const rNorm = r / max;
				const idx = (b * sB + g * sG + r) * 3;
				const diff = Math.max(
					Math.abs(floatRGB[idx] - rNorm),
					Math.abs(floatRGB[idx + 1] - gNorm),
					Math.abs(floatRGB[idx + 2] - bNorm)
				);
				if (diff > maxIdentityDiff) maxIdentityDiff = diff;
			}
		}
	}

	if (0.0025 > maxIdentityDiff) {
		warnings.push('warnIdentity');
		return warnings;
	}

	// Приводим любую сетку (16³..256³) к эталонному кубу 64³ (Level 8)
	const vSize = 64, vMax = 63, vImg = 512;
	const vsG = 64, vsB = 4096;
	const refRGB = buildReferenceCube(floatRGB, size);
	const innerMargin = 5;

	// Адаптивный порог с учётом шага исходной сетки
	const coarseScale = Math.max(1, 64 / Math.max(16, size));
	const spikeMinAmp = 0.0145 * Math.sqrt(coarseScale);
	const edgeThreshold = 0.0022 * Math.sqrt(coarseScale);

	let zigzagCount = 0, zigzagTotal = 0;
	let edgeStepSum = 0, edgeStepCount = 0;
	let innerEdgeSum = 0, innerEdgeCount = 0;

	for (let vb = 0; vMax >= vb; vb++) {
		for (let vg = 0; vMax >= vg; vg++) {
			const inMidZone = vg > vMax * 0.25 && vMax * 0.75 > vg && vb > vMax * 0.25 && vMax * 0.75 > vb;

			for (let vr = 0; vMax >= vr; vr++) {
				const idx = (vb * vsB + vg * vsG + vr) * 3;
				const outR = refRGB[idx];
				const outG = refRGB[idx + 1];
				const outB = refRGB[idx + 2];

				// 1. Детектор шума и зерна (в глубокой внутренней зоне)
				if (vr >= innerMargin && vMax - innerMargin >= vr) {
					const prev = idx - 3, next = idx + 3;
					const d1R = outR - refRGB[prev], d2R = refRGB[next] - outR;
					const d1G = outG - refRGB[prev + 1], d2G = refRGB[next + 1] - outG;
					const d1B = outB - refRGB[prev + 2], d2B = refRGB[next + 2] - outB;

					const spikeR = (0 > d1R * d2R && Math.min(Math.abs(d1R), Math.abs(d2R)) > spikeMinAmp) ? 1 : 0;
					const spikeG = (0 > d1G * d2G && Math.min(Math.abs(d1G), Math.abs(d2G)) > spikeMinAmp) ? 1 : 0;
					const spikeB = (0 > d1B * d2B && Math.min(Math.abs(d1B), Math.abs(d2B)) > spikeMinAmp) ? 1 : 0;

					if (spikeR + spikeG + spikeB >= 2) {
						zigzagCount++;
					}
					zigzagTotal++;

					if (inMidZone) {
						const diff2G = Math.abs(d2G - d1G);
						const diff2B = Math.abs(d2B - d1B);
						innerEdgeSum += (diff2G + diff2B) * 0.5;
						innerEdgeCount++;
					}
				}

				// 2. Детектор резкости и микроконтраста (ореол на границе блока vr = 1)
				if (vr === 1 && inMidZone) {
					const p0 = idx - 3, p2 = idx + 3;
					const d2G = Math.abs((refRGB[p2 + 1] - outG) - (outG - refRGB[p0 + 1]));
					const d2B = Math.abs((refRGB[p2 + 2] - outB) - (outB - refRGB[p0 + 2]));
					edgeStepSum += (d2G + d2B) * 0.5;
					edgeStepCount++;
				}
			}
		}
	}

	const zigzagRatio = zigzagTotal > 0 ? (zigzagCount / zigzagTotal) : 0;
	const avgEdgeStep = edgeStepCount > 0 ? (edgeStepSum / edgeStepCount) : 0;
	const avgInnerEdge = innerEdgeCount > 0 ? (innerEdgeSum / innerEdgeCount) : 0;

	if (zigzagRatio > 0.045) {
		warnings.push('warnNoise');
	}
	if ((avgEdgeStep - avgInnerEdge) > edgeThreshold) {
		warnings.push('warnSharpening');
	}

	// 3. Детектор виньетки, градиентов и масок (построчное сравнение краёв и центра в 2D)
	let avgRowAnomaly = 0;
	if (!is1d) {
		let rowAnomalySum = 0, rowAnomalyCount = 0;
		for (let vb = 0; vSize > vb; vb++) {
			const yNorm = (vb * 8) / vImg;
			if (0.25 > yNorm || yNorm > 0.75) {
				let edgeShiftSum = 0, edgeCount = 0;
				let midShiftSum = 0, midCount = 0;

				for (let vg = 0; vSize > vg; vg++) {
					const blockX = vg % 8;
					const isEdge = (blockX === 0 || blockX === 7);
					const isMid = (blockX === 3 || blockX === 4);
					if (!isEdge && !isMid) continue;

					for (let vr = 0; vSize > vr; vr++) {
						const inLuma = 0.2126 * (vr / vMax) + 0.7152 * (vg / vMax) + 0.0722 * (vb / vMax);
						if (inLuma > 0.05 && 0.95 > inLuma) {
							const idx = (vb * vsB + vg * vsG + vr) * 3;
							const outLuma = 0.2126 * refRGB[idx] + 0.7152 * refRGB[idx + 1] + 0.0722 * refRGB[idx + 2];
							const shift = outLuma - inLuma;
							if (isEdge) {
								edgeShiftSum += shift;
								edgeCount++;
							} else {
								midShiftSum += shift;
								midCount++;
							}
						}
					}
				}

				if (edgeCount > 0 && midCount > 0) {
					rowAnomalySum += Math.abs((edgeShiftSum / edgeCount) - (midShiftSum / midCount));
					rowAnomalyCount++;
				}
			}
		}

		if (rowAnomalyCount > 0) {
			avgRowAnomaly = rowAnomalySum / rowAnomalyCount;
			if (avgRowAnomaly > 0.015) {
				warnings.push('warnVignette');
			}
		}
	}

	if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
		const msg = `[DIAG] size=${size}³ zigzagRatio=${zigzagRatio.toFixed(4)} (thr=0.045, spikeMin=${spikeMinAmp.toFixed(4)}) edgeDiff=${(avgEdgeStep - avgInnerEdge).toFixed(5)} (thr=${edgeThreshold.toFixed(5)}) vignetteDiff=${avgRowAnomaly.toFixed(5)} -> warn=[${warnings.join(',')}]`;
		console.log(msg);
		window.__AURA_LOG__?.(msg);
	}

	return warnings;
}
