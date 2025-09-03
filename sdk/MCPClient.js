const fetch = require('node-fetch');

class MCPClient {
  constructor({ baseUrl, apiKey }) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  async request(path, init = {}) {
    const res = await fetch(`${this.baseUrl}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', 'x-api-key': this.apiKey, ...(init.headers||{}) }
    });
    if(!res.ok) throw new Error(await res.text());
    return res.json();
  }

  listTools() { return this.request('/mcp/tools'); }
  listResources() { return this.request('/mcp/resources'); }
  callTool(name, args) { return this.request(`/mcp/tools/${name}`, { method: 'POST', body: JSON.stringify(args) }); }
  getResource(name) { return this.request(`/mcp/resources/${name}`); }
}

module.exports = MCPClient;