const feedback = document.getElementById('preview-feedback');

function setFeedback(message) {
  if (feedback) feedback.textContent = message;
}

function previewSubmit(form) {
  if (!form?.reportValidity()) return;
  const success = form.querySelector('[data-members-success]');
  const message = 'Preview only. No email was sent or stored.';
  if (success) {
    success.textContent = message;
    form.classList.remove('error');
    form.classList.add('success');
  } else {
    setFeedback(message);
  }
}

function handleAction(event) {
  const target = event.target instanceof Element ? event.target : null;
  const link = target?.closest('a');
  if (link) {
    // The installed TOC script handles same-document headings.
    if (event.type === 'click' && link.closest('[data-ghcn-toc]') && link.hash) return;
    event.preventDefault();
    setFeedback(link.dataset.portal
      ? 'Preview only. This action opens Portal on your Ghost site.'
      : 'Preview only. This link uses your publication’s routes in Ghost.');
  } else if (target?.closest('button[type="submit"]')) {
    event.preventDefault();
    previewSubmit(target.closest('form'));
  } else if (target?.closest('[data-ghost-search], button[aria-label="Search"], .gh-search-icon')) {
    setFeedback('Preview only. Search runs on your Ghost site.');
  } else if (target?.closest('[data-members-signout]')) {
    setFeedback('Preview only. Sign out runs on your Ghost site.');
  } else if (target?.closest('.kg-toggle-heading')) {
    const card = target.closest('.kg-toggle-card');
    if (card) {
      card.dataset.kgToggleState = card.dataset.kgToggleState === 'open' ? 'close' : 'open';
      requestAnimationFrame(reportSize);
    }
  } else if (target?.closest('[data-ghcn-dropdown-trigger], [data-ghcn-dropdown], [data-dialog-open], [data-drawer-open], [data-ghcn-lightbox], .ghcn-ui-tooltip')) {
    requestAnimationFrame(reportSize);
  }
}

document.addEventListener('click', handleAction);
document.addEventListener('auxclick', handleAction);
document.addEventListener('submit', (event) => {
  event.preventDefault();
  previewSubmit(event.target);
});
document.addEventListener('keydown', (event) => {
  const form = event.target instanceof Element ? event.target.closest('form') : null;
  if (event.key === 'Enter' && form) {
    event.preventDefault();
    previewSubmit(form);
  }
});

// Recalculate iframe height when disclosures, dialogs, or tooltips open/close.
document.addEventListener('toggle', () => {
  requestAnimationFrame(reportSize);
}, true);
document.addEventListener('close', () => {
  requestAnimationFrame(reportSize);
}, true);
document.addEventListener('focusin', (event) => {
  if (event.target instanceof Element && event.target.closest('.ghcn-ui-tooltip')) {
    requestAnimationFrame(reportSize);
  }
});
document.addEventListener('pointerenter', (event) => {
  if (event.target instanceof Element && event.target.closest('.ghcn-ui-tooltip')) {
    requestAnimationFrame(reportSize);
  }
}, true);
document.addEventListener('pointerleave', (event) => {
  if (event.target instanceof Element && event.target.closest('.ghcn-ui-tooltip')) {
    requestAnimationFrame(reportSize);
  }
}, true);

function applyScheme(scheme) {
  if (scheme === 'dark' || scheme === 'light') {
    document.documentElement.classList.remove('auto-color');
    document.documentElement.classList.toggle('dark-mode', scheme === 'dark');
  }
}

function applyVariant(variant) {
  const panels = document.querySelectorAll('[data-variant-panel]');
  if (panels.length && typeof variant === 'string') {
    panels.forEach((panel) => {
      const nextHidden = panel.dataset.variantPanel !== variant;
      if (nextHidden) {
        panel.querySelectorAll('dialog[open]').forEach((d) => d.close?.());
        panel.querySelectorAll('details[open]').forEach((d) => { d.open = false; });
      }
      panel.hidden = nextHidden;
    });
    setFeedback('');
  }
}

function applyStudioToken(attr, value, allowed) {
  if (value === undefined) return;
  if (!value || value === 'default' || !allowed.includes(value)) {
    document.documentElement.removeAttribute(attr);
  } else {
    document.documentElement.setAttribute(attr, value);
  }
}

