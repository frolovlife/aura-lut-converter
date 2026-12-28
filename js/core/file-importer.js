import { t } from '@core/i18n.js';
import { expand1dTo3d } from '@core/math.js';
import { openDialog } from '@ui/modal-dialog.js';
import {
	ALLOWED_HALD_SIZES,
	TEXT_LUT_EXTS,
	SUPPORTED_IMPORT_EXTS,
} from '@core/app-constants.js';
import { analyzeHald } from '@core/diag.js';
import { appendParserLog } from '@core/local-settings.js';
import { readZipEntries } from '@core/zip.js';
import { decodePng } from '@codecs/png.js';
import { decodeTiff } from '@codecs/tiff.js';
import { detectAndUnpackObs } from '@codecs/obs.js';
import { parseCube } from '@codecs/parser-cube.js';
import { parse3dl } from '@codecs/parser-3dl.js';
import { parseCsp } from '@codecs/parser-csp.js';
import { parseVlt } from '@codecs/parser-vlt.js';
import { parse1dLut } from '@codecs/parser-1d.js';
import { parseIcc } from '@codecs/parser-icc.js';
import { parseLook } from '@codecs/parser-look.js';
import { parseXmp } from '@codecs/parser-xmp.js';
import {
	upsertDecodedFile,
	finalizeBatchImport,
	resolveUniqueDisplayName
} from '@ui/import-queue.js';

function isBinaryBuffer(buf) {
	const view = new Uint8Array(buf, 0, Math.min(buf.byteLength, 8192));
	for (let i = 0; view.length > i; i++) {
		const b = view[i];
		if (b === 0 || (32 > b && b !== 9 && b !== 10 && b !== 13)) {
			return true;
		}
	}
	return false;
}

export async function decodeFile(file, { keepHeavyFloat = false } = {}) {
	const ext = file.name.split('.').pop().toLowerCase();
	const baseName = file.name.replace(/\.[^/.]+$/, '');

	if (TEXT_LUT_EXTS.includes(ext)) {
		const headBuf = await file.slice(0, 8192).arrayBuffer();
		const headBytes = new Uint8Array(headBuf);
		const isUtf16Le = headBytes.length >= 2 && headBytes[0] === 0xFF && headBytes[1] === 0xFE;
		const isUtf16Be = headBytes.length >= 2 && headBytes[0] === 0xFE && headBytes[1] === 0xFF;
		let text = '';
		if (isUtf16Le || isUtf16Be) {
			const fullBuf = await file.arrayBuffer();
			text = new TextDecoder(isUtf16Le ? 'utf-16le' : 'utf-16be').decode(fullBuf);
		} else {
			if (isBinaryBuffer(headBuf)) {
				throw { key: 'errUnsupported', message: 'Binary file with text LUT extension' };
			}
			text = await file.text();
		}
		const parsed = ext === 'cube'
			? parseCube(text)
			: ext === '3dl'
				? parse3dl(text)
				: ext === 'csp'
					? parseCsp(text)
					: ext === 'vlt'
						? parseVlt(text)
						: ext === 'look'
							? parseLook(text)
							: ext === 'xmp'
								? await parseXmp(text)
								: parse1dLut(text, ext);

		const is1d = Boolean(parsed.is1dLut);
		const warnings = Array.isArray(parsed.initialWarnings) ? parsed.initialWarnings.slice() : [];
		let diagRgb = parsed.floatRGB;
		let diagSize = parsed.autoLutSize;
		if (!diagRgb && is1d && parsed.curve1d && parsed.len1d > 1) {
			diagSize = 33;
			diagRgb = expand1dTo3d(parsed.curve1d, parsed.len1d, diagSize);
		}
		if (diagRgb) {
			for (const w of analyzeHald(diagRgb, diagSize)) {
				if (!warnings.includes(w)) warnings.push(w);
			}
		}
		const isHeavyText3d = !keepHeavyFloat && !is1d && parsed.autoLutSize > 65;
		const result = {
			rawFile: file,
			name: file.name,
			baseName: baseName,
			srcExt: ext,
			isLutFile: true,
			autoLutSize: parsed.autoLutSize,
			bitDepthInfo: parsed.bitDepthInfo,
			floatRGB: isHeavyText3d ? null : parsed.floatRGB,
			curve1d: parsed.curve1d || null,
			len1d: parsed.len1d || 0,
			warnings: warnings,
			is1dLut: is1d,
			isXmp: ext === 'xmp'
		};
		if (parsed.extraLut) {
			const exWarnings = analyzeHald(parsed.extraLut.floatRGB, parsed.extraLut.autoLutSize, false);
			result.extraLut = {
				srcExt: 'xmp',
				isLutFile: true,
				suffix: parsed.extraLut.suffix,
				autoLutSize: parsed.extraLut.autoLutSize,
				bitDepthInfo: parsed.extraLut.bitDepthInfo,
				floatRGB: parsed.extraLut.floatRGB,
				warnings: exWarnings,
				isXmp: true
			};
		}
		return result;
	}

	const buf = await file.arrayBuffer();

	if (ext === 'icc' || ext === 'icm') {
		const parsed = parseIcc(buf, ext, file.name);
		const diagWarnings = analyzeHald(parsed.floatRGB, parsed.autoLutSize);
		const warnings = parsed.initialWarnings && parsed.initialWarnings.length
			? [...parsed.initialWarnings, ...diagWarnings]
			: diagWarnings;
		const isHeavy = !keepHeavyFloat && parsed.autoLutSize > 65;
		return {
			rawFile: file,
			name: file.name,
			baseName: baseName,
			srcExt: ext,
			isLutFile: true,
			autoLutSize: parsed.autoLutSize,
			bitDepthInfo: parsed.bitDepthInfo,
			floatRGB: isHeavy ? null : parsed.floatRGB,
			warnings: warnings
		};
	}

	const res = ext === 'png'
		? await decodePng(buf)
		: (ext === 'tif' || ext === 'tiff')
			? await decodeTiff(buf)
			: null;
	if (!res) throw { key: 'errUnsupported' };
	if (res.width !== res.height) throw { key: 'errNotSquare', vars: { w: res.width, h: res.height } };
	const px = res.width * res.height;
	const sz = Math.round(Math.cbrt(px));
	if (sz * sz * sz !== px || !ALLOWED_HALD_SIZES.includes(sz)) {
		throw { key: 'errBadSize', vars: { w: res.width, h: res.height } };
	}

	const obsRes = detectAndUnpackObs(res.floatRGB, res.width, res.height);
	const finalRGB = obsRes ? obsRes.floatRGB : res.floatRGB;
	const warnings = analyzeHald(finalRGB, sz);
	const isHeavy = !keepHeavyFloat && sz > 65;
	return {
		rawFile: file,
		name: file.name,
		baseName: baseName,
		srcExt: ext,
		isLutFile: false,
		isObsClut: Boolean(obsRes),
		width: res.width,
		height: res.height,
		autoLutSize: sz,
		bitDepthInfo: res.bitDepthInfo,
		floatRGB: isHeavy ? null : finalRGB,
		warnings: warnings
	};
}

