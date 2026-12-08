import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';

import {
  setupLaunchDarkly,
  withVariation,
  withInitStatus,
} from 'ember-launch-darkly/test-support';
import { variation } from 'ember-launch-darkly/helpers';
import Context, { setCurrentContext } from 'ember-launch-darkly/-sdk/context';

import type { LDTestContext } from 'ember-launch-darkly/test-support';

module('Integration | Helper | variation', function (hooks) {
  setupRenderingTest(hooks);
  setupLaunchDarkly(hooks);

  test('it returns a variation', async function (assert) {
    assert.expect(2);

    await render(
      <template>
        {{#if (variation 'foo-bar')}}
          <h1>YAY</h1>
        {{else}}
          <h1>BOO</h1>
        {{/if}}
      </template>,
    );

    assert.dom('h1').hasText('BOO', 'Feature flag is disabled');

    await withVariation('foo-bar');

    assert.dom('h1').hasText('YAY', 'Feature flag is enabled');
  });

  test('it returns the default value if variation is unknown', async function (assert) {
    assert.expect(2);

    await render(
      <template>
        <h1>{{variation 'cheese' defaultValue='bacon'}}</h1>
      </template>,
    );

    assert.dom('h1').hasText('bacon', 'Feature flag default value returned');

    await withVariation('cheese', 'tomato');

    assert.dom('h1').hasText('tomato', 'Feature flag value returned');
  });

  test('it falls back to defaultFlags', async function (assert) {
    setCurrentContext(new Context({ defaultFlags: { cheese: 'bacon' } }));

    await render(
      <template>
        <h1>{{variation 'cheese'}}</h1>
        <h2>{{variation 'cheese' defaultValue='brie'}}</h2>
      </template>,
    );

    assert.dom('h1').hasText('bacon', 'defaultFlags value returned');
    assert.dom('h2').hasText('brie', 'per-call default wins');

    await withVariation('cheese', 'tomato');

    assert.dom('h1').hasText('tomato', 'Feature flag value returned');
  });

  test('context methods are the exported helpers', function (this: LDTestContext, assert) {
    assert.strictEqual(this.withVariation, withVariation);
    assert.strictEqual(this.withInitStatus, withInitStatus);
  });
});
