import { sampleTetrahedral } from '../core/math.js';

function readTag4(view, offset) {
	return String.fromCharCode(
		view.getUint8(offset),
		view.getUint8(offset + 1),
		view.getUint8(offset + 2),
		view.getUint8(offset + 3)
	);
}

function readS15Fixed16(view, offset) {
	return view.getInt32(offset, false) / 65536;
}

function clamp01(v) {
	return v > 1 ? 1 : 0 > v ? 0 : v;
}

// Хроматическая адаптация Брэдфорда: XYZ (D50) -> XYZ (D65) -> Linear sRGB -> Gamma sRGB
function xyzD50ToSrgb(X, Y, Z) {
	const x65 =  0.9555766 * X - 0.0230393 * Y + 0.0631636 * Z;
	const y65 = -0.0282895 * X + 1.0099416 * Y + 0.0210077 * Z;
	const z65 =  0.0122982 * X - 0.0204830 * Y + 1.3299098 * Z;

	const r =  3.2404542 * x65 - 1.5371385 * y65 - 0.4985314 * z65;
	const g = -0.9692660 * x65 + 1.8760108 * y65 + 0.0415560 * z65;
	const b =  0.0556434 * x65 - 0.2040259 * y65 + 1.0572252 * z65;

	const encode = c => {
		const cl = clamp01(c);
		return cl <= 0.0031308 ? 12.92 * cl : 1.055 * Math.pow(cl, 1 / 2.4) - 0.055;
	};
	return new Array(encode(r), encode(g), encode(b));
}

// CIE Lab (D50) -> XYZ (D50) -> sRGB
function labD50ToSrgb(L, a, b) {
	const fy = (L + 16) / 116;
	const fx = a / 500 + fy;
	const fz = fy - b / 200;

	const eps = 216 / 24389;
	const kappa = 24389 / 27;

	const xr = fx * fx * fx > eps ? fx * fx * fx : (116 * fx - 16) / kappa;
	const yr = L > kappa * eps ? Math.pow((L + 16) / 116, 3) : L / kappa;
	const zr = fz * fz * fz > eps ? fz * fz * fz : (116 * fz - 16) / kappa;

	const X = xr * 0.96422;
	const Y = yr * 1.00000;
	const Z = zr * 0.82521;
	return xyzD50ToSrgb(X, Y, Z);
}

function evalCurveTag(view, offset, size) {
	if (!offset || 12 > size) return v => clamp01(v);
	const type = readTag4(view, offset);

	if (type === 'curv') {
		const count = view.getUint32(offset + 8, false);
		if (count === 0) return v => clamp01(v);
		if (count === 1) {
			const gamma = view.getUint16(offset + 12, false) / 256;
			return v => Math.pow(clamp01(v), gamma);
		}
		const table = new Float32Array(count);
		for (let i = 0; count > i; i++) {
			table[i] = view.getUint16(offset + 12 + i * 2, false) / 65535;
		}
		const maxIdx = count - 1;
		return v => {
			const pos = clamp01(v) * maxIdx;
			const i0 = Math.min(maxIdx, Math.max(0, pos | 0));
			const i1 = Math.min(maxIdx, i0 + 1);
			const f = pos - i0;
			return table[i0] + (table[i1] - table[i0]) * f;
		};
	}

	if (type === 'para') {
		const funcType = view.getUint16(offset + 8, false);
		const g = readS15Fixed16(view, offset + 12);
		const a = funcType >= 1 ? readS15Fixed16(view, offset + 16) : 1;
		const b = funcType >= 1 ? readS15Fixed16(view, offset + 20) : 0;
		const c = funcType >= 2 ? readS15Fixed16(view, offset + 24) : 0;
		const d = funcType >= 3 ? readS15Fixed16(view, offset + 28) : 0;
		const e = funcType === 4 ? readS15Fixed16(view, offset + 32) : 0;
		const f = funcType === 4 ? readS15Fixed16(view, offset + 36) : 0;

		return x => {
			const v = clamp01(x);
			if (funcType === 0) return clamp01(Math.pow(v, g));
			if (funcType === 1) return clamp01(v >= -b / a ? Math.pow(a * v + b, g) : 0);
			if (funcType === 2) return clamp01(v >= -b / a ? Math.pow(a * v + b, g) + c : c);
			if (funcType === 3) return clamp01(v >= d ? Math.pow(a * v + b, g) : c * v);
			if (funcType === 4) return clamp01(v >= d ? Math.pow(a * v + b, g) + e : c * v + f);
			return v;
		};
	}

	return v => clamp01(v);
}

