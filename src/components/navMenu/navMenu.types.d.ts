import { ListConfigType } from '@arpadroid/lists';
import NavLink from '../navLink/navLink.js';

export type NavMenuConfigType = Partial<ListConfigType> & {
    itemComponent?: typeof NavLink;
};
