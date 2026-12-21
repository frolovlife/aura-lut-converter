import { sampleTetrahedral } from '@core/math.js';
import { createZipBlob } from '@core/zip.js';
import { APP_SIGNATURE } from '@core/app-constants.js';

function writeTag4(view, offset, str) {
	for (let i = 0; 4 > i; i++) {
		view.setUint8(offset + i, str.charCodeAt(i) || 0x20);
	}
}

function writeS15Fixed16(view, offset, val) {
	view.setInt32(offset, Math.round(val * 65536), false);
}

function clamp01(v) {
	return v > 1 ? 1 : 0 > v ? 0 : v;
}

// Gamma sRGB -> Linear sRGB -> XYZ (D65) -> Bradford XYZ (D50)
function srgbToXyzD50(r, g, b) {
	const decode = c => {
		const cl = clamp01(c);
		return cl <= 0.04045 ? cl / 12.92 : Math.pow((cl + 0.055) / 1.055, 2.4);
	};
	const lr = decode(r);
	const lg = decode(g);
	const lb = decode(b);

	// Linear sRGB -> XYZ (D65)
	const x65 = 0.4124564 * lr + 0.3575761 * lg + 0.1804375 * lb;
	const y65 = 0.2126729 * lr + 0.7151522 * lg + 0.0721750 * lb;
	const z65 = 0.0193339 * lr + 0.1191920 * lg + 0.9503041 * lb;

	// Bradford D65 -> D50
	const X =  1.0478112 * x65 + 0.0228866 * y65 - 0.0501270 * z65;
	const Y =  0.0295424 * x65 + 0.9904844 * y65 - 0.0170491 * z65;
	const Z = -0.0092345 * x65 + 0.0150436 * y65 + 0.7521316 * z65;

	return new Array(X, Y, Z);
}

function buildDescTag(title) {
	const ascii = String(title || 'Aura LUT').replace(/[^\x20-\x7E]/g, '_') || 'Aura LUT';
	const asciiLen = ascii.length + 1;
	const rawSize = 12 + asciiLen + 8 + 67;
	const paddedSize = (rawSize + 3) & ~3;

	const buf = new Uint8Array(paddedSize);
	const view = new DataView(buf.buffer);
	writeTag4(view, 0, 'desc');
	view.setUint32(8, asciiLen, false);
	for (let i = 0; ascii.length > i; i++) {
		buf[12 + i] = ascii.charCodeAt(i);
	}
	return buf;
}

function buildTextTag(text) {
	const ascii = String(text || APP_SIGNATURE).replace(/[^\x20-\x7E]/g, ' ');
	const rawSize = 8 + ascii.length + 1;
	const paddedSize = (rawSize + 3) & ~3;

	const buf = new Uint8Array(paddedSize);
	const view = new DataView(buf.buffer);
	writeTag4(view, 0, 'text');
	for (let i = 0; ascii.length > i; i++) {
		buf[8 + i] = ascii.charCodeAt(i);
	}
	return buf;
}

function buildXyzTag(X, Y, Z) {
	const buf = new Uint8Array(20);
	const view = new DataView(buf.buffer);
	writeTag4(view, 0, 'XYZ ');
	writeS15Fixed16(view, 8, X);
	writeS15Fixed16(view, 12, Y);
	writeS15Fixed16(view, 16, Z);
	return buf;
}

function buildMft2Tag(floatRGB, srcSize, dstSize) {
	const inEntries = 2;
	const outEntries = 2;
	const totalNodes = dstSize * dstSize * dstSize;
	const clutShorts = totalNodes * 3;
	const rawSize = 52 + (inEntries * 3 + clutShorts + outEntries * 3) * 2;
	const paddedSize = (rawSize + 3) & ~3;

	const buf = new Uint8Array(paddedSize);
	const view = new DataView(buf.buffer);

	writeTag4(view, 0, 'mft2');
	view.setUint8(8, 3); // Input channels
	view.setUint8(9, 3); // Output channels
	view.setUint8(10, dstSize); // Grid points

	// Identity 3x3 matrix (s15Fixed16)
	writeS15Fixed16(view, 12, 1);
	writeS15Fixed16(view, 28, 1);
	writeS15Fixed16(view, 44, 1);

	view.setUint16(48, inEntries, false);
	view.setUint16(50, outEntries, false);

	let ptr = 52;
	// Input 1D identity tables (0 -> 65535)
	for (let ch = 0; 3 > ch; ch++) {
		view.setUint16(ptr, 0, false);
		view.setUint16(ptr + 2, 65535, false);
		ptr += 4;
	}

	// 3D CLUT in ICC order: R slowest, G middle, B fastest
	const max = dstSize - 1;
	const xyzScale = 32768 / 65535;
	for (let r = 0; dstSize > r; r++) {
		const nr = r / max;
		for (let g = 0; dstSize > g; g++) {
			const ng = g / max;
			for (let b = 0; dstSize > b; b++) {
				const nb = b / max;
				const rgb = sampleTetrahedral(floatRGB, srcSize, nr, ng, nb);
				const xyz = srgbToXyzD50(rgb[0], rgb[1], rgb[2]);

				// В ICC XYZ PCS 1.0 кодируется как 0x8000 (32768)
				const uX = Math.min(65535, Math.max(0, Math.round(xyz[0] * 32768)));
				const uY = Math.min(65535, Math.max(0, Math.round(xyz[1] * 32768)));
				const uZ = Math.min(65535, Math.max(0, Math.round(xyz[2] * 32768)));

				view.setUint16(ptr, uX, false);
				view.setUint16(ptr + 2, uY, false);
				view.setUint16(ptr + 4, uZ, false);
				ptr += 6;
			}
		}
	}

	// Output 1D identity tables (0 -> 65535)
	for (let ch = 0; 3 > ch; ch++) {
		view.setUint16(ptr, 0, false);
		view.setUint16(ptr + 2, 65535, false);
		ptr += 4;
	}

	return buf;
}

