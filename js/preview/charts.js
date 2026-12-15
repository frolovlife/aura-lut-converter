import { drawCine } from './charts/chart-cine.js';
import { drawChecker } from './charts/chart-checker.js';
import { drawSkins } from './charts/chart-skins.js';
import { drawWheels } from './charts/chart-wheels.js';
import { drawVector } from './charts/chart-vector.js';
import { drawZones } from './charts/chart-zones.js';
import { drawClipping } from './charts/chart-clipping.js';
import { drawBanding } from './charts/chart-banding.js';

const registry = {
	cine: { draw: drawCine, raw: false },
	checker: { draw: drawChecker, raw: false },
	skins: { draw: drawSkins, raw: false },
	wheels: { draw: drawWheels, raw: true },
	vector: { draw: drawVector, raw: false },
	zones: { draw: drawZones, raw: false },
	clipping: { draw: drawClipping, raw: false },
	banding: { draw: drawBanding, raw: true }
};

export function renderChart(type, w, h, colorSpace) {
	const off = document.createElement('canvas');
	off.width = w;
	off.height = h;
	const ctxOpts = { willReadFrequently: true };
	if (colorSpace === 'display-p3') ctxOpts.colorSpace = 'display-p3';
	const ctx = off.getContext('2d', ctxOpts);
	const chart = registry[type] || registry.cine;
	if (!chart) return off;

	if (chart.raw) {
		chart.draw(ctx, w, h);
		return off;
	}

	ctx.save();
	ctx.scale(w / 640, h / 440);
	chart.draw(ctx, 640, 440);
	ctx.restore();
	return off;
}
