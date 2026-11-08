import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Use the same released renderer and component files as Ghostcn's playground.
const require = createRequire(import.meta.url);
const packageRoot = process.env.GHOSTCN_PREVIEW_PACKAGE
  ? path.resolve(process.env.GHOSTCN_PREVIEW_PACKAGE)
  : path.dirname(require.resolve('ghostcn/package.json'));
const fromPackage = (file) => require(path.join(packageRoot, 'dist', file));
const { demoImage, previewDemoContext, renderPreviewTemplate } = fromPackage('utils/preview-renderer.js');
const { BASE_PALETTES, generateThemeCss } = fromPackage('utils/theme.js');
const registry = fromPackage('registry/index.json');
const manifests = registry.map(({ name }) => fromPackage(`registry/components/${name}.json`));
const partials = Object.fromEntries(manifests.map(({ name, files }) => [
  name === 'pagination' ? name : `components/${name}`,
  files.find(({ type }) => type === 'partial').content,
]));

const componentDocs = fileURLToPath(new URL('../content/docs/components/', import.meta.url));
const out = fileURLToPath(new URL('../public/ghostcn-previews/', import.meta.url));
const sourceOut = fileURLToPath(new URL('../lib/generated/ghostcn-component-source.json', import.meta.url));
const escape = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
const previewPattern = /^<ComponentPreview name="([a-z0-9-]+)" title="([^"\n]+)" \/>$/gm;
const usagePattern = /^```handlebars\n([\s\S]+?)\n```$/gm;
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
  const examples = [...usage.matchAll(usagePattern)].filter(([, example]) => example.includes(`{{> "${partial}"`));
  if (examples.length !== 1) throw new Error(`${file}: expected one usage example calling "${partial}".`);
  const [, source] = examples[0];
  docs.set(name, { title, source });
}

const centered = new Set(['badge', 'button', 'tag-list']);
const compact = new Set(['alert', 'author-card', 'card', 'input', 'post-card']);
const article = `<article class="ghcn-article-content preview-article">
  <h2>Start with your story</h2><p>Give readers a clear way into a longer article.</p>
  <h3>Make room for details</h3><p>Subheadings keep the reading hierarchy intact.</p>
  <h2>Keep it yours</h2><p>The links are built from your actual article headings.</p>
</article>`;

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
  const html = renderPreviewTemplate(partials, example.source, { context }).trim();
  const root = styleSlots.class[0];
  if (!html || !html.includes(root.slice(1))) {
    throw new Error(`${name}: usage example did not render the registered root ${root}.`);
  }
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
    <div class="preview-sample">${html}${name === 'table-of-contents' ? article : ''}</div>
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
const componentSources = Object.fromEntries(manifests.map(({ name, files }) => [
  name,
  files.map(({ name, target, type, content }) => ({ name, target, type, content })),
]));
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
