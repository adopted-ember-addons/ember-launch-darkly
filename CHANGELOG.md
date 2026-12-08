# Changelog

## Release (2026-12-08)

* ember-launch-darkly 6.3.0 (minor)

#### :rocket: Enhancement
* `ember-launch-darkly`
  * [#771](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/771) allow `withVariation` and `withInitStatus` to be imported ([@fivetanley](https://github.com/fivetanley))

#### Committers: 1
- Stanley Stuart ([@fivetanley](https://github.com/fivetanley))

## Release (2026-11-13)

* ember-launch-darkly 6.2.1 (patch)

#### :bug: Bug Fix
* `ember-launch-darkly`
  * [#764](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/764) Ignore persisted flags that can't be read ([@aklkv](https://github.com/aklkv))

#### Committers: 1
- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2026-11-13)

* ember-launch-darkly 6.2.0 (minor)

#### :rocket: Enhancement
* `ember-launch-darkly`
  * [#761](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/761) Add a defaultFlags option for flags with no value ([@aklkv](https://github.com/aklkv))

#### :bug: Bug Fix
* `ember-launch-darkly`
  * [#763](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/763) Load LaunchDarkly's values after a bootstrapped start ([@aklkv](https://github.com/aklkv))

#### Committers: 1
- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2026-11-12)

* ember-launch-darkly 6.1.1 (patch)

#### :bug: Bug Fix
* `ember-launch-darkly`
  * [#756](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/756) Require launchdarkly-js-client-sdk 3.3.0 or later ([@aklkv](https://github.com/aklkv))
  * [#755](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/755) Recover flags after a timed-out initialization ([@aklkv](https://github.com/aklkv))

#### Committers: 1
- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2026-10-23)

* ember-launch-darkly 6.1.0 (minor)

#### :rocket: Enhancement
* `ember-launch-darkly`
  * [#744](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/744) Drop the ember-source peer and depend on tracked-built-ins directly ([@aklkv](https://github.com/aklkv))

#### :house: Internal
* `ember-launch-darkly`
  * [#748](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/748) Move to pnpm 12 and let pnpm/action-setup cache the store ([@aklkv](https://github.com/aklkv))
  * [#746](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/746) Group Dependabot updates, add GitHub Actions, label PRs for release-plan ([@aklkv](https://github.com/aklkv))

#### Committers: 1
- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2026-03-12)

* ember-launch-darkly 6.0.1 (patch)

#### :house: Internal
* `ember-launch-darkly`
  * [#715](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/715) fix: linting ([@aklkv](https://github.com/aklkv))

#### Committers: 1
- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2026-03-11)

* ember-launch-darkly 6.0.0 (major)

#### :boom: Breaking Change
* `ember-launch-darkly`
  * [#712](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/712) Migrate to @ember/addon-blueprint flat structure ([@aklkv](https://github.com/aklkv))
  * [#710](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/710) Structured results, SDK passthroughs, options-object Context, peerDeps ([@aklkv](https://github.com/aklkv))

#### :house: Internal
* `ember-launch-darkly`
  * [#713](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/713) Update actions versions ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 2
- Alexey Kulakov ([@aklkv](https://github.com/aklkv))
- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## Release (2026-02-26)

- ember-launch-darkly 5.3.1 (patch)

#### :house: Internal

- `ember-launch-darkly`
  - [#708](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/708) trigger release ([@aklkv](https://github.com/aklkv))
- Other
  - [#706](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/706) fix: release-plan refs ([@aklkv](https://github.com/aklkv))
  - [#705](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/705) fix: regenerate release-plan ([@aklkv](https://github.com/aklkv))

#### Committers: 1

- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2026-02-23)

- ember-launch-darkly 5.3.0 (minor)

#### :rocket: Enhancement

- `ember-launch-darkly`
  - [#704](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/704) feat: add configurable timeout to waitForInitialization ([@aklkv](https://github.com/aklkv))
  - [#702](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/702) feat: graceful context handling when LaunchDarkly is not initialized ([@aklkv](https://github.com/aklkv))

#### Committers: 1

- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2025-04-29)

- ember-launch-darkly 5.2.4 (patch)

#### :bug: Bug Fix

- `ember-launch-darkly`
  - [#626](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/626) Make Context more generic ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 1

- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## Release (2025-04-29)

- ember-launch-darkly 5.2.3 (patch)

#### :bug: Bug Fix

- `ember-launch-darkly`
  - [#624](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/624) Tweak generics again ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 1

- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## Release (2025-04-29)

- ember-launch-darkly 5.2.2 (patch)

#### :bug: Bug Fix

- `ember-launch-darkly`
  - [#622](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/622) Try again to fix generic types ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 1

- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## Release (2025-04-29)

- ember-launch-darkly 5.2.1 (patch)

#### :bug: Bug Fix

- `ember-launch-darkly`
  - [#619](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/619) Make variation generic ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 1

- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## Release (2025-04-28)

- ember-launch-darkly 5.2.0 (minor)

#### :rocket: Enhancement

- `ember-launch-darkly`
  - [#609](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/609) Add back reexport for test-support ([@aklkv](https://github.com/aklkv))

#### Committers: 1

- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2025-04-28)

- ember-launch-darkly 5.1.0 (minor)

#### :rocket: Enhancement

- `ember-launch-darkly`
  - [#616](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/616) Add typescript/glint support ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 1

- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## Release (2025-04-07)

- ember-launch-darkly 5.0.0 (major)

#### :boom: Breaking Change

- `ember-launch-darkly`
  - [#592](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/592) Make @ember/test-helpers a peerDep ([@RobbieTheWagner](https://github.com/RobbieTheWagner))
  - [#591](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/591) Make tracked-built-ins a peerDep ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 1

- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## Release (2025-04-01)

- ember-launch-darkly 4.0.1 (patch)

#### :bug: Bug Fix

- `ember-launch-darkly`
  - [#573](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/573) Add correct repository ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 1

- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## Release (2025-04-01)

- ember-launch-darkly 4.0.0 (major)

#### :boom: Breaking Change

- `ember-launch-darkly`
  - [#570](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/570) Drop support for Ember < 4.12 ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

#### Committers: 1

- Robbie Wagner ([@RobbieTheWagner](https://github.com/RobbieTheWagner))

## v3.1.1 (2024-01-12)

#### :bug: Bug Fix

- [#527](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/527) fix: update peerDeps to include ember-source v5 ([@aklkv](https://github.com/aklkv))
- [#526](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/526) fix: make sure renderers are settled before tearing down the context ([@aklkv](https://github.com/aklkv))

#### Committers: 1

- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## v3.1.0 (2023-05-12)

## v3.1.0-beta.1 (2023-05-11)

- [#454](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/454) Fix release-it plugins config ([@herzzanu](https://github.com/herzzanu))

## v3.1.0-beta.0 (2023-05-11)

- [#411](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/411) Convert to V2 addon ([@herzzanu](https://github.com/herzzanu))

## v3.0.0 (2023-04-19)

## v3.0.0-beta.0 (2023-04-18)

## v2.2.0 (2023-03-14)

## v2.1.0 (2022-12-02)

## v2.0.0 (2022-03-07)

## v2.0.0-beta.2 (2021-05-12)

## v2.0.0-beta.1 (2021-05-12)

## v1.0.0 (2020-11-24)

## v1.0.0-beta.1 (2020-11-16)

#### :rocket: Enhancement

- [#27](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/27) adhoc: support deferred clientSideId and possibly secure mode? ([@rstudner](https://github.com/rstudner))

#### :memo: Documentation

- [#219](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/219) fix: build status badge ([@chrisvdp](https://github.com/chrisvdp))
- [#190](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/190) Update links, add info about key for anymous users ([@chrisvdp](https://github.com/chrisvdp))

#### :house: Internal

- [#228](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/228) Add release-it in preparation for v1.0.0-beta.1 ([@achambers](https://github.com/achambers))
- [#202](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/202) Update repository ([@rwwagner90](https://github.com/rwwagner90))
- [#133](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/133) Move to new ld client package, import package via ember-auto import ([@chrisvdp](https://github.com/chrisvdp))
- [#183](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/183) bump travis config ([@jaredgalanis](https://github.com/jaredgalanis))
- [#130](https://github.com/adopted-ember-addons/ember-launch-darkly/pull/130) fix ci for ember-try scenarios ([@mansona](https://github.com/mansona))

#### Committers: 6

- Aaron Chambers ([@achambers](https://github.com/achambers))
- Chris Manson ([@mansona](https://github.com/mansona))
- Chris van der Ploeg ([@chrisvdp](https://github.com/chrisvdp))
- Jared Galanis ([@jaredgalanis](https://github.com/jaredgalanis))
- Robert Wagner ([@rwwagner90](https://github.com/rwwagner90))
- Roger Studner ([@rstudner](https://github.com/rstudner))
