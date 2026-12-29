/**
 * @typedef {import('./navLink.types.js').NavLinkConfigType} NavLinkConfigType
 * @typedef {import('@arpadroid/services').Router} Router
 * @typedef {import('../navList/navList.js').default} NavList
 * @typedef {import('@arpadroid/resources').ListResource} ListResource
 * @typedef {import('@arpadroid/resources').ListFilter} ListFilter
 */
import { renderNode, editURL, mergeObjects, attr, sanitizeURL, mechanize } from '@arpadroid/tools';
import { defineCustomElement, getAttributesWithPrefix, getURLParam } from '@arpadroid/tools';
import { ListItem } from '@arpadroid/lists';
import { getService } from '@arpadroid/context';
import { getResource } from '@arpadroid/resources';

const html = String.raw;
class NavLink extends ListItem {
    /** @type {NavLinkConfigType} */
    _config = this._config;
    /** @type {NavList} */
    list = this.list;

    // #region Setup

    /**
     * Gets the default config for the component.
     * @returns {NavLinkConfigType}
     */
    getDefaultConfig() {
        this.bind('onRouteChange');
        /** @type {NavLinkConfigType} */
        const conf = {
            link: '',
            role: '',
            className: 'listItem',
            listSelector: 'nav-menu, nav-list',
            classNames: ['navLink'],
            selected: false,
            handlerAttributes: {},
            tooltipPosition: 'left'
        };
        return mergeObjects(super.getDefaultConfig(), conf);
    }

    grabList() {
        const list = super.grabList();
        list && this.initializeFilter();
        return list;
    }

    register() {
        const id = this.getId();
        const payload = { id, ...this.getPayload() };
        this.listResource?.registerItem(payload, this);
    }

    $initialize() {
        const { router } = this._config;
        this.router = /** @type {Router} */ (router || getService('router'));
        this.router?.on('route_changed', this.onRouteChange);
    }

    initializeFilter() {
        if (this.filterResource) return;
        const filterResourceId = this.list?.getProp('filterResourceId');
        const filterId = this.list?.getProp('filterId');
        if (!filterResourceId || !filterId) return;
        this.filterResource = /** @type {ListResource} */ (getResource(filterResourceId));
        this.filter = /** @type {ListFilter} */ (this.filterResource?.getFilter(filterId));
    }

    _initializeContent() {
        /** @type {NavLink[]} */
        this.linkNodes = [];
        const children = Array.from(this.querySelectorAll(':scope > nav-link'));
        for (const child of children) {
            if (child.tagName?.toLowerCase() === 'nav-link') {
                this.linkNodes.push(/** @type {NavLink} */ (child));
                child.remove();
            }
        }
        super._initializeContent();
    }

    handleInternalLinks(linkNodes = this.linkNodes) {
        if (!this.linkNode || !linkNodes?.length) return;
        const id = 'nav--' + this.getId();
        const navList = /** @type {NavList} */ (
            renderNode(html`<nav-list class="navLink__navList" id="${id}"></nav-list>`)
        );
        if (navList) {
            this.appendChild(navList);
            navList.append(...linkNodes);
        }
    }

    // #endregion

    // #region Get

    getId() {
        return this.link ? 'nav-link-' + mechanize(this.link) : undefined;
    }

    getLink() {
        const param = this.filter?.getUrlName() || this.getParamName();
        const value = this.getParamValue();
        const clear = this.getParamClear();
        let link = this.getProp('link');
        if (param && typeof value !== 'undefined') {
            /** @type {Record<string, unknown>} */
            const params = { [param]: value };
            clear?.forEach(param => (params[param] = undefined));
            if (value === '') {
                params[param] = undefined;
            }
            link = editURL(location.href, params);
        }
        return link;
    }

    /**
     * Returns the name of the parameter to set when the link is clicked.
     * @returns {string}
     */
    getParamName() {
        const paramName = this.list?.getProp?.('param-name') || this.getProp('param-name');
        return paramName;
    }

