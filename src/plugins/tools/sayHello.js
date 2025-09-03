module.exports = {
  name: "sayHello",
  description: "Greets a user by name",
  handler: async ({ name }) => ({ message: `Hello, ${name}!` })
};
