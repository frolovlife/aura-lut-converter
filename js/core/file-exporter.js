import { t } from '@core/i18n.js';
import { FLOAT_EXPORT_EXTS } from '@core/app-constants.js';
import { prepareFloatRgbForTarget, expand1dTo3d } from '@core/math.js';
import { decodeFile } from '@core/file-importer.js';
import { appendExportLog } from '@core/local-settings.js';
import { createZipBlob } from '@core/zip.js';
import { encodeObsGradedPng } from '@codecs/png.js';
import { buildCubeTetrahedral } from '@codecs/export-cube.js';
import { build3dlTetrahedral } from '@codecs/export-3dl.js';
import { buildCspTetrahedral } from '@codecs/export-csp.js';
import { formatVltBaseName, resolveUniqueVltName, buildVltTetrahedral } from '@codecs/export-vlt.js';
import { buildIccProfile, buildCostylePackBlob } from '@codecs/export-icc.js';
import { buildXmpProfile } from '@codecs/export-xmp.js';
import { formatLabel } from '@ui/custom-multiselect.js';

export function downloadBlob(blob, name) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = name;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(url);
}

export function getTargetDstForFormat(item, fmt, ch) {
	if (fmt === 'vlt') return 17;
	if (fmt === 'xmp') return 32;
	if (fmt === 'obs') return 64;
	return ch === 'auto' ? item.autoLutSize : parseInt(ch, 10);
}

export function isNoOpConversion(item, fmt, ch) {
	const dst = getTargetDstForFormat(item, fmt, ch);
	if (fmt === 'vlt') return item.srcExt === 'vlt' && item.autoLutSize === 17;
	if (fmt === 'xmp') return item.srcExt === 'xmp' && item.autoLutSize === 32;
	if (fmt === 'obs') return Boolean(item.isObsClut) && item.autoLutSize === 64;
	if (fmt === 'costylepack') return false;
	return item.srcExt === fmt && dst === item.autoLutSize;
}

export function hasAnyValidTask(item, exts, ch) {
	return exts.some(f => !isNoOpConversion(item, f, ch));
}

async function resolveItemFloatRgb(it, targetGridSize = null) {
	if (it.floatRGB) return { floatRGB: it.floatRGB, srcSize: it.autoLutSize };
	if (it.is1dLut && it.curve1d && it.len1d > 1) {
		const directSize = targetGridSize || it.autoLutSize;
		return { floatRGB: expand1dTo3d(it.curve1d, it.len1d, directSize), srcSize: directSize };
	}
	if (it.rawFile) {
		const dec = await decodeFile(it.rawFile, { keepHeavyFloat: true });
		return { floatRGB: dec.floatRGB, srcSize: it.autoLutSize };
	}
	return { floatRGB: null, srcSize: it.autoLutSize };
}

async function buildSingleOutput(it, dst, f, customTitle) {
	const { floatRGB: srcFloat, srcSize } = await resolveItemFloatRgb(it, dst);
	const rgb = prepareFloatRgbForTarget(srcFloat, FLOAT_EXPORT_EXTS.has(f));
	if (f === '3dl') return build3dlTetrahedral(rgb, srcSize, dst, it.baseName, it);
	if (f === 'csp') return buildCspTetrahedral(rgb, srcSize, dst, it.baseName, it);
	if (f === 'vlt') return buildVltTetrahedral(rgb, srcSize, customTitle || it.baseName, it);
	if (f === 'xmp') return await buildXmpProfile(rgb, srcSize, it.baseName, it);
	if (f === 'obs') return await encodeObsGradedPng(rgb, srcSize);
	if (f === 'icc') return new Blob([buildIccProfile(rgb, srcSize, dst, it.baseName)], { type: 'application/vnd.iccprofile' });
	if (f === 'costylepack') return await buildCostylePackBlob([{ baseName: it.baseName, floatRGB: rgb, autoLutSize: srcSize, dstSize: dst }]);
	return buildCubeTetrahedral(rgb, srcSize, dst, it.baseName, it);
}

