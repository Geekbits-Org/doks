import { existsSync } from 'node:fs';
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Use the same released renderer and component files as Ghostcn's playground.
// When local docs include unreleased components from the sibling Ghostcn checkout,
// automatically fall back to that built CLI package if present.
const require = createRequire(import.meta.url);
const siblingCli = fileURLToPath(new URL('../../ghost/packages/cli', import.meta.url));
const npmPackageRoot = path.dirname(require.resolve('ghostcn/package.json'));
const npmPkg = require(path.join(npmPackageRoot, 'package.json'));
const npmRegistry = require(path.join(npmPackageRoot, 'dist/registry/index.json'));
const siblingPkgPath = path.join(siblingCli, 'package.json');
const siblingRegistryPath = path.join(siblingCli, 'dist/registry/index.json');
const useSibling = !process.env.GHOSTCN_PREVIEW_PACKAGE
  && existsSync(siblingRegistryPath)
  && existsSync(siblingPkgPath)
  && (require(siblingRegistryPath).length > npmRegistry.length
    || require(siblingPkgPath).version !== npmPkg.version);
const packageRoot = process.env.GHOSTCN_PREVIEW_PACKAGE
  ? path.resolve(process.env.GHOSTCN_PREVIEW_PACKAGE)
  : useSibling
    ? siblingCli
    : npmPackageRoot;
if (useSibling) console.log(`Using sibling Ghostcn CLI registry at ${siblingCli}`);
const fromPackage = (file) => require(path.join(packageRoot, 'dist', file));
const { demoImage, previewDemoContext, renderPreviewTemplate } = fromPackage('utils/preview-renderer.js');
const { BASE_PALETTES, generateThemeCss } = fromPackage('utils/theme.js');
const registry = fromPackage('registry/index.json');
const manifests = registry.map(({ name }) => fromPackage(`registry/components/${name}.json`));
const partials = Object.fromEntries(manifests.flatMap(({ name, files }) =>
  files
    .filter(({ type }) => type === 'partial')
    .map((file, index) => [
      name === 'pagination' && index === 0 ? name : `components/${file.name.replace(/\.hbs$/, '')}`,
      file.content,
    ])
));

