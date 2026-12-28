import { buildObsIdentity16BitRaw, buildObsGraded16BitRaw } from '@codecs/obs.js';

const crcTable = new Uint32Array(256);
for (let n = 0; 256 > n; n++) {
	let c = n;
	for (let k = 0; 8 > k; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
	crcTable[n] = c;
}

const crc32 = (buf) => {
	let c = 0xffffffff;
	for (let i = 0; buf.length > i; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
	return (c ^ 0xffffffff) >>> 0;
};

const makeChunk = (type, data) => {
	const out = new Uint8Array(12 + data.length), dv = new DataView(out.buffer);
	dv.setUint32(0, data.length, false);
	for (let i = 0; 4 > i; i++) out[4 + i] = type.charCodeAt(i);
	out.set(data, 8);
	dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)), false);
	return out;
};

const concat = (arrays) => {
	const total = arrays.reduce((s, a) => s + a.length, 0), res = new Uint8Array(total);
	let off = 0;
	for (const a of arrays) { res.set(a, off); off += a.length; }
	return res;
};

async function streamTransform(data, ctor) {
	const ds = new ctor('deflate'), w = ds.writable.getWriter();
	w.write(data); w.close();
	const reader = ds.readable.getReader(), chunks = [];
	while (true) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); }
	return concat(chunks);
}

const deflateRaw = (d) => streamTransform(d, CompressionStream);
const inflateRaw = (d) => streamTransform(d, DecompressionStream);

async function packRawToPngBlob(raw, dim) {
	const idat = await deflateRaw(raw);
	const ihdr = new Uint8Array(13), iv = new DataView(ihdr.buffer);
	iv.setUint32(0, dim, false); iv.setUint32(4, dim, false);
	ihdr[8] = 16; ihdr[9] = 2;
	const png = concat([
		Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10),
		makeChunk('IHDR', ihdr), makeChunk('IDAT', idat), makeChunk('IEND', new Uint8Array(0))
	]);
	return new Blob([png], { type: 'image/png' });
}

export async function encodePng16Bit(lutSize, mode) {
	if (mode === 'obs') {
		const obs = buildObsIdentity16BitRaw(lutSize);
		const blob = await packRawToPngBlob(obs.raw, obs.dim);
		return { blob: blob, filename: obs.filename };
	}

	const dim = Math.round(Math.sqrt(lutSize * lutSize * lutSize));
	const rowBytes = 1 + dim * 6, raw = new Uint8Array(dim * rowBytes);
	const max = Math.max(1, lutSize - 1);
	const hi = new Uint8Array(lutSize);
	const lo = new Uint8Array(lutSize);
	for (let i = 0; lutSize > i; i++) {
		const v16 = Math.round((i / max) * 65535);
		hi[i] = (v16 >>> 8) & 0xff;
		lo[i] = v16 & 0xff;
	}

	let r = 0, g = 0, b = 0;
	for (let y = 0; dim > y; y++) {
		const rowOff = y * rowBytes;
		raw[rowOff] = 0;
		let p = rowOff + 1;
		for (let x = 0; dim > x; x++) {
			raw[p]     = hi[r];
			raw[p + 1] = lo[r];
			raw[p + 2] = hi[g];
			raw[p + 3] = lo[g];
			raw[p + 4] = hi[b];
			raw[p + 5] = lo[b];
			p += 6;
			if (++r === lutSize) {
				r = 0;
				if (++g === lutSize) {
					g = 0;
					b++;
				}
			}
		}
	}
	const blob = await packRawToPngBlob(raw, dim);
	return { blob: blob, filename: `Hald_CLUT_${dim}x${dim}_16bit.png` };
}

export async function encodeObsGradedPng(floatRGB, srcSize) {
	const obs = buildObsGraded16BitRaw(floatRGB, srcSize);
	return await packRawToPngBlob(obs.raw, obs.dim);
}

export async function encodePng8BitRgb(rgbaData, width, height, isDisplayP3 = false) {
	const rowBytes = 1 + width * 3;
	const raw = new Uint8Array(height * rowBytes);
	for (let y = 0; height > y; y++) {
		const rowOff = y * rowBytes;
		raw[rowOff] = 0;
		let src = y * width * 4;
		let dst = rowOff + 1;
		for (let x = 0; width > x; x++) {
			raw[dst] = rgbaData[src];
			raw[dst + 1] = rgbaData[src + 1];
			raw[dst + 2] = rgbaData[src + 2];
			src += 4;
			dst += 3;
		}
	}
	const idat = await deflateRaw(raw);
	const ihdr = new Uint8Array(13), iv = new DataView(ihdr.buffer);
	iv.setUint32(0, width, false);
	iv.setUint32(4, height, false);
	ihdr[8] = 8;
	ihdr[9] = 2;
	const chunks = [
		Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10),
		makeChunk('IHDR', ihdr)
	];
	if (isDisplayP3) {
		chunks.push(makeChunk('cICP', Uint8Array.of(12, 13, 0, 1)));
	}
	chunks.push(makeChunk('IDAT', idat), makeChunk('IEND', new Uint8Array(0)));
	return new Blob([concat(chunks)], { type: 'image/png' });
}

