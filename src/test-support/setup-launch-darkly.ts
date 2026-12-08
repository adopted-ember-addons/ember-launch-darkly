import type ApplicationInstance from '@ember/application/instance';
import { settled } from '@ember/test-helpers';
import type { TestContext } from '@ember/test-helpers';
import type { setupTest } from 'ember-qunit';

import {
  default as Context,
  getCurrentContext,
  setCurrentContext,
} from '../-sdk/context.ts';
import type { InitStatus } from '../-sdk/context.ts';
import type { EmberLaunchDarklyOptions } from '../-sdk/initialize.ts';

type NestedHooks = Parameters<typeof setupTest>[0];
export interface LDTestContext extends TestContext {
  /** @deprecated Import `withVariation` from `ember-launch-darkly/test-support` instead. */
  withVariation?: typeof withVariation;
  /** @deprecated Import `withInitStatus` from `ember-launch-darkly/test-support` instead. */
  withInitStatus?: typeof withInitStatus;
}

function getTestContext() {
  const context = getCurrentContext();

  if (!context) {
    throw new Error(
      'LaunchDarkly context is missing. Ensure `setupLaunchDarkly` has initialized correctly.',
    );
  }

  return context;
}

/**
 * Set a flag value in the current LaunchDarkly test context and wait for rendering.
 * Requires `setupLaunchDarkly` to have initialized the context.
 */
export function withVariation(
  key: string,
  value: unknown = true,
): Promise<void> {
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
export function withInitStatus(
  status: InitStatus,
  error?: unknown,
): Promise<void> {
  const context = getTestContext();
  context.transitionStatus(status, error);

  return settled();
}

export default function setupLaunchDarkly(hooks: NestedHooks) {
  hooks.beforeEach(function (this: LDTestContext) {
    if (!this.owner) {
      throw new Error(
        'You must call one of the ember-qunit setupTest(), setupRenderingTest() or setupApplicationTest() methods before calling setupLaunchDarkly()',
      );
    }

    const owner = this.owner as ApplicationInstance;
    const config = owner.resolveRegistration('config:environment') as {
      launchDarkly: EmberLaunchDarklyOptions;
    };
    const { localFlags, defaultFlags } = config?.launchDarkly ?? {};

    // Every flag the app names starts off; tests turn them on with `withVariation`.
    const flags = Object.fromEntries(
      Object.keys({ ...defaultFlags, ...localFlags }).map((key) => [
        key,
        false,
      ]),
    );

    const context = new Context({ flags });

    setCurrentContext(context);

    this.withVariation = withVariation;
    this.withInitStatus = withInitStatus;
  });

  hooks.afterEach(async function (this: LDTestContext) {
    const context = getCurrentContext();

    await context?.destroy();
    await settled();
    delete this.withVariation;
    delete this.withInitStatus;
  });
}
