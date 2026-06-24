var assert = require('chai').assert;
var DBInterface = require('../../lib/dbinterface.class');

describe('DBInterface#using (unit)', function () {
  it('should return a collection-bound object with CRUD methods', function () {
    var dbinterface = new DBInterface();
    var collection = dbinterface.using('People');

    assert.notEqual(collection, dbinterface);
    assert.isFunction(collection.insert);
    assert.isFunction(collection.find);
    assert.isFunction(collection.update);
    assert.isFunction(collection.remove);
  });

  it('should not mutate the parent interface', function () {
    var dbinterface = new DBInterface();
    dbinterface.using('People');
    assert.isUndefined(dbinterface.collection);
  });

  it('should return independent objects per collection', function () {
    var dbinterface = new DBInterface();
    var people = dbinterface.using('People');
    var orders = dbinterface.using('Orders');

    assert.notEqual(people, orders);
    assert.notEqual(people, dbinterface);
    assert.notEqual(orders, dbinterface);
  });

  it('should lowercase collection names', function () {
    var dbinterface = new DBInterface();
    var first = dbinterface.using('MyCollection');
    var second = dbinterface.using('mycollection');

    assert.notEqual(first, second);
  });

  it('should throw when collection is missing', function () {
    var dbinterface = new DBInterface();
    assert.throws(function () {
      dbinterface.using();
    }, Error);
  });
});
