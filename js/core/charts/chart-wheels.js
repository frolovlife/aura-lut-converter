import { renderRawChartGpuBase } from '@core/chart-renderer-gpu.js';

export function drawWheels(ctx, w, h, colorSpace = 'srgb') {
	const wheels = [
		{ cx: w * 0.33125, cy: h * 0.50, radius: h * (152 / 440), mode: 'gray' },
		{ cx: w * 0.77125, cy: h * 0.277, radius: h * (82 / 440), mode: 'white' },
		{ cx: w * 0.77125, cy: h * 0.723, radius: h * (82 / 440), mode: 'black' }
	];

	if (!renderRawChartGpuBase(ctx, 'wheels', w, h, colorSpace)) {
		ctx.fillStyle = '#18181b'; ctx.fillRect(0, 0, w, h);
		const bgR = 24, bgG = 24, bgB = 27;
		const img = ctx.getImageData(0, 0, w, h), d = img.data;

		wheels.forEach(wh => {
			const minX = Math.max(0, Math.floor(wh.cx - wh.radius - 2));
			const maxX = Math.min(w - 1, Math.ceil(wh.cx + wh.radius + 2));
			const minY = Math.max(0, Math.floor(wh.cy - wh.radius - 2));
			const maxY = Math.min(h - 1, Math.ceil(wh.cy + wh.radius + 2));

			for (let y = minY; y <= maxY; y++) {
				for (let x = minX; x <= maxX; x++) {
					const dx = x - wh.cx, dy = y - wh.cy, dist = Math.sqrt(dx * dx + dy * dy);
					if (dist <= wh.radius + 0.75) {
						const alpha = Math.min(1, Math.max(0, (wh.radius + 0.75 - dist) / 1.5));
						const normR = Math.min(1, dist / wh.radius);
						const s = normR * normR * (3 - 2 * normR);
						const deg = (-(Math.atan2(dy, dx) * 180 / Math.PI) + 240 + 360) % 360;

						const sector = Math.floor(deg / 60);
						const f = (deg / 60) - sector;
						const smoothF = f * f * (3 - 2 * f);

						const c = s;
						const m = wh.mode === 'white' ? (1 - s) : wh.mode === 'black' ? 0 : (0.5 - c * 0.5);
						let r = 0, g = 0, b = 0;
						if (sector === 0) { r = c; g = c * smoothF; }
						else if (sector === 1) { r = c * (1 - smoothF); g = c; }
						else if (sector === 2) { g = c; b = c * smoothF; }
						else if (sector === 3) { g = c * (1 - smoothF); b = c; }
						else if (sector === 4) { r = c * smoothF; b = c; }
						else { r = c; b = c * (1 - smoothF); }

						const dither = (((x * 1619 + y * 31337) & 255) / 255 - 0.5) * 0.75;
						const cr = Math.min(255, Math.max(0, (r + m) * 255 + dither));
						const cg = Math.min(255, Math.max(0, (g + m) * 255 + dither));
						const cb = Math.min(255, Math.max(0, (b + m) * 255 + dither));

						const p = (y * w + x) * 4;
						d[p] = Math.round(cr * alpha + bgR * (1 - alpha));
						d[p + 1] = Math.round(cg * alpha + bgG * (1 - alpha));
						d[p + 2] = Math.round(cb * alpha + bgB * (1 - alpha));
						d[p + 3] = 255;
					}
				}
			}
		});

		ctx.putImageData(img, 0, 0);
	}

	const scale = h / 440;
	const labels = [
		{ deg: 0, ch: 'R' },
		{ deg: 15, ch: 'Skin Tone', isSkin: true },
		{ deg: 60, ch: 'Y' },
		{ deg: 120, ch: 'G' },
		{ deg: 180, ch: 'C' },
		{ deg: 240, ch: 'B' },
		{ deg: 300, ch: 'M' }
	];

	wheels.forEach(wh => {
		const color = wh.mode === 'gray' ? '#ffffff' : '#808080';
		const arm = 5 * scale;
		const dotR = 1.75 * scale;
		const cx = Math.round(wh.cx) + 0.5;
		const cy = Math.round(wh.cy) + 0.5;

		ctx.save();
		ctx.strokeStyle = color;
		ctx.fillStyle = color;
		ctx.lineWidth = Math.max(0.75, 0.85 * scale);

		ctx.beginPath();
		ctx.moveTo(cx - arm, cy);
		ctx.lineTo(cx + arm, cy);
		ctx.moveTo(cx, cy - arm);
		ctx.lineTo(cx, cy + arm);
		ctx.stroke();

		ctx.beginPath();
		ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
		ctx.fill();

		ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
		ctx.fillStyle = 'rgba(228, 228, 231, 0.85)';
		ctx.lineWidth = Math.max(1.1, 1.35 * scale);
		ctx.lineCap = 'butt';
		ctx.font = `600 ${Math.round(9.5 * scale)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';

		const tickLen = (wh.mode === 'gray' ? 7 : 5) * scale;
		const rStart = wh.radius + 0.75;
		const rEnd = rStart + tickLen;
		const rText = rEnd + (wh.mode === 'gray' ? 8 : 7) * scale;

		labels.forEach(lbl => {
			const rad = (240 - lbl.deg) * Math.PI / 180;
			const cos = Math.cos(rad);
			const sin = Math.sin(rad);

			ctx.beginPath();
			ctx.moveTo(wh.cx + cos * rStart, wh.cy + sin * rStart);
			ctx.lineTo(wh.cx + cos * rEnd, wh.cy + sin * rEnd);
			ctx.stroke();

			if (lbl.isSkin) {
				ctx.save();
				const fontSize = Math.round((wh.mode === 'gray' ? 8.5 : 7.5) * scale);
				ctx.font = `600 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
				ctx.textAlign = 'right';
				ctx.textBaseline = 'middle';
				const rSkinText = rEnd + (wh.mode === 'gray' ? 6 : 4.5) * scale;
				ctx.fillText(lbl.ch, wh.cx + cos * rSkinText, wh.cy + sin * rSkinText);
				ctx.restore();
			} else {
				ctx.fillText(lbl.ch, wh.cx + cos * rText, wh.cy + sin * rText);
			}
		});

		ctx.restore();
	});
}
