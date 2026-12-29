/**
 * @typedef {import('./navButton.types.js').NavButtonConfigType} NavButtonConfigType
 * @typedef {import('../navLink/navLink.types.js').NavLinkConfigType} NavLinkConfigType
 * @typedef {import('@arpadroid/lists').ListItem} ListItem
 * @typedef {import('../navList/navList.js').default} NavList
 * @typedef {import('@arpadroid/ui').ArpaZone} ArpaZone
 */
import { mergeObjects, classNames, defineCustomElement, $attr } from '@arpadroid/tools';
import { Button } from '@arpadroid/ui';
import Accordion from '../accordion/accordion.js';
import NavLink from '../navLink/navLink.js';

const html = String.raw;
class NavButton extends Button {
    /** @type {NavButtonConfigType} */
    _config = this._config;
    /** @type {NavLink[] } */

    /**
     * Returns default config.
     * @returns {NavButtonConfigType}
     */
    getDefaultConfig() {
        this.bind('preProcessNode');
        /** @type {NavButtonConfigType} */
        const conf = {
            buttonClass: 'navButton__button arpaButton__button',
            classNames: ['navButton'],
            menuPosition: 'bottom',
            navType: 'combo',
            rhsIcon: 'chevron_left',
            closeOnClick: true,
            closeOnBlur: true,
            hasTabIndex: false,
            links: [],
            popover: 'auto',
            tooltip: '',
            navClass: '',
            buttonAttributes: { popovertarget: 'navList-{id}' },
            nodesConfig: {
                nav: { canRender: true },
                content: { isContent: false }
            }
        };
        return mergeObjects(super.getDefaultConfig(), conf);
    }

    close() {
        this.navigation?.hidePopover();
    }

    open() {
        this.navigation?.showPopover();
    }

    $preInitialize() {
        this.linksFrag = document.createDocumentFragment();
        this.initialLinks = Array.from(this.querySelectorAll('nav-link'));

        this.initialLinks
            .filter(link => link instanceof HTMLElement)
            .forEach(link => this.preProcessNode(link));
        this.linksFrag.append(...this.initialLinks);
    }

    ////////////////////
    // #region Get
    ////////////////////

    getAriaLabel() {
        return this.getProp('button-aria') || this.getProp('button-label') || this.getProp('tooltip');
    }

    /**
     * Pre-processes the node before adding it to the list.
     * @param {HTMLElement | ListItem | undefined} [node]
     * @returns {HTMLElement | ListItem | undefined}
     * @throws {Error} If node is undefined.
     */
    preProcessNode(node) {
        this.hasCombo() && node?.classList.add('comboBox__item');
        !this.getProp('has-tab-index') &&
            node &&
            Array.from(node.querySelectorAll('a, button')).forEach(node =>
                node.setAttribute('tabindex', '-1')
            );
        return node;
    }

    getId() {
        return this.getProp('id') || 'IconMenu-' + Math.random().toString(36).substr(2, 9);
    }

    getNavigationClass() {
        return this.getClassName('navigation');
    }

    hasCombo() {
        return this.getNavType() === 'combo';
    }

    hasAccordion() {
        return this.getNavType() === 'accordion';
    }

    getNavType() {
        return this.getProp('navType') || 'combo';
    }

    // #endregion Get

    ////////////////////
    // #region Set
    ////////////////////

    /**
     * Sets the navigation type.
     * @param {'combo' | 'accordion' | 'none'} type
     */
    setNavType(type) {
        this._config.navType = type;
    }

    /**
     * Sets the links for the navigation.
     * @param {NavLinkConfigType[]} links
     */
    setLinks(links) {
        this._config.links = links;
    }
    // #endregion Set

    /////////////////////
    // #region Rendering
    /////////////////////

    getTemplateVars() {
        return {
            ...super.getTemplateVars(),
            id: this.getId()
        };
    }

    $renderTemplate() {
        return html`
            ${super.$renderTemplate()}
            <arpa-node
                tag="nav-list"
                name="nav"
                is-content
                id="navList-{id}"
                popover="{popover}"
                filter-resource-id="{filterResourceId}"
                filter-id="{filterId}"
                class="${classNames(
                    ...(this.getArrayProp('button-classes') || []),
                    this.getNavigationClass(),
                    this.hasCombo() && 'comboBox',
                    this.getProp('nav-class')
                )}"
                ${$attr({ useRouter: this.hasProp('useRouter') })}
            ></arpa-node>
        `;
    }

    // #endregion Rendering

    ////////////////////
    // #region Lifecycle
    ////////////////////

    async $initializeNodes() {
        await super.$initializeNodes();
        this._initializeNavigation();
        return true;
    }

    /**
     * @param {ArpaZone} zone
     * @param {NodeList | Node[]} children
     * @returns {Promise<import('@arpadroid/ui').ArpaElementContentNodeType>}
     */
    async getZoneTarget(zone, children = []) {
        this.preprocessChildren(children);
        await this.waitForNodes();
        const target = this.nodes.nav;
        return target;
    }

    /**
     * @param {NodeList | Node[]} children
     */
    preprocessChildren(children = []) {
        [...children].forEach(node => {
            if (node instanceof HTMLElement && node instanceof NavLink) {
                if (this.navigation) {
                    node._config.list = this.navigation;
                }
                this.preProcessNode(node);
            }
            return node;
        });
    }

    async _initializeNavigation() {
        const { links = [] } = this._config;
        this.navigation = /** @type {NavList} */ (this.nodes.nav);
        if (!this.navigation) {
            this.navigation = /** @type {NavList} */ (this.nodes.nav);
        }
        if (!this.navigation) return;
        await this.navigation?.onRendered?.();
        this.initialLinks?.length && this.navigation.append(...this.initialLinks);
        // @ts-ignore
        this.navigation?.setPreProcessNode?.(this.preProcessNode);
        links?.length && this.navigation.setItems(links, true);
        this.hasAccordion() && this._initializeAccordion();
        return true;
    }

    getInputComboConfig() {
        const defaults = {
            closeOnClick: this.hasProp('closeOnClick'),
            closeOnBlur: this.hasProp('closeOnBlur'),
            position: {
                position: this.hasProp('menuPosition') && this.getProp('menuPosition')
            },
            containerSelector: 'nav-link'
        };
        return mergeObjects(defaults, this._config?.inputComboConfig || {});
    }

    async _initializeAccordion() {
        if (this.accordion || !this.navigation) return;
        this.accordion = new Accordion(this, {
            contentSelector: 'nav-list',
            itemSelector: '.navLink, .navButton',
            handlerSelector: '.navButton > button',
            isCollapsed: true
        });
    }
}

defineCustomElement('nav-button', NavButton);

export default NavButton;
