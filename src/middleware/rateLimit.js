const { db } = require('../db');

async function rateLimit(req, res, next) {
  const tenantId = req.tenant.id;
  await db.read();
  db.data.quotas = db.data.quotas || [];
  // very simple: allow 10 calls per minute per tenant
  db.data.quotas = db.data.quotas.map(q => {
    if(q.tenantId === tenantId && q.unit === 'tool_calls') {
      const now = Date.now();
      if(!q.lastTime) q.lastTime = now;
      if(!q.count) q.count = 0;
      if(now - q.lastTime > 60000) { q.count = 0; q.lastTime = now; }
      q.count += 1;
      if(q.count > 10) return res.status(429).json({ error: 'Rate limit exceeded' });
    }
    return q;
  });
  await db.write();
  next();
}

module.exports = { rateLimit };