export async function decodePng(buffer) {
	const u8 = new Uint8Array(buffer), dv = new DataView(buffer);
	const sig = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10);
	for (let i = 0; 8 > i; i++) if (u8[i] !== sig[i]) throw { key: 'errPngSignature', message: 'Invalid PNG signature' };
	let off = 8, width = 0, height = 0, bitDepth = 0, colorType = 0, idatChunks = [];
	while (u8.length > off) {
		const len = dv.getUint32(off, false);
		const type = String.fromCharCode(u8[off + 4], u8[off + 5], u8[off + 6], u8[off + 7]);
		const data = u8.subarray(off + 8, off + 8 + len);
		if (type === 'IHDR') {
			const iv = new DataView(data.buffer, data.byteOffset, data.byteLength);
			width = iv.getUint32(0, false); height = iv.getUint32(4, false);
			bitDepth = data[8]; colorType = data[9];
			if (data[12] !== 0) throw { key: 'errPngInterlaced', message: 'Interlaced PNG is not supported' };
		} else if (type === 'IDAT') idatChunks.push(data);
		else if (type === 'IEND') break;
		off += 12 + len;
	}
	if (!width || !height || !idatChunks.length) {
		throw { key: 'errPngSignature', message: 'Invalid or incomplete PNG structure' };
	}
	if (bitDepth !== 8 && bitDepth !== 16) {
		throw { key: 'errPngBitDepth', vars: { bits: bitDepth }, message: `Unsupported PNG bit depth: ${bitDepth}-bit` };
	}
	if (colorType !== 2 && colorType !== 6) throw { key: 'errPngColorType', message: 'PNG must be RGB or RGBA' };
	const channels = colorType === 6 ? 4 : 3, bytesPerSample = bitDepth / 8;
	const bpp = channels * bytesPerSample, stride = width * bpp;
	const raw = await inflateRaw(concat(idatChunks));
	if (height * (stride + 1) > raw.length) {
		throw { key: 'errPngSignature', message: 'Truncated PNG pixel data' };
	}
	const recon = new Uint8Array(height * stride);
	const paeth = (a, b, c) => {
		const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
		return (pb >= pa && pc >= pa) ? a : (pc >= pb) ? b : c;
	};
	for (let y = 0; height > y; y++) {
		const fType = raw[y * (stride + 1)], src = y * (stride + 1) + 1, dst = y * stride, prev = (y - 1) * stride;
		for (let i = 0; stride > i; i++) {
			const x = raw[src + i], a = i >= bpp ? recon[dst + i - bpp] : 0;
			const b = y > 0 ? recon[prev + i] : 0, c = (y > 0 && i >= bpp) ? recon[prev + i - bpp] : 0;
			let val = x;
			if (fType === 1) val = (x + a) & 0xff;
			else if (fType === 2) val = (x + b) & 0xff;
			else if (fType === 3) val = (x + ((a + b) >>> 1)) & 0xff;
			else if (fType === 4) val = (x + paeth(a, b, c)) & 0xff;
			recon[dst + i] = val;
		}
	}
	const pxCount = width * height, floatRGB = new Float32Array(pxCount * 3);
	const rdv = new DataView(recon.buffer), inv = bitDepth === 16 ? (1 / 65535) : (1 / 255);
	for (let p = 0; pxCount > p; p++) {
		const o = p * bpp, j = p * 3;
		if (bitDepth === 16) {
			floatRGB[j] = rdv.getUint16(o, false) * inv;
			floatRGB[j + 1] = rdv.getUint16(o + 2, false) * inv;
			floatRGB[j + 2] = rdv.getUint16(o + 4, false) * inv;
		} else {
			floatRGB[j] = recon[o] * inv;
			floatRGB[j + 1] = recon[o + 1] * inv;
			floatRGB[j + 2] = recon[o + 2] * inv;
		}
	}
	return { width: width, height: height, bitDepthInfo: `${bitDepth}-bit PNG`, floatRGB: floatRGB };
}