function sample1dArray(arr, len, x) {
	if (!arr || 2 > len) return clamp01(x);
	const pos = clamp01(x) * (len - 1);
	const i0 = Math.min(len - 1, Math.max(0, pos | 0));
	const i1 = Math.min(len - 1, i0 + 1);
	const f = pos - i0;
	return arr[i0] + (arr[i1] - arr[i0]) * f;
}

function parseLut8Or16(view, offset, size, is16, pcs) {
	if (52 > size) throw { key: 'errUnsupported', message: 'Corrupted ICC mft tag' };
	const inCh = view.getUint8(offset + 8);
	const outCh = view.getUint8(offset + 9);
	const grid = view.getUint8(offset + 10);
	if (inCh !== 3 || outCh !== 3 || 2 > grid || grid > 128) {
		throw { key: 'errUnsupported', message: 'Unsupported ICC LUT dimensions' };
	}

	let ptr = offset + 48;
	let inEntries = 256;
	let outEntries = 256;
	if (is16) {
		inEntries = view.getUint16(ptr, false);
		outEntries = view.getUint16(ptr + 2, false);
		ptr += 4;
	}

	const inTables = new Array(
		new Float32Array(inEntries),
		new Float32Array(inEntries),
		new Float32Array(inEntries)
	);
	for (let ch = 0; 3 > ch; ch++) {
		for (let i = 0; inEntries > i; i++) {
			if (is16) {
				inTables[ch][i] = view.getUint16(ptr, false) / 65535;
				ptr += 2;
			} else {
				inTables[ch][i] = view.getUint8(ptr) / 255;
				ptr += 1;
			}
		}
	}

	const totalNodes = grid * grid * grid;
	const rawClut = new Float32Array(totalNodes * 3);
	for (let i = 0; totalNodes * 3 > i; i++) {
		if (is16) {
			rawClut[i] = view.getUint16(ptr, false) / 65535;
			ptr += 2;
		} else {
			rawClut[i] = view.getUint8(ptr) / 255;
			ptr += 1;
		}
	}

	const outTables = new Array(
		new Float32Array(outEntries),
		new Float32Array(outEntries),
		new Float32Array(outEntries)
	);
	for (let ch = 0; 3 > ch; ch++) {
		for (let i = 0; outEntries > i; i++) {
			if (is16) {
				outTables[ch][i] = view.getUint16(ptr, false) / 65535;
				ptr += 2;
			} else {
				outTables[ch][i] = view.getUint8(ptr) / 255;
				ptr += 1;
			}
		}
	}

	const clutBgr = new Float32Array(totalNodes * 3);
	const sG = grid, sB = grid * grid;
	let src = 0;
	for (let r = 0; grid > r; r++) {
		for (let g = 0; grid > g; g++) {
			for (let b = 0; grid > b; b++) {
				const dst = (b * sB + g * sG + r) * 3;
				clutBgr[dst]     = rawClut[src];
				clutBgr[dst + 1] = rawClut[src + 1];
				clutBgr[dst + 2] = rawClut[src + 2];
				src += 3;
			}
		}
	}

	const floatRGB = new Float32Array(totalNodes * 3);
	const max = grid - 1;
	for (let b = 0; grid > b; b++) {
		const ib = sample1dArray(inTables[2], inEntries, b / max);
		for (let g = 0; grid > g; g++) {
			const ig = sample1dArray(inTables[1], inEntries, g / max);
			for (let r = 0; grid > r; r++) {
				const ir = sample1dArray(inTables[0], inEntries, r / max);
				const sampled = sampleTetrahedral(clutBgr, grid, ir, ig, ib);
				const c0 = sample1dArray(outTables[0], outEntries, sampled[0]);
				const c1 = sample1dArray(outTables[1], outEntries, sampled[1]);
				const c2 = sample1dArray(outTables[2], outEntries, sampled[2]);

				let rgb;
				if (pcs === 'Lab ') {
					const L = c0 * 100;
					const a = is16 ? (c1 * 65535 / 256 - 128) : (c1 * 255 - 128);
					const bb = is16 ? (c2 * 65535 / 256 - 128) : (c2 * 255 - 128);
					rgb = labD50ToSrgb(L, a, bb);
				} else if (pcs === 'XYZ ') {
					const scaleXyz = 65535 / 32768;
					rgb = xyzD50ToSrgb(c0 * scaleXyz, c1 * scaleXyz, c2 * scaleXyz);
				} else {
					rgb = new Array(c0, c1, c2);
				}

				const dst = (b * sB + g * sG + r) * 3;
				floatRGB[dst]     = clamp01(rgb[0]);
				floatRGB[dst + 1] = clamp01(rgb[1]);
				floatRGB[dst + 2] = clamp01(rgb[2]);
			}
		}
	}

	return {
		size: grid,
		bitInfo: is16 ? '16-bit' : '8-bit',
		floatRGB: floatRGB
	};
}

