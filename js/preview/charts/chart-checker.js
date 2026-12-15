export function drawChecker(ctx, w, h) {
	ctx.fillStyle = '#141416'; ctx.fillRect(0, 0, w, h);
	const colors = [
		'#735244', '#c29682', '#627a9d', '#576c43', '#8580b1', '#67bdaa',
		'#d67e2c', '#505ba6', '#c15a63', '#5e3c6c', '#9dbc40', '#e0a32e',
		'#383d96', '#469449', '#af363c', '#e7c71f', '#bb5695', '#0885a1',
		'#f3f3f2', '#c8c8c8', '#a0a0a0', '#7a7a79', '#555555', '#343434'
	];
	const cellW = (w - 108) / 6, cellH = (h - 84) / 4;
	colors.forEach((hex, idx) => {
		ctx.fillStyle = hex;
		ctx.fillRect(24 + (idx % 6) * (cellW + 12), 24 + Math.floor(idx / 6) * (cellH + 12), cellW, cellH);
	});
}
