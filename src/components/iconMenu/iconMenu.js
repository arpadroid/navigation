/**
 * @typedef {import('./iconMenu.types.js').IconMenuConfigType} IconMenuConfigType
 */
import { mergeObjects, defineCustomElement } from '@arpadroid/tools';
import NavButton from '../navButton/navButton.js';
class IconMenu extends NavButton {
    /** @type {IconMenuConfigType} */
    _config = this._config;
    /**
     * Returns default config.
     * @returns {IconMenuConfigType}
     */
    getDefaultConfig() {
        this.bind('preProcessNode');
        const defaultConfig = super.getDefaultConfig();
        /** @type {IconMenuConfigType} */
        const conf = {
            className: 'iconMenu',
            classNames: (defaultConfig.classNames || []).concat(['iconButton']),
            buttonClass: 'iconButton__button',
            menuPosition: 'bottom-right',
            navType: 'combo',
            icon: 'more_horiz',
            rhsIcon: ''
        };
        return mergeObjects(defaultConfig, conf);
    }
}

defineCustomElement('icon-menu', IconMenu);

export default IconMenu;
