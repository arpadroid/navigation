import { ListConfigType } from '@arpadroid/lists';
import { NavLinkConfigType } from '../navLink/navLink.types.js';
import NavLink from '../navLink/navLink.js';

export type SelectedCallbackPayloadType = {
    node?: HTMLElement;
    linkNode?: HTMLAnchorElement | HTMLButtonElement;
    paramName?: string;
    paramValue?: string;
    currentParam?: string;
};

export type NavListConfigType = Omit<ListConfigType, 'itemComponent'> & {
    variant?: 'horizontal' | 'vertical' | 'default';
    divider?: string;
    links?: NavLinkConfigType[];
    itemComponent?: typeof NavLink;
    isItemSelected?: (payload: SelectedCallbackPayloadType) => boolean | undefined;
};
