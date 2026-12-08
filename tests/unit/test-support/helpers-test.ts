import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

import { variation } from 'ember-launch-darkly';
import Context, {
  getCurrentContext,
  setCurrentContext,
} from 'ember-launch-darkly/-sdk/context';
import {
  setupLaunchDarkly,
  withVariation,
  withInitStatus,
} from 'ember-launch-darkly/test-support';

const missingContextError =
  /LaunchDarkly context is missing\. Ensure `setupLaunchDarkly` has initialized correctly\./;

module('Unit | Test support | importable helpers', function (hooks) {
  setupTest(hooks);
  setupLaunchDarkly(hooks);

  test('withVariation defaults to true', async function (assert) {
    await withVariation('feature');

    assert.true(variation('feature'));
  });

  test('withVariation accepts explicit flag values', async function (assert) {
    for (const value of [false, 'plan-a', 0, null, { enabled: true }, ['a']]) {
      await withVariation('feature', value);

      assert.deepEqual(variation('feature'), value);
    }
  });

  test('withInitStatus simulates failure and recovery', async function (assert) {
    const context = getCurrentContext();
    const error = new Error('timeout');

    await withInitStatus('failed', error);

    assert.strictEqual(context?.initStatus, 'failed');
    assert.strictEqual(context?.initError, error);
    assert.false(context?.initSucceeded);

    await withInitStatus('initialized');

    assert.strictEqual(context?.initStatus, 'initialized');
    assert.strictEqual(context?.initError, undefined);
    assert.true(context?.initSucceeded);

    await withInitStatus('local');

    assert.strictEqual(context?.initStatus, 'local');
    assert.true(context?.initSucceeded);
  });

  test('helpers look up the current context on every call', async function (assert) {
    const previousContext = getCurrentContext();
    await withVariation('feature', 'previous');

    const context = new Context();
    setCurrentContext(context);

    await withVariation('feature', 'current');
    await withInitStatus('failed', 'timeout');

    assert.strictEqual(context.get('feature'), 'current');
    assert.strictEqual(context.initStatus, 'failed');
    assert.strictEqual(context.initError, 'timeout');
    assert.strictEqual(previousContext?.get('feature'), 'previous');
    assert.strictEqual(previousContext?.initStatus, 'local');

    await previousContext?.destroy();
  });

  test('helpers throw when the context has been destroyed', async function (assert) {
    await getCurrentContext()?.destroy();

    assert.strictEqual(getCurrentContext(), null);
    assert.throws(() => {
      void withVariation('feature');
    }, missingContextError);
    assert.throws(() => {
      void withInitStatus('failed');
    }, missingContextError);
  });
});

module('Unit | Test support | without setupLaunchDarkly', function (hooks) {
  setupTest(hooks);

  test('helpers throw when setupLaunchDarkly was not called', function (assert) {
    assert.strictEqual(getCurrentContext(), null);
    assert.throws(() => {
      void withVariation('feature');
    }, missingContextError);
    assert.throws(() => {
      void withInitStatus('failed');
    }, missingContextError);
  });
});
