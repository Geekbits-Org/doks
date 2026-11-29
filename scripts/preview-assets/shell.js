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
  } else if (target?.closest('[data-ghcn-dropdown-trigger], [data-ghcn-dropdown]')) {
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

// Recalculate iframe height when mobile <details> menus toggle open/closed.
document.addEventListener('toggle', () => {
  requestAnimationFrame(reportSize);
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
      panel.hidden = panel.dataset.variantPanel !== variant;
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

function reportSize() {
  let height = document.body.getBoundingClientRect().height;
  // Include absolutely-positioned open panels (e.g., site-header mobile menu, dropdown menus).
  document.querySelectorAll('details[open] .ghcn-header__panel, [data-ghcn-dropdown-menu]:not([hidden])').forEach((panel) => {
    const rect = panel.getBoundingClientRect();
    if (rect.height > 0) height = Math.max(height, rect.bottom + 16);
  });
  window.parent.postMessage({
    type: 'ghostcn-preview-size',
    height: Math.ceil(height),
  }, '*');
}

new ResizeObserver(reportSize).observe(document.body);
window.addEventListener('load', () => {
  window.parent.postMessage({ type: 'ghostcn-preview-ready' }, '*');
  reportSize();
});
window.parent.postMessage({ type: 'ghostcn-preview-ready' }, '*');
