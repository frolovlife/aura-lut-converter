async function inflateDeflate(u8) {
	try {
		const ds = new DecompressionStream('deflate');
		const w = ds.writable.getWriter();
		w.write(u8); w.close();
		const reader = ds.readable.getReader(), chunks = [];
		while (true) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); }
		const total = chunks.reduce((s, a) => s + a.length, 0), res = new Uint8Array(total);
		let off = 0;
		for (const a of chunks) { res.set(a, off); off += a.length; }
		return res;
	} catch (_) {
		const ds = new DecompressionStream('deflate-raw');
		const w = ds.writable.getWriter();
		w.write(u8); w.close();
		const reader = ds.readable.getReader(), chunks = [];
		while (true) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); }
		const total = chunks.reduce((s, a) => s + a.length, 0), res = new Uint8Array(total);
		let off = 0;
		for (const a of chunks) { res.set(a, off); off += a.length; }
		return res;
	}
}

function decompressLzw(input) {
	const CLEAR = 256, EOI = 257;
	let bitPos = 0, codeSize = 9, nextCode = 258;
	const dict = new Array(4096);
	for (let i = 0; 256 > i; i++) dict[i] = Uint8Array.of(i);

	const readCode = () => {
		if (bitPos + codeSize > input.length * 8) return EOI;
		let code = 0;
		for (let i = 0; codeSize > i; i++) {
			const bIdx = (bitPos + i) >>> 3;
			const bit = (input[bIdx] >>> (7 - ((bitPos + i) & 7))) & 1;
			code = (code << 1) | bit;
		}
		bitPos += codeSize;
		return code;
	};

	const outChunks = [];
	let prev = null;

	while (true) {
		const code = readCode();
		if (code === EOI) break;
		if (code === CLEAR) {
			codeSize = 9;
			nextCode = 258;
			prev = null;
			continue;
		}

		let entry;
		if (dict[code] && nextCode > code) {
			entry = dict[code];
		} else if (code === nextCode && prev) {
			entry = new Uint8Array(prev.length + 1);
			entry.set(prev, 0);
			entry[prev.length] = prev[0];
		} else {
			break;
		}

		outChunks.push(entry);

		if (prev && 4096 > nextCode) {
			const combined = new Uint8Array(prev.length + 1);
			combined.set(prev, 0);
			combined[prev.length] = entry[0];
			dict[nextCode++] = combined;
			if (nextCode === 511) codeSize = 10;
			else if (nextCode === 1023) codeSize = 11;
			else if (nextCode === 2047) codeSize = 12;
		}
		prev = entry;
	}

	const total = outChunks.reduce((s, a) => s + a.length, 0);
	const res = new Uint8Array(total);
	let off = 0;
	for (const a of outChunks) { res.set(a, off); off += a.length; }
	return res;
}

function applyPredictor2(buf, width, rows, spp, bps, le) {
	if (bps === 16) {
		const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
		const rowSamples = width * spp;
		for (let r = 0; rows > r; r++) {
			const rowBase = r * rowSamples;
			for (let i = spp; rowSamples > i; i++) {
				const curOff = (rowBase + i) * 2;
				const prevOff = (rowBase + i - spp) * 2;
				if (curOff + 1 >= buf.byteLength) break;
				const sum = (dv.getUint16(curOff, le) + dv.getUint16(prevOff, le)) & 0xffff;
				dv.setUint16(curOff, sum, le);
			}
		}
	} else {
		const rowBytes = width * spp;
		for (let r = 0; rows > r; r++) {
			const rowBase = r * rowBytes;
			for (let i = spp; rowBytes > i; i++) {
				if (rowBase + i >= buf.length) break;
				buf[rowBase + i] = (buf[rowBase + i] + buf[rowBase + i - spp]) & 0xff;
			}
		}
	}
}

