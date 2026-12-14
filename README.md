<div align="center">

<br />

# ghostcn / docs

### The official documentation for **ghostcn**, the `shadcn/ui` for Ghost CMS themes.

Guides, references, and recipes for installing clean, copy-pasteable Handlebars partials and stylesheets into any Ghost theme.

<br />

[![npm version](https://img.shields.io/npm/v/ghostcn?color=6366f1&style=flat-square)](https://www.npmjs.com/package/ghostcn)
[![npm downloads](https://img.shields.io/npm/dm/ghostcn?color=3b82f6&style=flat-square)](https://www.npmjs.com/package/ghostcn)
[![Ghost](https://img.shields.io/badge/Ghost-%3E%3D5.0.0-15171a?style=flat-square)](https://ghost.org)
[![gscan](https://img.shields.io/badge/gscan-100%25%20valid-22c55e?style=flat-square)](https://gscan.ghost.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](#license)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-a855f7?style=flat-square)](#contributing)

[Main Repository](https://github.com/Geekbits-Org/ghost-ui)
&nbsp;&nbsp;|&nbsp;&nbsp;
[npm Package](https://www.npmjs.com/package/ghostcn)
&nbsp;&nbsp;|&nbsp;&nbsp;
[Report an Issue](https://github.com/Geekbits-Org/doks/issues)
&nbsp;&nbsp;|&nbsp;&nbsp;
[Contribute](#contributing)

<br />

</div>

---

## Table of Contents

- [About This Repository](#about-this-repository)
- [What Is ghostcn?](#what-is-ghostcn)
- [Why It Exists](#why-it-exists)
- [Feature Overview](#feature-overview)
- [Ten Second Tour](#ten-second-tour)
- [How It Works](#how-it-works)
- [Component Catalog](#component-catalog)
- [What These Docs Cover](#what-these-docs-cover)
- [Running the Docs Locally](#running-the-docs-locally)
- [Contributing](#contributing)
- [Writing Standards](#writing-standards)
- [Related Repositories](#related-repositories)
- [License](#license)

---

## About This Repository

This repository, **doks**, is the home of the documentation for [**ghostcn**](https://github.com/Geekbits-Org/ghost-ui). It is intentionally separate from the main project so that documentation can evolve on its own schedule, accept contributions from people who never touch the CLI source, and stay easy to review.

| | |
| :--- | :--- |
| **This repository** | Documentation, guides, references, and examples |
| **Source of truth for the product** | [`Geekbits-Org/ghost-ui`](https://github.com/Geekbits-Org/ghost-ui) |
| **Package on npm** | [`ghostcn`](https://www.npmjs.com/package/ghostcn) |
| **Audience** | Ghost theme developers, from first-timers to agencies shipping themes at scale |

If you want to change how ghostcn behaves, head to the main repository. If you want to change how ghostcn is *explained*, you are in the right place.

---

## What Is ghostcn?

**ghostcn** brings the modern component distribution model to **Ghost CMS**.

Instead of installing heavy plugins or monolithic npm modules that lock down your markup, ghostcn drops clean, production-ready **Handlebars (`.hbs`) partials** and **CSS** straight into your theme repository.

> **You own the code. You customize the classes. Zero vendor lock-in.**

Once a component is installed, it is just files in your theme. There is no runtime dependency, no hidden abstraction, and nothing to upgrade out from under you.

---

## Why It Exists

Ghost theme development has long meant one of two things: write every common block from scratch, or copy snippets between projects and slowly lose track of which version is which. ghostcn fixes that with a workflow developers already know and trust.

| The old way | The ghostcn way |
| :--- | :--- |
| Hunt for snippets across old projects | `npx ghostcn add newsletter-form` |
| Hand-wire the Members API attributes | Native Ghost attributes already in place |
| Hope the theme passes validation | Every component passes `gscan` with 0 errors |
| Depend on a package you cannot edit | Plain `.hbs` and `.css` files you fully own |
| Need internet to scaffold | Bundled offline registry, works anywhere |

---

## Feature Overview

<table>
<tr>
<td width="50%" valign="top">

**Theme-native installation**

Raw Handlebars partials and CSS land directly in your theme folders, in the paths you choose.

</td>
<td width="50%" valign="top">

**Zero latency**

A bundled offline registry means installs are fast and work even without a connection.

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Interactive multi-select**

Run `npx ghostcn add` with no arguments and batch-install several components from a checklist.

</td>
<td width="50%" valign="top">

**Tailwind or vanilla CSS**

Pre-styled with utility classes, or full vanilla stylesheets built on Ghost CSS custom properties.

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Ghost Members API support**

Native attributes such as `data-members-form="subscribe"` and Portal checkout triggers are built in.

</td>
<td width="50%" valign="top">

**100% gscan validated**

Every component follows Ghost theme guidelines and clears the official validator with zero errors.

</td>
</tr>
</table>

---

## Ten Second Tour

From the root of any Ghost theme:

```bash
# 1. Set up your theme (creates components.json)
npx ghostcn init

# 2. See what is available
npx ghostcn list

# 3. Install something
npx ghostcn add newsletter-form
```

Then use it in a template:

```handlebars
{{!-- Newsletter Form --}}
{{> "components/newsletter-form" title="Subscribe to our Newsletter"}}
```

That is the entire loop. Initialize once, add what you need, and include it like any other partial.

---

## How It Works

```mermaid
flowchart LR
    A[Run npx ghostcn add] --> B[Bundled offline registry]
    B --> C[Read components.json aliases]
    C --> D[Write .hbs partial to partials path]
    C --> E[Write .css file to styles path]
    D --> F[Include with partial syntax in your templates]
    E --> F
    F --> G[Edit freely. You own every line.]
```

The `init` command writes a small `components.json` file that tells ghostcn where your partials and styles live:

```json
{
  "style": "tailwind",
  "aliases": {
    "partials": "partials/components",
    "styles": "assets/css/components"
  }
}
```

Change those paths and every future install follows them.

---

## Component Catalog

The components documented in this repository, and the files each one installs:

| Component | What it does | Installs |
| :--- | :--- | :--- |
| **`newsletter-form`** | Native Ghost members subscription form with success and error states | `newsletter-form.hbs`<br />`newsletter-form.css` |
| **`pricing-table`** | Membership tiers (Free, Monthly, Annual) with native Portal checkout triggers | `pricing-table.hbs`<br />`pricing-table.css` |
| **`author-card`** | Author bio box with avatar, biography, social links, and post counts | `author-card.hbs`<br />`author-card.css` |
| **`post-card`** | Post loop preview card with feature image, tags, excerpt, and reading time | `post-card.hbs`<br />`post-card.css` |

<details>
<summary><strong>Usage snippets for every component</strong></summary>

<br />

```handlebars
{{!-- Newsletter Form --}}
{{> "components/newsletter-form" title="Subscribe to our Newsletter"}}

{{!-- Pricing and Membership Table --}}
{{> "components/pricing-table" title="Choose your membership plan"}}

{{!-- Author Card --}}
{{#primary_author}}
    {{> "components/author-card"}}
{{/primary_author}}

{{!-- Post Loop --}}
{{#foreach posts}}
    {{> "components/post-card"}}
{{/foreach}}
```

</details>

---

## What These Docs Cover

| Area | What you will find |
| :--- | :--- |
| **Getting started** | Requirements, initializing a theme, and your first component |
| **CLI reference** | Every command and flag: `init`, `list`, `add`, and the `-y` non-interactive option |
| **Configuration** | The `components.json` schema, style choices, and path aliases |
| **Components** | Per-component guides with parameters, markup structure, and customization notes |
| **Styling** | Working with Tailwind utilities or the vanilla CSS and Ghost custom properties |
| **Members and Portal** | How subscription forms and checkout triggers connect to Ghost |
| **Validation** | Keeping your theme clean with `gscan` |
| **Troubleshooting** | Common problems and their fixes, including stale `npx` caches |

### CLI at a glance

| Command | Purpose |
| :--- | :--- |
| `npx ghostcn init` | Create `components.json` in a Ghost theme |
| `npx ghostcn init -y` | Same, using default paths with no prompts |
| `npx ghostcn list` | List every component in the registry |
| `npx ghostcn add` | Pick components interactively from a checklist |
| `npx ghostcn add <name>` | Install a specific component |
| `npx ghostcn add <name> -y` | Install and overwrite existing files without prompting |

> **Requirement:** `init` must be run from the root of a Ghost theme, meaning a folder whose `package.json` contains an `engines.ghost` field.

### Quick fix: stale version

If you previously ran an older release, `npx` may serve it from cache. Force the latest:

```bash
npx ghostcn@latest <command>
```

---

## Running the Docs Locally

> The exact toolchain depends on how this site is built. Replace the commands below with your project's real scripts if they differ.

```bash
# Clone the repository
git clone https://github.com/Geekbits-Org/doks.git
cd doks

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Open the local URL printed in your terminal. Pages reload as you edit.

---

## Contributing

Documentation improvements are some of the most valuable contributions a project can get, and you do not need to write any code to make one.

**Good first contributions**

- Fix a typo, broken link, or unclear sentence
- Add a missing example or a real-world recipe
- Improve a troubleshooting entry after solving a problem yourself
- Document a behavior you had to discover by trial and error

**Workflow**

1. Fork this repository and create a branch from `main`.
2. Make your change and preview it locally.
3. Run through the [writing standards](#writing-standards) below.
4. Open a pull request describing what changed and why.

Found something wrong but do not have time to fix it? [Open an issue](https://github.com/Geekbits-Org/doks/issues) and describe what you expected versus what the docs said.

> If the problem is in the tool itself rather than the documentation, please report it in [`Geekbits-Org/ghost-ui`](https://github.com/Geekbits-Org/ghost-ui/issues) instead.

---

## Writing Standards

Consistent docs are easier to trust. Please follow these when contributing.

| Principle | In practice |
| :--- | :--- |
| **Lead with the outcome** | Start each page with what the reader will accomplish |
| **Show, then explain** | Put a working example first, commentary after |
| **Copy-paste ready** | Every code block should run as written |
| **Be precise** | Use exact command names, file names, and paths in `code` formatting |
| **Stay current** | Match the behavior of the latest published `ghostcn` release |
| **Keep it plain** | Short sentences, active voice, no filler or hype |
| **Verify claims** | Do not document a feature you have not confirmed against the source |

---

## Related Repositories

| Repository | Role |
| :--- | :--- |
| [**Geekbits-Org/ghost-ui**](https://github.com/Geekbits-Org/ghost-ui) | The ghostcn CLI, component registry, and example theme |
| [**Geekbits-Org/doks**](https://github.com/Geekbits-Org/doks) | This repository: the documentation |

For context on the main project layout:

```
ghost-ui/
├── packages/
│   └── cli/                # ghostcn CLI (Commander, Prompts, TypeScript, tests)
├── registry/
│   ├── index.json          # Registry catalog index
│   └── components/         # Component manifests and templates
├── example-theme/          # Sample Ghost theme showing integration
└── .github/workflows/      # Automated CI pipeline
```

---

## License

Released under the **MIT License**. See the main repository's [LICENSE](https://github.com/Geekbits-Org/ghost-ui/blob/main/LICENSE) for details.

<br />

<div align="center">

**Built by [Geekbits Org](https://github.com/Geekbits-Org)**

Own your markup. Ship faster. Keep Ghost themes clean.

</div>
