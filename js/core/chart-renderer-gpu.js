const VERT_SRC = `#version 300 es
precision highp float;
in vec2 aPos;
void main() {
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_WHEELS = `#version 300 es
precision highp float;

uniform vec2 uRes;
out vec4 outColor;

float hashDither(vec2 p) {
	float v = mod(p.x * 1619.0 + p.y * 31337.0, 256.0);
	return (v / 255.0 - 0.5) * 0.75;
}

vec3 evalWheel(vec2 px, vec2 center, float radius, int mode, vec3 curColor) {
	vec2 d = px - center;
	float dist = length(d);
	if (dist > radius + 0.75) return curColor;

	float alpha = clamp((radius + 0.75 - dist) / 1.5, 0.0, 1.0);
	float normR = clamp(dist / radius, 0.0, 1.0);
	float s = normR * normR * (3.0 - 2.0 * normR);

	float deg = mod(-degrees(atan(d.y, d.x)) + 240.0 + 360.0, 360.0);
	float secFloat = deg / 60.0;
	int sector = int(floor(secFloat));
	float f = fract(secFloat);
	float smoothF = f * f * (3.0 - 2.0 * f);

	float c = s;
	float m = (mode == 1) ? (1.0 - s) : (mode == 2) ? 0.0 : (0.5 - c * 0.5);

	vec3 rgb = vec3(0.0);
	if (sector == 0)      rgb = vec3(c, c * smoothF, 0.0);
	else if (sector == 1) rgb = vec3(c * (1.0 - smoothF), c, 0.0);
	else if (sector == 2) rgb = vec3(0.0, c, c * smoothF);
	else if (sector == 3) rgb = vec3(0.0, c * (1.0 - smoothF), c);
	else if (sector == 4) rgb = vec3(c * smoothF, 0.0, c);
	else                  rgb = vec3(c, 0.0, c * (1.0 - smoothF));

	float dither = hashDither(px);
	vec3 col255 = clamp((rgb + m) * 255.0 + dither, 0.0, 255.0);
	return mix(curColor, col255 / 255.0, alpha);
}

void main() {
	vec2 px = vec2(gl_FragCoord.x - 0.5, (uRes.y - gl_FragCoord.y) - 0.5);
	vec3 col = vec3(24.0, 24.0, 27.0) / 255.0;

	col = evalWheel(px, vec2(uRes.x * 0.33125, uRes.y * 0.50),  uRes.y * (152.0 / 440.0), 0, col);
	col = evalWheel(px, vec2(uRes.x * 0.77125, uRes.y * 0.277), uRes.y * (82.0 / 440.0),  1, col);
	col = evalWheel(px, vec2(uRes.x * 0.77125, uRes.y * 0.723), uRes.y * (82.0 / 440.0),  2, col);

	outColor = vec4(col, 1.0);
}
`;

const FRAG_BANDING = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform vec4 uRects[6]; // x0, y0, span, y1
uniform vec3 uC0[6];
uniform vec3 uC1[6];
out vec4 outColor;

float hashDither(vec2 p) {
	float v = mod(p.x * 1619.0 + p.y * 31337.0, 256.0);
	return (v / 255.0 - 0.5) * 0.85;
}

void main() {
	vec2 px = vec2(gl_FragCoord.x - 0.5, (uRes.y - gl_FragCoord.y) - 0.5);
	vec3 col = vec3(9.0, 9.0, 11.0) / 255.0;
	float dither = hashDither(px);

	for (int i = 0; 6 > i; i++) {
		vec4 rc = uRects[i];
		if (px.x >= rc.x && px.x < (rc.x + rc.z + 1.0) && px.y >= rc.y && px.y < rc.w) {
			float t = (px.x - rc.x) / rc.z;
			vec3 c = mix(uC0[i], uC1[i], t) + dither;
			col = clamp(c, 0.0, 255.0) / 255.0;
			break;
		}
	}

	outColor = vec4(col, 1.0);
}
`;

let glCanvas = null;
let gl = null;
let vao = null;
let progWheels = null;
let progBanding = null;
let failed = false;

function compile(glCtx, type, src) {
	const sh = glCtx.createShader(type);
	glCtx.shaderSource(sh, src);
	glCtx.compileShader(sh);
	if (!glCtx.getShaderParameter(sh, glCtx.COMPILE_STATUS)) {
		glCtx.deleteShader(sh);
		return null;
	}
	return sh;
}

