const { startServer } = require('./server');
const { initDB } = require('./db');

(async () => {
  await initDB();
  startServer();
})();