function parseMabTag(view, offset, size, pcs) {
	if (32 > size) throw { key: 'errUnsupported', message: 'Corrupted ICC mAB tag' };
	const inCh = view.getUint8(offset + 8);
	const outCh = view.getUint8(offset + 9);
	if (inCh !== 3 || outCh !== 3) {
		throw { key: 'errUnsupported', message: 'Unsupported ICC mAB channel count' };
	}

	const bOff = view.getUint32(offset + 12, false);
	const matOff = view.getUint32(offset + 16, false);
	const mOff = view.getUint32(offset + 20, false);
	const clutOff = view.getUint32(offset + 24, false);
	const aOff = view.getUint32(offset + 28, false);

	const readCurveTriple = relOff => {
		if (!relOff) return new Array(v => clamp01(v), v => clamp01(v), v => clamp01(v));
		let p = offset + relOff;
		const fns = [];
		for (let ch = 0; 3 > ch; ch++) {
			const cSize = Math.max(12, size - (p - offset));
			fns.push(evalCurveTag(view, p, cSize));
			const cType = readTag4(view, p);
			let step = 12;
			if (cType === 'curv') {
				const cnt = view.getUint32(p + 8, false);
				step = 12 + cnt * 2;
			} else if (cType === 'para') {
				const ft = view.getUint16(p + 8, false);
				const params = new Array(1, 3, 4, 5, 7)[ft] || 1;
				step = 12 + params * 4;
			}
			p += (step + 3) & ~3;
		}
		return fns;
	};

	const aCurves = readCurveTriple(aOff);
	const mCurves = readCurveTriple(mOff);
	const bCurves = readCurveTriple(bOff);

	let mat = null;
	if (matOff) {
		const mp = offset + matOff;
		mat = new Float64Array(12);
		for (let i = 0; 12 > i; i++) mat[i] = readS15Fixed16(view, mp + i * 4);
	}

	let grid = 33;
	let clutBgr = null;
	let prec = 2;
	if (clutOff) {
		const cp = offset + clutOff;
		const g0 = view.getUint8(cp);
		const g1 = view.getUint8(cp + 1);
		const g2 = view.getUint8(cp + 2);
		prec = view.getUint8(cp + 16);
		if (g0 !== g1 || g1 !== g2 || 2 > g0 || g0 > 128) {
			throw { key: 'errUnsupported', message: 'Non-uniform ICC mAB CLUT grid' };
		}
		grid = g0;
		const totalNodes = grid * grid * grid;
		const dataPtr = cp + 20;
		clutBgr = new Float32Array(totalNodes * 3);
		const sG = grid, sB = grid * grid;
		let idx = 0;
		for (let r = 0; grid > r; r++) {
			for (let g = 0; grid > g; g++) {
				for (let b = 0; grid > b; b++) {
					const dst = (b * sB + g * sG + r) * 3;
					for (let ch = 0; 3 > ch; ch++) {
						if (prec === 2) {
							clutBgr[dst + ch] = view.getUint16(dataPtr + idx * 2, false) / 65535;
						} else {
							clutBgr[dst + ch] = view.getUint8(dataPtr + idx) / 255;
						}
						idx++;
					}
				}
			}
		}
	}

	const totalNodes = grid * grid * grid;
	const floatRGB = new Float32Array(totalNodes * 3);
	const sG = grid, sB = grid * grid;
	const max = grid - 1;

	for (let b = 0; grid > b; b++) {
		const nb = b / max;
		for (let g = 0; grid > g; g++) {
			const ng = g / max;
			for (let r = 0; grid > r; r++) {
				let c0 = r / max, c1 = ng, c2 = nb;
				if (clutBgr) {
					c0 = aCurves[0](c0);
					c1 = aCurves[1](c1);
					c2 = aCurves[2](c2);
					const s = sampleTetrahedral(clutBgr, grid, c0, c1, c2);
					c0 = s[0];
					c1 = s[1];
					c2 = s[2];
				}
				c0 = mCurves[0](c0);
				c1 = mCurves[1](c1);
				c2 = mCurves[2](c2);
				if (mat) {
					const t0 = mat[0] * c0 + mat[1] * c1 + mat[2] * c2 + mat[9];
					const t1 = mat[3] * c0 + mat[4] * c1 + mat[5] * c2 + mat[10];
					const t2 = mat[6] * c0 + mat[7] * c1 + mat[8] * c2 + mat[11];
					c0 = t0;
					c1 = t1;
					c2 = t2;
				}
				c0 = bCurves[0](c0);
				c1 = bCurves[1](c1);
				c2 = bCurves[2](c2);

				let rgb;
				if (pcs === 'Lab ') {
					rgb = labD50ToSrgb(c0 * 100, c1 * 255 - 128, c2 * 255 - 128);
				} else if (pcs === 'XYZ ') {
					const scaleXyz = 65535 / 32768;
					rgb = xyzD50ToSrgb(c0 * scaleXyz, c1 * scaleXyz, c2 * scaleXyz);
				} else {
					rgb = new Array(c0, c1, c2);
				}

				const dst = (b * sB + g * sG + r) * 3;
				floatRGB[dst]     = clamp01(rgb[0]);
				floatRGB[dst + 1] = clamp01(rgb[1]);
				floatRGB[dst + 2] = clamp01(rgb[2]);
			}
		}
	}

	return {
		size: grid,
		bitInfo: prec === 2 ? 'v4 16-bit' : 'v4 8-bit',
		floatRGB: floatRGB
	};
}

