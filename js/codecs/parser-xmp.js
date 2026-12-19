const Z85_CHARS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.-:+=^!/*?`'|()[]{}@%$#";
const Z85_DEC = new Int16Array(128).fill(-1);
for (let i = 0; i < Z85_CHARS.length; i++) {
	Z85_DEC[Z85_CHARS.charCodeAt(i)] = i;
}

function decodeXmlEntities(str) {
	return str
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'");
}

function decodeAdobeBase85(str) {
	const clean = decodeXmlEntities(str).replace(/\s+/g, '');
	if (clean.length < 5) return null;

	const POW85 = new Array(1, 85, 7225, 614125, 52200625);
	const readU32 = offset => {
		let val = 0;
		for (let j = 0; j < 5; j++) {
			const code = clean.charCodeAt(offset + j);
			const d = code < 128 ? Z85_DEC[code] : -1;
			if (d < 0) return -1;
			val += d * POW85[j];
		}
		return val >>> 0;
	};

	const rawLenLE = readU32(0);
	if (rawLenLE < 0) return null;
	const payload = clean.slice(5);
	const fullGroups = Math.floor(payload.length / 5);
	const rem = payload.length % 5;
	const outLen = fullGroups * 4 + (rem > 1 ? rem - 1 : 0);
	const out = new Uint8Array(outLen);

	let op = 0;
	for (let i = 0; i < fullGroups; i++) {
		const sp = i * 5;
		let val = 0;
		for (let j = 0; j < 5; j++) {
			const code = payload.charCodeAt(sp + j);
			const d = code < 128 ? Z85_DEC[code] : -1;
			if (d < 0) return null;
			val += d * POW85[j];
		}
		out[op++] = val & 0xff;
		out[op++] = (val >>> 8) & 0xff;
		out[op++] = (val >>> 16) & 0xff;
		out[op++] = (val >>> 24) & 0xff;
	}

	if (rem > 1) {
		const sp = fullGroups * 5;
		let val = 0;
		for (let j = 0; j < rem; j++) {
			const code = payload.charCodeAt(sp + j);
			const d = code < 128 ? Z85_DEC[code] : -1;
			if (d < 0) return null;
			val += d * POW85[j];
		}
		for (let b = 0; b < rem - 1; b++) {
			out[op++] = (val >>> (b * 8)) & 0xff;
		}
	}

	return { compressed: out, expectedSize: rawLenLE, expectedSizeBE: rawLenLE };
}

async function inflateBytes(bytes) {
	if (typeof DecompressionStream === 'undefined') return null;
	for (const fmt of ['deflate', 'deflate-raw']) {
		try {
			const ds = new DecompressionStream(fmt);
			const writer = ds.writable.getWriter();
			writer.write(bytes);
			writer.close();
			const buf = await new Response(ds.readable).arrayBuffer();
			if (buf && buf.byteLength > 0) return new Uint8Array(buf);
		} catch (e) {}
	}
	return null;
}

function parseAdobeRgbTableBytes(raw) {
	if (!raw || raw.byteLength < 32) return null;
	const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);

	// Стандартный 16-байтовый заголовок Adobe RGBTable: [ver=1, dims=1, channels=3, size]
	const ver = view.getUint32(0, true);
	const dims = view.getUint32(4, true);
	const ch = view.getUint32(8, true);
	const hdrSize = view.getUint32(12, true);

	if (ver === 1 && dims === 1 && ch === 3 && hdrSize >= 2 && hdrSize <= 128) {
		const nodes = hdrSize * hdrSize * hdrSize;
		const i16Bytes = nodes * 3 * 2;
		const headerOffset = 16;
		if (raw.byteLength >= headerOffset + i16Bytes) {
			const scale = 65536;
			const max = hdrSize - 1;
			const floatRGB = new Float32Array(nodes * 3);

			let ptr = headerOffset;
			// Порядок осей в Adobe RGBTable: внешний R, средний G, внутренний B; дельта в Int16 / 65536
			for (let r = 0; r < hdrSize; r++) {
				const rIn = r / max;
				for (let g = 0; g < hdrSize; g++) {
					const gIn = g / max;
					for (let b = 0; b < hdrSize; b++) {
						const bIn = b / max;
						const dstIdx = (b * hdrSize * hdrSize + g * hdrSize + r) * 3;
						floatRGB[dstIdx] = rIn + view.getInt16(ptr, true) / scale;
						floatRGB[dstIdx + 1] = gIn + view.getInt16(ptr + 2, true) / scale;
						floatRGB[dstIdx + 2] = bIn + view.getInt16(ptr + 4, true) / scale;
						ptr += 6;
					}
				}
			}
			return { size: hdrSize, floatRGB, encoding: `srgb-int16-delta/${scale}`, headerOffset };
		}
	}

	const candidates = new Array(17, 32, 33, 64, 65, 16, 25, 36, 8);
	for (const size of candidates) {
		const nodes = size * size * size;
		const u16Bytes = nodes * 3 * 2;
		if (raw.byteLength >= u16Bytes && raw.byteLength <= u16Bytes + 128) {
			const headerOffset = 16;
			const scale = 32768;
			const floatRGB = new Float32Array(nodes * 3);
			let ptr = headerOffset;
			for (let r = 0; r < size; r++) {
				for (let g = 0; g < size; g++) {
					for (let b = 0; b < size; b++) {
						const dstIdx = (b * size * size + g * size + r) * 3;
						floatRGB[dstIdx] = view.getUint16(ptr, true) / scale;
						floatRGB[dstIdx + 1] = view.getUint16(ptr + 2, true) / scale;
						floatRGB[dstIdx + 2] = view.getUint16(ptr + 4, true) / scale;
						ptr += 6;
					}
				}
			}
			return { size, floatRGB, encoding: `uint16/${scale}`, headerOffset };
		}
	}
	return null;
}

function getAttr(xml, name) {
	const re = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i');
	const m = xml.match(re);
	return m ? m[1] : null;
}

function getNumAttr(xml, name, def = 0) {
	const v = getAttr(xml, name);
	if (v === null || v === '') return def;
	const n = parseFloat(v);
	return Number.isFinite(n) ? n : def;
}

function parseCurvePoints(xml, tagName) {
	const re = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
	const m = xml.match(re);
	if (!m) return null;
	const pts = [];
	for (const li of m[1].matchAll(/<rdf:li[^>]*>\s*([0-9.+-]+)\s*,\s*([0-9.+-]+)\s*<\/rdf:li>/gi)) {
		const x = parseFloat(li[1]) / 255;
		const y = parseFloat(li[2]) / 255;
		if (Number.isFinite(x) && Number.isFinite(y)) {
			pts.push([Math.max(0, Math.min(1, x)), Math.max(0, Math.min(1, y))]);
		}
	}
	if (pts.length < 2) return null;
	pts.sort((a, b) => a[0] - b[0]);
	if (pts.length === 2 && Math.abs(pts[0][0]) < 1e-4 && Math.abs(pts[0][1]) < 1e-4 && Math.abs(pts[1][0] - 1) < 1e-4 && Math.abs(pts[1][1] - 1) < 1e-4) {
		return null;
	}
	return pts;
}

function buildMonotoneSplineLUT(pts, steps = 1024) {
	const lut = new Float32Array(steps);
	if (!pts || pts.length < 2) {
		for (let i = 0; i < steps; i++) lut[i] = i / (steps - 1);
		return lut;
	}
	const n = pts.length;
	const xs = pts.map(p => p[0]);
	const ys = pts.map(p => p[1]);
	const dxs = new Float64Array(n - 1);
	const dys = new Float64Array(n - 1);
	const ms = new Float64Array(n - 1);
	for (let i = 0; i < n - 1; i++) {
		dxs[i] = Math.max(1e-6, xs[i + 1] - xs[i]);
		dys[i] = ys[i + 1] - ys[i];
		ms[i] = dys[i] / dxs[i];
	}
	const c1 = new Float64Array(n);
	c1[0] = ms[0];
	for (let i = 0; i < n - 2; i++) {
		const m0 = ms[i], m1 = ms[i + 1];
		if (m0 * m1 <= 0) {
			c1[i + 1] = 0;
		} else {
			const common = dxs[i] + dxs[i + 1];
			c1[i + 1] = (3 * common) / ((common + dxs[i + 1]) / m0 + (common + dxs[i]) / m1);
		}
	}
	c1[n - 1] = ms[n - 2];

	const c2 = new Float64Array(n - 1);
	const c3 = new Float64Array(n - 1);
	for (let i = 0; i < n - 1; i++) {
		const invDx = 1 / dxs[i];
		const common = c1[i] + c1[i + 1] - 2 * ms[i];
		c2[i] = (ms[i] - c1[i] - common) * invDx;
		c3[i] = common * invDx * invDx;
	}

	for (let s = 0; s < steps; s++) {
		const x = s / (steps - 1);
		if (x <= xs[0]) { lut[s] = ys[0]; continue; }
		if (x >= xs[n - 1]) { lut[s] = ys[n - 1]; continue; }
		let idx = 0;
		while (idx < n - 2 && x > xs[idx + 1]) idx++;
		const diff = x - xs[idx];
		const y = ys[idx] + diff * (c1[idx] + diff * (c2[idx] + diff * c3[idx]));
		lut[s] = Math.max(0, Math.min(1, y));
	}
	return lut;
}

function sample1d(lut, x) {
	const clamped = Math.max(0, Math.min(1, x));
	const pos = clamped * (lut.length - 1);
	const i0 = Math.floor(pos);
	const i1 = Math.min(lut.length - 1, i0 + 1);
	const f = pos - i0;
	return lut[i0] * (1 - f) + lut[i1] * f;
}

function rgbToHsl(r, g, b) {
	const max = Math.max(r, g, b), min = Math.min(r, g, b);
	const l = (max + min) * 0.5;
	if (max === min) return [0, 0, l];
	const d = max - min;
	const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
	let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
	return [h * 60, s, l];
}

function hslToRgb(h, s, l) {
	if (s <= 0) return [l, l, l];
	const hue = ((h % 360) + 360) % 360;
	const c = (1 - Math.abs(2 * l - 1)) * s;
	const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
	const m = l - c * 0.5;
	let r = 0, g = 0, b = 0;
	if (hue < 60) { r = c; g = x; }
	else if (hue < 120) { r = x; g = c; }
	else if (hue < 180) { g = c; b = x; }
	else if (hue < 240) { g = x; b = c; }
	else if (hue < 300) { r = x; b = c; }
	else { r = c; b = x; }
	return [r + m, g + m, b + m];
}

export async function parseXmp(text, baseName = 'preset') {
	if (!text || (!text.includes('camera-raw-settings') && !text.includes('crs:'))) {
		throw { key: 'errBadLut' };
	}

	const log = msg => {
		if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
			console.log(msg);
			window.__AURA_LOG__?.(msg);
		}
	};

	const presetType = getAttr(text, 'crs:PresetType') || 'Normal';
	const lookMatch = text.match(/<crs:Look\b[^>]*>([\s\S]*?)<\/crs:Look>/i);
	const lookXml = lookMatch ? lookMatch[1] : '';
	const lookAmount = lookXml ? getNumAttr(lookXml, 'crs:Amount', 1) : 1;
	const lookStubbed = lookXml ? getAttr(lookXml, 'crs:Stubbed') === 'true' : false;
	const lookName = lookXml ? (getAttr(lookXml, 'crs:Name') || '') : '';

	const rgbTableHash = getAttr(lookXml || text, 'crs:RGBTable') || getAttr(text, 'crs:RGBTable');
	let embeddedTable = null;
	if (rgbTableHash) {
		const rawTableStr = getAttr(lookXml || text, `crs:Table_${rgbTableHash}`) || getAttr(text, `crs:Table_${rgbTableHash}`);
		log(`[XMP] found RGBTable=${rgbTableHash} rawStrLen=${rawTableStr ? rawTableStr.length : 0}`);
		if (rawTableStr) {
			const b85 = decodeAdobeBase85(rawTableStr);
			log(`[XMP] b85=${b85 ? `comp=${b85.compressed.byteLength}B expLE=${b85.expectedSize} expBE=${b85.expectedSizeBE}` : 'FAILED'}`);
			if (b85) {
				const inflated = await inflateBytes(b85.compressed);
				if (inflated) {
					embeddedTable = parseAdobeRgbTableBytes(inflated);
					const headHex = Array.from(inflated.slice(0, 32)).map(b => b.toString(16).padStart(2, '0')).join(' ');
					log(`[XMP] inflated=${inflated.byteLength}B head=[${headHex}] -> ${embeddedTable ? `${embeddedTable.size}³ (${embeddedTable.encoding}, hdr=${embeddedTable.headerOffset}B)` : 'unknown layout'}`);
				} else {
					const compHex = Array.from(b85.compressed.slice(0, 16)).map(b => b.toString(16).padStart(2, '0')).join(' ');
					log(`[XMP] inflate failed compHead=[${compHex}]`);
				}
			}
		}
	}

	const mainXml = text
		.replace(/<crs:Look\b[\s\S]*?<\/crs:Look>/gi, '')
		.replace(/<crs:MaskGroupBasedCorrections\b[\s\S]*?<\/crs:MaskGroupBasedCorrections>/gi, '');

	const exp = getNumAttr(mainXml, 'crs:Exposure2012', 0);
	const contrast = getNumAttr(mainXml, 'crs:Contrast2012', 0);
	const highlights = getNumAttr(mainXml, 'crs:Highlights2012', 0);
	const shadows = getNumAttr(mainXml, 'crs:Shadows2012', 0);
	const whites = getNumAttr(mainXml, 'crs:Whites2012', 0);
	const blacks = getNumAttr(mainXml, 'crs:Blacks2012', 0);
	const temp = getNumAttr(mainXml, 'crs:IncrementalTemperature', 0);
	const tint = getNumAttr(mainXml, 'crs:IncrementalTint', 0);
	const vibrance = getNumAttr(mainXml, 'crs:Vibrance', 0);
	const saturation = getNumAttr(mainXml, 'crs:Saturation', 0);
	const toGray = getAttr(mainXml, 'crs:ConvertToGrayscale') === 'True';

	const pShadows = getNumAttr(mainXml, 'crs:ParametricShadows', 0);
	const pDarks = getNumAttr(mainXml, 'crs:ParametricDarks', 0);
	const pLights = getNumAttr(mainXml, 'crs:ParametricLights', 0);
	const pHighlights = getNumAttr(mainXml, 'crs:ParametricHighlights', 0);
	const pSplitS = getNumAttr(mainXml, 'crs:ParametricShadowSplit', 25) / 100;
	const pSplitM = getNumAttr(mainXml, 'crs:ParametricMidtoneSplit', 50) / 100;
	const pSplitH = getNumAttr(mainXml, 'crs:ParametricHighlightSplit', 75) / 100;

	const curveRGB = parseCurvePoints(mainXml, 'crs:ToneCurvePV2012');
	const curveR = parseCurvePoints(mainXml, 'crs:ToneCurvePV2012Red');
	const curveG = parseCurvePoints(mainXml, 'crs:ToneCurvePV2012Green');
	const curveB = parseCurvePoints(mainXml, 'crs:ToneCurvePV2012Blue');

	const hslColors = ['Red', 'Orange', 'Yellow', 'Green', 'Aqua', 'Blue', 'Purple', 'Magenta'];
	const hslCenters = new Array(0, 30, 60, 120, 180, 240, 285, 330);
	const hslH = hslColors.map(c => getNumAttr(mainXml, `crs:HueAdjustment${c}`, 0));
	const hslS = hslColors.map(c => getNumAttr(mainXml, `crs:SaturationAdjustment${c}`, 0));
	const hslL = hslColors.map(c => getNumAttr(mainXml, `crs:LuminanceAdjustment${c}`, 0));

	const stShadowH = getNumAttr(mainXml, 'crs:SplitToningShadowHue', 0);
	const stShadowS = getNumAttr(mainXml, 'crs:SplitToningShadowSaturation', 0);
	const stHighH = getNumAttr(mainXml, 'crs:SplitToningHighlightHue', 0);
	const stHighS = getNumAttr(mainXml, 'crs:SplitToningHighlightSaturation', 0);
	const cgMidH = getNumAttr(mainXml, 'crs:ColorGradeMidtoneHue', 0);
	const cgMidS = getNumAttr(mainXml, 'crs:ColorGradeMidtoneSat', 0);
	const cgGlobH = getNumAttr(mainXml, 'crs:ColorGradeGlobalHue', 0);
	const cgGlobS = getNumAttr(mainXml, 'crs:ColorGradeGlobalSat', 0);
	const cgShadowL = getNumAttr(mainXml, 'crs:ColorGradeShadowLum', 0);
	const cgMidL = getNumAttr(mainXml, 'crs:ColorGradeMidtoneLum', 0);
	const cgHighL = getNumAttr(mainXml, 'crs:ColorGradeHighlightLum', 0);
	const cgGlobL = getNumAttr(mainXml, 'crs:ColorGradeGlobalLum', 0);

	const calShadowTint = getNumAttr(mainXml, 'crs:ShadowTint', 0);
	const calRedH = getNumAttr(mainXml, 'crs:RedHue', 0);
	const calRedS = getNumAttr(mainXml, 'crs:RedSaturation', 0);
	const calGreenH = getNumAttr(mainXml, 'crs:GreenHue', 0);
	const calGreenS = getNumAttr(mainXml, 'crs:GreenSaturation', 0);
	const calBlueH = getNumAttr(mainXml, 'crs:BlueHue', 0);
	const calBlueS = getNumAttr(mainXml, 'crs:BlueSaturation', 0);

	const hasColorAdjustments = Boolean(
		exp || contrast || highlights || shadows || whites || blacks ||
		temp || tint || vibrance || saturation || toGray ||
		pShadows || pDarks || pLights || pHighlights ||
		curveRGB || curveR || curveG || curveB ||
		hslH.some(Boolean) || hslS.some(Boolean) || hslL.some(Boolean) ||
		stShadowS || stHighS || cgMidS || cgGlobS ||
		cgShadowL || cgMidL || cgHighL || cgGlobL ||
		calShadowTint || calRedH || calRedS || calGreenH || calGreenS || calBlueH || calBlueS
	);

	const spatialKeys = [
		'crs:Texture', 'crs:Clarity2012', 'crs:Dehaze',
		'crs:Sharpness', 'crs:LuminanceSmoothing', 'crs:ColorNoiseReduction',
		'crs:GrainAmount', 'crs:PostCropVignetteAmount', 'crs:VignetteAmount',
		'crs:AutoLateralCA', 'crs:LensProfileEnable', 'crs:LensManualDistortionAmount',
		'crs:DefringePurpleAmount', 'crs:DefringeGreenAmount',
		'crs:PerspectiveUpright', 'crs:PerspectiveVertical', 'crs:PerspectiveHorizontal',
		'crs:PerspectiveRotate', 'crs:PerspectiveAspect'
	];
	const activeSpatial = spatialKeys.filter(k => Math.abs(getNumAttr(mainXml, k, 0)) > 1e-4);
	if (Math.abs(getNumAttr(mainXml, 'crs:PerspectiveScale', 100) - 100) > 1e-4) activeSpatial.push('crs:PerspectiveScale');
	if (/crs:LensBlur\b[^>]*crs:Active="true"/i.test(text)) activeSpatial.push('crs:LensBlur');
	if (/crs:CorrectionActive="true"/i.test(text)) activeSpatial.push('crs:Mask');
	if (/<crs:FilterList\b/i.test(text) && /crs:CompressedSettings=/i.test(text)) activeSpatial.push('crs:FilterList');

	const hasSpatial = activeSpatial.length > 0;
	const hasAnyColor = Boolean(embeddedTable || hasColorAdjustments);

	log(`[XMP] type=${presetType} colorAdj=${hasColorAdjustments} embeddedLut=${embeddedTable ? embeddedTable.size + '³' : 'none'} stubbedLook=${lookStubbed} spatial=[${activeSpatial.join(',')}]`);

	if (!hasAnyColor) {
		throw { key: 'errSpatialXmp' };
	}

	const warnings = [];
	if (hasSpatial) warnings.push('warnSpatialXmp');
	if (lookStubbed && lookName) warnings.push('warnStubbedLook');

	if (embeddedTable && !hasColorAdjustments && Math.abs(lookAmount - 1) < 1e-4) {
		return {
			autoLutSize: embeddedTable.size,
			bitDepthInfo: '.xmp LUT',
			floatRGB: embeddedTable.floatRGB,
			initialWarnings: warnings
		};
	}

	const size = embeddedTable ? Math.max(33, embeddedTable.size) : 33;
	const max = size - 1;
	const lutRGB = buildMonotoneSplineLUT(curveRGB);
	const lutR = buildMonotoneSplineLUT(curveR);
	const lutG = buildMonotoneSplineLUT(curveG);
	const lutB = buildMonotoneSplineLUT(curveB);

	const sampleEmbedded = (r, g, b) => {
		if (!embeddedTable) return [r, g, b];
		const es = embeddedTable.size;
		const em = es - 1;
		const ef = embeddedTable.floatRGB;
		const rx = Math.max(0, Math.min(em, r * em));
		const gx = Math.max(0, Math.min(em, g * em));
		const bx = Math.max(0, Math.min(em, b * em));
		const r0 = Math.floor(rx), r1 = Math.min(em, r0 + 1), fr = rx - r0;
		const g0 = Math.floor(gx), g1 = Math.min(em, g0 + 1), fg = gx - g0;
		const b0 = Math.floor(bx), b1 = Math.min(em, b0 + 1), fb = bx - b0;
		const sG = es, sB = es * es;
		const out = new Array(0, 0, 0);
		for (let c = 0; c < 3; c++) {
			const c000 = ef[(b0 * sB + g0 * sG + r0) * 3 + c];
			const c100 = ef[(b0 * sB + g0 * sG + r1) * 3 + c];
			const c010 = ef[(b0 * sB + g1 * sG + r0) * 3 + c];
			const c110 = ef[(b0 * sB + g1 * sG + r1) * 3 + c];
			const c001 = ef[(b1 * sB + g0 * sG + r0) * 3 + c];
			const c101 = ef[(b1 * sB + g0 * sG + r1) * 3 + c];
			const c011 = ef[(b1 * sB + g1 * sG + r0) * 3 + c];
			const c111 = ef[(b1 * sB + g1 * sG + r1) * 3 + c];
			const c00 = c000 * (1 - fr) + c100 * fr;
			const c10 = c010 * (1 - fr) + c110 * fr;
			const c01 = c001 * (1 - fr) + c101 * fr;
			const c11 = c011 * (1 - fr) + c111 * fr;
			const c0 = c00 * (1 - fg) + c10 * fg;
			const c1 = c01 * (1 - fg) + c11 * fg;
			const baseCh = c === 0 ? r : c === 1 ? g : b;
			out[c] = baseCh * (1 - lookAmount) + (c0 * (1 - fb) + c1 * fb) * lookAmount;
		}
		return out;
	};

	const floatRGB = new Float32Array(size * size * size * 3);
	const expMul = Math.pow(2, exp * 0.85);
	const contrastK = 1 + (contrast / 100) * 0.45;

	const srgbToLinCal = v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
	const linToSrgbCal = v => v <= 0 ? 0 : (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);

	// Camera Calibration в линейном RGB с сохранением точки белого (pR + pG + pB =)
	const buildPrimaryVec = (baseIdx, hueVal, satVal) => {
		const angle = (hueVal / 100) * (Math.PI / 3.2);
		const cosA = Math.cos(angle);
		const sinA = Math.sin(angle);
		const satK = 1 + (satVal / 100) * 0.45;
		const v = new Array(0, 0, 0);
		v[baseIdx] = 1;
		const k = 1 / Math.sqrt(3);
		const dot = k * (v[0] + v[1] + v[2]);
		const cross = new Array(k * (v[2] - v[1]), k * (v[0] - v[2]), k * (v[1] - v[0]));
		const rot = new Array(
			v[0] * cosA + cross[0] * sinA + k * dot * (1 - cosA),
			v[1] * cosA + cross[1] * sinA + k * dot * (1 - cosA),
			v[2] * cosA + cross[2] * sinA + k * dot * (1 - cosA)
		);
		const lum = 0.2126 * rot[0] + 0.7152 * rot[1] + 0.0722 * rot[2];
		return new Array(
			lum + (rot[0] - lum) * satK,
			lum + (rot[1] - lum) * satK,
			lum + (rot[2] - lum) * satK
		);
	};
	const hasCalPrimaries = Boolean(calRedH || calRedS || calGreenH || calGreenS || calBlueH || calBlueS);
	const pR = hasCalPrimaries ? buildPrimaryVec(0, calRedH, calRedS) : new Array(1, 0, 0);
	const pG = hasCalPrimaries ? buildPrimaryVec(1, calGreenH, calGreenS) : new Array(0, 1, 0);
	const pB = hasCalPrimaries ? buildPrimaryVec(2, calBlueH, calBlueS) : new Array(0, 0, 1);
	if (hasCalPrimaries) {
		for (let c = 0; c < 3; c++) {
			const sum = pR[c] + pG[c] + pB[c];
			if (Math.abs(sum) > 1e-5) {
				pR[c] /= sum;
				pG[c] /= sum;
				pB[c] /= sum;
			}
		}
	}

	let ptr = 0;

	for (let bi = 0; bi < size; bi++) {
		const bIn = bi / max;
		for (let gi = 0; gi < size; gi++) {
			const gIn = gi / max;
			for (let ri = 0; ri < size; ri++) {
				const rIn = ri / max;
				let [r, g, b] = sampleEmbedded(rIn, gIn, bIn);

				if (temp || tint) {
					r += temp * 0.0012;
					b -= temp * 0.0012;
					g -= tint * 0.0009;
					r += tint * 0.00045;
					b += tint * 0.00045;
				}
				if (calShadowTint) {
					const wSh = Math.pow(1 - Math.min(1, 0.2126 * r + 0.7152 * g + 0.0722 * b), 2);
					g -= (calShadowTint / 100) * 0.04 * wSh;
				}
				if (hasCalPrimaries) {
					const rl = srgbToLinCal(Math.max(0, r));
					const gl = srgbToLinCal(Math.max(0, g));
					const bl = srgbToLinCal(Math.max(0, b));
					const nr = rl * pR[0] + gl * pG[0] + bl * pB[0];
					const ng = rl * pR[1] + gl * pG[1] + bl * pB[1];
					const nb = rl * pR[2] + gl * pG[2] + bl * pB[2];
					r = linToSrgbCal(nr);
					g = linToSrgbCal(ng);
					b = linToSrgbCal(nb);
				}

				r *= expMul; g *= expMul; b *= expMul;
				const applyTone = v => {
					let x = Math.max(0, Math.min(1, v));
					x = Math.max(0, Math.min(1, (x - 0.5) * contrastK + 0.5));
					const wHigh = Math.pow(x, 1.8) * Math.max(0, 1 - Math.pow(x, 4)) * 2.2;
					const wShad = Math.pow(1 - x, 1.8) * Math.max(0, 1 - Math.pow(1 - x, 4)) * 2.2;
					const wWhite = Math.pow(x, 3.2);
					const wBlack = Math.pow(1 - x, 3.2);
					x += (highlights / 100) * 0.16 * wHigh;
					x += (shadows / 100) * 0.18 * wShad;
					x += (whites / 100) * 0.14 * wWhite;
					x += (blacks / 100) * 0.14 * wBlack;

					if (pShadows) x += (pShadows / 100) * 0.12 * Math.exp(-Math.pow((x - pSplitS * 0.5) / 0.18, 2));
					if (pDarks) x += (pDarks / 100) * 0.12 * Math.exp(-Math.pow((x - (pSplitS + pSplitM) * 0.5) / 0.2, 2));
					if (pLights) x += (pLights / 100) * 0.12 * Math.exp(-Math.pow((x - (pSplitM + pSplitH) * 0.5) / 0.2, 2));
					if (pHighlights) x += (pHighlights / 100) * 0.12 * Math.exp(-Math.pow((x - (pSplitH + 1) * 0.5) / 0.18, 2));

					return Math.max(0, Math.min(1, x));
				};

				r = applyTone(r);
				g = applyTone(g);
				b = applyTone(b);

				if (curveRGB) { r = sample1d(lutRGB, r); g = sample1d(lutRGB, g); b = sample1d(lutRGB, b); }
				if (curveR) r = sample1d(lutR, r);
				if (curveG) g = sample1d(lutG, g);
				if (curveB) b = sample1d(lutB, b);

				let [h, s, l] = rgbToHsl(r, g, b);
				if (s > 0.001 && (hslH.some(Boolean) || hslS.some(Boolean) || hslL.some(Boolean))) {
					let dH = 0, dS = 0, dL = 0;
					for (let k = 0; k < 8; k++) {
						let dist = Math.abs(h - hslCenters[k]);
						if (dist > 180) dist = 360 - dist;
						if (dist < 45) {
							const w = 0.5 * (1 + Math.cos((dist / 45) * Math.PI));
							dH += hslH[k] * 0.25 * w;
							dS += (hslS[k] / 100) * 0.45 * w;
							dL += (hslL[k] / 100) * 0.22 * w;
						}
					}
					h = (h + dH + 360) % 360;
					s = Math.max(0, Math.min(1, s * (1 + dS)));
					l = Math.max(0, Math.min(1, l + dL * s));
				}

				if (vibrance) {
					const vK = (vibrance / 100) * 0.55;
					s = Math.max(0, Math.min(1, s + vK * s * (1 - s) * 2));
				}
				if (saturation) {
					s = Math.max(0, Math.min(1, s * (1 + saturation / 100)));
				}
				if (toGray) s = 0;

				[r, g, b] = hslToRgb(h, s, l);

				const luma = Math.max(0, Math.min(1, 0.2126 * r + 0.7152 * g + 0.0722 * b));
				const applyWheel = (hueDeg, satVal, lumVal, weight) => {
					if ((!satVal && !lumVal) || weight <= 0) return;
					const [wr, wg, wb] = hslToRgb(hueDeg, 1, 0.5);
					const str = (satVal / 100) * 0.22 * weight;
					r += (wr - 0.5) * str + (lumVal / 100) * 0.1 * weight;
					g += (wg - 0.5) * str + (lumVal / 100) * 0.1 * weight;
					b += (wb - 0.5) * str + (lumVal / 100) * 0.1 * weight;
				};
				const wS = Math.pow(1 - luma, 2);
				const wH = Math.pow(luma, 2);
				const wM = Math.max(0, 1 - wS - wH);
				applyWheel(stShadowH, stShadowS, cgShadowL, wS);
				applyWheel(cgMidH, cgMidS, cgMidL, wM);
				applyWheel(stHighH, stHighS, cgHighL, wH);
				applyWheel(cgGlobH, cgGlobS, cgGlobL, 1);

				floatRGB[ptr++] = Math.max(0, Math.min(1, r));
				floatRGB[ptr++] = Math.max(0, Math.min(1, g));
				floatRGB[ptr++] = Math.max(0, Math.min(1, b));
			}
		}
	}

	const res = {
		autoLutSize: size,
		bitDepthInfo: embeddedTable ? '.xmp + LUT' : '.xmp',
		floatRGB: floatRGB,
		initialWarnings: warnings
	};

	if (embeddedTable && hasColorAdjustments) {
		res.extraLut = {
			suffix: '_profile',
			autoLutSize: embeddedTable.size,
			bitDepthInfo: '.xmp LUT',
			floatRGB: embeddedTable.floatRGB
		};
	}

	return res;
}
