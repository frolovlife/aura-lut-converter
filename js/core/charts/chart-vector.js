export function drawVector(ctx, w, h) {
	ctx.fillStyle = '#141416'; ctx.fillRect(0, 0, w, h);

	const primaries = [
		{ name: 'R', full: '#ff0000', mid: '#bf0000', low: '#bf4040' },
		{ name: 'Y', full: '#ffff00', mid: '#bfbf00', low: '#bfbf40' },
		{ name: 'G', full: '#00ff00', mid: '#00bf00', low: '#40bf40' },
		{ name: 'C', full: '#00ffff', mid: '#00bfbf', low: '#40bfbf' },
		{ name: 'B', full: '#0000ff', mid: '#0000bf', low: '#4040bf' },
		{ name: 'M', full: '#ff00ff', mid: '#bf00bf', low: '#bf40bf' }
	];

	const colW = (w - 48 - 5 * 8) / 6;
	const rowH = 86;
	const satLabels = ['100%', '75%', '50%'];

	ctx.save();
	ctx.font = '600 9.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
	ctx.textBaseline = 'bottom';

	primaries.forEach((p, i) => {
		const x = 24 + i * (colW + 8);
		ctx.fillStyle = p.full; ctx.fillRect(x, 24, colW, rowH);
		ctx.fillStyle = p.mid;  ctx.fillRect(x, 118, colW, rowH);
		ctx.fillStyle = p.low;  ctx.fillRect(x, 212, colW, rowH);

		const isLight = (p.name === 'Y' || p.name === 'G' || p.name === 'C');
		ctx.fillStyle = isLight ? 'rgba(24, 24, 27, 0.82)' : 'rgba(244, 244, 245, 0.85)';

		ctx.textAlign = 'right';
		ctx.fillText(p.name, x + colW - 7, 24 + rowH - 6);

		if (i === 0) {
			ctx.textAlign = 'left';
			satLabels.forEach((lbl, rIdx) => {
				const y = 24 + rIdx * 94;
				ctx.fillText(lbl, x + 7, y + rowH - 6);
			});
		}
	});
	ctx.restore();

	const neutrals = ['#0d0d0d', '#262626', '#404040', '#595959', '#737373', '#8c8c8c', '#a6a6a6', '#bfbfbf', '#d9d9d9', '#f2f2f2'];
	const nw = (w - 48 - (neutrals.length - 1) * 4) / neutrals.length;
	neutrals.forEach((hex, i) => {
		ctx.fillStyle = hex;
		ctx.fillRect(24 + i * (nw + 4), 322, nw, 94);
	});
}