function link(glCtx, vsSrc, fsSrc) {
	const vs = compile(glCtx, glCtx.VERTEX_SHADER, vsSrc);
	const fs = compile(glCtx, glCtx.FRAGMENT_SHADER, fsSrc);
	if (!vs || !fs) return null;
	const p = glCtx.createProgram();
	glCtx.attachShader(p, vs);
	glCtx.attachShader(p, fs);
	glCtx.linkProgram(p);
	glCtx.deleteShader(vs);
	glCtx.deleteShader(fs);
	if (!glCtx.getProgramParameter(p, glCtx.LINK_STATUS)) {
		glCtx.deleteProgram(p);
		return null;
	}
	return p;
}

function ensureGl() {
	if (failed) return false;
	if (gl) return true;
	try {
		glCanvas = document.createElement('canvas');
		gl = glCanvas.getContext('webgl2', {
			alpha: false,
			antialias: false,
			depth: false,
			stencil: false,
			preserveDrawingBuffer: true
		});
		if (!gl) {
			failed = true;
			return false;
		}
		progWheels = link(gl, VERT_SRC, FRAG_WHEELS);
		progBanding = link(gl, VERT_SRC, FRAG_BANDING);
		if (!progWheels || !progBanding) {
			failed = true;
			gl = null;
			return false;
		}
		vao = gl.createVertexArray();
		gl.bindVertexArray(vao);
		const vbo = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
			-1, -1,  1, -1, -1,  1,
			-1,  1,  1, -1,  1,  1
		]), gl.STATIC_DRAW);

		const locW = gl.getAttribLocation(progWheels, 'aPos');
		gl.enableVertexAttribArray(locW);
		gl.vertexAttribPointer(locW, 2, gl.FLOAT, false, 0, 0);
		return true;
	} catch {
		failed = true;
		gl = null;
		return false;
	}
}

export function renderRawChartGpuBase(targetCtx, type, w, h, colorSpace, bandingRamps = null) {
	if (!ensureGl()) return false;
	if (glCanvas.width !== w) glCanvas.width = w;
	if (glCanvas.height !== h) glCanvas.height = h;

	if ('drawingBufferColorSpace' in gl) {
		try {
			const cs = colorSpace === 'display-p3' ? 'display-p3' : 'srgb';
			gl.drawingBufferColorSpace = cs;
		} catch {}
	}

	gl.viewport(0, 0, w, h);
	gl.bindVertexArray(vao);

	if (type === 'wheels') {
		gl.useProgram(progWheels);
		gl.uniform2f(gl.getUniformLocation(progWheels, 'uRes'), w, h);
		gl.drawArrays(gl.TRIANGLES, 0, 6);
		targetCtx.drawImage(glCanvas, 0, 0);
		return true;
	}

	if (type === 'banding' && bandingRamps) {
		gl.useProgram(progBanding);
		gl.uniform2f(gl.getUniformLocation(progBanding, 'uRes'), w, h);

		const scaleX = w / 640;
		const scaleY = h / 440;
		const padX = Math.round(24 * scaleX);
		const padY = Math.round(24 * scaleY);
		const gap = Math.round(8 * scaleY);
		const rh = (h - padY * 2 - gap * (bandingRamps.length - 1)) / bandingRamps.length;
		const x0 = padX;
		const x1 = w - padX;
		const span = Math.max(1, x1 - x0 - 1);

		const rects = new Float32Array(24);
		const c0Arr = new Float32Array(18);
		const c1Arr = new Float32Array(18);

		for (let i = 0; bandingRamps.length > i; i++) {
			const r = bandingRamps[i];
			const y0 = Math.round(padY + i * (rh + gap));
			const y1 = Math.round(padY + i * (rh + gap) + rh);
			rects[i * 4]     = x0;
			rects[i * 4 + 1] = y0;
			rects[i * 4 + 2] = span;
			rects[i * 4 + 3] = y1;
			c0Arr.set(r.c0, i * 3);
			c1Arr.set(r.c1, i * 3);
		}

		gl.uniform4fv(gl.getUniformLocation(progBanding, 'uRects'), rects);
		gl.uniform3fv(gl.getUniformLocation(progBanding, 'uC0'), c0Arr);
		gl.uniform3fv(gl.getUniformLocation(progBanding, 'uC1'), c1Arr);
		gl.drawArrays(gl.TRIANGLES, 0, 6);
		targetCtx.drawImage(glCanvas, 0, 0);
		return true;
	}

	return false;
}