function getOutName(it, dst, f, customTitle) {
	if (f === 'vlt') return `${customTitle || formatVltBaseName(it.baseName)}.vlt`;
	if (f === 'xmp') return `${it.baseName}.xmp`;
	if (f === 'obs') return `${it.baseName}_OBS.png`;
	if (f === 'costylepack') return `${it.baseName}.costylepack`;
	return `${it.baseName}_${dst}x${dst}x${dst}.${f}`;
}

function resolveUniqueZipPath(fullPath, usedSet) {
	if (!usedSet.has(fullPath)) {
		usedSet.add(fullPath);
		return fullPath;
	}
	const slash = fullPath.lastIndexOf('/');
	const dir = slash >= 0 ? fullPath.slice(0, slash + 1) : '';
	const file = slash >= 0 ? fullPath.slice(slash + 1) : fullPath;
	const dot = file.lastIndexOf('.');
	const stem = dot > 0 ? file.slice(0, dot) : file;
	const ext = dot > 0 ? file.slice(dot) : '';
	let n = 2;
	let candidate = `${dir}${stem}_${n}${ext}`;
	while (usedSet.has(candidate)) {
		n++;
		candidate = `${dir}${stem}_${n}${ext}`;
	}
	usedSet.add(candidate);
	return candidate;
}

