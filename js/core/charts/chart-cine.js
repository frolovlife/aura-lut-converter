export function drawCine(ctx, w, h) {
	const horizon = 232;

	const sky = ctx.createLinearGradient(0, 0, w, 0);
	sky.addColorStop(0, '#1e3a8a'); sky.addColorStop(0.45, '#3b82f6');
	sky.addColorStop(0.75, '#f59e0b'); sky.addColorStop(1, '#ef4444');
	ctx.fillStyle = sky; ctx.fillRect(0, 0, w, horizon);

	const grass = ctx.createLinearGradient(0, horizon, 0, h);
	grass.addColorStop(0, '#15803d'); grass.addColorStop(1, '#052e16');
	ctx.fillStyle = grass; ctx.fillRect(0, horizon, w, h - horizon);

	const zw = (w - 48) / 11;
	for (let z = 0; z < 11; z++) {
		const lum = Math.round((z / 10) * 255);
		ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
		ctx.fillRect(24 + z * zw, 26, zw, 50);
	}

	const portraits = [
		{ base: '#f5cbb0', shadow: '#6b3e2e', blush: '#e08a7b' },
		{ base: '#dfa47e', shadow: '#542d1e', blush: '#c46c5c' },
		{ base: '#b9764f', shadow: '#3d1f14', blush: '#9e4d3e' },
		{ base: '#7d4628', shadow: '#241009', blush: '#682d22' }
	];
	portraits.forEach((p, idx) => {
		const cx = 95 + idx * 145, cy = 154, r = 52;
		const g = ctx.createRadialGradient(cx - 14, cy - 14, 4, cx, cy, r);
		g.addColorStop(0, '#fffaf5');
		g.addColorStop(0.22, p.base);
		g.addColorStop(0.55, p.blush);
		g.addColorStop(1, p.shadow);
		ctx.fillStyle = g;
		ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
	});

	const patches = ['#dc2626', '#ea580c', '#eab308', '#16a34a', '#0284c7', '#4f46e5', '#9333ea', '#db2777', '#14b8a6', '#84cc16', '#f43f5e', '#78350f'];
	patches.forEach((col, i) => {
		ctx.fillStyle = col;
		ctx.fillRect(24 + (i % 6) * 54, 276 + Math.floor(i / 6) * 64, 46, 56);
	});

	const skinTones = [
		'#fce7d6', '#f7d3ba', '#eec09f', '#e2ab85', '#d3956c', '#c17e54',
		'#ad6840', '#965431', '#7d4225', '#63321b', '#492413', '#32180c'
	];
	const skinGrad = ctx.createLinearGradient(360, 276, w - 24, 276);
	skinTones.forEach((hex, i) => skinGrad.addColorStop(i / (skinTones.length - 1), hex));
	ctx.fillStyle = skinGrad;
	ctx.fillRect(360, 276, w - 384, 56);

	const spec = ctx.createLinearGradient(360, 340, w - 24, 340);
	spec.addColorStop(0, '#ff0000'); spec.addColorStop(0.2, '#ffff00'); spec.addColorStop(0.4, '#00ff00');
	spec.addColorStop(0.6, '#00ffff'); spec.addColorStop(0.8, '#0000ff'); spec.addColorStop(1, '#ff00ff');
	ctx.fillStyle = spec;
	ctx.fillRect(360, 340, w - 384, 56);
}
