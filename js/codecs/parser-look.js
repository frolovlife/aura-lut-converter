export function parseLook(text) {
	if (!text || !text.includes('<LUT')) {
		throw { key: 'errBadLut' };
	}

	const lutBlockMatch = text.match(/<LUT\b[^>]*>([\s\S]*?)<\/LUT>/i);
	if (!lutBlockMatch) {
		throw { key: 'errBadLut' };
	}
	const lutBlock = lutBlockMatch[1];

	const sizeMatch = lutBlock.match(/<size\b[^>]*>\s*"?\s*(\d+)\s*"?\s*<\/size>/i);
	if (!sizeMatch) {
		throw { key: 'errNoSize' };
	}
	const size = parseInt(sizeMatch[1], 10);
	if (2 > size || size > 128) {
		throw { key: 'errBadCubeSize', vars: { size: size } };
	}

	const dataMatch = lutBlock.match(/<data\b[^>]*>([\s\S]*?)<\/data>/i);
	if (!dataMatch) {
		throw { key: 'errBadLut' };
	}

	const hex = dataMatch[1].replace(/[^0-9a-fA-F]/g, '');
	const expectedFloats = size * size * size * 3;
	const expectedHexLen = expectedFloats * 8;

	if (expectedHexLen > hex.length) {
		throw {
			key: 'errRowCount',
			vars: { got: Math.floor(hex.length / 24), exp: size * size * size }
		};
	}

	const byteLen = expectedFloats * 4;
	const bytes = new Uint8Array(byteLen);
	for (let i = 0; byteLen > i; i++) {
		bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
	}

	const view = new DataView(bytes.buffer);
	const floatRGB = new Float32Array(expectedFloats);
	for (let i = 0; expectedFloats > i; i++) {
		const v = view.getFloat32(i * 4, true);
		floatRGB[i] = Number.isFinite(v) ? v : 0;
	}

	const shaderNames = Array.from(text.matchAll(/<shader\b[^>]*>[\s\S]*?<name\b[^>]*>\s*"?([^"<]+)"?\s*<\/name>/gi))
		.map(m => m[1].trim())
		.filter(Boolean);

	if (typeof window !== 'undefined' && window.__AURA_DEBUG__) {
		const shadersInfo = shaderNames.length ? ` shaders=[${shaderNames.join(',')}]` : '';
		const msg = `[LOOK] size=${size}³ nodes=${size * size * size}${shadersInfo}`;
		console.log(msg);
		window.__AURA_LOG__?.(msg);
	}

	return {
		autoLutSize: size,
		bitDepthInfo: '.look float32',
		floatRGB: floatRGB
	};
}
