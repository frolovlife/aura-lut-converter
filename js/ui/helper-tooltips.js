export function fitTooltipBox(tipBox) {
	if (!tipBox) return;
	if (
		tipBox.classList.contains('keys-tooltip') ||
		tipBox.classList.contains('tooltip-cols') ||
		tipBox.classList.contains('tooltip-compact') ||
		tipBox.classList.contains('tooltip-left-compact')
	) {
		return;
	}

	tipBox.style.width = '';
	const walker = document.createTreeWalker(tipBox, NodeFilter.SHOW_TEXT);
	const range = document.createRange();
	const lines = [];
	let node;

	while ((node = walker.nextNode())) {
		if (!node.nodeValue || !node.nodeValue.trim()) continue;
		range.selectNodeContents(node);
		const rects = range.getClientRects();
		for (let i = 0; rects.length > i; i++) {
			const r = rects[i];
			if (0 >= r.width || 0 >= r.height) continue;
			const midY = (r.top + r.bottom) * 0.5;
			let line = lines.find(l => 4 > Math.abs(l.midY - midY));
			if (!line) {
				line = { midY: midY, left: r.left, right: r.right };
				lines.push(line);
			} else {
				if (line.left > r.left) line.left = r.left;
				if (r.right > line.right) line.right = r.right;
			}
		}
	}

	let maxLineWidth = 0;
	for (let i = 0; lines.length > i; i++) {
		const w = lines[i].right - lines[i].left;
		if (w > maxLineWidth) maxLineWidth = w;
	}

	if (0 >= maxLineWidth) return;

	const cs = getComputedStyle(tipBox);
	const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
	const borderX = (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.borderRightWidth) || 0);
	const isBorderBox = cs.boxSizing === 'border-box';

	const targetWidth = Math.ceil(maxLineWidth + (isBorderBox ? padX + borderX : 0));
	tipBox.style.width = `${targetWidth}px`;
}

export function initTooltips() {
	const handleTrigger = e => {
		const target = e.target instanceof Element ? e.target : null;
		if (!target) return;
		const tipHost = target.closest('.help-tip');
		if (!tipHost) return;
		const tipBox = tipHost.querySelector('.tooltip-box');
		if (tipBox) fitTooltipBox(tipBox);
	};

	document.addEventListener('pointerenter', handleTrigger, true);
	document.addEventListener('focusin', handleTrigger, true);
}
