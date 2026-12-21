export function drawNeon(ctx, w, h) {
	ctx.fillStyle = '#07070c';
	ctx.fillRect(0, 0, w, h);

	const drawNeonTube = (cx, y1, y2, coreRgb, centerRgb, haloAlpha, radius) => {
		ctx.save();

		const hGrad = ctx.createLinearGradient(cx - radius, 0, cx + radius, 0);
		hGrad.addColorStop(0.00, `rgba(${coreRgb}, 0)`);
		hGrad.addColorStop(0.24, `rgba(${coreRgb}, ${haloAlpha})`);
		hGrad.addColorStop(0.39, `rgb(${coreRgb})`);
		hGrad.addColorStop(0.50, `rgb(${centerRgb})`);
		hGrad.addColorStop(0.61, `rgb(${coreRgb})`);
		hGrad.addColorStop(0.76, `rgba(${coreRgb}, ${haloAlpha})`);
		hGrad.addColorStop(1.00, `rgba(${coreRgb}, 0)`);

		ctx.fillStyle = hGrad;
		ctx.fillRect(cx - radius, y1, radius * 2, y2 - y1);

		const drawCap = cy => {
			const rGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
			rGrad.addColorStop(0.00, `rgb(${centerRgb})`);
			rGrad.addColorStop(0.22, `rgb(${coreRgb})`);
			rGrad.addColorStop(0.52, `rgba(${coreRgb}, ${haloAlpha})`);
			rGrad.addColorStop(1.00, `rgba(${coreRgb}, 0)`);
			ctx.fillStyle = rGrad;
			ctx.beginPath();
			ctx.arc(cx, cy, radius, 0, Math.PI * 2);
			ctx.fill();
		};

		ctx.save();
		ctx.beginPath();
		ctx.rect(cx - radius, y1 - radius, radius * 2, radius);
		ctx.clip();
		drawCap(y1);
		ctx.restore();

		ctx.save();
		ctx.beginPath();
		ctx.rect(cx - radius, y2, radius * 2, radius);
		ctx.clip();
		drawCap(y2);
		ctx.restore();

		ctx.restore();
	};

	const tubes = [
		{ x: 54,  rgb: '0, 102, 255',  center: '215, 232, 255', alpha: 0.30 }, // 1. Электрик-синий
		{ x: 126, rgb: '0, 185, 195',  center: '210, 252, 255', alpha: 0.22 }, // 2. Неон-циан
		{ x: 198, rgb: '240, 0, 190',  center: '255, 215, 246', alpha: 0.28 }, // 3. Неон-маджента
		{ x: 270, rgb: '20, 195, 50',  center: '215, 255, 222', alpha: 0.22 }, // 4. Кислотно-зелёный
		{ x: 342, rgb: '245, 105, 0',  center: '255, 228, 205', alpha: 0.26 }  // 5. Неон-оранжевый
	];

	tubes.forEach(t => {
		drawNeonTube(t.x, 52, h - 52, t.rgb, t.center, t.alpha, 32);
	});

	// Компактный блок горизонтальных градиентов справа (без рамок)
	const strips = [
		{ hex: '#0066ff' },
		{ hex: '#9d00ff' },
		{ hex: '#ff00b8' },
		{ hex: '#00f0ff' },
		{ hex: '#1eff3c' },
		{ hex: '#ff6e00' }
	];

	const sx = 404;
	const sw = w - sx - 36;
	const syStart = 52;
	const totalH = h - 98;
	const gap = 10;
	const sh = (totalH - gap * (strips.length - 1)) / strips.length;

	const solidStart = 0.55;
	const solidEnd = 0.86;

	strips.forEach((st, idx) => {
		const y = syStart + idx * (sh + gap);

		const grad = ctx.createLinearGradient(sx, 0, sx + sw, 0);
		grad.addColorStop(0.00, '#07070c');
		grad.addColorStop(solidStart, st.hex);
		grad.addColorStop(solidEnd, st.hex);
		grad.addColorStop(1.00, '#ffffff');

		ctx.fillStyle = grad;
		ctx.fillRect(sx, y, sw, sh);
	});

	// Калибровочные штрихи: левый край полос (0%) и обе границы зоны плато
	const ticksX = [
		Math.round(sx) + 0.5,
		Math.round(sx + sw * solidStart) + 0.5,
		Math.round(sx + sw * solidEnd) + 0.5
	];
	const pad = 2;
	const outerTickLen = 6;

	ctx.save();
	ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
	ctx.lineWidth = 1;
	ctx.beginPath();

	ticksX.forEach(tx => {
		// Над первой полосой
		ctx.moveTo(tx, syStart - pad - outerTickLen);
		ctx.lineTo(tx, syStart - pad);

		// В каждом промежутке между соседними полосами
		for (let idx = 0; strips.length - 1 > idx; idx++) {
			const gapTop = syStart + idx * (sh + gap) + sh + pad;
			const gapBot = syStart + (idx + 1) * (sh + gap) - pad;
			ctx.moveTo(tx, gapTop);
			ctx.lineTo(tx, gapBot);
		}

		// Под последней полосой
		const bottomEdge = syStart + totalH;
		ctx.moveTo(tx, bottomEdge + pad);
		ctx.lineTo(tx, bottomEdge + pad + outerTickLen);
	});

	ctx.stroke();

	// Подпись «Plateau Zone» по центру между верхними штрихами плато
	ctx.fillStyle = 'rgba(228, 228, 231, 0.85)';
	ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'bottom';
	ctx.fillText('Plateau Zone', (ticksX[1] + ticksX[2]) * 0.5, syStart - pad - outerTickLen - 3);

	ctx.restore();
}
