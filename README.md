# Mongo-CRUD

[![CI](https://img.shields.io/badge/tests-GitHub%20Actions-2088FF?style=flat&logo=githubactions&logoColor=white)](https://github.com/wryi/mongo-crud/actions)
[![npm version](https://img.shields.io/npm/v/mongo-crud.svg)](https://www.npmjs.com/package/mongo-crud)
[![License: MIT](https://img.shields.io/npm/l/mongo-crud.svg)](https://github.com/wryi/mongo-crud/blob/main/LICENSE)
[![Node.js](https://img.shields.io/node/v/mongo-crud)](https://nodejs.org/)

**Website:** [mongo-crud.dev](https://mongo-crud.dev) · **Repo:** [github.com/wryi/mongo-crud](https://github.com/wryi/mongo-crud)

A simple CRUD wrapper for MongoDB on Node.js. The library exposes named database instances and collection-bound operations (`insert`, `find`, `update`, `remove`).

<p align="center">
  <img src="assets/mongo-crud-feature.png" alt="mongo-crud — Node.js MongoDB library" width="640" />
</p>

**Requirements:** Node.js 18+ and a running MongoDB instance.

## Installation

```bash
npm install --save mongo-crud
```

## Quick start

```javascript
var db = require('mongo-crud');

db.create({
  host: 'localhost',
  port: 27017,
  db: 'myapp',
  instance: 'TC'
});

db.TC('people').insert({ name: 'Ada' }, function (err, result) {
  if (err) throw err;
  // handle result
});
```

## Creating a database instance

Call `create` once per named instance during application startup:

```javascript
db.create({
  host: 'localhost',   // optional, default: localhost
  port: 27017,         // optional, default: 27017
  db: 'myapp',         // database name
  instance: 'TC'       // property name on the manager (falls back to db name)
});
```

After `create`, use `db.TC(collectionName)` to get a collection-bound interface. Each call returns an independent object, so concurrent operations on different collections are safe. Collection names are lowercased internally.

`create` throws if:

- No `instance` or `db` name is provided
- An instance with the same name already exists

## CRUD operations

All methods use Node-style callbacks: `(err, result)`.

### Insert

```javascript
db.TC('people').insert({ name: 'Kalidia', rank: 'Novice' }, function (err, result) {
  if (err) throw err;
});
```

### Find

```javascript
// All documents in the collection
db.TC('people').find(function (err, docs) {
  if (err) throw err;
});

// With filter
db.TC('people').find({ name: 'Kalidia' }, function (err, docs) {
  if (err) throw err;
});
```

### Update

Two forms are supported:

```javascript
// Update by filter + fields to set
db.TC('people').update({ rank: 'Novice' }, { name: 'Kalidia' }, function (err, result) {
  if (err) throw err;
});

// Update by full document (must include _id)
db.TC('people').update({ _id: id, name: 'Cherlton', rank: 'Expert' }, function (err, result) {
  if (err) throw err;
});
```

### Remove

```javascript
// Remove matching documents
db.TC('people').remove({ name: 'Kalidia' }, function (err, result) {
  if (err) throw err;
});

// Remove all documents in the collection
db.TC('people').remove(function (err, result) {
  if (err) throw err;
});
```

## Connection behavior (1.x)

Each CRUD operation opens its own connection to MongoDB and closes it when finished. A shared connection pool is planned for a future 2.x release.

## Development

Integration tests require a running MongoDB instance at `localhost:27017` (any local install or remote URI you point tests at). Then:

```bash
npm install
npm test              # unit + integration
npm run test:unit     # no database required
npm run test:integration
```

Tests use the `triniclassifieds` database. The 1.x driver requires MongoDB 4.4 or earlier; newer server versions are supported in the planned 2.x release.

CI runs on GitHub Actions against MongoDB 4.4 with Node 18, 20, and 22.

## Roadmap (2.x modernization)

Planned breaking changes for a future **2.0.0** release:

| Area | Current (1.x) | Planned (2.x) |
|------|---------------|---------------|
| Connections | Open/close per operation | Shared `MongoClient` pool |
| Driver | `mongodb` 2.x | `mongodb` 6.x |
| API | Callbacks only | Callbacks + Promises |
| Results | Driver 2.x shapes | Normalized result objects |

Non-breaking improvements in recent 1.x releases include accurate documentation, CI, unit tests, and collection-bound objects from `using()` for safe concurrent access.

See [GitHub Issues](https://github.com/wryi/mongo-crud/issues) for tracking.

## Brand assets

Logo, banner, and CRUD iconography live in [`assets/`](assets/):

| File | Use |
|------|-----|
| `mongo-crud-icon.png` | GitHub / npm avatar, favicon source |
| `mongo-crud-feature.png` | README hero, portfolio banner |
| `logo-icon.svg` | Scalable square mark |
| `logo-horizontal.svg` | Light-background wordmark |
| `banner-feature.svg` | Scalable portfolio banner (SVG) |
| `icons/insert.svg` … `remove.svg` | CRUD operation icons |
| `icons/iconography-sheet.svg` | All four icons on one sheet |

**Palette:** slate `#0f172a`, emerald `#10b981` / `#059669`, find `#3b82f6`, update `#f59e0b`, remove `#ef4444`.

## Dependencies

- [mongodb](https://github.com/mongodb/node-mongodb-native) — MongoDB Node.js driver (2.x)

## License

MIT — see [LICENSE](LICENSE).

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history.
