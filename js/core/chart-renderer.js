import { drawCine } from '@core/charts/chart-cine.js';
import { drawChecker } from '@core/charts/chart-checker.js';
import { drawSkins } from '@core/charts/chart-skins.js';
import { drawWheels } from '@core/charts/chart-wheels.js';
import { drawVector } from '@core/charts/chart-vector.js';
import { drawZones } from '@core/charts/chart-zones.js';
import { drawClipping } from '@core/charts/chart-clipping.js';
import { drawBanding } from '@core/charts/chart-banding.js';
import { drawNeon } from '@core/charts/chart-neon.js';

const registry = {
	cine: { draw: drawCine, raw: false },
	checker: { draw: drawChecker, raw: false },
	skins: { draw: drawSkins, raw: false },
	wheels: { draw: drawWheels, raw: true },
	vector: { draw: drawVector, raw: false },
	zones: { draw: drawZones, raw: false },
	clipping: { draw: drawClipping, raw: false },
	banding: { draw: drawBanding, raw: true },
	neon: { draw: drawNeon, raw: false }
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
