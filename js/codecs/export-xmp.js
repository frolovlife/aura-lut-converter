import { sampleTetrahedral } from '../core/math.js';
import { APP_VERSION } from '../core/version.js';

const Z85_CHARS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.-:+=^!/*?`'|()[]{}@%$#";

function md5HexUpper(bytes) {
	const K = new Uint32Array([
		0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee, 0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501,
		0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be, 0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821,
		0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa, 0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
		0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed, 0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a,
		0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c, 0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70,
		0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05, 0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
		0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039, 0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1,
		0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1, 0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391
	]);
	const S = new Uint8Array([
		7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
		5,  9, 14, 20, 5,  9, 14, 20, 5,  9, 14, 20, 5,  9, 14, 20,
		4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
		6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
	]);

	const bitLen = bytes.length * 8;
	const padLen = (((bytes.length + 8) >>> 6) + 1) * 64;
	const buf = new Uint8Array(padLen);
	buf.set(bytes);
	buf[bytes.length] = 0x80;
	const dv = new DataView(buf.buffer);
	dv.setUint32(padLen - 8, bitLen >>> 0, true);
	dv.setUint32(padLen - 4, Math.floor(bitLen / 0x100000000) >>> 0, true);

	let a0 = 0x67452301;
	let b0 = 0xefcdab89;
	let c0 = 0x98badcfe;
	let d0 = 0x10325476;
	const M = new Uint32Array(16);

	for (let offset = 0; padLen > offset; offset += 64) {
		for (let j = 0; 16 > j; j++) {
			M[j] = dv.getUint32(offset + j * 4, true);
		}
		let A = a0, B = b0, C = c0, D = d0;
		for (let i = 0; 64 > i; i++) {
			let F = 0, g = 0;
			if (16 > i) {
				F = (B & C) | (~B & D);
				g = i;
			} else if (32 > i) {
				F = (D & B) | (~D & C);
				g = (5 * i + 1) % 16;
			} else if (48 > i) {
				F = B ^ C ^ D;
				g = (3 * i + 5) % 16;
			} else {
				F = C ^ (B | ~D);
				g = (7 * i) % 16;
			}
			const temp = D;
			D = C;
			C = B;
			const sum = (A + F + K[i] + M[g]) >>> 0;
			const shift = S[i];
			B = (B + ((sum << shift) | (sum >>> (32 - shift)))) >>> 0;
			A = temp;
		}
		a0 = (a0 + A) >>> 0;
		b0 = (b0 + B) >>> 0;
		c0 = (c0 + C) >>> 0;
		d0 = (d0 + D) >>> 0;
	}

	const toHexLE = v => {
		let s = '';
		for (let b = 0; 4 > b; b++) {
			s += ((v >>> (b * 8)) & 0xff).toString(16).padStart(2, '0');
		}
		return s;
	};
	return (toHexLE(a0) + toHexLE(b0) + toHexLE(c0) + toHexLE(d0)).toUpperCase();
}

function encodeAdobeBase85(compressedBytes, rawByteLength) {
	const writeU32 = (val, outArr) => {
		let v = val >>> 0;
		for (let j = 0; 5 > j; j++) {
			outArr.push(Z85_CHARS[v % 85]);
			v = Math.floor(v / 85);
		}
	};

	const out = [];
	writeU32(rawByteLength, out);

	const fullGroups = Math.floor(compressedBytes.length / 4);
	const rem = compressedBytes.length % 4;

	for (let i = 0; fullGroups > i; i++) {
		const sp = i * 4;
		const val = (
			compressedBytes[sp] |
			(compressedBytes[sp + 1] << 8) |
			(compressedBytes[sp + 2] << 16) |
			((compressedBytes[sp + 3] << 24) >>> 0)
		) >>> 0;
		writeU32(val, out);
	}

	if (rem > 0) {
		const sp = fullGroups * 4;
		let val = 0;
		for (let b = 0; rem > b; b++) {
			val = (val | ((compressedBytes[sp + b] << (b * 8)) >>> 0)) >>> 0;
		}
		for (let j = 0; rem + 1 > j; j++) {
			out.push(Z85_CHARS[val % 85]);
			val = Math.floor(val / 85);
		}
	}

	return out.join('');
}

async function deflateZlib(bytes) {
	if (typeof CompressionStream === 'undefined') {
		throw new Error('CompressionStream is not supported in this browser');
	}
	const cs = new CompressionStream('deflate');
	const writer = cs.writable.getWriter();
	writer.write(bytes);
	writer.close();
	const buf = await new Response(cs.readable).arrayBuffer();
	return new Uint8Array(buf);
}

function escapeXml(str) {
	return String(str || '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export async function buildXmpProfile(floatRGB, srcSize, title, sourceMeta) {
	const dstSize = 32;
	const nodes = dstSize * dstSize * dstSize;
	const headerBytes = 16;
	const footerBytes = 28;
	const rawBytes = new Uint8Array(headerBytes + nodes * 3 * 2 + footerBytes);
	const view = new DataView(rawBytes.buffer);

	// Adobe RGBTable v1 header: version=1, dims=1, channels=3, size=32
	view.setUint32(0, 1, true);
	view.setUint32(4, 1, true);
	view.setUint32(8, 3, true);
	view.setUint32(12, dstSize, true);

	const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
	let hasExtendedSource = false;
	for (let i = 0; floatRGB.length > i; i++) {
		if (0 > floatRGB[i] || floatRGB[i] > 1) {
			hasExtendedSource = true;
			break;
		}
	}
	const scale = 65536;
	const max = dstSize - 1;
	const inv = 1 / max;
	let ptr = headerBytes;

	const quantizeDelta = (inVal, outVal) => {
		const target = clamp01(outVal);
		let rawD = Math.round((target - inVal) * scale);
		if (rawD > 32767) rawD -= 65536;
		else if (-32768 > rawD) rawD += 65536;
		return Math.max(-32768, Math.min(32767, rawD));
	};

	for (let r = 0; dstSize > r; r++) {
		const rIn = r * inv;
		for (let g = 0; dstSize > g; g++) {
			const gIn = g * inv;
			for (let b = 0; dstSize > b; b++) {
				const bIn = b * inv;
				const rgb = sampleTetrahedral(floatRGB, srcSize, rIn, gIn, bIn);
				view.setInt16(ptr, quantizeDelta(rIn, rgb[0]), true);
				view.setInt16(ptr + 2, quantizeDelta(gIn, rgb[1]), true);
				view.setInt16(ptr + 4, quantizeDelta(bIn, rgb[2]), true);
				ptr += 6;
			}
		}
	}

	// Adobe RGBTable v1 footer (28 bytes): exact layout from Adobe Camera Raw / Lightroom
	view.setUint32(ptr, 0, true);
	view.setUint32(ptr + 4, 1, true);
	view.setUint32(ptr + 8, 0, true);
	view.setUint32(ptr + 12, 0, true);
	view.setUint32(ptr + 16, 0, true);
	view.setUint32(ptr + 20, 0, true);
	view.setFloat32(ptr + 24, 2.0, true);

	const tableHash = md5HexUpper(rawBytes);
	const compressed = await deflateZlib(rawBytes);
	const encodedTable = encodeAdobeBase85(compressed, rawBytes.byteLength);

	const now = new Date();
	const pad2 = n => String(n).padStart(2, '0');
	const xmpDate = `${now.getUTCFullYear()}/${pad2(now.getUTCMonth() + 1)}/${pad2(now.getUTCDate())}-${pad2(now.getUTCHours())}:${pad2(now.getUTCMinutes())}:${pad2(now.getUTCSeconds())}`;

	const cleanTitle = (title || 'Aura Profile').trim();
	const uuidHex = md5HexUpper(new TextEncoder().encode(`AuraLUT:${APP_VERSION}:${tableHash}:${cleanTitle}:${now.getTime()}`));
	const safeTitle = escapeXml(cleanTitle);
	const srcLabel = escapeXml(
		sourceMeta && typeof sourceMeta === 'object' && sourceMeta.name
			? `${sourceMeta.name} (${sourceMeta.autoLutSize}x${sourceMeta.autoLutSize}x${sourceMeta.autoLutSize})`
			: cleanTitle
	);

	const rdfNs = 'http:/' + '/www' + '.w3' + '.org/1999/02/22-rdf-syntax-ns#';
	const crsNs = 'http:/' + '/ns' + '.adobe' + '.com/camera-raw-settings/1.0/';
	const appUrl = 'https:/' + '/frolovlife.github.io/aura-lut-converter/';

	return [
		`<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="Adobe XMP Core 7.0-c000 1.000000, ${xmpDate}        ">`,
		` <rdf:RDF xmlns:rdf="${rdfNs}">`,
		`  <rdf:Description rdf:about=""`,
		`    xmlns:crs="${crsNs}"`,
		`   crs:PresetType="Look"`,
		`   crs:UUID="${uuidHex}"`,
		`   crs:SupportsAmount="True"`,
		`   crs:SupportsColor="True"`,
		`   crs:SupportsMonochrome="True"`,
		`   crs:SupportsHighDynamicRange="True"`,
		`   crs:SupportsNormalDynamicRange="True"`,
		`   crs:SupportsSceneReferred="True"`,
		`   crs:SupportsOutputReferred="True"`,
		`   crs:RequiresRGBTables="False"`,
		`   crs:Copyright="Created with Aura LUT Converter v${APP_VERSION}"`,
		`   crs:ContactInfo="${appUrl}"`,
		`   crs:Version="18.3.2"`,
		`   crs:ProcessVersion="15.4"`,
		`   crs:ConvertToGrayscale="False"`,
		`   crs:RGBTable="${tableHash}"`,
		`   crs:Table_${tableHash}="${encodedTable}"`,
		`   crs:HasSettings="True">`,
		`   <crs:Name>`,
		`    <rdf:Alt>`,
		`     <rdf:li xml:lang="x-default">${safeTitle}</rdf:li>`,
		`    </rdf:Alt>`,
		`   </crs:Name>`,
		`   <crs:Group>`,
		`    <rdf:Alt>`,
		`     <rdf:li xml:lang="x-default">Aura LUT Converter</rdf:li>`,
		`    </rdf:Alt>`,
		`   </crs:Group>`,
		`   <crs:Description>`,
		`    <rdf:Alt>`,
		`     <rdf:li xml:lang="x-default">Source: ${srcLabel} | 32x32x32 3D LUT${hasExtendedSource ? ' | Clamped from Extended Range' : ''}</rdf:li>`,
		`    </rdf:Alt>`,
		`   </crs:Description>`,
		`  </rdf:Description>`,
		` </rdf:RDF>`,
		`</x:xmpmeta>`,
		``
	].join('\n');
}
