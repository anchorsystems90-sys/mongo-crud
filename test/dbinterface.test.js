var assert = require('chai').assert;
var DBInterface = require('../lib/dbinterface.class');

var person = {
    name: 'Kalidia', 
    position: 'Cow Mechanic', 
    rank: '...'
  }, 
  dbOptions = {
    host: 'localhost',
    port: 27017,
    db: 'triniclassifieds'
  };

describe('DBInterface.Class', function () {
  this.slow(25);

  it('should be of type function', function (){
    assert.isFunction(DBInterface);
  });

  it('should have `host`, `port` and `db` property when instantiated.', function (){
    var dbinterface = new DBInterface(dbOptions);
    assert.equal(dbinterface.host, dbOptions.host, 'the `host` property was set.');
    assert.equal(dbinterface.port, dbOptions.port, 'the `port` property was set.');
    assert.equal(dbinterface.db, dbOptions.db, 'the `db` proeprty was set.');
  });

  it('should have a default connectionString when instantiated with no options.', function (){
    var dbinterface = new DBInterface();
    assert.isFunction(dbinterface.getConnectionString);
    assert.isString(dbinterface.getConnectionString());
    assert.equal(dbinterface.getConnectionString(), 'mongodb://localhost:27017/default');
  });

  it('should expose functions `insert`, `find`, `update` and `remove` when instantiated.', function (){
    var dbinterface = new DBInterface();
    assert.isFunction(dbinterface.insert);
    assert.isFunction(dbinterface.find);
    assert.isFunction(dbinterface.update);
    assert.isFunction(dbinterface.remove);
  });

  describe('#using', function () {
    it('should return a collection-bound object with CRUD methods.', function () {
      var dbinterface = new DBInterface();
      assert.isFunction(dbinterface.using);

      var collection = dbinterface.using('sample');
      assert.notEqual(collection, dbinterface);
      assert.isUndefined(dbinterface.collection);
      assert.isFunction(collection.insert);
      assert.isFunction(collection.find);
      assert.isFunction(collection.update);
      assert.isFunction(collection.remove);
    });

    it('should return independent objects for different collections.', function () {
      var dbinterface = new DBInterface();
      var people = dbinterface.using('People');
      var orders = dbinterface.using('Orders');

      assert.notEqual(people, orders);
      assert.isUndefined(dbinterface.collection);
    });

    it('should throw when no collection is specified.', function () {
      var dbinterface = new DBInterface();
      assert.throws(function () { dbinterface.using(); }, Error);
    });
  });

  describe('#insert()', function () {
    it('should add person object to the People collection.', function (done) {
      var collection = new DBInterface().using('sample');

      collection.insert(person, function (err, result) {
        assert.isNull(err, 'there was no error');
        assert.isNotNull(result, 'there was no error');
        assert.equal(1, result.result.ok);
        assert.equal(1, result.ops.length, 'singel person record added.');
        done();
      });
    });
  });

  describe('#find()', function() {
    it('should find all people records.', function (done){
      var collection = new DBInterface().using('sample');
      
      collection.find(function (err, result) {
        if(err) return done(err);
        assert.isAtLeast(result.length, 1, 'there is at least one person record returned.');
        done();
      });
    });

    it('should find people records with the name `Kalidia`.', function (done) {
      var collection = new DBInterface().using('sample');
      
      collection.find({'name': 'Kalidia'}, function (err, people) {
        if(err) return done(err);
        
        assert.isArray(people);
        assert.isAtLeast(people.length, 1, 'there is at least one person record returned.');
        
        people.forEach(function (person) {
          assert.propertyVal(person, 'name', 'Kalidia');
        });
        
        done();
      });
    });
  });

  describe('#update()', function () {
    it('should update all people records with name `Kalidia` to property rank: `Novice`.', function (done) {
      var collection = new DBInterface().using('sample');
      
      collection.update({'rank': 'Novice'}, {'name': 'Kalidia'}, function (err, result) {
        if (err) return done(err);
        assert.equal(result.ok, 1, 'record updated');
        assert.isAtLeast(result.n, 1, 'only one record updated');
        done();
      });
    });

    it('should update the newly inserted person record in the people collection.', function (done) {
      person.name = "Cherlton";
      person.position = "Developer";
      var collection = new DBInterface().using('sample');
      
      collection.update(person, function (err, result) {
        if (err) return done(err);
        assert.equal(result.ok, 1, 'record updated');
        assert.equal(result.n, 1, 'only one record updated');
        done();
      });
    });
  });

  describe('#remove()', function () {
    it('should remove all people records with name `Kalidia`.', function (done) {
      var collection = new DBInterface().using('sample');
      
      collection.remove({'name': 'Kalidia'}, done);
    });

    it('should remove the newly inserted person record.', function (done) {
      var collection = new DBInterface().using('sample');
      
      collection.remove(person, done);
    });

    it('should remove all person records.', function (done) {
      var collection = new DBInterface().using('sample');
      
      collection.remove(done);
    });
  });
});