export function buildIccProfile(floatRGB, srcSize, dstSize, title = 'Aura LUT') {
	const grid = Math.min(65, Math.max(2, dstSize || srcSize || 33));
	const descBytes = buildDescTag(title);
	const cprtBytes = buildTextTag(APP_SIGNATURE);
	const wtptBytes = buildXyzTag(0.96420288, 1.0, 0.82490540);
	const mft2Bytes = buildMft2Tag(floatRGB, srcSize, grid);

	const tagList = new Array(
		{ sig: 'desc', data: descBytes },
		{ sig: 'cprt', data: cprtBytes },
		{ sig: 'wtpt', data: wtptBytes },
		{ sig: 'A2B0', data: mft2Bytes }
	);

	const headerSize = 128;
	const tableSize = 4 + tagList.length * 12;
	let dataOffset = headerSize + tableSize;

	const records = [];
	for (const item of tagList) {
		records.push({
			sig: item.sig,
			offset: dataOffset,
			size: item.data.length,
			data: item.data
		});
		dataOffset += item.data.length;
	}

	const out = new Uint8Array(dataOffset);
	const view = new DataView(out.buffer);

	// 128-byte ICC v2.4 header (mntr RGB -> XYZ D50, compatible with Capture One)
	view.setUint32(0, dataOffset, false);
	writeTag4(view, 4, 'lcms');
	view.setUint8(8, 2);
	view.setUint8(9, 0x40);
	writeTag4(view, 12, 'mntr');
	writeTag4(view, 16, 'RGB ');
	writeTag4(view, 20, 'XYZ ');

	const now = new Date();
	view.setUint16(24, now.getUTCFullYear(), false);
	view.setUint16(26, now.getUTCMonth() + 1, false);
	view.setUint16(28, now.getUTCDate(), false);
	view.setUint16(30, now.getUTCHours(), false);
	view.setUint16(32, now.getUTCMinutes(), false);
	view.setUint16(34, now.getUTCSeconds(), false);

	writeTag4(view, 36, 'acsp');
	writeTag4(view, 40, 'APPL');
	writeTag4(view, 48, 'none');

	// D50 PCS illuminant
	writeS15Fixed16(view, 68, 0.96420288);
	writeS15Fixed16(view, 72, 1.0);
	writeS15Fixed16(view, 76, 0.82490540);
	writeTag4(view, 80, 'AURA');

	// Tag table
	view.setUint32(128, records.length, false);
	for (let i = 0; records.length > i; i++) {
		const rec = records[i];
		const base = 132 + i * 12;
		writeTag4(view, base, rec.sig);
		view.setUint32(base + 4, rec.offset, false);
		view.setUint32(base + 8, rec.size, false);
		out.set(rec.data, rec.offset);
	}

	return out;
}

function generateUuid() {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID().toUpperCase();
	}
	return 'XXXXXXXX-XXXX-4XXX-YXXX-XXXXXXXXXXXX'.replace(/[XY]/g, ch => {
		const r = (Math.random() * 16) | 0;
		const v = ch === 'X' ? r : (r & 0x3) | 0x8;
		return v.toString(16).toUpperCase();
	});
}

function escapeXmlAttr(str) {
	return String(str || '')
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

export function buildCostyleXml(styleName, iccFileName) {
	const uuid = generateUuid();
	return [
		'<?xml version="1.0"?>',
		'<SL Engine="1200">',
		`\t<E K="Name" V="${escapeXmlAttr(styleName)}" />`,
		`\t<E K="ICCProfile" V="${escapeXmlAttr(iccFileName)}" />`,
		`\t<E K="UUID" V="${uuid}" />`,
		'</SL>',
		''
	].join('\r\n');
}

export async function buildCostylePackBlob(items) {
	const entries = [];
	const usedNames = new Set();

	for (const item of items) {
		let stem = String(item.baseName || 'Aura_LUT').trim() || 'Aura_LUT';
		let candidate = stem;
		let n = 2;
		while (usedNames.has(candidate.toLowerCase())) {
			candidate = `${stem}_${n}`;
			n++;
		}
		usedNames.add(candidate.toLowerCase());

		const iccName = `${candidate}.icc`;
		const costyleName = `${candidate}.costyle`;
		const iccBytes = buildIccProfile(item.floatRGB, item.autoLutSize, item.dstSize, candidate);
		const xmlText = buildCostyleXml(candidate, iccName);

		entries.push({ name: iccName, content: iccBytes });
		entries.push({ name: costyleName, content: xmlText });
	}

	return await createZipBlob(entries);
}