export async function runBatchExport({ valid, totalFilesCount, exts, ch, onStatus }) {
	if (!valid.length) return;
	const tasks = [];
	valid.forEach((it, fileIdx) => {
		exts.forEach(f => {
			if (!isNoOpConversion(it, f, ch)) {
				tasks.push({ it: it, f: f, fileIdx: fileIdx });
			}
		});
	});
	if (!tasks.length) return;

	const batchT0 = performance.now();
	appendExportLog(`[EXPORT START] files=${valid.length}, tasks=${tasks.length}, formats=[${exts.join(',')}], grid=${ch}`);

	try {
		if (tasks.length === 1) {
			const { it, f } = tasks.at(0);
			const dst = getTargetDstForFormat(it, f, ch);
			const vltTitle = f === 'vlt' ? formatVltBaseName(it.baseName) : null;
			const fmtName = formatLabel(f);
			onStatus?.(t('statusConvertingSingle', { name: it.name, fmt: fmtName, dst: dst }), 'info', 'statusConvertingSingle', { name: it.name, fmt: fmtName, dst: dst }, 35);
			await new Promise(r => requestAnimationFrame(r));
			const t0 = performance.now();
			const out = getOutName(it, dst, f, vltTitle);
			const data = await buildSingleOutput(it, dst, f, vltTitle);
			const blob = data instanceof Blob ? data : new Blob([data], { type: 'text/plain;charset=utf-8' });
			downloadBlob(blob, out);
			appendExportLog(`[EXPORT OK] ${it.name} (${it.autoLutSize}³) -> ${out} [${fmtName} ${dst}³] (${(blob.size / 1024).toFixed(1)} KB, ${Math.round(performance.now() - t0)} ms)`);
			onStatus?.(t('statusDoneSingle', { out: out }), 'success', 'statusDoneSingle', { out: out }, 100);
		} else if (exts.length === 1 && exts.at(0) === 'costylepack') {
			onStatus?.(t('statusPackingZip'), 'info', 'statusPackingZip', null, 55);
			await new Promise(r => requestAnimationFrame(r));
			const t0 = performance.now();
			const packItems = [];
			for (const { it } of tasks) {
				const dstSize = getTargetDstForFormat(it, 'costylepack', ch);
				const { floatRGB: srcFloat, srcSize } = await resolveItemFloatRgb(it, dstSize);
				packItems.push({
					baseName: it.baseName,
					floatRGB: prepareFloatRgbForTarget(srcFloat, false),
					autoLutSize: srcSize,
					dstSize: dstSize
				});
			}
			const packBlob = await buildCostylePackBlob(packItems);
			const outName = `CaptureOne_Styles_${packItems.length}files.costylepack`;
			downloadBlob(packBlob, outName);
			appendExportLog(`[EXPORT OK] .COSTYLEPACK (${packItems.length} styles, grid=${ch}) -> ${outName} (${(packBlob.size / 1024).toFixed(1)} KB, ${Math.round(performance.now() - t0)} ms)`);
			onStatus?.(t('statusDoneSingle', { out: outName }), 'success', 'statusDoneSingle', { out: outName }, 100);
		} else {
			const entries = [];
			const usedVltNames = new Set();
			const usedZipPaths = new Set();
			const activeExts = Array.from(new Set(tasks.map(x => x.f)));
			const useFolders = activeExts.length > 1;

			for (let step = 0; tasks.length > step; step++) {
				const { it, f, fileIdx } = tasks.at(step);
				const dst = getTargetDstForFormat(it, f, ch);
				const pct = Math.round((step / tasks.length) * 100);
				const v = { cur: fileIdx + 1, total: valid.length, name: it.name, fmt: formatLabel(f), dst: dst };
				onStatus?.(t('statusConvertingBatch', v), 'info', 'statusConvertingBatch', v, pct);
				await new Promise(r => requestAnimationFrame(r));

				const t0 = performance.now();
				const vltTitle = f === 'vlt' ? resolveUniqueVltName(it.baseName, usedVltNames) : null;
				const folder = useFolders ? `${f.toUpperCase()}/` : '';
				const data = await buildSingleOutput(it, dst, f, vltTitle);
				const content = data instanceof Blob ? new Uint8Array(await data.arrayBuffer()) : data;
				const rawPath = folder + getOutName(it, dst, f, vltTitle);
				const finalPath = resolveUniqueZipPath(rawPath, usedZipPaths);
				entries.push({ name: finalPath, content: content });
				const byteSize = typeof content === 'string' ? new TextEncoder().encode(content).byteLength : content.byteLength;
				appendExportLog(`[EXPORT ITEM] ${it.name} (${it.autoLutSize}³) -> ${finalPath} [${formatLabel(f)} ${dst}³] (${(byteSize / 1024).toFixed(1)} KB, ${Math.round(performance.now() - t0)} ms)`);
			}
			onStatus?.(t('statusPackingZip'), 'info', 'statusPackingZip', null, 98);
			await new Promise(r => requestAnimationFrame(r));
			const tag = activeExts.map(f => f.toUpperCase()).join('_');
			const zipName = `LUTs_${tag}_${valid.length}files.zip`;
			const zipBlob = await createZipBlob(entries);
			downloadBlob(zipBlob, zipName);
			const skippedCount = totalFilesCount - valid.length;
			appendExportLog(`[EXPORT ZIP OK] ${zipName} (${entries.length} entries, skipped=${skippedCount}, ${(zipBlob.size / 1024).toFixed(1)} KB, total=${Math.round(performance.now() - batchT0)} ms)`);
			if (skippedCount > 0) {
				onStatus?.(
					t('statusDoneBatchSkipped', { count: entries.length, skipped: skippedCount }),
					'success',
					'statusDoneBatchSkipped',
					{ count: entries.length, skipped: skippedCount },
					100
				);
			} else {
				onStatus?.(t('statusDoneBatch', { count: entries.length }), 'success', 'statusDoneBatch', { count: entries.length }, 100);
			}
		}
	} catch (e) {
		const msg = e.key ? t(e.key, e.vars) : e.message;
		appendExportLog(`[EXPORT ERR] ${msg}${e && e.stack ? ' | ' + String(e.stack).split('\n')[0] : ''}`);
		onStatus?.(t('statusError', { msg: msg }), 'error', 'statusError', { msg: msg }, null);
	}
}