    /**
     * Returns the value of the parameter to set when the link is clicked.
     * @returns {string}
     */
    getParamValue() {
        const val = this.getProp('param-value');
        if (!val && this.hasProp('param-value')) return '';
        return val;
    }

    /**
     * Returns the list of parameters to clear when the link is clicked.
     * @returns {string[]}
     */
    getParamClear() {
        const arr = this.list?.getArrayProp?.('param-clear') || this.getArrayProp('param-clear');
        return (Array.isArray(arr) && arr) || [];
    }

    getAriaCurrent() {
        if (this.hasProp('selected')) return 'location';
        if (this.isSelected()) return 'page';
    }

    getDivider() {
        if (this.list) {
            return this.list?.getVariant?.() === 'horizontal' && this.getListDivider();
        }
        return this._config?.divider;
    }

    getListDivider() {
        return this.list.hasZone('divider') || this.list?.getProp('divider');
    }

    // #endregion Get

    // #region Has

    hasRouter() {
        return this.list?.hasProp?.('use-router') || this.hasAttribute('use-router');
    }

    /**
     * Checks if the link is selected.
     * @returns {boolean} If the link is selected.
     */
    isSelected() {
        this.nav = /** @type {NavList} */ (this.list);
        let isSelected = false;
        const paramName = this.getParamName();
        /** @type {string|undefined} */
        let paramValue = this.getParamValue();
        if (this.link) {
            if (typeof paramValue !== 'undefined') {
                paramValue = paramValue || undefined;
                if (this.filter) {
                    isSelected = this.filter.getValue() === paramValue;
                } else {
                    isSelected = getURLParam(paramName) === paramValue;
                }
            } else {
                const path = sanitizeURL(this.link);
                const currentPath = sanitizeURL(window.parent.location.href);
                isSelected = path === currentPath;
            }
        }

        return isSelected;
    }

    // #endregion Has

    // #region Render

    getWrapperAttr() {
        const { action, handlerAttributes } = this._config;
        const parentAttributes = getAttributesWithPrefix(this, 'handler-') ?? {};
        /** @type {ReturnType<ListItem['getWrapperAttr']> & Record<string, unknown>} */
        const attr = {
            ...super.getWrapperAttr(),
            ...handlerAttributes,
            ...parentAttributes,
            ariaCurrent: '{getAriaCurrent()}',
            ariaLabel: '{label}',
            onClick: '{onLinkClick}'
        };
        if (this.list && !action) {
            attr.role = 'menuitem';
        }
        return attr;
    }

    $renderBlueprint() {
        return html`
            ${super.$renderBlueprint()}
            <arpa-node
                can-render="tooltip"
                tag="arpa-tooltip"
                name="tooltip"
                handler="a"
                class="navLink__tooltip"
                position="{tooltipPosition}"
            ></arpa-node>
        `;
    }

    $renderTemplate() {
        return html`
            ${super.$renderTemplate()}
            <arpa-zone name="main">{tooltip}</arpa-zone>
        `;
    }

    async $initializeNodes() {
        await super.$initializeNodes();
        this.nav = /** @type {NavList | undefined} */ (this.list);
        /** @type {HTMLAnchorElement} */
        this.linkNode = /** @type {HTMLAnchorElement} */ (this.mainNode);
        this.handleSelected();
        this.handleInternalLinks();
        return true;
    }

    // #endregion

    handleSelected() {
        this.isSelected() && this.nav?.onSelected(this);
    }

    onRouteChange() {
        this.handleSelected();
        this.updateAriaCurrent();
    }

    /** @param {MouseEvent} event */
    async onLinkClick(event) {
        if (this.hasRouter()) {
            event.preventDefault();
            const link = this.getLink();
            this.router?.go(link);
        }
    }

    updateAriaCurrent() {
        this.linkNode && attr(this.linkNode, { 'aria-current': this.getAriaCurrent() });
    }
}

defineCustomElement('nav-link', NavLink);

export default NavLink;