export async function decodeTiff(buffer) {
	const view = new DataView(buffer);
	const u8 = new Uint8Array(buffer);
	const mark = view.getUint16(0, false);
	const le = (mark === 0x4949);
	if (!le && mark !== 0x4d4d) throw { key: 'errTiffHeader', message: 'Invalid TIFF header' };

	const version = view.getUint16(2, le);
	if (version !== 42) throw { key: 'errTiffHeader', message: 'Invalid TIFF header' };

	const ifdOffset = view.getUint32(4, le);
	if (!ifdOffset || ifdOffset + 2 > buffer.byteLength) {
		throw { key: 'errTiffHeader', message: 'Invalid TIFF IFD offset' };
	}
	const numEntries = view.getUint16(ifdOffset, le);
	if (ifdOffset + 2 + numEntries * 12 > buffer.byteLength) {
		throw { key: 'errTiffHeader', message: 'Truncated TIFF IFD table' };
	}

	let width = 0, height = 0, bps = 8, compression = 1, photometric = 2, spp = 3, predictor = 1, rowsPerStrip = 0;
	let tileWidth = 0, tileLength = 0;
	const stripOffsets = [];
	const stripByteCounts = [];
	const tileOffsets = [];
	const tileByteCounts = [];

	for (let i = 0; numEntries > i; i++) {
		const entry = ifdOffset + 2 + i * 12;
		const tag = view.getUint16(entry, le);
		const type = view.getUint16(entry + 2, le);
		const count = view.getUint32(entry + 4, le);

		const readVal = (idx) => {
			const vOff = entry + 8;
			if (type === 1) {
				if (4 >= count) return view.getUint8(vOff + idx);
				return view.getUint8(view.getUint32(vOff, le) + idx);
			}
			if (type === 3) {
				if (2 >= count) return view.getUint16(vOff + idx * 2, le);
				return view.getUint16(view.getUint32(vOff, le) + idx * 2, le);
			}
			if (count === 1) return view.getUint32(vOff, le);
			return view.getUint32(view.getUint32(vOff, le) + idx * 4, le);
		};

		if (tag === 256) width = readVal(0);
		else if (tag === 257) height = readVal(0);
		else if (tag === 258) bps = readVal(0);
		else if (tag === 259) compression = readVal(0);
		else if (tag === 262) photometric = readVal(0);
		else if (tag === 273) {
			for (let k = 0; count > k; k++) stripOffsets.push(readVal(k));
		} else if (tag === 277) spp = readVal(0);
		else if (tag === 278) rowsPerStrip = readVal(0);
		else if (tag === 279) {
			for (let k = 0; count > k; k++) stripByteCounts.push(readVal(k));
		} else if (tag === 317) predictor = readVal(0);
		else if (tag === 322) tileWidth = readVal(0);
		else if (tag === 323) tileLength = readVal(0);
		else if (tag === 324) {
			for (let k = 0; count > k; k++) tileOffsets.push(readVal(k));
		} else if (tag === 325) {
			for (let k = 0; count > k; k++) tileByteCounts.push(readVal(k));
		}
	}

	if (!width || !height) throw { key: 'errTiffHeader', message: 'Invalid TIFF header' };

	if (bps !== 8 && bps !== 16) {
		throw {
			key: 'errTiffBitDepth',
			vars: { bits: bps },
			message: `Unsupported TIFF bit depth: ${bps}-bit`
		};
	}

	if (photometric !== 2 || (spp !== 3 && spp !== 4)) {
		throw {
			key: 'errTiffColorType',
			message: 'TIFF must be RGB or RGBA'
		};
	}

	if (compression !== 1 && compression !== 5 && compression !== 8 && compression !== 32946) {
		throw {
			key: 'errTiffCompressed',
			message: 'Unsupported TIFF compression'
		};
	}

	const hasTiles = tileOffsets.length > 0 && tileWidth > 0 && tileLength > 0;
	const offsets = hasTiles ? tileOffsets : stripOffsets;
	const counts = hasTiles ? tileByteCounts : stripByteCounts;
	if (!offsets.length || offsets.length !== counts.length) {
		throw { key: 'errTiffHeader', message: 'Missing or invalid TIFF data offsets' };
	}
	for (let k = 0; offsets.length > k; k++) {
		if (offsets[k] + counts[k] > u8.length) {
			throw { key: 'errTiffHeader', message: 'Truncated TIFF image data' };
		}
	}

	const unpackChunk = async (slice) => {
		if (compression === 1) return new Uint8Array(slice);
		if (compression === 5) return decompressLzw(slice);
		return await inflateDeflate(slice);
	};

	const totalPx = width * height;
	const floatRGB = new Float32Array(totalPx * 3);
	const bytesPerSample = bps === 16 ? 2 : 1;
	const bytesPerPx = spp * bytesPerSample;

	if (tileOffsets.length > 0 && tileWidth > 0 && tileLength > 0) {
		const tilesAcross = Math.ceil(width / tileWidth);
		for (let t = 0; tileOffsets.length > t; t++) {
			const slice = u8.subarray(tileOffsets[t], tileOffsets[t] + tileByteCounts[t]);
			const tileData = await unpackChunk(slice);
			if (predictor === 2) {
				applyPredictor2(tileData, tileWidth, tileLength, spp, bps, le);
			}
			const tView = new DataView(tileData.buffer, tileData.byteOffset, tileData.byteLength);
			const tx0 = (t % tilesAcross) * tileWidth;
			const ty0 = Math.floor(t / tilesAcross) * tileLength;

			for (let ty = 0; tileLength > ty; ty++) {
				const py = ty0 + ty;
				if (py >= height) break;
				for (let tx = 0; tileWidth > tx; tx++) {
					const px = tx0 + tx;
					if (px >= width) break;
					const srcBase = (ty * tileWidth + tx) * bytesPerPx;
					const dstIdx = (py * width + px) * 3;
					if (bps === 16) {
						floatRGB[dstIdx]     = tView.getUint16(srcBase, le) / 65535.0;
						floatRGB[dstIdx + 1] = tView.getUint16(srcBase + 2, le) / 65535.0;
						floatRGB[dstIdx + 2] = tView.getUint16(srcBase + 4, le) / 65535.0;
					} else {
						floatRGB[dstIdx]     = tileData[srcBase] / 255.0;
						floatRGB[dstIdx + 1] = tileData[srcBase + 1] / 255.0;
						floatRGB[dstIdx + 2] = tileData[srcBase + 2] / 255.0;
					}
				}
			}
		}
	} else {
		if (!rowsPerStrip || rowsPerStrip > height) rowsPerStrip = height;
		let pxIdx = 0;

		for (let s = 0; stripOffsets.length > s; s++) {
			const slice = u8.subarray(stripOffsets[s], stripOffsets[s] + stripByteCounts[s]);
			const stripData = await unpackChunk(slice);

			const rowsInStrip = Math.min(rowsPerStrip, Math.floor((totalPx - pxIdx) / width));
			if (predictor === 2 && rowsInStrip > 0) {
				applyPredictor2(stripData, width, rowsInStrip, spp, bps, le);
			}

			const sView = new DataView(stripData.buffer, stripData.byteOffset, stripData.byteLength);
			const pxInStrip = Math.floor(stripData.length / bytesPerPx);

			for (let p = 0; pxInStrip > p && totalPx > pxIdx; p++) {
				const base = p * bytesPerPx;
				if (bps === 16) {
					floatRGB[pxIdx * 3]     = sView.getUint16(base, le) / 65535.0;
					floatRGB[pxIdx * 3 + 1] = sView.getUint16(base + 2, le) / 65535.0;
					floatRGB[pxIdx * 3 + 2] = sView.getUint16(base + 4, le) / 65535.0;
				} else {
					floatRGB[pxIdx * 3]     = stripData[base] / 255.0;
					floatRGB[pxIdx * 3 + 1] = stripData[base + 1] / 255.0;
					floatRGB[pxIdx * 3 + 2] = stripData[base + 2] / 255.0;
				}
				pxIdx++;
			}
		}
	}

	return { width: width, height: height, bitDepthInfo: `${bps}-bit TIFF`, floatRGB: floatRGB };
}
