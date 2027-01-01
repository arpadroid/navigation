# README - **_`@arpadroid/navigation`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/navigation) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/navigation/issues) | 📋 [Custom Elements](custom-elements.json) | 🤝 [Contributing](#contributing)

Web components for links, lists, menus, accordion navigation, and collapsible side navigation. The package ships a browser ESM bundle, TypeScript declarations, composed themes and assets, translations, and a custom-elements manifest.

<details class="toc">
<summary><strong>📑 Table Of Contents</strong></summary>

- [Features](#-features)
- [Installation](#installation)
- [Quick Start](#-quick-start)
- [Public API](#-public-api)
- [Module Format and Types](#-module-format-and-types)
- [Development](#-development)
- [Contributing](#contributing)
- [License](#-license)

</details>

## ✨ Features

🧭 **Navigation Components** - Vertical, horizontal, menu, icon-menu, and side-navigation layouts<br>
🔗 **Route-aware Links** - Integrates with the Arpadroid router, resources, URL parameters, and selected state<br>
📚 **Nested Menus** - Supports nested `nav-link` trees and accordion behavior<br>
🧩 **Custom Elements** - Use registered tags or the exported JavaScript classes<br>
🎨 **Composed Themes** - The default CSS includes required UI/list styles and Material Symbols assets<br>
🔧 **Typed API** - Resolves navigation configuration types from the package root

<div id="installation"></div>

## 📦 Installation

```bash
npm install @arpadroid/navigation
```

Node.js 22.22 or newer and npm 10.9.3 or newer are supported. Runtime rendering requires a browser or browser-like environment with Custom Elements and DOM APIs.

The peer packages are `@arpadroid/context`, `@arpadroid/i18n`, `@arpadroid/lists`, `@arpadroid/resources`, `@arpadroid/services`, `@arpadroid/tools`, and `@arpadroid/ui`.

## 🚀 Quick Start

Import the root module to register the public custom elements:

```javascript
import '@arpadroid/navigation';
import '@arpadroid/navigation/themes/default/default.min.css';

const navigation = document.createElement('nav-list');
navigation.setConfig({
    links: [
        { id: 'home', label: 'Home', link: '/' },
        { id: 'settings', label: 'Settings', link: '/settings' }
    ]
});

document.body.append(navigation);
```

The same component can be declared in HTML:

```html
<nav-list>
    <nav-link link="/" label="Home"></nav-link>
    <nav-link link="/settings" label="Settings"></nav-link>
</nav-list>
```

Classes are available from the same root entry:

```javascript
import {
    Accordion,
    NavList,
    NavLink,
    ArpaLink,
    IconMenu,
    NavButton,
    SideNav,
    SideNavButton,
    NavMenu
} from '@arpadroid/navigation';

customElements.get('nav-list'); // NavList
```

Load the mobile additions after the default theme when needed:

```javascript
import '@arpadroid/navigation/themes/default/default.min.css';
import '@arpadroid/navigation/themes/mobile/mobile.min.css';
```

The default stylesheet is composed during the Arpadroid module build. It includes the required UI and lists styles plus the outlined Material Symbols font rule; consumers do not need CSS `@import` directives or separate shared-theme copies.

## 📖 Public API

### Root Exports

- `Accordion` - Accordion controller for a node and its descendants
- `NavList` - Navigation list registered as `nav-list`
- `NavLink` - Route-aware list link registered as `nav-link`
- `ArpaLink` - Generic link component registered as `arpa-link`
- `IconMenu` - Icon-triggered navigation menu registered as `icon-menu`
- `NavButton` - Navigation button registered as `nav-button`
- `SideNav` - Collapsible side navigation registered as `side-nav`
- `SideNavButton` - Side-navigation button registered as `side-nav-button`
- `NavMenu` - Menu list registered as `nav-menu`

The custom-element package registration has intentional side effects. Existing registrations are preserved.

### Types

The root type entry exports `IconMenuConfigType`, `NavLinkConfigType`, `NavListConfigType`, and `SelectedCallbackPayloadType`.

```typescript
import { NavList, type NavListConfigType } from '@arpadroid/navigation';

const config: NavListConfigType = {
    variant: 'horizontal',
    links: [{ id: 'docs', label: 'Documentation', link: '/docs' }]
};

const navigation = new NavList(config);
```

### Assets and Metadata

- Default theme: `@arpadroid/navigation/themes/default/default.min.css`
- Mobile additions: `@arpadroid/navigation/themes/mobile/mobile.min.css`
- UI fonts and the outlined Material Symbols font are included for the default theme
- Custom Elements Manifest: `custom-elements.json` in the installed package
- Build configuration: `@arpadroid/navigation/arpadroid.config`

## 🎯 Module Format and Types

The package is ESM-only (`"type": "module"`). JavaScript is provided through the bundled root entry, and TypeScript resolves declarations through the `exports` map. No CommonJS entry or Node.js server-side DOM shim is provided.

## 🧑‍💻 Development

```bash
npm ci
npm run clean
npm install --dry-run=false
npm run build
npm run check:types
npm run lint
npm test
```

The `clean` command removes installed dependencies and the lockfile. Reinstall before running later gates. `prepublishOnly` performs that reinstall and runs the build, type, lint, and browser test gates.

<div id="contributing"></div>

## 🤝 Contributing

Open an [issue](https://github.com/arpadroid/navigation/issues/new) describing a proposed change before starting significant implementation work. Pull requests should include focused tests and update the public contract when exports or custom elements change.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.
