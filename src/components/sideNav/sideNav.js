/**
 * @typedef {import('./sideNav.types.js').SideNavConfigType} SideNavConfigType
 * @typedef {import('../navButton/navButton.js').default} NavButton
 * @typedef {import('@arpadroid/ui').IconButton} IconButton
 * @typedef {import('@arpadroid/ui').Tooltip} Tooltip
 * @typedef {import('./sideNavButton.js').default} SideNavButton
 */
import { observerMixin, dummySignal, dummyListener, defineCustomElement } from '@arpadroid/tools';
import { ArpaElement } from '@arpadroid/ui';
import Accordion from '../accordion/accordion.js';

const html = String.raw;

class SideNav extends ArpaElement {
    /** @type {SideNavConfigType} */
    _config = this._config;

    /**
     * Creates a new NavList.
     * @param {SideNavConfigType} [config]
     */
    constructor(config = {}) {
        super(config);
        this.bind('_onTooltipTargetUpdate', 'onClosed');
        this.signal = dummySignal;
        this.on = dummyListener;
        observerMixin(this);
    }
    /**
     * Default component config.
     * @returns {SideNavConfigType}
     */
    getDefaultConfig() {
        /** @type {SideNavConfigType} */
        const conf = {
            className: 'sideNav',
            collapsedClass: 'sideNav--collapsed',
            collapsingClass: 'sideNav--collapsing',
            classNames: ['sideNav--collapsing sideNav--collapsed'],
            icon: 'menu',
            expandIcon: 'expand_more',
            collapseIcon: 'chevron_left',
            accordion: {
                enabled: true,
                config: {
                    contentSelector: '.navList',
                    itemSelector: '.navLink, .navButton',
                    handlerSelector: '.navButton > button',
                    isCollapsed: true
                }
            }
        };
        return super.getDefaultConfig(conf);
    }

    $renderTemplate() {
        return html`
            <arpa-node name="header">
                <arpa-node name="titleContainer">
                    <arpa-node name="title" tag="h2"></arpa-node>
                    <arpa-node
                        name="toggleButton"
                        tag="nav-link"
                        must-render
                        icon="{icon}"
                        icon-right="{expandIcon}"
                        on-click="{toggleNav}"
                        aria-label="{toggleTooltip()}"
                    >
                    </arpa-node>
                </arpa-node>
                <arpa-node name="headerContent"> </arpa-node>
            </arpa-node>

            <arpa-node name="links" must-render is-content></arpa-node>
            <arpa-node name="footer">
                <arpa-node name="footerContent"></arpa-node>
            </arpa-node>
        `;
    }

    open() {
        this.classList.remove(this.getProp('collapsedClass'));
        this.classList.remove(this.getProp('collapsingClass'));

        this.classList.add('sideNav--expanding');
        setTimeout(() => this.classList.remove('sideNav--expanding'), 1000);
        this.updateTooltip();
    }

    close() {
        this.addEventListener('transitionend', this.onClosed);
        requestAnimationFrame(() => {
            this.classList.add(this.getProp('collapsingClass'));
            this.updateTooltip();
        });
    }

    onClosed() {
        this.classList.add(this.getProp('collapsedClass'));
        this.removeEventListener('transitionend', this.onClosed);
    }

    updateTooltip() {
        const toggleButton = /** @type {IconButton | undefined} */ (this.getNode('toggleButton'));
        const tooltipText = this.getToggleTooltip();
        toggleButton?.setProp('tooltip', tooltipText);
        toggleButton?.setAttribute('aria-label', tooltipText);
        toggleButton?.setAttribute('label', tooltipText);
    }

    /**
     * Toggles the navigation menu.
     * @param {Event} _event
     */
    toggleNav(_event) {
        const className = this.getProp('collapsedClass');
        if (!className) return;

        if (this.classList.contains(className)) {
            this.open();
        } else {
            this.close();
        }
    }

    getToggleTooltip() {
        const className = this.getProp('collapsingClass');
        if (!className) return 'Collapse';
        return this.classList.contains(className) ? 'Expand' : 'Collapse';
    }

    hasAccordion() {
        return this.hasProp('has-accordion') || this._config.accordion?.enabled;
    }

    async $onComplete() {
        this._initializeAccordion();
        this._initializeTooltip();
        return true;
    }

    _initializeTooltip() {
        const linksNode = /** @type {HTMLElement} */ (this.getNode('links'));
        const tooltip = /** @type {Tooltip} */ (document.createElement('arpa-tooltip'));
        tooltip.setConfig({
            content: 'Thumbnails tooltip',
            classNames: ['sideNav__tooltip'],
            handler: linksNode,
            position: 'cursor',
            hasCursorPosition: true,
            cursorTooltipPosition: this.classList.contains('sideNav--right') ? 'left' : 'right',
            cursorPositionAxis: 'y',
            onMouseTargetUpdate: this._onTooltipTargetUpdate
        });
        this.tooltip = tooltip;
        this.appendChild(tooltip);
    }

    /**
     * Updates the tooltip position based on the target element.
     * @param {HTMLElement} target
     */
    _onTooltipTargetUpdate(target) {
        const tagName = target?.tagName.toLowerCase();
        const tags = ['button', 'a'];
        if (!tags.includes(tagName || '')) return;
        let content =
            target.querySelector('.arpaButton__content, .listItem__content')?.textContent?.trim() || ' ';

        const sideNavButton = /** @type {SideNavButton} */ (target.closest('side-nav-button'));
        if (sideNavButton) {
            const parentContent = sideNavButton.getContentNode()?.textContent?.trim();
            if (parentContent && parentContent !== content) {
                content = `${parentContent} / ${content}`;
            }
        }

        this.tooltip?.setContent(content);
    }

    async _initializeAccordion() {
        await this.onNodesReady();
        if (!this.hasAccordion()) return;
        const links = /** @type {HTMLElement} */ (this.nodes.links);
        if (!this.accordion && links) {
            this.accordion = new Accordion(links, this._config.accordion?.config);
        }
    }
}

defineCustomElement('side-nav', SideNav);

export default SideNav;
