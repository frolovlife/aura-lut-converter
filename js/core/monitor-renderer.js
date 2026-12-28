const VERT_SRC = `#version 300 es
precision highp float;
in vec2 aPos;
out vec2 vUv;
void main() {
	vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;
precision highp sampler3D;

uniform sampler2D uSource;
uniform sampler3D uLut3D;
uniform sampler2D uLut1D;
uniform int uLutMode;       // 0 = none, 1 = 3D LUT, 2 = 1D LUT
uniform float uLutSize;     // размер 3D куба (например, 33.0, 65.0)
uniform float uIntensity;   // 0.0 .. 1.0
uniform float uSplitX;      // 0.0 .. 1.0 (положение шторки)

in vec2 vUv;
out vec4 outColor;

vec3 sampleLut3D(vec3 rgb) {
	vec3 clamped = clamp(rgb, 0.0, 1.0);
	float scale = (uLutSize - 1.0) / uLutSize;
	float offset = 0.5 / uLutSize;
	vec3 uvw = clamped * scale + offset;
	return texture(uLut3D, uvw).rgb;
}

vec3 sampleLut1D(vec3 rgb) {
	vec3 clamped = clamp(rgb, 0.0, 1.0);
	float scale = (uLutSize - 1.0) / uLutSize;
	float offset = 0.5 / uLutSize;
	vec3 u = clamped * scale + offset;
	float r = texture(uLut1D, vec2(u.r, 0.5)).r;
	float g = texture(uLut1D, vec2(u.g, 0.5)).g;
	float b = texture(uLut1D, vec2(u.b, 0.5)).b;
	return vec3(r, g, b);
}

void main() {
	vec4 src = texture(uSource, vUv);
	vec3 color = src.rgb;

	if (vUv.x >= uSplitX && uLutMode != 0 && uIntensity > 0.0) {
		vec3 graded = (uLutMode == 1) ? sampleLut3D(color) : sampleLut1D(color);
		color = mix(color, graded, uIntensity);
	}

	outColor = vec4(color, 1.0);
}
`;

function compileShader(gl, type, src) {
	const shader = gl.createShader(type);
	gl.shaderSource(shader, src);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		const err = gl.getShaderInfoLog(shader);
		gl.deleteShader(shader);
		throw new Error('Shader compile error: ' + err);
	}
	return shader;
}

