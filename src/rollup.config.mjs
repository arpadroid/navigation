import { getBuild, isSlim } from '@arpadroid/module';
/** @type {import('@arpadroid/module').BuildInterface} */
const buildResult = getBuild('navigation', {
    external: isSlim() ? ['lists', 'forms'] : []
});
/** @type {NonNullable<import('@arpadroid/module').BuildInterface['build']>} */
const build = buildResult.build || [];
const appBuild = build[0];
if (appBuild) {
    // Keep dependencies available for imports without exposing their bundles as extra entry points.
    appBuild.input = 'src/index.js';
}
export default build;
