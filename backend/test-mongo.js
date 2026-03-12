const { MongoMemoryServer } = require('mongodb-memory-server');

async function test() {
  console.log('Starting MongoMemoryServer test...');
  try {
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    console.log('MongoMemoryServer started at:', uri);
    await mongod.stop();
    console.log('Test successful!');
    process.exit(0);
  } catch (err) {
    console.error('MongoMemoryServer test failed:', err);
    process.exit(1);
  }
}

test();
