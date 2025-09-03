const client = require('prom-client');
client.collectDefaultMetrics();
function metricsHandler(req, res) {
  res.set('Content-Type', client.register.contentType);
  client.register.metrics().then(m => res.end(m));
}
module.exports = { metricsHandler };
