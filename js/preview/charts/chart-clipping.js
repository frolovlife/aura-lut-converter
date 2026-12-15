export function drawClipping(ctx, w, h) {
	ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, w, h * 0.5);
	ctx.fillStyle = '#ffffff'; ctx.fillRect(0, h * 0.5, w, h * 0.5);

	const cols = 12;
	const cw = (w - 64 - (cols - 1) * 12) / cols;

	for (let i = 0; i < cols; i++) {
		const v = Math.round(((i + 1) / cols) * 32);
		ctx.fillStyle = `rgb(${v},${v},${v})`;
		ctx.fillRect(32 + i * (cw + 12), 24, cw, 86);
	}

	const shadowGrad = ctx.createLinearGradient(32, 0, w - 32, 0);
	shadowGrad.addColorStop(0, '#000000');
	shadowGrad.addColorStop(1, '#262626');
	ctx.fillStyle = shadowGrad;
	ctx.fillRect(32, 128, w - 64, 68);

	const highGrad = ctx.createLinearGradient(32, 0, w - 32, 0);
	highGrad.addColorStop(0, '#d9d9d9');
	highGrad.addColorStop(1, '#ffffff');
	ctx.fillStyle = highGrad;
	ctx.fillRect(32, 244, w - 64, 68);

	for (let i = 0; i < cols; i++) {
		const v = Math.round(223 + ((i + 1) / cols) * 30);
		ctx.fillStyle = `rgb(${v},${v},${v})`;
		ctx.fillRect(32 + i * (cw + 12), 330, cw, 86);
	}
}
