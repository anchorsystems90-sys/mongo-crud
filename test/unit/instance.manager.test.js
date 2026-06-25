var assert = require('chai').assert;
var manager = require('../../lib/instance.manager.class');

describe('InstanceManager (unit)', function () {
  it('should expose a create function', function () {
    assert.isFunction(manager.create);
  });

  it('should throw when options omit instance and db name', function () {
    assert.throws(function () {
      manager.create({});
    }, /Unable to create interface without name/);
  });

  it('should register a named instance accessor', function () {
    manager.create({
      host: 'localhost',
      port: 27017,
      db: 'unit_test_db',
      instance: 'UnitTestInstance'
    });

    assert.isFunction(manager.UnitTestInstance);
  });

  it('should throw when registering a duplicate instance name', function () {
    manager.create({
      host: 'localhost',
      port: 27017,
      db: 'unit_test_db',
      instance: 'UnitTestDuplicate'
    });

    assert.throws(function () {
      manager.create({
        host: 'localhost',
        port: 27017,
        db: 'unit_test_db',
        instance: 'UnitTestDuplicate'
      });
    }, /already been defined/);
  });

  it('should return collection-bound CRUD objects from instance accessors', function () {
    var collection = manager.UnitTestInstance('items');

    assert.isFunction(collection.insert);
    assert.isFunction(collection.find);
    assert.isFunction(collection.update);
    assert.isFunction(collection.remove);
    assert.notEqual(collection, manager.UnitTestInstance);
  });
});