function parseMatrixTrc(view, tags) {
	const rTrc = evalCurveTag(view, tags.rTRC?.offset, tags.rTRC?.size);
	const gTrc = evalCurveTag(view, tags.gTRC?.offset, tags.gTRC?.size);
	const bTrc = evalCurveTag(view, tags.bTRC?.offset, tags.bTRC?.size);

	const rx = readS15Fixed16(view, tags.rXYZ.offset + 8);
	const ry = readS15Fixed16(view, tags.rXYZ.offset + 12);
	const rz = readS15Fixed16(view, tags.rXYZ.offset + 16);

	const gx = readS15Fixed16(view, tags.gXYZ.offset + 8);
	const gy = readS15Fixed16(view, tags.gXYZ.offset + 12);
	const gz = readS15Fixed16(view, tags.gXYZ.offset + 16);

	const bx = readS15Fixed16(view, tags.bXYZ.offset + 8);
	const by = readS15Fixed16(view, tags.bXYZ.offset + 12);
	const bz = readS15Fixed16(view, tags.bXYZ.offset + 16);

	const grid = 33;
	const max = grid - 1;
	const floatRGB = new Float32Array(grid * grid * grid * 3);
	let ptr = 0;

	for (let b = 0; grid > b; b++) {
		const lb = bTrc(b / max);
		for (let g = 0; grid > g; g++) {
			const lg = gTrc(g / max);
			for (let r = 0; grid > r; r++) {
				const lr = rTrc(r / max);
				const X = rx * lr + gx * lg + bx * lb;
				const Y = ry * lr + gy * lg + by * lb;
				const Z = rz * lr + gz * lg + bz * lb;
				const rgb = xyzD50ToSrgb(X, Y, Z);
				floatRGB[ptr]     = rgb[0];
				floatRGB[ptr + 1] = rgb[1];
				floatRGB[ptr + 2] = rgb[2];
				ptr += 3;
			}
		}
	}

	return {
		size: grid,
		bitInfo: 'Matrix+TRC',
		floatRGB: floatRGB
	};
}

