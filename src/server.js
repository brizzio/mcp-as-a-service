const express = require('express');
const bodyParser = require('body-parser');
const { loadAll } = require('./loader');
const { apiKeyAuth } = require('./middleware/auth');
const { rateLimit } = require('./middleware/rateLimit');
const { enforceQuotas } = require('./middleware/quota');
const { meterToolCall } = require('./middleware/usage');
const { metricsHandler } = require('./metrics');
const logger = require('./logging');

const app = express();
app.use(bodyParser.json());
app.use(require('pino-http')({ logger }));

let tools = {};
let resources = {};

async function startServer() {
  ({ tools, resources } = await loadAll());

  app.get('/metrics', metricsHandler);

  // Tools
  app.get('/mcp/tools', apiKeyAuth, rateLimit, enforceQuotas, (req, res) => {
    res.json({ tools: Object.values(tools).map(t => ({ name: t.name, description: t.description })) });
  });

  app.post('/mcp/tools/:name', apiKeyAuth, rateLimit, enforceQuotas, meterToolCall, async (req, res) => {
    const t = tools[req.params.name];
    if(!t) return res.status(404).json({ error: 'Tool not found' });
    const result = await t.handler(req.body, req.tenant);
    res.json({ result });
  });

  // Resources
  app.get('/mcp/resources', apiKeyAuth, rateLimit, enforceQuotas, (req, res) => {
    res.json({ resources: Object.values(resources).map(r => ({ name: r.name, description: r.description })) });
  });

  app.get('/mcp/resources/:name', apiKeyAuth, rateLimit, enforceQuotas, async (req, res) => {
    const r = resources[req.params.name];
    if(!r) return res.status(404).json({ error: 'Resource not found' });
    const result = await r.handler(req.tenant);
    res.json({ result });
  });

  app.listen(3000, () => console.log('✅ MCP server running on http://localhost:3000'));
}

module.exports = { startServer };

