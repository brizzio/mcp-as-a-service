module.exports = {
  name: "time",
  description: "Returns current server time",
  handler: async () => ({ now: new Date().toISOString() })
};