function parseCostyleMap(entries) {
	const dec = new TextDecoder();
	const nameMap = new Map();
	for (const ent of entries) {
		if (!ent.name.toLowerCase().endsWith('.costyle')) continue;
		const xml = dec.decode(ent.data);
		const iccMatch = xml.match(/K=["']ICCProfile["'][^>]*V=["']([^"']+)["']/i);
		const nameMatch = xml.match(/K=["']Name["'][^>]*V=["']([^"']+)["']/i);
		if (iccMatch && nameMatch) {
			const iccBase = iccMatch[1].split(/[/\\]/).pop().toLowerCase();
			nameMap.set(iccBase, nameMatch[1].trim());
		}
	}
	return nameMap;
}

async function expandCostylepack(packFile) {
	const buf = await packFile.arrayBuffer();
	const entries = await readZipEntries(buf);
	const nameMap = parseCostyleMap(entries);
	const iccFiles = [];

	for (const ent of entries) {
		const base = ent.name.split(/[/\\]/).pop();
		const ext = base.split('.').pop().toLowerCase();
		if (ext !== 'icc' && ext !== 'icm') continue;
		const styleName = nameMap.get(base.toLowerCase());
		const finalName = styleName ? `${styleName}.${ext}` : base;
		iccFiles.push(new File([ent.data], finalName, { lastModified: packFile.lastModified }));
	}
	return iccFiles;
}

const OS_JUNK_NAMES = new Set(['desktop.ini', 'thumbs.db', '.ds_store']);

async function expandZipArchive(zipFile) {
	const buf = await zipFile.arrayBuffer();
	const entries = await readZipEntries(buf);
	const extracted = [];

	for (const ent of entries) {
		if (ent.name.startsWith('__MACOSX/') || ent.name.includes('/__MACOSX/')) continue;
		const base = ent.name.split(/[/\\]/).pop();
		if (!base || base.startsWith('._') || OS_JUNK_NAMES.has(base.toLowerCase())) continue;

		const ext = base.includes('.') ? base.split('.').pop().toLowerCase() : '';
		if (!SUPPORTED_IMPORT_EXTS.has(ext)) continue;

		const innerFile = new File([ent.data], base, { lastModified: zipFile.lastModified });
		if (ext === 'costylepack') {
			try {
				const packInner = await expandCostylepack(innerFile);
				if (packInner.length > 0) extracted.push(...packInner);
			} catch {}
		} else {
			extracted.push(innerFile);
		}
	}
	return extracted;
}

export async function importFiles(files, { onStatus, onBatchDone } = {}) {
	const prefiltered = Array.from(files).filter(f => !OS_JUNK_NAMES.has(f.name.toLowerCase()));
	if (!prefiltered.length) return;

	const expanded = [];
	for (const f of prefiltered) {
		const ext = f.name.split('.').pop().toLowerCase();
		if (ext === 'costylepack') {
			try {
				const inner = await expandCostylepack(f);
				if (inner.length > 0) {
					expanded.push(...inner);
				} else {
					expanded.push({ __packError: f, err: { key: 'errUnsupported', message: 'No ICC profiles inside .costylepack' } });
				}
			} catch (err) {
				expanded.push({ __packError: f, err: err });
			}
		} else if (ext === 'zip') {
			if (f.size > 200 * 1024 * 1024) {
				const sizeMb = Math.round(f.size / (1024 * 1024));
				const proceed = await openDialog(t('importLargeZipBody', { size: sizeMb }), {
					title: t('importLargeZipTitle'),
					icon: 'warn',
					defaultNo: true
				});
				if (!proceed) continue;
			}
			try {
				const inner = await expandZipArchive(f);
				if (inner.length > 0) {
					expanded.push(...inner);
				} else {
					expanded.push({ __packError: f, err: { key: 'errUnsupported', message: 'No supported LUT files inside .zip' } });
				}
			} catch (err) {
				expanded.push({ __packError: f, err: err });
			}
		} else {
			expanded.push(f);
		}
	}

	onStatus?.(t('statusDecoding', { count: expanded.length }), 'info', 'statusDecoding', { count: expanded.length }, 0);

	const staged = [];
	for (let i = 0; expanded.length > i; i++) {
		const item = expanded.at(i);
		if (item && item.__packError) {
			const pf = item.__packError;
			const sig = `${pf.name}_${pf.size}_${pf.lastModified}`;
			staged.push({
				isError: true,
				sig,
				rawName: pf.name,
				data: {
					errorKey: item.err.key || null,
					errorVars: item.err.vars || null,
					errorRaw: item.err.message || ''
				}
			});
		} else {
			const f = item;
			const sig = `${f.name}_${f.size}_${f.lastModified}`;
			try {
				const dec = await decodeFile(f);
				staged.push({
					isError: false,
					sig,
					rawName: f.name,
					data: dec
				});
			} catch (err) {
				staged.push({
					isError: true,
					sig,
					rawName: f.name,
					data: {
						errorKey: err.key || null,
						errorVars: err.vars || null,
						errorRaw: err.message || ''
					}
				});
			}
		}

		const pct = Math.round(((i + 1) / expanded.length) * 100);
		onStatus?.(t('statusDecoding', { count: expanded.length }), 'info', 'statusDecoding', { count: expanded.length }, pct);
		if (expanded.length > 1) await new Promise(r => requestAnimationFrame(r));
	}

	const badCount = staged.filter(x => x.isError).length;
	let includeErrors = true;
	if (staged.length > 1 && badCount > 0) {
		includeErrors = await openDialog(t('importUnsupportedBody', { count: badCount }), {
			title: t('importUnsupportedTitle'),
			icon: 'help',
			defaultNo: true
		});
	}

	const accepted = includeErrors ? staged : staged.filter(x => !x.isError);
	if (!accepted.length) {
		onBatchDone?.();
		finalizeBatchImport();
		return;
	}

	for (const entry of accepted) {
		const displayName = resolveUniqueDisplayName(entry.rawName, entry.sig);
		if (entry.isError) {
			appendParserLog(`[IMPORT ERR] ${displayName} -> ${entry.data.errorKey || 'error'} (${entry.data.errorRaw || ''})`);
			upsertDecodedFile(entry.sig, displayName, entry.data);
		} else {
			const dec = entry.data;
			upsertDecodedFile(entry.sig, displayName, dec);
			const warnStr = dec.warnings && dec.warnings.length ? ` warnings=[${dec.warnings.join(',')}]` : '';
			const s = dec.autoLutSize;
			const fRgb = dec.floatRGB;
			if (fRgb) {
				const m = s - 1;
				const h = Math.floor(m / 2);
				const pt = (r, g, b) => {
					const idx = (b * s * s + g * s + r) * 3;
					return `(${fRgb[idx].toFixed(3)},${fRgb[idx + 1].toFixed(3)},${fRgb[idx + 2].toFixed(3)})`;
				};
				appendParserLog(`[IMPORT OK] ${displayName} -> ${dec.bitDepthInfo} ${s}³${warnStr} | K=${pt(0, 0, 0)} M=${pt(h, h, h)} R=${pt(m, 0, 0)} G=${pt(0, m, 0)} B=${pt(0, 0, m)} W=${pt(m, m, m)}`);
			} else {
				appendParserLog(`[IMPORT OK] ${displayName} -> ${dec.bitDepthInfo} ${s}³${warnStr}`);
			}
			if (dec.extraLut) {
				const stem = displayName.replace(/\.[^/.]+$/, '');
				const profName = `${stem}${dec.extraLut.suffix}.xmp`;
				upsertDecodedFile(`${entry.sig}_profile`, profName, dec.extraLut);
				appendParserLog(`[IMPORT OK] ${profName} -> ${dec.extraLut.bitDepthInfo} ${dec.extraLut.autoLutSize}³`);
			}
		}
	}

	finalizeBatchImport();
	onBatchDone?.();
}
