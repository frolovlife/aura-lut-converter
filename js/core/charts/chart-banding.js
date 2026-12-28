import { renderRawChartGpuBase } from '@core/chart-renderer-gpu.js';

export function drawBanding(ctx, w, h, colorSpace = 'srgb') {
	const ramps = new Array(
		{ label: 'Neutral Gray',  c0: new Array(26, 26, 26),  c1: new Array(214, 214, 214) },
		{ label: 'Forest → Mint', c0: new Array(5, 46, 22),   c1: new Array(167, 243, 208) },
		{ label: 'Sky Blue',      c0: new Array(10, 25, 47),  c1: new Array(100, 149, 237) },
		{ label: 'Violet → Pink', c0: new Array(46, 16, 101), c1: new Array(244, 114, 182) },
		{ label: 'Warm Amber',    c0: new Array(67, 20, 7),   c1: new Array(254, 215, 170) },
		{ label: 'Teal → Orange', c0: new Array(12, 53, 71),  c1: new Array(251, 146, 60) }
	);

	const scaleX = w / 640;
	const scaleY = h / 440;
	const padX = Math.round(24 * scaleX);
	const padY = Math.round(24 * scaleY);
	const gap = Math.round(8 * scaleY);
	const rh = (h - padY * 2 - gap * (ramps.length - 1)) / ramps.length;
	const x0 = padX, x1 = w - padX, span = Math.max(1, x1 - x0 - 1);

	if (!renderRawChartGpuBase(ctx, 'banding', w, h, colorSpace, ramps)) {
		ctx.fillStyle = '#09090b'; ctx.fillRect(0, 0, w, h);
		const img = ctx.getImageData(0, 0, w, h), d = img.data;
		ramps.forEach((r, i) => {
			const y0 = Math.round(padY + i * (rh + gap));
			const y1 = Math.round(padY + i * (rh + gap) + rh);
			for (let y = y0; y < y1; y++) {
				for (let x = x0; x < x1; x++) {
					const t = (x - x0) / span;
					const dither = (((x * 1619 + y * 31337) & 255) / 255 - 0.5) * 0.85;
					const p = (y * w + x) * 4;
					d[p]     = Math.min(255, Math.max(0, Math.round(r.c0[0] + (r.c1[0] - r.c0[0]) * t + dither)));
					d[p + 1] = Math.min(255, Math.max(0, Math.round(r.c0[1] + (r.c1[1] - r.c0[1]) * t + dither)));
					d[p + 2] = Math.min(255, Math.max(0, Math.round(r.c0[2] + (r.c1[2] - r.c0[2]) * t + dither)));
					d[p + 3] = 255;
				}
			}
		});
		ctx.putImageData(img, 0, 0);
	}

	ctx.save();
	ctx.font = `600 ${Math.round(9.5 * scaleY)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
	ctx.textAlign = 'left';
	ctx.textBaseline = 'bottom';
	ctx.fillStyle = 'rgba(244, 244, 245, 0.78)';

	ramps.forEach((r, i) => {
		const y1 = Math.round(padY + i * (rh + gap) + rh);
		ctx.fillText(r.label, x0 + Math.round(8 * scaleX), y1 - Math.round(6 * scaleY));
	});
	ctx.restore();
}
