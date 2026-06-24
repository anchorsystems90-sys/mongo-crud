# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.4] - 2026-06-23

### Fixed

- `using()` now returns independent collection-bound objects instead of mutating shared state, fixing concurrent access across collections

### Removed

- Broken unused `ready()` method on `DBInterface`

### Added

- Unit tests under `test/unit/` (no MongoDB required)
- GitHub Actions CI workflow (Node 18, 20, 22; MongoDB 4.4)
- README badges (CI, npm, license, Node.js) and 2.x modernization roadmap section

### Changed

- Integration tests updated to use collection objects returned from `using()`
- `npm test` runs unit tests then integration tests separately

## [1.0.3] - 2026-06-24

### Added

- `engines.node` set to `>=18`
- Working `npm test` scripts and pinned dev dependencies
- Accurate README for the `create` + named-instance API

### Removed

- Unused `lib/crud.js` (dead code from abandoned refactor)
- Unused dependencies: `async`, `lodash` (replaced with native `Function.prototype.bind`)

### Changed

- `package.json` `files` field limits published package contents

## [1.0.2] - 2015-11-08

### Changed

- Maintenance release on npm (no tracked source changes in this repository)

## [1.0.1] - 2015-11-08

### Added

- Initial public release: named database instances (`db.create`) and collection CRUD (`insert`, `find`, `update`, `remove`)
- MongoDB Node.js driver 2.x integration

[Unreleased]: https://github.com/wryi/mongo-crud/compare/v1.0.4...HEAD
[1.0.4]: https://github.com/wryi/mongo-crud/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/wryi/mongo-crud/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/wryi/mongo-crud/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/wryi/mongo-crud/releases/tag/v1.0.1
