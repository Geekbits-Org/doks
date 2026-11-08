const feedback = document.getElementById('preview-feedback');

function previewSubmit(form) {
  if (!form?.reportValidity()) return;
  const success = form.querySelector('[data-members-success]');
  const message = 'Preview only. No email was sent or stored.';
  if (success) {
    success.textContent = message;
    form.classList.remove('error');
    form.classList.add('success');
  } else {
    feedback.textContent = message;
  }
}

function handleAction(event) {
  const target = event.target instanceof Element ? event.target : null;
  const link = target?.closest('a');
  if (link) {
    // The installed TOC script handles same-document headings.
    if (event.type === 'click' && link.closest('[data-ghcn-toc]') && link.hash) return;
    event.preventDefault();
    feedback.textContent = link.dataset.portal
      ? 'Preview only. This action opens Portal on your Ghost site.'
      : 'Preview only. This link uses your publication’s routes in Ghost.';
  } else if (target?.closest('button[type="submit"]')) {
    event.preventDefault();
    previewSubmit(target.closest('form'));
  } else if (target?.closest('button[aria-label="Search"]')) {
    feedback.textContent = 'Preview only. Search runs on your Ghost site.';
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

window.addEventListener('message', (event) => {
  if (event.source !== window.parent || event.data?.type !== 'ghostcn-preview-theme') return;
  const scheme = event.data.scheme;
  if (scheme === 'dark' || scheme === 'light') {
    document.documentElement.classList.remove('auto-color');
    document.documentElement.classList.toggle('dark-mode', scheme === 'dark');
    document.documentElement.style.colorScheme = scheme;
  }
  reportSize();
});

function reportSize() {
  window.parent.postMessage({
    type: 'ghostcn-preview-size',
    height: Math.ceil(document.body.getBoundingClientRect().height),
  }, '*');
}

new ResizeObserver(reportSize).observe(document.body);
window.addEventListener('load', reportSize);
