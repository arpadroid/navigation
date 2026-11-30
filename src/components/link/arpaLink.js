import { defineCustomElement, mergeObjects } from '@arpadroid/tools';
import NavLink from '../navLink/navLink.js';

class Link extends NavLink {
    getDefaultConfig() {
        return mergeObjects(super.getDefaultConfig(), {
            listSelector: ''
        });
    }
}

defineCustomElement('arpa-link', Link);

export default Link;