export function parseIcc(buffer, ext = 'icc', fileName = '') {
	if (!buffer || 132 > buffer.byteLength) {
		throw { key: 'errUnsupported', message: 'Invalid ICC profile size' };
	}
	const view = new DataView(buffer);
	if (readTag4(view, 36) !== 'acsp') {
		throw { key: 'errUnsupported', message: 'Missing ICC acsp signature' };
	}

	const verMajor = view.getUint8(8);
	const deviceClass = readTag4(view, 12);
	const colorSpace = readTag4(view, 16);
	const pcs = readTag4(view, 20);

	const debugLog = msg => {
		if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
			console.log(msg);
			if (typeof window.__AURA_LOG__ === 'function') window.__AURA_LOG__(msg);
		}
	};

	if (deviceClass === 'spac' || deviceClass === 'nmcl') {
		debugLog(`[ICC] ${fileName} -> ERR(errColorSpaceIcc) | v${verMajor} class="${deviceClass}" cs="${colorSpace}" pcs="${pcs}"`);
		throw { key: 'errColorSpaceIcc', message: 'Color space ICC profiles are not LUT transforms' };
	}
	if (colorSpace !== 'RGB ') {
		debugLog(`[ICC] ${fileName} -> ERR(errUnsupported) | v${verMajor} class="${deviceClass}" cs="${colorSpace}" pcs="${pcs}"`);
		throw { key: 'errUnsupported', message: `Unsupported ICC color space: ${colorSpace}` };
	}

	const tagCount = view.getUint32(128, false);
	if (128 + 4 + tagCount * 12 > buffer.byteLength) {
		throw { key: 'errUnsupported', message: 'Corrupted ICC tag table' };
	}

	const tags = {};
	for (let i = 0; tagCount > i; i++) {
		const base = 132 + i * 12;
		const sig = readTag4(view, base);
		const offset = view.getUint32(base + 4, false);
		const size = view.getUint32(base + 8, false);
		if (offset + size <= buffer.byteLength) {
			tags[sig] = { offset: offset, size: size };
		}
	}

	const hasVcgt = Boolean(tags.vcgt);
	let result = null;
	let isDeviceProfile = hasVcgt || deviceClass === 'prtr';

	const lutTag = tags.A2B0 || tags.B2A0;
	if (lutTag && lutTag.size >= 12) {
		const tagType = readTag4(view, lutTag.offset);
		if (tagType === 'mft2') {
			result = parseLut8Or16(view, lutTag.offset, lutTag.size, true, pcs);
		} else if (tagType === 'mft1') {
			result = parseLut8Or16(view, lutTag.offset, lutTag.size, false, pcs);
		} else if (tagType === 'mAB ' || tagType === 'mBA ') {
			result = parseMabTag(view, lutTag.offset, lutTag.size, pcs);
		}
	}

	if (!result && tags.rXYZ && tags.gXYZ && tags.bXYZ && tags.rTRC && tags.gTRC && tags.bTRC) {
		if (!hasVcgt && deviceClass === 'mntr') {
			debugLog(`[ICC] ${fileName} -> ERR(errColorSpaceIcc) | v${verMajor} class="${deviceClass}" Matrix+TRC without vcgt`);
			throw { key: 'errColorSpaceIcc', message: 'Color space ICC profile (Matrix+TRC) is not a LUT' };
		}
		result = parseMatrixTrc(view, tags);
		isDeviceProfile = true;
	}

	if (!result) {
		debugLog(`[ICC] ${fileName} -> ERR(noTags) | v${verMajor} class="${deviceClass}" cs="${colorSpace}" pcs="${pcs}" tags=[${Object.keys(tags).join(',')}]`);
		throw { key: 'errUnsupported', message: 'No supported 3D LUT or Matrix+TRC tags in ICC' };
	}

	const status = isDeviceProfile ? 'WARN(warnDeviceIcc)' : 'OK';
	debugLog(`[ICC] ${fileName} -> ${status} | v${verMajor} class="${deviceClass}" cs="${colorSpace}" pcs="${pcs}" type="${result.bitInfo}" size=${result.size} vcgt=${hasVcgt} tags=[${Object.keys(tags).join(',')}]`);

	const cleanExt = String(ext || 'icc').toUpperCase();
	return {
		autoLutSize: result.size,
		bitDepthInfo: `${cleanExt} ${result.bitInfo}`,
		floatRGB: result.floatRGB,
		initialWarnings: isDeviceProfile ? new Array('warnDeviceIcc') : new Array()
	};
}
