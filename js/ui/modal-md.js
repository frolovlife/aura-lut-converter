import { t, getLang } from '@core/i18n.js';
import { ICONS, hydrateIcons } from '@ui/gfx-glyphs.js';
import { APP_VERSION } from '@core/app-constants.js';

const docCache = new Map();
let modalEl = null, bodyEl = null, closeBtn = null, backBtn = null;
let activeDoc = null;
let historyStack = new Array();
let forwardStack = new Array();

const SAFE_TAGS = new Set([
	'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
	'p', 'br', 'hr', 'div', 'span', 'center',
	'strong', 'b', 'em', 'i', 'del', 's', 'code', 'pre', 'kbd',
	'ul', 'ol', 'li', 'blockquote',
	'table', 'thead', 'tbody', 'tr', 'th', 'td',
	'a', 'img', 'details', 'summary', 'input'
]);

const SAFE_ATTRS = {
	a: new Set(['href', 'title', 'target', 'rel']),
	img: new Set(['src', 'alt', 'title', 'width', 'height', 'align']),
	div: new Set(['align']),
	p: new Set(['align']),
	h1: new Set(['align', 'id']),
	h2: new Set(['align', 'id']),
	h3: new Set(['align', 'id']),
	h4: new Set(['align', 'id']),
	h5: new Set(['align', 'id']),
	h6: new Set(['align', 'id']),
	th: new Set(['align', 'width']),
	td: new Set(['align', 'width']),
	span: new Set(['data-icon']),
	details: new Set(['open']),
	input: new Set(['type', 'checked', 'disabled'])
};

function isInternalMdHref(href) {
	return !/^(?:https?:)?\/\//i.test(href) && /\.md(?:#.*)?$/i.test(href);
}

