const CRC_TABLE = new Uint32Array(256);
for (let n = 0; 256 > n; n++) {
	let c = n;
	for (let k = 0; 8 > k; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
	CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
	let crc = 0xffffffff;
	for (let i = 0; buf.length > i; i++) crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
	return (crc ^ 0xffffffff) >>> 0;
}

async function deflateRaw(data) {
	const cs = new CompressionStream('deflate-raw');
	const writer = cs.writable.getWriter();
	writer.write(data);
	writer.close();

	const chunks = [];
	const reader = cs.readable.getReader();
	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		chunks.push(value);
	}

	const total = chunks.reduce((s, a) => s + a.length, 0);
	const out = new Uint8Array(total);
	let off = 0;
	for (const c of chunks) { out.set(c, off); off += c.length; }
	return out;
}

export async function createZipBlob(files) {
	const enc = new TextEncoder(), locals = [], centrals = [];
	const canDeflate = typeof CompressionStream !== 'undefined';
	let offset = 0;

	for (const f of files) {
		const nameBytes = enc.encode(f.name);
		const rawData = f.content instanceof Uint8Array ? f.content : enc.encode(f.content);
		const crc = crc32(rawData);

		let method = 0;
		let payload = rawData;

		if (canDeflate && rawData.length > 64) {
			try {
				const compressed = await deflateRaw(rawData);
				if (rawData.length > compressed.length) {
					method = 8;
					payload = compressed;
				}
			} catch (e) {
				method = 0;
				payload = rawData;
			}
		}

		const lh = new Uint8Array(30 + nameBytes.length), lv = new DataView(lh.buffer);
		lv.setUint32(0, 0x04034b50, true);
		lv.setUint16(4, 20, true);
		lv.setUint16(8, method, true);
		lv.setUint32(14, crc, true);
		lv.setUint32(18, payload.length, true);
		lv.setUint32(22, rawData.length, true);
		lv.setUint16(26, nameBytes.length, true);
		lh.set(nameBytes, 30);
		locals.push(lh, payload);

		const ch = new Uint8Array(46 + nameBytes.length), cv = new DataView(ch.buffer);
		cv.setUint32(0, 0x02014b50, true);
		cv.setUint16(4, 20, true);
		cv.setUint16(6, 20, true);
		cv.setUint16(10, method, true);
		cv.setUint32(16, crc, true);
		cv.setUint32(20, payload.length, true);
		cv.setUint32(24, rawData.length, true);
		cv.setUint16(28, nameBytes.length, true);
		cv.setUint32(42, offset, true);
		ch.set(nameBytes, 46);
		centrals.push(ch);
		offset += lh.length + payload.length;
	}

	const cSize = centrals.reduce((s, a) => s + a.length, 0);
	const eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
	ev.setUint32(0, 0x06054b50, true);
	ev.setUint16(8, files.length, true);
	ev.setUint16(10, files.length, true);
	ev.setUint32(12, cSize, true);
	ev.setUint32(16, offset, true);

	return new Blob(locals.concat(centrals, [eocd]), { type: 'application/zip' });
}
