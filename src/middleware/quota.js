const { db } = require('../db');

async function enforceQuotas(req, res, next) {
  const tenantId = req.tenant.id;
  await db.read();
  db.data.quotas = db.data.quotas || [];
  const q = db.data.quotas.find(q => q.tenantId === tenantId && q.unit === 'tool_calls');
  if(q && q.limit && q.count >= q.limit) return res.status(402).json({ error: 'Quota exceeded' });
  next();
}

module.exports = { enforceQuotas };
