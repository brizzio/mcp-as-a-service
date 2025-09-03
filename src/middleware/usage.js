const { db } = require('../db');

async function meterToolCall(req, res, next) {
  const send = res.json.bind(res);
  res.json = async (body) => {
    await db.read();
    db.data.usages.push({ tenantId: req.tenant.id, tool: req.params.name, ts: new Date().toISOString() });
    await db.write();
    return send(body);
  };
  next();
}

module.exports = { meterToolCall };
