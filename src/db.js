// using lowdb as simple demo, replace with Postgres/Redis for production
const { Low, JSONFile } = require('lowdb');
const path = require('path');

const file = path.join(__dirname, 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function initDB() {
  await db.read();
  db.data = db.data || { tenants: [], apiKeys: [], quotas: [], usages: [] };
  await db.write();
}

module.exports = { db, initDB };