window.addEventListener('message', (event) => {
  if (event.source !== window.parent) return;
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'ghostcn-preview-theme') {
    applyScheme(data.scheme);
    reportSize();
  } else if (data.type === 'ghostcn-preview-variant') {
    applyVariant(data.variant);
    reportSize();
  } else if (data.type === 'ghostcn-preview-state') {
    if (data.scheme) applyScheme(data.scheme);
    if (data.variant) applyVariant(data.variant);
    applyStudioToken('data-palette', data.palette, ['zinc', 'slate', 'stone']);
    applyStudioToken('data-accent', data.accent, ['indigo', 'emerald', 'rose', 'blue', 'orange']);
    applyStudioToken('data-radius', data.radius, ['none', 'sm', 'md', 'lg']);
    reportSize();
  }
});

function measureDialogHeight(dialog) {
  if (dialog.classList.contains('ghcn-lightbox__dialog')) {
    return 540;
  }
  const container = dialog.querySelector('.ghcn-drawer__panel, .ghcn-dialog__surface') || dialog;
  const style = getComputedStyle(container);
  const padY = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
  const gap = parseFloat(style.rowGap) || parseFloat(style.gap) || 0;
  const children = Array.from(container.children).filter((el) => {
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.position !== 'absolute' && cs.position !== 'fixed';
  });
  let contentHeight = padY + Math.max(0, children.length - 1) * gap;
  for (const child of children) {
    const cs = getComputedStyle(child);
    const marginY = (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0);
    contentHeight += Math.max(child.offsetHeight, child.scrollHeight) + marginY;
  }
  const needed = Math.max(contentHeight, container.scrollHeight, dialog.scrollHeight);
  if (dialog.classList.contains('ghcn-drawer__dialog')) {
    return Math.min(680, Math.max(480, needed + 32));
  }
  const isSheet = Boolean(dialog.closest('[data-variant="sheet"]'));
  return Math.min(720, Math.max(isSheet ? 440 : 380, needed + 80));
}

function reportSize() {
  let height = document.body.getBoundingClientRect().height;
  // Include absolutely-positioned open panels (dropdown menus, site-header mobile menus).
  document.querySelectorAll('details[open] .ghcn-header__panel, details[open] .ghcn-dropdown__menu, [data-ghcn-dropdown-menu]:not([hidden])').forEach((panel) => {
    const rect = panel.getBoundingClientRect();
    const fullHeight = Math.max(rect.height, panel.scrollHeight);
    if (fullHeight > 0) height = Math.max(height, rect.top + fullHeight + 24);
  });
  // Include open top-layer <dialog> overlays (dialog, drawer, image-lightbox).
  document.querySelectorAll('dialog[open]').forEach((dialog) => {
    height = Math.max(height, measureDialogHeight(dialog));
  });
  // Include visible tooltips that extend past the bottom edge.
  document.querySelectorAll('.ghcn-ui-tooltip:is(:hover, :focus-within, [data-pinned]):not([data-dismissed]) .ghcn-ui-tooltip__bubble').forEach((bubble) => {
    const rect = bubble.getBoundingClientRect();
    if (rect.height > 0) height = Math.max(height, rect.bottom + 20);
  });
  window.parent.postMessage({
    type: 'ghostcn-preview-size',
    height: Math.ceil(height),
  }, '*');
}

let sizeScheduled = false;
function scheduleReportSize() {
  if (sizeScheduled) return;
  sizeScheduled = true;
  requestAnimationFrame(() => {
    sizeScheduled = false;
    reportSize();
  });
}

new ResizeObserver(scheduleReportSize).observe(document.body);
new MutationObserver(scheduleReportSize).observe(document.body, {
  attributes: true,
  childList: true,
  subtree: true,
  attributeFilter: ['open', 'hidden', 'data-pinned', 'data-dismissed', 'data-visible', 'aria-expanded', 'data-kg-toggle-state', 'class'],
});
window.addEventListener('load', () => {
  window.parent.postMessage({ type: 'ghostcn-preview-ready' }, '*');
  reportSize();
});
window.parent.postMessage({ type: 'ghostcn-preview-ready' }, '*');
