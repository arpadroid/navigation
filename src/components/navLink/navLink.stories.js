/**
 * @typedef {import('./navLink.types.js').NavLinkConfigType} NavLinkConfigType
 * @typedef {import('@storybook/web-components-vite').Meta<NavLinkConfigType>} Meta
 * @typedef {import('@storybook/web-components-vite').StoryObj<NavLinkConfigType>} Story
 */

import { expect, waitFor } from 'storybook/test';
import { attrString } from '@arpadroid/tools';
import { defaultParams, testParams } from '@arpadroid/module/storybook/helper';

const html = String.raw;

/** @type {Meta} */
const NavLinkStory = {
    component: 'nav-link',
    title: 'Navigation/Nav Link',
    tags: [],
    parameters: {
        layout: 'centered'
    },
    args: {
        id: 'profile-nav-link',
        content: 'Profile',
        icon: 'person',
        link: '#profile',
        label: 'View profile',
        tooltip: 'View profile'
    },
    render: args => {
        const { content, ...attributes } = args;
        return html`<nav-link ${attrString(attributes)}>${content}</nav-link>`;
    }
};

/** @type {Story} */
export const Render = {
    parameters: defaultParams
};

/** @type {Story} */
export const Selected = {
    parameters: testParams,
    args: {
        selected: true
    },
    play: async ({ canvas, step }) => {
        await customElements.whenDefined('nav-link');

        await step('Renders an accessible selected link', async () => {
            await waitFor(() => {
                const link = canvas.getByRole('link', { name: 'View profile' });
                expect(link).toHaveAttribute('href', '#profile');
                expect(link).toHaveAttribute('aria-current', 'location');
                expect(canvas.getByText('Profile')).toBeInTheDocument();
                expect(canvas.getByText('person')).toHaveClass('icon--person');
            });
        });
    }
};

export default NavLinkStory;