const componentDocs = fileURLToPath(new URL('../content/docs/components/', import.meta.url));
const out = fileURLToPath(new URL('../public/ghostcn-previews/', import.meta.url));
const sourceOut = fileURLToPath(new URL('../lib/generated/ghostcn-component-source.json', import.meta.url));
const escape = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
const previewPattern = /^<ComponentPreview name="([a-z0-9-]+)" title="([^"\n]+)" \/>$/gm;
const usagePattern = /^```handlebars\n([\s\S]+?)\n```$/gm;
const tabPattern = /<Tab value="([^"\n]+)">\s*```handlebars\n([\s\S]+?)\n```\s*<\/Tab>/g;
const stateVariants = {
  'account-card': [
    { id: 'free-member', label: 'Free member', state: 'free' },
    { id: 'paid-member', label: 'Paid member', state: 'paid' },
    { id: 'visitor', label: 'Signed-out visitor', state: 'visitor' },
  ],
  'member-cta': [
    { id: 'visitor', label: 'Visitor', state: 'visitor', access: true },
    { id: 'members-paywall', label: 'Members paywall', state: 'visitor', access: false },
    { id: 'paid-paywall', label: 'Paid upgrade', state: 'free', access: false },
    { id: 'member', label: 'Signed-in member', state: 'free', access: true },
  ],
  'pricing-table': [
    { id: 'visitor', label: 'Visitor', state: 'visitor' },
    { id: 'free', label: 'Free member', state: 'free' },
    { id: 'paid', label: 'Paid member', state: 'paid' },
  ],
  'site-header': [
    { id: 'visitor', label: 'Visitor', state: 'visitor' },
    { id: 'member', label: 'Signed-in member', state: 'free' },
  ],
};
const docs = new Map();
const files = await readdir(componentDocs, { recursive: true });
for (const file of files.filter((file) => file.endsWith('.mdx') && path.basename(file) !== 'index.mdx')) {
  const text = (await readFile(path.join(componentDocs, file), 'utf8')).replaceAll('\r\n', '\n');
  const previews = [...text.matchAll(previewPattern)];
  const [, name, title] = previews[0] ?? [];
  if (previews.length !== 1 || name !== path.basename(file, '.mdx') || docs.has(name)) {
    throw new Error(`${file}: expected one ComponentPreview matching the page name.`);
  }
  const usage = text.split(/^## Usage\n/m)[1]?.split(/^## /m)[0] ?? '';
  const partial = name === 'pagination' ? name : `components/${name}`;
  const examples = [...usage.matchAll(usagePattern)].filter(([, example]) =>
    example.includes(`{{> "${partial}"`) || example.includes(`{{#> "${partial}"`)
  );
  if (examples.length !== 1) throw new Error(`${file}: expected one usage example calling "${partial}".`);
  const [, source] = examples[0];
  const variantsSection = text.split(/^## Variants\n/m)[1]?.split(/^## /m)[0] ?? '';
  const mdxVariants = [...variantsSection.matchAll(tabPattern)].map(([, label, tabSource]) => ({
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    label,
    source: tabSource,
  }));
  const variants = mdxVariants.length
    ? mdxVariants
    : (stateVariants[name] ?? []).map((variant) => ({ ...variant, source }));
  docs.set(name, { title, source, variants });
}

const centered = new Set([
  'author-stack', 'avatar', 'back-to-top', 'badge', 'breadcrumbs', 'button',
  'dialog', 'drawer', 'dropdown', 'load-more', 'reading-meta', 'search-trigger', 'share-buttons',
  'skip-link', 'social-links', 'tag-list', 'theme-toggle', 'toast', 'tooltip',
  'visibility-badge',
]);
const compact = new Set([
  'accordion', 'account-card', 'alert', 'author-card', 'callout', 'card',
  'checkbox', 'cookie-banner', 'copy-field', 'empty-state', 'input', 'mobile-dock', 'post-card', 'pull-quote',
  'radio-group', 'reader-controls', 'select', 'separator', 'series-nav',
  'skeleton', 'sticky-subscribe', 'subscribe-bar', 'switch', 'tabs',
  'textarea', 'timeline',
]);
const article = `<article class="ghcn-article-content preview-article">
  <h2>Start with your story</h2><p>Give readers a clear way into a longer article.</p>
  <h3>Make room for details</h3><p>Subheadings keep the reading hierarchy intact.</p>
  <h2>Keep it yours</h2><p>The links are built from your actual article headings.</p>
</article>`;
const codeSample = `<article class="ghcn-article-content preview-article">
  <pre><code class="language-handlebars">{{&gt; &quot;components/callout&quot;
    variant=&quot;tip&quot;
    heading=&quot;Out-of-the-box craft&quot;
    body=&quot;Click Copy to copy this Ghost Handlebars snippet.&quot;
}}</code></pre>
</article>`;
const gallerySample = `<article class="ghcn-article-content preview-article preview-gallery-demo">
  <figure class="kg-card kg-image-card">
    <img src="${escape(demoImage)}" alt="Abstract folded paper editorial illustration" />
    <figcaption>Click any image to inspect it in the native dialog lightbox.</figcaption>
  </figure>
  <figure class="kg-card kg-image-card">
    <img src="${escape(previewDemoContext.posts[1]?.feature_image || demoImage)}" alt="Abstract intersecting circles editorial illustration" />
    <figcaption>Use Left/Right arrow keys or Escape to navigate and dismiss.</figcaption>
  </figure>
</article>`;

const readerSample = `<article class="ghcn-article-content preview-article">
  <p>Good stories deserve comfortable typography. Click <strong>A- / A / A+</strong> or switch between <strong>Default / Sans / Mono / Serif</strong> above to preview live reader controls.</p>
</article>`;

function demoAppendix(name) {
  if (name === 'table-of-contents') return article;
  if (name === 'code-copy') return codeSample;
  if (name === 'image-lightbox') return gallerySample;
  if (name === 'reader-controls') return readerSample;
  return '';
}

function renderSample(name, root, source, baseContext, { state = 'visitor', access } = {}) {
  const context = access === undefined ? baseContext : { ...baseContext, access };
  const template = access === undefined
    ? source
    : source.replace(/^\{\{#post\}\}\s*([\s\S]*?)\s*\{\{\/post\}\}$/, '$1');
  const html = renderPreviewTemplate(partials, template, { state, context }).trim();
  if (!html || !html.includes(root.slice(1))) {
    throw new Error(`${name}: usage example did not render the registered root ${root}.`);
  }
  return html;
}

function renderDocument(manifest, example) {
  const { name, styleSlots, files } = manifest;
  // Simulate a collection page, not a post. Only the examples that enter
  // post, author, or tag contexts should inherit those objects' fields.
  const context = {
    posts: name === 'post-card' ? previewDemoContext.posts.slice(0, 1) : previewDemoContext.posts,
    pagination: previewDemoContext.pagination,
    primary_author: previewDemoContext.primary_author,
    tag: { ...previewDemoContext.primary_tag, description: 'Stories about independent publishing.', feature_image: demoImage },
  };
  const root = styleSlots.class[0];
  const appendix = demoAppendix(name);
  const samples = example.variants.length
    ? example.variants.map((variant, index) => {
        const html = renderSample(name, root, variant.source, context, variant);
        return `<div class="preview-sample" data-variant-panel="${escape(variant.id)}"${index === 0 ? '' : ' hidden'}>${html}${appendix}</div>`;
      }).join('\n    ')
    : `<div class="preview-sample">${renderSample(name, root, example.source, context)}${appendix}</div>`;
  const layout = name === 'table-of-contents' ? 'toc' : centered.has(name) ? 'inline' : compact.has(name) ? 'compact' : 'wide';
  const scripts = files.filter(({ type }) => type === 'js').map(({ name }) =>
    `<script defer src="./${escape(name)}"></script>`).join('');
  return `<!doctype html>
<html lang="en" class="auto-color">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self' data:; form-action 'none'; base-uri 'none'">
  <title>${escape(example.title)} preview</title>
  <link rel="stylesheet" href="./components.css">
  <link rel="stylesheet" href="./shell.css">
  ${scripts}
  <script defer src="./shell.js"></script>
</head>
<body>
  <main class="preview-canvas" data-layout="${layout}">
    ${samples}
    <p id="preview-feedback" role="status"></p>
  </main>
</body>
</html>`;
}

if (docs.size !== manifests.length) throw new Error('Component preview pages do not match the Ghostcn registry.');
const previews = manifests.map((manifest) => {
  const example = docs.get(manifest.name);
  if (!example) throw new Error(`Missing preview for ${manifest.name}.`);
  return [manifest.name, renderDocument(manifest, example)];
});
const componentStyles = manifests.flatMap(({ files }) => files.filter(({ type }) => type === 'style').map(({ content }) => content));
const tokens = generateThemeCss(BASE_PALETTES.doks
  ? { style: 'css', baseColor: 'doks', accentColor: 'doks', radius: '0.625rem' }
  : { style: 'css', baseColor: 'zinc', accentColor: 'ghost', radius: '0.5rem' });
const componentScripts = manifests.flatMap(({ files }) => files.filter(({ type }) => type === 'js'));
// Keep the preview and source viewer on the same registry version without
// importing the Ghostcn CLI or its dependencies into the docs application.
const componentSources = Object.fromEntries(manifests.map(({ name, files }) => {
  const doc = docs.get(name);
  const variants = (doc?.variants ?? []).map(({ id, label, source }) => ({ id, label, code: source }));
  return [
    name,
    {
      files: files.map(({ name, target, type, content }) => ({ name, target, type, content })),
      usage: doc?.source ?? '',
      variants,
    },
  ];
}));
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await mkdir(path.dirname(sourceOut), { recursive: true });
await Promise.all([
  ...previews.map(([name, html]) => writeFile(path.join(out, `${name}.html`), html)),
  ...componentScripts.map(({ name, content }) => writeFile(path.join(out, name), content)),
  ...['shell.css', 'shell.js'].map((name) => copyFile(new URL(`./preview-assets/${name}`, import.meta.url), path.join(out, name))),
  writeFile(path.join(out, 'components.css'), [tokens, ...componentStyles].join('\n')),
  writeFile(sourceOut, JSON.stringify(componentSources)),
]);
console.log(`Built ${previews.length} Ghostcn component previews.`);
