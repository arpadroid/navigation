import { $attr, defineCustomElement, mergeObjects } from '@arpadroid/tools';
import NavLink from '../navLink/navLink.js';
const html = String.raw;

class Link extends NavLink {
    getDefaultConfig() {
        return mergeObjects(super.getDefaultConfig(), {
            listSelector: '',
            truncateButton: false
        });
    }

    /**
     * Returns the template for the list item.
     * @returns {string}
     */
    $renderTemplate() {
        const attr = {
            ...this.getWrapperAttr(),
            className: 'arpaLink__link',
            class: ''
        };
        return html`
            <arpa-node ${$attr(attr)}>
                {icon}{image}{title}
                <arpa-node name="content" is-content class-name="arpaLink__content"></arpa-node>
                {iconRight}
                {tooltip}
            </arpa-node>
        `;
    }
}

defineCustomElement('arpa-link', Link);

export default Link;
