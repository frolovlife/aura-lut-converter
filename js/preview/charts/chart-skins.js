export function drawSkins(ctx, w, h) {
	ctx.fillStyle = '#4a4a4e'; ctx.fillRect(0, 0, w, h);

	const skinTones = [
		'#fce7d6', '#f7d3ba', '#eec09f', '#e2ab85', '#d3956c', '#c17e54',
		'#ad6840', '#965431', '#7d4225', '#63321b', '#492413', '#32180c'
	];
	const sw = (w - 48 - (skinTones.length - 1) * 4) / skinTones.length;
	skinTones.forEach((hex, i) => {
		ctx.fillStyle = hex;
		ctx.fillRect(24 + i * (sw + 4), 24, sw, 76);
	});

	const portraits = [
		{ base: '#f5cbb0', shadow: '#6b3e2e', blush: '#e08a7b' },
		{ base: '#dfa47e', shadow: '#542d1e', blush: '#c46c5c' },
		{ base: '#b9764f', shadow: '#3d1f14', blush: '#9e4d3e' },
		{ base: '#7d4628', shadow: '#241009', blush: '#682d22' }
	];
	const r = 52;
	const stepX = 148;
	const startX = (w - stepX * (portraits.length - 1)) / 2;
	portraits.forEach((p, idx) => {
		const cx = startX + idx * stepX, cy = 174;
		const g = ctx.createRadialGradient(cx - 16, cy - 18, 4, cx, cy, r);
		g.addColorStop(0, '#fffaf5');
		g.addColorStop(0.22, p.base);
		g.addColorStop(0.55, p.blush);
		g.addColorStop(1, p.shadow);
		ctx.fillStyle = g;
		ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
	});

	const undertones = [
		{ label: 'Neutral',      c0: '#4a2e20', c1: '#bd8768', c2: '#f5d4be' },
		{ label: 'Warm / Olive', c0: '#473018', c1: '#b88b52', c2: '#f3d8a8' },
		{ label: 'Cool / Rosy',  c0: '#4d2729', c1: '#c47a7c', c2: '#f7ced0' },
		{ label: 'Deep / Rich',  c0: '#210e07', c1: '#6e381e', c2: '#b8724b' }
	];

	const colW = (w - 48 - 12) / 2;
	const rowH = 78;

	ctx.save();
	ctx.font = '600 9.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
	ctx.textAlign = 'right';
	ctx.textBaseline = 'bottom';

	undertones.forEach((u, i) => {
		const x = 24 + (i % 2) * (colW + 12);
		const y = 248 + Math.floor(i / 2) * (rowH + 12);
		const g = ctx.createLinearGradient(x, 0, x + colW, 0);
		g.addColorStop(0, u.c0);
		g.addColorStop(0.5, u.c1);
		g.addColorStop(1, u.c2);

		ctx.fillStyle = g;
		ctx.fillRect(x, y, colW, rowH);

		ctx.fillStyle = i === 3 ? 'rgba(244, 244, 245, 0.85)' : 'rgba(24, 24, 27, 0.82)';
		ctx.fillText(u.label, x + colW - 8, y + rowH - 6);
	});
	ctx.restore();
}
