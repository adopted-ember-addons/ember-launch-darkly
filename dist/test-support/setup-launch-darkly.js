import { settled } from '@ember/test-helpers';
import Context, { setCurrentContext, getCurrentContext } from '../-sdk/context.js';

function getTestContext() {
  const context = getCurrentContext();
  if (!context) {
    throw new Error('LaunchDarkly context is missing. Ensure `setupLaunchDarkly` has initialized correctly.');
  }
  return context;
}

/**
 * Set a flag value in the current LaunchDarkly test context and wait for rendering.
 * Requires `setupLaunchDarkly` to have initialized the context.
 */
function withVariation(key, value = true) {
  const context = getTestContext();
  context.set(key, value);
  return settled();
}

/**
 * Simulate a specific initialization status in the current test context.
 * Requires `setupLaunchDarkly` to have initialized the context.
 *
 * Useful for testing degraded-state UI when LaunchDarkly fails to initialize.
 *
 * @example
 * ```js
 * await withInitStatus('failed', new Error('timeout'));
 * // Now context.initStatus === 'failed' and context.initError is the Error
 * ```
 */
function withInitStatus(status, error) {
  const context = getTestContext();
  context.transitionStatus(status, error);
  return settled();
}
function setupLaunchDarkly(hooks) {
  hooks.beforeEach(function () {
    if (!this.owner) {
      throw new Error('You must call one of the ember-qunit setupTest(), setupRenderingTest() or setupApplicationTest() methods before calling setupLaunchDarkly()');
    }
    const owner = this.owner;
    const config = owner.resolveRegistration('config:environment');
    const {
      localFlags,
      defaultFlags
    } = config?.launchDarkly ?? {};

    // Every flag the app names starts off; tests turn them on with `withVariation`.
    const flags = Object.fromEntries(Object.keys({
      ...defaultFlags,
      ...localFlags
    }).map(key => [key, false]));
    const context = new Context({
      flags
    });
    setCurrentContext(context);
    this.withVariation = withVariation;
    this.withInitStatus = withInitStatus;
  });
  hooks.afterEach(async function () {
    const context = getCurrentContext();
    await context?.destroy();
    await settled();
    delete this.withVariation;
    delete this.withInitStatus;
  });
}

export { setupLaunchDarkly as default, withInitStatus, withVariation };
//# sourceMappingURL=setup-launch-darkly.js.map
