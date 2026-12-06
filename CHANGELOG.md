# Changelog

## [3.1.0](https://github.com/Omochice/personal-renovate-config/compare/v3.0.0...v3.1.0) (2026-12-06)


### Features

* extract oxlint/oxfmt versions from npm CDN $schema URLs ([#2285](https://github.com/Omochice/personal-renovate-config/issues/2285)) ([da07ebb](https://github.com/Omochice/personal-renovate-config/commit/da07ebb6e44f664b82535e3fe90ee1bb2195139f))

## [3.0.0](https://github.com/Omochice/personal-renovate-config/compare/v2.0.0...v3.0.0) (2026-10-26)


### ⚠ BREAKING CHANGES

* grouping/knip and grouping/devbox no longer update $schema; extend schema/knip and schema/devbox as well to keep that.
* Renovate 44.x releases that predate relative preset references (renovatebot/renovate#45211) can no longer resolve this preset.

### Features

* add grouping rule for tsdown ([#2135](https://github.com/Omochice/personal-renovate-config/issues/2135)) ([d635745](https://github.com/Omochice/personal-renovate-config/commit/d63574531a2525110d2f581b6242b7982e579992))
* keep only entry-point presets at the repository root ([#2140](https://github.com/Omochice/personal-renovate-config/issues/2140)) ([9d95d35](https://github.com/Omochice/personal-renovate-config/commit/9d95d354c4f6c4635382b5070b6afe1715c66f8b))
* resolve bundled presets from the same tag as default ([#2138](https://github.com/Omochice/personal-renovate-config/issues/2138)) ([61bc4aa](https://github.com/Omochice/personal-renovate-config/commit/61bc4aa9eab90c5730a88dfb670091029e644fde))

## [2.0.0](https://github.com/Omochice/personal-renovate-config/compare/v1.18.0...v2.0.0) (2026-10-03)


### ⚠ BREAKING CHANGES

* the dev-engines preset is removed and no longer extended by default.

### Features

* remove dev-engines preset ([#2041](https://github.com/Omochice/personal-renovate-config/issues/2041)) ([4467a25](https://github.com/Omochice/personal-renovate-config/commit/4467a25742b2d46abb345fd92576b43ec80e9fe8))

## [1.18.0](https://github.com/Omochice/personal-renovate-config/compare/v1.17.0...v1.18.0) (2026-09-20)


### Features

* automerge every update of devDependencies ([#1989](https://github.com/Omochice/personal-renovate-config/issues/1989)) ([b15e7ff](https://github.com/Omochice/personal-renovate-config/commit/b15e7ff30656aa2cce98be30ac95f9559d8563b9))
* read vulnerability alerts from osv.dev ([#1979](https://github.com/Omochice/personal-renovate-config/issues/1979)) ([21f881f](https://github.com/Omochice/personal-renovate-config/commit/21f881f47e624d7a773c1c2bf162061b03f5632c))

## [1.17.0](https://github.com/Omochice/personal-renovate-config/compare/v1.16.0...v1.17.0) (2026-08-11)


### Features

* manage $schema version in knip config files ([#1865](https://github.com/Omochice/personal-renovate-config/issues/1865)) ([c72c1ba](https://github.com/Omochice/personal-renovate-config/commit/c72c1ba012c0cc49e12a966a6143dfca4c7be298))

## [1.16.0](https://github.com/Omochice/personal-renovate-config/compare/v1.15.0...v1.16.0) (2026-07-03)


### Features

* add pnpm grouping rule ([#1724](https://github.com/Omochice/personal-renovate-config/issues/1724)) ([e64d008](https://github.com/Omochice/personal-renovate-config/commit/e64d008b424576658f7c42cc4294d186f881ef78))

## [1.15.0](https://github.com/Omochice/personal-renovate-config/compare/v1.14.0...v1.15.0) (2026-06-03)


### Features

* add update config for oxfmt and oxlint schema version ([#1630](https://github.com/Omochice/personal-renovate-config/issues/1630)) ([376a99e](https://github.com/Omochice/personal-renovate-config/commit/376a99eee18f453b65619bc77402ad8eccd8213e))

## [1.14.0](https://github.com/Omochice/personal-renovate-config/compare/v1.13.0...v1.14.0) (2026-05-27)


### Features

* add grouping rule for takumi-js ([#1614](https://github.com/Omochice/personal-renovate-config/issues/1614)) ([7c678d3](https://github.com/Omochice/personal-renovate-config/commit/7c678d3f7d86926dd2ab1c70e7bf0650bf14b2c4))

## [1.13.0](https://github.com/Omochice/personal-renovate-config/compare/v1.12.0...v1.13.0) (2026-05-19)


### Features

* add grouping rule for knip ([#1596](https://github.com/Omochice/personal-renovate-config/issues/1596)) ([1cacb63](https://github.com/Omochice/personal-renovate-config/commit/1cacb63ef7b9e49c714c4d0cd82429e71cf70c05))

## [1.12.0](https://github.com/Omochice/personal-renovate-config/compare/v1.11.3...v1.12.0) (2026-04-19)


### Features

* add manager for devEngies ([#1515](https://github.com/Omochice/personal-renovate-config/issues/1515)) ([1b8d6b7](https://github.com/Omochice/personal-renovate-config/commit/1b8d6b7aa31286dd4e25815ddc375e96b1d6571b))

## [1.11.3](https://github.com/Omochice/personal-renovate-config/compare/v1.11.2...v1.11.3) (2026-02-19)


### Bug Fixes

* fix version pinnings ([#1269](https://github.com/Omochice/personal-renovate-config/issues/1269)) ([45b8c05](https://github.com/Omochice/personal-renovate-config/commit/45b8c056836c864aac12275778e62249fbb43c4b))


### Continuous Integration

* fix jq escape ([#1276](https://github.com/Omochice/personal-renovate-config/issues/1276)) ([fefa4da](https://github.com/Omochice/personal-renovate-config/commit/fefa4da2cf46f1f41df2ec76bcdf6f987c8bc34c))
* use component setting instead ([#1275](https://github.com/Omochice/personal-renovate-config/issues/1275)) ([05f6d65](https://github.com/Omochice/personal-renovate-config/commit/05f6d65b3ca7c99c80c9325ff1d1d503d7ed58f7))

## [1.11.2](https://github.com/Omochice/personal-renovate-config/compare/v1.11.1...v1.11.2) (2026-02-18)


### Bug Fixes

* use `local>` instead of reference same repo by `github>` ([#1266](https://github.com/Omochice/personal-renovate-config/issues/1266)) ([b063eec](https://github.com/Omochice/personal-renovate-config/commit/b063eec723a7f8e49fcd7db3c7d70e4a55064239))

## [1.11.1](https://github.com/Omochice/personal-renovate-config/compare/v1.11.0...v1.11.1) (2025-12-28)


### Bug Fixes

* make be enable to work managing flake.lock ([#1093](https://github.com/Omochice/personal-renovate-config/issues/1093)) ([8762eaf](https://github.com/Omochice/personal-renovate-config/commit/8762eaf56a1fee1a244526b35396a49b54e82346))

## [1.11.0](https://github.com/Omochice/personal-renovate-config/compare/v1.10.0...v1.11.0) (2025-12-12)


### Features

* add grouping rule for devbox ([#1034](https://github.com/Omochice/personal-renovate-config/issues/1034)) ([1c82df1](https://github.com/Omochice/personal-renovate-config/commit/1c82df1da3d4179c3d0c4563e08f47f46c7f0bc3))
* enable devbox grouping defaultly ([#1038](https://github.com/Omochice/personal-renovate-config/issues/1038)) ([ffcf187](https://github.com/Omochice/personal-renovate-config/commit/ffcf1872bca3b721233f3793a55c9be1fc830a35))

## [1.10.0](https://github.com/Omochice/personal-renovate-config/compare/v1.9.0...v1.10.0) (2025-12-06)


### Features

* add new config for update flake.lock ([#1013](https://github.com/Omochice/personal-renovate-config/issues/1013)) ([bd14742](https://github.com/Omochice/personal-renovate-config/commit/bd14742b03d607ab2ac9de9cda7c9360fffe4b4e))

## [1.9.0](https://github.com/Omochice/personal-renovate-config/compare/v1.8.0...v1.9.0) (2025-11-08)


### Features

* add a grouping rule for slidev ([#924](https://github.com/Omochice/personal-renovate-config/issues/924)) ([4677fd4](https://github.com/Omochice/personal-renovate-config/commit/4677fd4140da250ddc34d266b07f324982d36a2d))

## [1.8.0](https://github.com/Omochice/personal-renovate-config/compare/v1.7.0...v1.8.0) (2025-10-31)


### Features

* use automerge config ([#896](https://github.com/Omochice/personal-renovate-config/issues/896)) ([a66b4ea](https://github.com/Omochice/personal-renovate-config/commit/a66b4ea4b6ce5ef241edb5e70d41b76fbadc799f))


### Bug Fixes

* fix automerge regexp ([#899](https://github.com/Omochice/personal-renovate-config/issues/899)) ([73a24fb](https://github.com/Omochice/personal-renovate-config/commit/73a24fbcee9fcef71b54bbb741be7708df654596))

## [1.7.0](https://github.com/Omochice/personal-renovate-config/compare/v1.6.0...v1.7.0) (2025-10-23)


### Features

* enable auto-merge when pin/pinDigest ([#865](https://github.com/Omochice/personal-renovate-config/issues/865)) ([3952e4b](https://github.com/Omochice/personal-renovate-config/commit/3952e4b2a97a463339198718039e1716bd800c8e))
* stop hourly limit ([#864](https://github.com/Omochice/personal-renovate-config/issues/864)) ([a735777](https://github.com/Omochice/personal-renovate-config/commit/a7357775497072a9b287611f3718887037b20da6))

## [1.6.0](https://github.com/Omochice/personal-renovate-config/compare/v1.5.0...v1.6.0) (2025-08-18)


### Features

* add replacement rule for textlint-rule-preset-ai-writing ([#669](https://github.com/Omochice/personal-renovate-config/issues/669)) ([bd5f718](https://github.com/Omochice/personal-renovate-config/commit/bd5f718695f15c39e825f84f45c9be6282cf50d8))

## [1.5.0](https://github.com/Omochice/personal-renovate-config/compare/v1.4.0...v1.5.0) (2025-08-10)


### Features

* support executionEnv.nodeVersion in pnpm-workspace.yaml too ([#634](https://github.com/Omochice/personal-renovate-config/issues/634)) ([a7e3b56](https://github.com/Omochice/personal-renovate-config/commit/a7e3b569a384ee61c48216838240e782f32af1b5))

## [1.4.0](https://github.com/Omochice/personal-renovate-config/compare/v1.3.1...v1.4.0) (2025-07-10)


### Features

* rebase always ([#560](https://github.com/Omochice/personal-renovate-config/issues/560)) ([2204f88](https://github.com/Omochice/personal-renovate-config/commit/2204f882ae35bf9d41ef489cdd33e953cb201693))

## [1.3.1](https://github.com/Omochice/personal-renovate-config/compare/v1.3.0...v1.3.1) (2025-06-04)


### Bug Fixes

* use gitlabci manager instead ([#471](https://github.com/Omochice/personal-renovate-config/issues/471)) ([c18b8df](https://github.com/Omochice/personal-renovate-config/commit/c18b8dfc270067599494f000a5c833cb20cb7ff4))

## [1.3.0](https://github.com/Omochice/personal-renovate-config/compare/v1.2.0...v1.3.0) (2025-06-03)


### Features

* add jsonata custom manager for gitlab ci component ([#464](https://github.com/Omochice/personal-renovate-config/issues/464)) ([6787517](https://github.com/Omochice/personal-renovate-config/commit/678751755626801822558f1fd7e0f822d0d3d2b1))

## [1.2.0](https://github.com/Omochice/personal-renovate-config/compare/v1.1.0...v1.2.0) (2025-06-01)


### Features

* use config:best-practices instead ([#453](https://github.com/Omochice/personal-renovate-config/issues/453)) ([71aafaf](https://github.com/Omochice/personal-renovate-config/commit/71aafafb9df9b973f4fd38cbcfc3df090271a160))

## [1.1.0](https://github.com/Omochice/personal-renovate-config/compare/v1.0.0...v1.1.0) (2025-05-13)


### Features

* add custom manager for `pnpm.executeEnv.nodeVersion` ([#288](https://github.com/Omochice/personal-renovate-config/issues/288)) ([43a2ae3](https://github.com/Omochice/personal-renovate-config/commit/43a2ae3ae097e37d65e8fbd87836ad9625e2ec57))

## 1.0.0 (2024-07-21)


### Features

* add playwright packageRules ([e699e84](https://github.com/Omochice/personal-renovate-config/commit/e699e84da5c2fc8aeaddc8305f7ae7516751d987))
* add renovate template for biome.json ([#11](https://github.com/Omochice/personal-renovate-config/issues/11)) ([53a1d2d](https://github.com/Omochice/personal-renovate-config/commit/53a1d2dffa24a8e9bc1d4e02d417ffafbc79eeb5))
* add replacement rule for release-please-action ([2386b63](https://github.com/Omochice/personal-renovate-config/commit/2386b63d652154ee03c4b506dcd6ee8cdc3cd704))
* support mise ([#2](https://github.com/Omochice/personal-renovate-config/issues/2)) ([a9d4570](https://github.com/Omochice/personal-renovate-config/commit/a9d4570b85586de0c88fed64fc2941715a857b22))


### Bug Fixes

* accept "golang" too ([#8](https://github.com/Omochice/personal-renovate-config/issues/8)) ([d638138](https://github.com/Omochice/personal-renovate-config/commit/d6381382c2653c0a244d9b031353f6710bb045d1))
* add `v` as prefix ([3c8744e](https://github.com/Omochice/personal-renovate-config/commit/3c8744ef67ab3559040838889b9bc2795f425453))
* add support mise/config.toml too ([#7](https://github.com/Omochice/personal-renovate-config/issues/7)) ([7134621](https://github.com/Omochice/personal-renovate-config/commit/71346216e4b964bb317951165bb827f0fe358092))
* fig `github-tag` to `github-tags` ([#9](https://github.com/Omochice/personal-renovate-config/issues/9)) ([729bcc5](https://github.com/Omochice/personal-renovate-config/commit/729bcc5c6078d7ab0de4cdf69424fe38e6ee870a))
* fix key name ([6c27f3e](https://github.com/Omochice/personal-renovate-config/commit/6c27f3ea4e626b2a2190a948fdb57046b41f521e))
* fix preset name ([5aa6d2a](https://github.com/Omochice/personal-renovate-config/commit/5aa6d2a0972f600b7ab1ea53ea3ff29454367185))
* replace current value to gox.x.x ([#10](https://github.com/Omochice/personal-renovate-config/issues/10)) ([c6f37db](https://github.com/Omochice/personal-renovate-config/commit/c6f37db4e780cda02ed158cc5ac94ecfc5975f78))
* use json ([c7d1cf8](https://github.com/Omochice/personal-renovate-config/commit/c7d1cf8afb9164a17647257bb9abbd1f6b6dd70b))
