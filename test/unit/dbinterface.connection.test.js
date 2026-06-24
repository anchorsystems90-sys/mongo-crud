var assert = require('chai').assert;
var DBInterface = require('../../lib/dbinterface.class');

describe('DBInterface connection (unit)', function () {
  it('should default host, port, and db when instantiated with no options', function () {
    var dbinterface = new DBInterface();
    assert.equal(dbinterface.host, 'localhost');
    assert.equal(dbinterface.port, 27017);
    assert.equal(dbinterface.db, 'default');
  });

  it('should build connection string from options', function () {
    var dbinterface = new DBInterface({
      host: 'db.example.com',
      port: 27018,
      db: 'myapp'
    });
    assert.equal(
      dbinterface.getConnectionString(),
      'mongodb://db.example.com:27018/myapp'
    );
  });

  it('should expose CRUD methods on the interface prototype', function () {
    var dbinterface = new DBInterface();
    assert.isFunction(dbinterface.insert);
    assert.isFunction(dbinterface.find);
    assert.isFunction(dbinterface.update);
    assert.isFunction(dbinterface.remove);
    assert.isFunction(dbinterface.using);
  });
});
