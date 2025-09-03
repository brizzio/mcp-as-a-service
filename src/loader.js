const fs = require('fs');
const path = require('path');

async function loadPlugins(folder) {
  const dir = path.join(__dirname, folder);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
  const plugins = {};
  for (const file of files) {
    plugins[file.replace('.js','')] = require(path.join(dir, file));
  }
  return plugins;
}

async function loadAll() {
  const tools = await loadPlugins('plugins/tools');
  const resources = await loadPlugins('plugins/resources');
  return { tools, resources };
}

module.exports = { loadAll };
