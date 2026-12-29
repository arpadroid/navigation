import { ArpaElementConfigType } from '@arpadroid/ui';
import { AccordionConfigType } from '../accordion/accordion.types.js';

export type SideNavConfigType = ArpaElementConfigType & {
    icon?: string;
    expandIcon?: string;
    collapseIcon?: string;
    collapsedClass?: string;
    collapsingClass?: string;
    accordion?: {
        enabled?: boolean;
        config?: AccordionConfigType;
    };
};