function createProgram(gl, vsSrc, fsSrc) {
	const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
	const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
	const prog = gl.createProgram();
	gl.attachShader(prog, vs);
	gl.attachShader(prog, fs);
	gl.linkProgram(prog);
	gl.deleteShader(vs);
	gl.deleteShader(fs);
	if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
		const err = gl.getProgramInfoLog(prog);
		gl.deleteProgram(prog);
		throw new Error('Program link error: ' + err);
	}
	return prog;
}
export function createGpuMonitor(canvas) {
	let gl = null;
	let program = null;
	let vao = null;
	let vbo = null;
	let srcTex = null;
	let lut3dTex = null;
	let lut1dTex = null;
	let uniforms = {};

	let width = 0;
	let height = 0;
	let splitPct = 50;
	let intensity = 1.0;
	let lutMode = 0; // 0 = none, 1 = 3D, 2 = 1D
	let lutSize = 0;
	let colorSpace = 'srgb';
	let floatLinearSupported = false;

	const initContext = () => {
		const opts = {
			alpha: false,
			antialias: false,
			depth: false,
			stencil: false,
			preserveDrawingBuffer: true
		};
		gl = canvas.getContext('webgl2', opts);
		if (!gl) return false;

		if ('drawingBufferColorSpace' in gl) {
			try {
				gl.drawingBufferColorSpace = colorSpace;
				gl.unpackColorSpace = colorSpace;
			} catch {}
		}

		floatLinearSupported = Boolean(gl.getExtension('OES_texture_float_linear'));
		gl.getExtension('OES_texture_half_float_linear');

		program = createProgram(gl, VERT_SRC, FRAG_SRC);
		gl.useProgram(program);

		vao = gl.createVertexArray();
		gl.bindVertexArray(vao);

		vbo = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
			-1, -1,  1, -1, -1,  1,
			-1,  1,  1, -1,  1,  1
		]), gl.STATIC_DRAW);

		const aPosLoc = gl.getAttribLocation(program, 'aPos');
		gl.enableVertexAttribArray(aPosLoc);
		gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

		uniforms = {
			uSource: gl.getUniformLocation(program, 'uSource'),
			uLut3D: gl.getUniformLocation(program, 'uLut3D'),
			uLut1D: gl.getUniformLocation(program, 'uLut1D'),
			uLutMode: gl.getUniformLocation(program, 'uLutMode'),
			uLutSize: gl.getUniformLocation(program, 'uLutSize'),
			uIntensity: gl.getUniformLocation(program, 'uIntensity'),
			uSplitX: gl.getUniformLocation(program, 'uSplitX')
		};

		gl.uniform1i(uniforms.uSource, 0);
		gl.uniform1i(uniforms.uLut3D, 1);
		gl.uniform1i(uniforms.uLut1D, 2);

		srcTex = gl.createTexture();
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, srcTex);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

		lut3dTex = gl.createTexture();
		gl.activeTexture(gl.TEXTURE1);
		gl.bindTexture(gl.TEXTURE_3D, lut3dTex);
		const filter3d = floatLinearSupported ? gl.LINEAR : gl.NEAREST;
		gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, filter3d);
		gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, filter3d);
		gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE);

		lut1dTex = gl.createTexture();
		gl.activeTexture(gl.TEXTURE2);
		gl.bindTexture(gl.TEXTURE_2D, lut1dTex);
		const filter1d = floatLinearSupported ? gl.LINEAR : gl.NEAREST;
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter1d);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter1d);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

		return true;
	};

	const supported = initContext();

	const render = () => {
		if (!supported || !gl || !width || !height) return;
		gl.viewport(0, 0, width, height);
		gl.useProgram(program);
		gl.bindVertexArray(vao);

		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, srcTex);

		if (lutMode === 1) {
			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_3D, lut3dTex);
		} else if (lutMode === 2) {
			gl.activeTexture(gl.TEXTURE2);
			gl.bindTexture(gl.TEXTURE_2D, lut1dTex);
		}

		gl.uniform1i(uniforms.uLutMode, lutMode);
		gl.uniform1f(uniforms.uLutSize, lutSize);
		gl.uniform1f(uniforms.uIntensity, intensity);
		gl.uniform1f(uniforms.uSplitX, splitPct / 100);

		gl.drawArrays(gl.TRIANGLES, 0, 6);
	};

	const setSource = (sourceEl) => {
		if (!supported || !gl || !sourceEl) return;
		const w = sourceEl.naturalWidth || sourceEl.videoWidth || sourceEl.width || 0;
		const h = sourceEl.naturalHeight || sourceEl.videoHeight || sourceEl.height || 0;
		if (!w || !h) return;

		width = w;
		height = h;
		if (canvas.width !== w) canvas.width = w;
		if (canvas.height !== h) canvas.height = h;

		if ('drawingBufferColorSpace' in gl) {
			try {
				gl.drawingBufferColorSpace = colorSpace;
				gl.unpackColorSpace = colorSpace;
			} catch {}
		}

		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, srcTex);
		gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceEl);
		render();
	};

	const setLut = (lutItem) => {
		if (!supported || !gl) return;
		if (!lutItem || lutItem.errorKey || lutItem.errorRaw) {
			lutMode = 0;
			lutSize = 0;
			render();
			return;
		}

		// Прямой 1D-режим без раздувания в 3D, если передана кривая curve1d
		if (lutItem.curve1d && lutItem.len1d > 1) {
			const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 16384;
			let uploadData = lutItem.curve1d;
			let uploadLen = lutItem.len1d;
			if (uploadLen > maxTex) {
				uploadData = new Float32Array(maxTex * 3);
				const srcMax = uploadLen - 1;
				const dstMax = maxTex - 1;
				for (let i = 0; maxTex > i; i++) {
					const pos = (i / dstMax) * srcMax;
					const i0 = pos | 0;
					const i1 = srcMax > i0 ? i0 + 1 : srcMax;
					const t = pos - i0;
					const s0 = i0 * 3, s1 = i1 * 3, d = i * 3;
					uploadData[d]     = lutItem.curve1d[s0]     + (lutItem.curve1d[s1]     - lutItem.curve1d[s0])     * t;
					uploadData[d + 1] = lutItem.curve1d[s0 + 1] + (lutItem.curve1d[s1 + 1] - lutItem.curve1d[s0 + 1]) * t;
					uploadData[d + 2] = lutItem.curve1d[s0 + 2] + (lutItem.curve1d[s1 + 2] - lutItem.curve1d[s0 + 2]) * t;
				}
				uploadLen = maxTex;
			}
			lutMode = 2;
			lutSize = uploadLen;
			gl.activeTexture(gl.TEXTURE2);
			gl.bindTexture(gl.TEXTURE_2D, lut1dTex);
			gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB32F, uploadLen, 1, 0, gl.RGB, gl.FLOAT, uploadData);
			render();
			return;
		}

		if (lutItem.floatRGB && lutItem.autoLutSize > 1) {
			const sz = lutItem.autoLutSize;
			lutMode = 1;
			lutSize = sz;
			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_3D, lut3dTex);
			gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
			gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGB32F, sz, sz, sz, 0, gl.RGB, gl.FLOAT, lutItem.floatRGB);
			render();
			return;
		}

		lutMode = 0;
		lutSize = 0;
		render();
	};

	const setSplit = (pct) => {
		splitPct = Math.min(100, Math.max(0, Number(pct) || 0));
		render();
	};

	const setIntensity = (val) => {
		intensity = Math.min(1, Math.max(0, Number(val) || 0));
		render();
	};

	const setColorSpace = (cs) => {
		colorSpace = cs === 'display-p3' ? 'display-p3' : 'srgb';
		if (supported && gl && 'drawingBufferColorSpace' in gl) {
			try {
				gl.drawingBufferColorSpace = colorSpace;
				gl.unpackColorSpace = colorSpace;
			} catch {}
		}
	};

	const readPixelsTopDown = () => {
		if (!supported || !gl || !width || !height) return null;
		render();
		const rowBytes = width * 4;
		const flipped = new Uint8Array(height * rowBytes);
		gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, flipped);

		const topDown = new Uint8ClampedArray(height * rowBytes);
		for (let y = 0; height > y; y++) {
			const srcOff = (height - 1 - y) * rowBytes;
			const dstOff = y * rowBytes;
			topDown.set(flipped.subarray(srcOff, srcOff + rowBytes), dstOff);
		}
		return { data: topDown, width, height };
	};

	const destroy = () => {
		if (!gl) return;
		if (srcTex) gl.deleteTexture(srcTex);
		if (lut3dTex) gl.deleteTexture(lut3dTex);
		if (lut1dTex) gl.deleteTexture(lut1dTex);
		if (vbo) gl.deleteBuffer(vbo);
		if (vao) gl.deleteVertexArray(vao);
		if (program) gl.deleteProgram(program);
		gl = null;
	};

	return {
		isSupported: () => supported,
		setSource,
		setLut,
		setSplit,
		setIntensity,
		setColorSpace,
		render,
		readPixelsTopDown,
		destroy
	};
}
