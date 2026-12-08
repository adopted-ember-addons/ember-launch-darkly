import type { TestContext } from '@ember/test-helpers';
import type { setupTest } from 'ember-qunit';
import type { InitStatus } from '../-sdk/context.ts';
type NestedHooks = Parameters<typeof setupTest>[0];
export interface LDTestContext extends TestContext {
    /** @deprecated Import `withVariation` from `ember-launch-darkly/test-support` instead. */
    withVariation?: typeof withVariation;
    /** @deprecated Import `withInitStatus` from `ember-launch-darkly/test-support` instead. */
    withInitStatus?: typeof withInitStatus;
}
/**
 * Set a flag value in the current LaunchDarkly test context and wait for rendering.
 * Requires `setupLaunchDarkly` to have initialized the context.
 */
export declare function withVariation(key: string, value?: unknown): Promise<void>;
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
export declare function withInitStatus(status: InitStatus, error?: unknown): Promise<void>;
export default function setupLaunchDarkly(hooks: NestedHooks): void;
export {};
//# sourceMappingURL=setup-launch-darkly.d.ts.map