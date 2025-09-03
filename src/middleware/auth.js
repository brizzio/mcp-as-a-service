const crypto = require('crypto');
const { db } = require('../db');

function hashKey(raw) {
  return crypto.createHash('sha256').update(raw).digest('hex');
}

async function apiKeyAuth(req, res, next) {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey) return res.status(401).json({ error: 'Missing API key' });

  await db.read();
  const keyHash = hashKey(apiKey);
  const key = db.data.apiKeys.find(k => k.keyHash === keyHash && !k.revoked);
  if (!key) return res.status(401).json({ error: 'Invalid API key' });

  const tenant = db.data.tenants.find(t => t.id === key.tenantId);
  if (!tenant || tenant.status !== 'active') return res.status(401).json({ error: 'Tenant inactive' });

  req.tenant = tenant;
  req.apiKeyId = key.id;
  key.lastUsedAt = new Date().toISOString();
  await db.write();
  next();
}

module.exports = { apiKeyAuth };
