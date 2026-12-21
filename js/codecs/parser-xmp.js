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

	return { compressed: out, expectedSize: rawLenLE };
}

async function inflateBytes(bytes) {
	if (typeof DecompressionStream === 'undefined') return null;
	for (const fmt of new Array('deflate', 'deflate-raw')) {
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

			const decodeChannel = (inVal, byteOffset) => {
				const d = view.getInt16(byteOffset, true);
				let outVal = inVal + d / scale;
				if (0 > outVal) outVal += 1;
				else if (outVal > 1) outVal -= 1;
				return outVal;
			};

			let ptr = headerOffset;
			for (let r = 0; r < hdrSize; r++) {
				const rIn = r / max;
				for (let g = 0; g < hdrSize; g++) {
					const gIn = g / max;
					for (let b = 0; b < hdrSize; b++) {
						const bIn = b / max;
						const dstIdx = (b * hdrSize * hdrSize + g * hdrSize + r) * 3;
						floatRGB[dstIdx] = decodeChannel(rIn, ptr);
						floatRGB[dstIdx + 1] = decodeChannel(gIn, ptr + 2);
						floatRGB[dstIdx + 2] = decodeChannel(bIn, ptr + 4);
						ptr += 6;
					}
				}
			}
			return { size: hdrSize, floatRGB, encoding: `srgb-int16-delta/${scale}` };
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
			return { size, floatRGB, encoding: `uint16/${scale}` };
		}
	}
	return null;
}

function collectSettingsMap(xml) {
	const map = new Map();
	for (const m of xml.matchAll(/\b(?:crs|lr):([A-Za-z0-9_]+)\s*=\s*"([^"]*)"/g)) {
		if (m.at(1) && !map.has(m.at(1))) map.set(m.at(1), decodeXmlEntities(m.at(2)));
	}
	for (const m of xml.matchAll(/<(?:crs|lr):([A-Za-z0-9_]+)\b[^>]*>([\s\S]*?)<\/(?:crs|lr):\1>/g)) {
		if (m.at(1) && !map.has(m.at(1))) map.set(m.at(1), m.at(2));
	}
	return map;
}

function readNum(map, keys, def = 0) {
	for (const k of keys) {
		const raw = map.get(k);
		if (raw === undefined || raw === '') continue;
		const n = Number(String(raw).replace(/^\+/, '').trim());
		if (Number.isFinite(n)) return n;
	}
	return def;
}

export async function parseXmp(text, baseName = 'preset') {
	if (!text || (!text.includes('camera-raw-settings') && !text.includes('crs:') && !text.includes('lr:'))) {
		throw { key: 'errBadLut' };
	}

	const log = msg => {
		if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
			console.log(msg);
			window.__AURA_LOG__?.(msg);
		}
	};

	const rootProps = collectSettingsMap(text);
	const presetType = rootProps.get('PresetType') || 'Normal';
	const lookMatch = text.match(/<(?:crs|lr):Look\b[^>]*>([\s\S]*?)<\/(?:crs|lr):Look>/i);
	const lookXml = lookMatch ? lookMatch.at(1) : '';
	const lookProps = lookXml ? collectSettingsMap(lookXml) : new Map();
	const lookAmount = lookXml ? readNum(lookProps, new Array('Amount'), 1) : 1;
	const lookStubbed = lookProps.get('Stubbed') === 'true';

	const rgbTableHash = lookProps.get('RGBTable') || rootProps.get('RGBTable') || '';
	let embeddedTable = null;
	if (rgbTableHash) {
		const rawTableStr = lookProps.get(`Table_${rgbTableHash}`) || rootProps.get(`Table_${rgbTableHash}`);
		if (rawTableStr) {
			const b85 = decodeAdobeBase85(rawTableStr);
			if (b85) {
				const inflated = await inflateBytes(b85.compressed);
				if (inflated) {
					embeddedTable = parseAdobeRgbTableBytes(inflated);
					log(`[XMP] RGBTable=${rgbTableHash} inflated=${inflated.byteLength}B -> ${embeddedTable ? `${embeddedTable.size}³ (${embeddedTable.encoding})` : 'unknown'}`);
				}
			}
		}
	}

	const mainXml = text
		.replace(/<(?:crs|lr):Look\b[\s\S]*?<\/(?:crs|lr):Look>/gi, '')
		.replace(/<(?:crs|lr):MaskGroupBasedCorrections\b[\s\S]*?<\/(?:crs|lr):MaskGroupBasedCorrections>/gi, '');
	const props = collectSettingsMap(mainXml);

	const spatialKeys = new Array(
		'Texture', 'Clarity2012', 'Clarity', 'Dehaze',
		'Sharpness', 'LuminanceSmoothing', 'ColorNoiseReduction',
		'GrainAmount', 'PostCropVignetteAmount', 'VignetteAmount',
		'AutoLateralCA', 'LensProfileEnable', 'LensManualDistortionAmount',
		'DefringePurpleAmount', 'DefringeGreenAmount',
		'PerspectiveUpright', 'PerspectiveVertical', 'PerspectiveHorizontal',
		'PerspectiveRotate', 'PerspectiveAspect'
	);
	const activeSpatial = spatialKeys.filter(k => Math.abs(readNum(props, new Array(k), 0)) > 1e-4);
	if (Math.abs(readNum(props, new Array('PerspectiveScale'), 100) - 100) > 1e-4) activeSpatial.push('PerspectiveScale');
	if (/LensBlur\b[^>]*Active="true"/i.test(text)) activeSpatial.push('LensBlur');
	if (/CorrectionActive="true"/i.test(text)) activeSpatial.push('Mask');
	if (/<(?:crs|lr):FilterList\b/i.test(text) && /CompressedSettings=/i.test(text)) activeSpatial.push('FilterList');

	log(`[XMP] type=${presetType} embeddedLut=${embeddedTable ? embeddedTable.size + '³' : 'none'} stubbedLook=${lookStubbed} spatial=[${activeSpatial.join(',')}]`);

	if (!embeddedTable) {
		throw { key: 'errSpatialXmp' };
	}

	const warnings = new Array();
	if (activeSpatial.length > 0) warnings.push('warnSpatialXmp');

	let outFloat = embeddedTable.floatRGB;

	if (Math.abs(lookAmount - 1) > 1e-4) {
		const size = embeddedTable.size;
		const max = size - 1;
		const src = outFloat;
		const blended = new Float32Array(src.length);
		let ptr = 0;
		for (let bi = 0; bi < size; bi++) {
			const bIn = bi / max;
			for (let gi = 0; gi < size; gi++) {
				const gIn = gi / max;
				for (let ri = 0; ri < size; ri++) {
					const rIn = ri / max;
					blended[ptr] = rIn * (1 - lookAmount) + src[ptr] * lookAmount;
					blended[ptr + 1] = gIn * (1 - lookAmount) + src[ptr + 1] * lookAmount;
					blended[ptr + 2] = bIn * (1 - lookAmount) + src[ptr + 2] * lookAmount;
					ptr += 3;
				}
			}
		}
		outFloat = blended;
	}

	return {
		autoLutSize: embeddedTable.size,
		bitDepthInfo: '.xmp LUT',
		floatRGB: outFloat,
		initialWarnings: warnings
	};
}