function isSafeUrl(url, isImage) {
	const clean = String(url || '').trim().toLowerCase();
	if (!clean) return false;
	if (!isImage && clean.startsWith('#')) return true;
	if (clean.startsWith('https://') || clean.startsWith('http://')) return true;
	if (clean.startsWith('./') || clean.startsWith('../') || clean.startsWith('assets/') || clean.startsWith('docs/')) return true;
	if (/^[a-z0-9_.-]+\.(png|jpe?g|gif|webp|svg|md)(?:#.*)?$/i.test(clean)) return true;
	return false;
}

function escapeHtml(str) {
	return String(str)
		.replace(/&(?![a-zA-Z0-9#]+;)/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function slugify(text) {
	return String(text || '')
		.toLowerCase()
		.replace(/<[^>]+>/g, '')
		.replace(/[^\p{L}\p{N}\s-]/gu, '')
		.trim()
		.replace(/\s+/g, '-');
}

function appendAssetVersion(url) {
	const raw = String(url || '').trim();
	if (/^(?:https?:)?\/\//i.test(raw) || raw.includes('?')) return raw;
	return `${raw}?v=${encodeURIComponent(APP_VERSION)}`;
}

function sanitizeTag(rawTag) {
	const match = rawTag.match(/^<\/?\s*([a-zA-Z0-9]+)([\s\S]*?)\s*\/?>$/);
	if (!match) return escapeHtml(rawTag);

	const isClosing = rawTag.startsWith('</');
	const tagName = match[1].toLowerCase();
	if (!SAFE_TAGS.has(tagName)) return escapeHtml(rawTag);
	if (isClosing) return `</${tagName}>`;

	const allowed = SAFE_ATTRS[tagName] || new Set();
	const rawAttrs = match[2] || '';
	const attrPairs = new Array();
	const attrRegex = /([a-zA-Z0-9-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
	let m;

	while ((m = attrRegex.exec(rawAttrs)) !== null) {
		const attrName = m[1].toLowerCase();
		if (!allowed.has(attrName)) continue;
		const attrVal = m[2] !== undefined ? m[2] : (m[3] !== undefined ? m[3] : (m[4] !== undefined ? m[4] : ''));

		if (attrName === 'href' || attrName === 'src') {
			if (!isSafeUrl(attrVal, attrName === 'src')) continue;
		}
		if (tagName === 'input' && attrName === 'type' && attrVal.toLowerCase() !== 'checkbox') {
			continue;
		}
		const finalVal = attrName === 'src' ? appendAssetVersion(attrVal) : attrVal;
		attrPairs.push(attrVal === '' && (attrName === 'checked' || attrName === 'disabled' || attrName === 'open')
			? attrName
			: `${attrName}="${escapeHtml(finalVal)}"`);
	}

	if (tagName === 'a') {
		const hrefMatch = rawAttrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i);
		const hrefVal = hrefMatch ? (hrefMatch[1] || hrefMatch[2] || hrefMatch[3] || '') : '';
		if (hrefVal && !hrefVal.startsWith('#') && !isInternalMdHref(hrefVal)) {
			attrPairs.push('target="_blank"', 'rel="noopener noreferrer"');
		}
	}

	const selfClose = (tagName === 'br' || tagName === 'hr' || tagName === 'img' || tagName === 'input') ? ' /' : '';
	return `<${tagName}${attrPairs.length ? ' ' + attrPairs.join(' ') : ''}${selfClose}>`;
}

function parseInline(text) {
	const stash = new Array();
	const put = html => {
		const id = `@@STASH_${stash.length}@@`;
		stash.push(html);
		return id;
	};

	let s = String(text || '');

	s = s.replace(/`([^`\n]+)`/g, (_, code) => put(`<code>${escapeHtml(code)}</code>`));

	s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt, src, title) => {
		if (!isSafeUrl(src, true)) return escapeHtml(alt);
		const tAttr = title ? ` title="${escapeHtml(title)}"` : '';
		return put(`<img src="${escapeHtml(appendAssetVersion(src))}" alt="${escapeHtml(alt)}"${tAttr}>`);
	});

	s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, label, href, title) => {
		if (!isSafeUrl(href, false)) return label;
		const tAttr = title ? ` title="${escapeHtml(title)}"` : '';
		const isInternal = href.startsWith('#') || isInternalMdHref(href);
		const extAttrs = isInternal ? '' : ' target="_blank" rel="noopener noreferrer"';
		const renderedLabel = label.includes('@@STASH_') ? label : escapeHtml(label);
		return put(`<a href="${escapeHtml(href)}"${tAttr}${extAttrs}>${renderedLabel}</a>`);
	});

	s = s.replace(/<\/?[a-zA-Z][^>]*>/g, tag => put(sanitizeTag(tag)));

	s = escapeHtml(s);

	s = s.replace(/\*\*\*([^\n*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
	s = s.replace(/\*\*([^\n*]+)\*\*/g, '<strong>$1</strong>');
	s = s.replace(/\*([^\n*]+)\*/g, '<em>$1</em>');
	s = s.replace(/~~([^\n~]+)~~/g, '<del>$1</del>');

	while (s.includes('@@STASH_')) {
		s = s.replace(/@@STASH_(\d+)@@/g, (_, idx) => stash.at(Number(idx)));
	}
	return s;
}

function isHtmlBlockStart(trimmed) {
	return /^<\/?(?:div|p|center|table|thead|tbody|tr|th|td|ul|ol|li|blockquote|pre|hr|br|details|summary|h[1-6])\b/i.test(trimmed);
}

function isTableSeparator(line) {
	const tLine = line.trim();
	if (!tLine.includes('|')) return false;
	const cells = tLine.replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
	return cells.length > 0 && cells.every(c => /^:?-{3,}:?$/.test(c));
}

function parseTableRow(line) {
	return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
}

const ALERT_ICONS = {
	note: ICONS.docNote,
	tip: ICONS.docTip,
	important: ICONS.docImportant,
	warning: ICONS.docWarn,
	caution: ICONS.docCaution
};

const ALERT_KEYS = {
	note: 'docsAlertNote',
	tip: 'docsAlertTip',
	important: 'docsAlertImportant',
	warning: 'docsAlertWarning',
	caution: 'docsAlertCaution'
};

function renderTreeSvg(rawBlock) {
	const lines = rawBlock.replace(/\n$/, '').split('\n');
	const stepX = 24;
	const rowH = 24;
	const padX = 4;
	const padY = 6;
	const charW = 8.15;

	const parsed = lines.map(line => {
		const hashIdx = line.indexOf('#');
		const codePart = hashIdx >= 0 ? line.slice(0, hashIdx) : line;
		const commentPart = hashIdx >= 0 ? line.slice(hashIdx) : '';

		let depth = 0;
		let pos = 0;
		const continuations = new Array();

		while (pos + 4 <= codePart.length) {
			const chunk = codePart.slice(pos, pos + 4);
			if (chunk === '│   ') {
				continuations.push(depth);
				depth++;
				pos += 4;
			} else if (chunk === '    ') {
				depth++;
				pos += 4;
			} else {
				break;
			}
		}

		let branch = null;
		const rem = codePart.slice(pos);
		let nameRaw = rem;
		if (rem.startsWith('├── ')) {
			branch = 'tee';
			nameRaw = rem.slice(4);
		} else if (rem.startsWith('└── ')) {
			branch = 'last';
			nameRaw = rem.slice(4);
		}

		const name = nameRaw.trimEnd();
		const isFolder = name.endsWith('/');
		return { depth, continuations, branch, name, isFolder, comment: commentPart.trimEnd() };
	});

	let maxCommentCol = 0;
	parsed.forEach(row => {
		const labelCols = row.depth * 3 + (row.branch ? 3 : 0) + row.name.length;
		if (labelCols > maxCommentCol) maxCommentCol = labelCols;
	});
	const commentX = padX + Math.round((maxCommentCol + 3) * charW);

	let maxWidth = 360;
	const svgParts = new Array();

	parsed.forEach((row, idx) => {
		const yTop = padY + idx * rowH;
		const yMid = yTop + rowH / 2;
		const yBot = yTop + rowH;

		row.continuations.forEach(cDepth => {
			const x = padX + cDepth * stepX + 7;
			svgParts.push(`<line class="tree-line" x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" />`);
		});

		let textX = padX + row.depth * stepX;
		if (row.branch) {
			const x = padX + row.depth * stepX + 7;
			const xEnd = x + 13;
			if (row.branch === 'tee') {
				svgParts.push(`<line class="tree-line" x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" />`);
				svgParts.push(`<line class="tree-line" x1="${x}" y1="${yMid}" x2="${xEnd}" y2="${yMid}" />`);
			} else {
				svgParts.push(`<path class="tree-line" d="M${x} ${yTop}V${yMid - 4}Q${x} ${yMid} ${x + 4} ${yMid}H${xEnd}" />`);
			}
			textX = xEnd + 6;
		}

		const textY = yMid + 4.5;
		const cls = row.isFolder ? 'tree-folder' : 'tree-file';
		if (row.name) {
			svgParts.push(`<text class="${cls}" x="${textX}" y="${textY}">${escapeHtml(row.name)}</text>`);
		}

		let rowRight = textX + row.name.length * charW;
		if (row.comment) {
			const cx = Math.max(commentX, Math.round(rowRight + 18));
			svgParts.push(`<text class="tree-comment" x="${cx}" y="${textY}">${escapeHtml(row.comment)}</text>`);
			rowRight = cx + row.comment.length * charW;
		}
		if (rowRight + 16 > maxWidth) maxWidth = Math.ceil(rowRight + 16);
	});

	const totalH = padY * 2 + parsed.length * rowH;
	return `<div class="doc-tree-diagram"><svg viewBox="0 0 ${maxWidth} ${totalH}" width="${maxWidth}" height="${totalH}" role="img" aria-label="Project structure">${svgParts.join('')}</svg></div>`;
}

function renderMarkdown(md) {
	const lines = String(md || '').split('\r\n').join('\n').split('\r').join('\n').split('\n');
	const out = new Array();
	const usedIds = new Map();
	let i = 0;

	const makeHeadingId = rawText => {
		const base = slugify(rawText) || 'section';
		const count = usedIds.get(base) || 0;
		usedIds.set(base, count + 1);
		return count === 0 ? base : `${base}-${count}`;
	};

	const alertTypes = new Set(['note', 'tip', 'important', 'warning', 'caution']);

	while (lines.length > i) {
		const startI = i;
		const line = lines[i];
		const trimmed = line.trim();

		if (!trimmed) {
			i++;
			continue;
		}

		if (trimmed.startsWith('```')) {
			const lang = trimmed.slice(3).trim().split(/\s+/)[0].toLowerCase();
			i++;
			const codeLines = new Array();
			while (lines.length > i && !lines[i].trim().startsWith('```')) {
				codeLines.push(lines[i]);
				i++;
			}
			if (lines.length > i) i++;
			const rawCode = codeLines.join('\n');
			if ((lang === 'text' || lang === 'tree' || lang === '') && /[├└│]──/.test(rawCode)) {
				out.push(renderTreeSvg(rawCode));
			} else {
				const langAttr = lang ? ` class="language-${escapeHtml(lang)}"` : '';
				out.push(`<pre><code${langAttr}>${escapeHtml(rawCode)}</code></pre>`);
			}
			continue;
		}

		const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)/);
		if (headingMatch) {
			const lvl = headingMatch[1].length;
			const rawHeading = headingMatch[2].replace(/\s+#+\s*$/, '');
			const id = makeHeadingId(rawHeading);
			out.push(`<h${lvl} id="${escapeHtml(id)}">${parseInline(rawHeading)}</h${lvl}>`);
			i++;
			continue;
		}

		if (trimmed.length >= 3 && (trimmed.split('-').join('') === '' || trimmed.split('*').join('') === '' || trimmed.split('_').join('') === '')) {
			out.push('<hr>');
			i++;
			continue;
		}

		if (trimmed.startsWith('>')) {
			const quoteLines = new Array();
			while (lines.length > i && lines[i].trim().startsWith('>')) {
				quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
				i++;
			}

			const firstQuote = (quoteLines[0] || '').trim();
			const alertMatch = firstQuote.match(/^\[!([a-zA-Z]+)\]$/);
			const kind = alertMatch ? alertMatch[1].toLowerCase() : '';
			if (kind && alertTypes.has(kind)) {
				const title = escapeHtml(t(ALERT_KEYS[kind]));
				const bodyMd = quoteLines.slice(1).join('\n');
				out.push(`<div class="doc-alert doc-alert-${kind}"><div class="doc-alert-title">${ALERT_ICONS[kind]}<span>${title}</span></div><div class="doc-alert-body">${renderMarkdown(bodyMd)}</div></div>`);
			} else {
				out.push(`<blockquote>${renderMarkdown(quoteLines.join('\n'))}</blockquote>`);
			}
			continue;
		}

		if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
			const headers = parseTableRow(line);
			const aligns = parseTableRow(lines[i + 1]).map(c => {
				if (c.startsWith(':') && c.endsWith(':')) return 'center';
				if (c.endsWith(':')) return 'right';
				return 'left';
			});
			i += 2;
			const rows = new Array();
			while (lines.length > i && lines[i].trim() && lines[i].includes('|')) {
				rows.push(parseTableRow(lines[i]));
				i++;
			}
			let tbl = '<table><thead><tr>';
			headers.forEach((h, idx) => {
				tbl += `<th align="${aligns[idx] || 'left'}">${parseInline(h)}</th>`;
			});
			tbl += '</tr></thead><tbody>';
			rows.forEach(r => {
				tbl += '<tr>';
				headers.forEach((_, idx) => {
					tbl += `<td align="${aligns[idx] || 'left'}">${parseInline(r[idx] || '')}</td>`;
				});
				tbl += '</tr>';
			});
			tbl += '</tbody></table>';
			out.push(tbl);
			continue;
		}

		if (/^(?:[-*+]|\d+\.)\s+/.test(trimmed)) {
			const baseIndent = (line.match(/^\s*/) || [''])[0].length;
			const isOrdered = /^\d+\.\s+/.test(trimmed);
			const tag = isOrdered ? 'ol' : 'ul';
			const itemRegex = isOrdered ? /^\d+\.\s+(.*)/ : /^[-*+]\s+(.*)/;
			const items = new Array();

			while (lines.length > i) {
				const cur = lines[i];
				const curTrim = cur.trim();
				if (!curTrim) break;
				const curIndent = (cur.match(/^\s*/) || [''])[0].length;

				if (curIndent <= baseIndent && itemRegex.test(curTrim)) {
					const m = curTrim.match(itemRegex);
					items.push([m ? m[1] : '']);
					i++;
				} else if (curIndent > baseIndent && items.length > 0) {
					items[items.length - 1].push(cur.slice(baseIndent + 2));
					i++;
				} else {
					break;
				}
			}

			const liHtml = items.map(parts => {
				const firstLine = parts[0];
				const taskMatch = firstLine.match(/^\[([ xX])\]\s+(.*)/);
				if (taskMatch) {
					const checked = taskMatch[1].toLowerCase() === 'x' ? ' checked' : '';
					const rest = parts.length > 1 ? '\n' + parts.slice(1).join('\n') : '';
					return `<li><input type="checkbox" disabled${checked}>${parseInline(taskMatch[2])}${rest ? renderMarkdown(rest) : ''}</li>`;
				}
				if (parts.length === 1) {
					return `<li>${parseInline(firstLine)}</li>`;
				}
				return `<li>${parseInline(firstLine)}${renderMarkdown(parts.slice(1).join('\n'))}</li>`;
			}).join('');

			out.push(`<${tag}>${liHtml}</${tag}>`);
			continue;
		}

		if (isHtmlBlockStart(trimmed)) {
			const htmlLines = new Array();
			while (lines.length > i && lines[i].trim() !== '') {
				htmlLines.push(lines[i]);
				i++;
			}
			const blockHtml = htmlLines.join('\n').replace(/<\/?[a-zA-Z][^>]*>/g, tag => sanitizeTag(tag));
			out.push(blockHtml);
			continue;
		}

		const paraLines = new Array();
		while (lines.length > i) {
			const pLine = lines[i];
			const pTrim = pLine.trim();
			if (!pTrim) break;
			if (pTrim.startsWith('```') || /^#{1,6}\s+/.test(pTrim) || pTrim.startsWith('>')) break;
			if (pTrim.length >= 3 && (pTrim.split('-').join('') === '' || pTrim.split('*').join('') === '' || pTrim.split('_').join('') === '')) break;
			if (/^[-*+]\s+/.test(pTrim) || /^\d+\.\s+/.test(pTrim)) break;
			if (isHtmlBlockStart(pTrim)) break;
			if (pLine.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) break;
			paraLines.push(pTrim);
			i++;
		}
		if (paraLines.length) {
			out.push(`<p>${parseInline(paraLines.join(' '))}</p>`);
		}
		if (i === startI) {
			out.push(`<p>${parseInline(trimmed)}</p>`);
			i++;
		}
	}

	return out.join('\n');
}

async function fetchDocMarkdown(docName, lang) {
	const key = `${lang}/${docName}`;
	if (docCache.has(key)) return docCache.get(key);

	const res = await fetch(`docs/${key}.md`, { cache: 'no-cache' });
	if (!res.ok) {
		if (lang !== 'en') return fetchDocMarkdown(docName, 'en');
		throw new Error(`HTTP ${res.status}`);
	}
	const text = await res.text();
	docCache.set(key, text);
	return text;
}

function syncBackBtn() {
	if (!backBtn) return;
	backBtn.classList.toggle('hidden', historyStack.length === 0);
}

async function loadContent(docName, anchorId = '', restoreScroll = 0) {
	bodyEl.innerHTML = `<div class="doc-loading">...</div>`;
	bodyEl.scrollTop = 0;
	try {
		const md = await fetchDocMarkdown(docName, getLang());
		if (activeDoc !== docName) return;
		const parsedMd = md.replaceAll('{{VERSION}}', APP_VERSION);
		bodyEl.innerHTML = renderMarkdown(parsedMd);
		hydrateIcons(bodyEl);
		if (anchorId) {
			const targetEl = bodyEl.querySelector('#' + CSS.escape(anchorId));
			if (targetEl) {
				targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
			} else {
				bodyEl.scrollTop = restoreScroll;
			}
		} else {
			bodyEl.scrollTop = restoreScroll;
		}
	} catch (e) {
		if (activeDoc !== docName) return;
		bodyEl.innerHTML = `<div class="doc-error">${escapeHtml(t('docsLoadError'))}</div>`;
	}
}

export function openDocs(docName, pushHistory = false, anchorId = '') {
	if (!modalEl) return;
	if (pushHistory && activeDoc && activeDoc !== docName) {
		historyStack.push({ name: activeDoc, scrollTop: bodyEl.scrollTop });
		forwardStack = new Array();
	} else if (!pushHistory) {
		historyStack = new Array();
		forwardStack = new Array();
	}
	activeDoc = docName;
	syncBackBtn();
	modalEl.classList.remove('hidden');
	loadContent(docName, anchorId, 0);
	if (closeBtn) closeBtn.focus();
}

export function backDocs() {
	if (!historyStack.length) return;
	if (activeDoc) forwardStack.push({ name: activeDoc, scrollTop: bodyEl.scrollTop });
	const prev = historyStack.pop();
	activeDoc = prev.name;
	syncBackBtn();
	loadContent(prev.name, '', prev.scrollTop);
}

export function forwardDocs() {
	if (!forwardStack.length) return;
	if (activeDoc) historyStack.push({ name: activeDoc, scrollTop: bodyEl.scrollTop });
	const next = forwardStack.pop();
	activeDoc = next.name;
	syncBackBtn();
	loadContent(next.name, '', next.scrollTop);
}

export function closeDocs() {
	if (!modalEl || modalEl.classList.contains('hidden')) return;
	modalEl.classList.add('hidden');
	activeDoc = null;
	historyStack = new Array();
	forwardStack = new Array();
	syncBackBtn();
}

export function isDocsOpen() {
	return Boolean(modalEl && !modalEl.classList.contains('hidden'));
}

export function initDocs() {
	modalEl = document.getElementById('docModal');
	bodyEl = document.getElementById('docModalBody');
	closeBtn = document.getElementById('docModalClose');
	backBtn = document.getElementById('docModalBack');
	if (!modalEl || !bodyEl) return;

	document.querySelectorAll('[data-doc-open]').forEach(btn => {
		btn.addEventListener('click', e => {
			e.preventDefault();
			e.stopPropagation();
			btn.classList.add('tip-dismissed');
			btn.blur();
			openDocs(btn.dataset.docOpen, false);
		});
		btn.addEventListener('mouseleave', () => {
			btn.classList.remove('tip-dismissed');
		});
		btn.addEventListener('keydown', e => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				btn.click();
			}
		});
	});

	if (closeBtn) closeBtn.addEventListener('click', closeDocs);
	if (backBtn) backBtn.addEventListener('click', backDocs);
	modalEl.querySelectorAll('[data-doc-close]').forEach(el => {
		el.addEventListener('click', closeDocs);
	});

	bodyEl.addEventListener('click', e => {
		const link = e.target.closest('a[href]');
		if (!link) return;
		const rawHref = link.getAttribute('href');
		if (!rawHref) return;

		if (rawHref.startsWith('#')) {
			const targetId = decodeURIComponent(rawHref.slice(1));
			if (!targetId) return;
			const targetEl = bodyEl.querySelector('#' + CSS.escape(targetId));
			if (targetEl) {
				e.preventDefault();
				targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
			return;
		}

		if (isInternalMdHref(rawHref)) {
			e.preventDefault();
			const [filePart, hashPart] = rawHref.split('#');
			const cleanName = filePart
				.replace(/^\.?\/?docs\/(?:[a-z]{2}(?:-[a-zA-Z]{2,4})?\/)?/i, '')
				.replace(/\.md$/i, '');
			const anchorId = hashPart ? decodeURIComponent(hashPart) : '';
			if (cleanName) openDocs(cleanName, true, anchorId);
		}
	});

	document.addEventListener('keydown', e => {
		if (!isDocsOpen()) return;
		const tag = document.activeElement?.tagName;
		const isInput = tag === 'INPUT' || tag === 'TEXTAREA';

		if (e.key === 'Escape') {
			e.preventDefault();
			closeDocs();
		} else if (!isInput && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
			if ((e.key === 'ArrowLeft' || e.key === 'Backspace') && historyStack.length > 0) {
				e.preventDefault();
				e.stopPropagation();
				backDocs();
			} else if (e.key === 'ArrowRight' && forwardStack.length > 0) {
				e.preventDefault();
				e.stopPropagation();
				forwardDocs();
			} else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
				e.preventDefault();
				e.stopPropagation();
				const dir = e.key === 'ArrowDown' ? 1 : -1;
				if (!e.repeat) {
					bodyEl.scrollBy({ top: dir * 72, behavior: 'smooth' });
				} else if (!bodyEl._arrowScrollRaf) {
					bodyEl._arrowScrollDir = dir;
					let lastTs = performance.now();
					const step = now => {
						if (!bodyEl._arrowScrollDir || !isDocsOpen()) {
							bodyEl._arrowScrollRaf = 0;
							return;
						}
						const dt = Math.min(48, now - lastTs);
						lastTs = now;
						bodyEl.scrollTop += bodyEl._arrowScrollDir * dt * 1.15;
						bodyEl._arrowScrollRaf = requestAnimationFrame(step);
					};
					bodyEl._arrowScrollRaf = requestAnimationFrame(step);
				}
			} else if (e.key === 'PageDown' || e.key === 'PageUp') {
				e.preventDefault();
				e.stopPropagation();
				const pageStep = Math.max(120, Math.round(bodyEl.clientHeight * 0.85));
				const delta = e.key === 'PageDown' ? pageStep : -pageStep;
				bodyEl.scrollBy({ top: delta, behavior: e.repeat ? 'auto' : 'smooth' });
			} else if (e.key === 'Home' || e.key === 'End') {
				e.preventDefault();
				e.stopPropagation();
				const targetTop = e.key === 'Home' ? 0 : bodyEl.scrollHeight;
				bodyEl.scrollTo({ top: targetTop, behavior: 'smooth' });
			}
		}
	});

	document.addEventListener('keyup', e => {
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			if (bodyEl) bodyEl._arrowScrollDir = 0;
		}
	});

	window.addEventListener('blur', () => {
		if (bodyEl) bodyEl._arrowScrollDir = 0;
	});

	window.addEventListener('mouseup', e => {
		if (!isDocsOpen()) return;
		if (e.button === 3) {
			e.preventDefault();
			e.stopPropagation();
			if (historyStack.length > 0) backDocs();
		} else if (e.button === 4) {
			e.preventDefault();
			e.stopPropagation();
			if (forwardStack.length > 0) forwardDocs();
		}
	});

	window.addEventListener('lang-change', () => {
		if (isDocsOpen() && activeDoc) {
			loadContent(activeDoc);
		}
	});
}
