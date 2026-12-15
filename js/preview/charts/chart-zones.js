export function drawZones(ctx, w, h) {
	ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, w, h);
	const numerals = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
	const zw = (w - 48) / 11;

	ctx.save();
	ctx.font = '600 9.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';

	for (let z = 0; z < 11; z++) {
		const lum = Math.round((z / 10) * 255);
		const x = 24 + z * zw;
		ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
		ctx.fillRect(x, 24, zw, 88);

		ctx.fillStyle = z <= 5 ? 'rgba(244, 244, 245, 0.85)' : 'rgba(24, 24, 27, 0.85)';
		ctx.fillText(numerals[z], x + zw * 0.5, 98);
	}
	ctx.restore();

	const colors = ['#ffffff', '#ff0000', '#00ff00', '#0000ff'];
	colors.forEach((col, idx) => {
		const y = 128 + idx * 76;
		const g = ctx.createLinearGradient(24, 0, w - 24, 0);
		g.addColorStop(0, '#000000');
		g.addColorStop(1, col);
		ctx.fillStyle = g;
		ctx.fillRect(24, y, w - 48, 60);
	});
}
